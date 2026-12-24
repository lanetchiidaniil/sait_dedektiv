import { getClient, teamBackendConfigured } from './teamService.js';

export const cmsOnline = teamBackendConfigured;
const publishedKey = 'dedektiv-cms-published-v1';

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}
function check(error) {
  if (error) throw new Error(error.message || 'Ошибка Supabase.');
}

export async function loadPublished() {
  if (!cmsOnline) return read(publishedKey);
  const { data, error } = await getClient()
    .from('case_documents')
    .select('document')
    .eq('published', true);
  check(error);
  return (data || []).map((row) => row.document);
}
export async function loadDrafts() {
  if (!cmsOnline) return [];
  const { data, error } = await getClient().from('case_drafts').select('document');
  check(error);
  return (data || []).map((row) => row.document);
}
export async function saveDraft(doc) {
  await requireAdmin();
  const { error } = await getClient()
    .from('case_drafts')
    .upsert({ id: doc.catalog.id, document: doc });
  check(error);
}
export async function publishDocument(doc) {
  await requireAdmin();
  const { error } = await getClient()
    .from('case_documents')
    .upsert({ id: doc.catalog.id, document: doc, published: true });
  check(error);
}
export async function unpublishDocument(id) {
  await requireAdmin();
  const { error } = await getClient()
    .from('case_documents')
    .update({ published: false })
    .eq('id', id);
  check(error);
}
export async function getAdminSession() {
  if (!cmsOnline) return { authorized: false, email: '' };
  const client = getClient();
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  check(error);
  if (!session || session.user.is_anonymous) return { authorized: false, email: '' };
  const result = await client.rpc('is_site_admin');
  check(result.error);
  return { authorized: Boolean(result.data), email: session.user.email || '' };
}
async function requireAdmin() {
  const session = await getAdminSession();
  if (!session.authorized)
    throw new Error('Для изменения дел войдите с разрешённой почтой администратора.');
}

export function watchAdminSession(onChange) {
  if (!cmsOnline) return () => {};
  const { data } = getClient().auth.onAuthStateChange(() => {
    // Defer RPC calls until the auth event has finished.
    setTimeout(onChange, 0);
  });
  return () => data.subscription.unsubscribe();
}

export async function sendAdminLink(email) {
  if (!cmsOnline) throw new Error('Для входа администратора необходимо подключить Supabase.');
  const redirect = new URL(window.location.href);
  redirect.hash = '';
  redirect.search = '';
  redirect.searchParams.set('admin', '1');
  const { error } = await getClient().auth.signInWithOtp({
    email: email.trim().toLowerCase(),
    options: { emailRedirectTo: redirect.toString(), shouldCreateUser: false },
  });
  check(error);
}
export async function signOutAdmin() {
  const { error } = await getClient().auth.signOut();
  check(error);
}
export async function uploadCaseImage(file) {
  await requireAdmin();
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024)
    throw new Error('Выберите PNG, JPEG или WebP до 2 МБ.');
  const client = getClient();
  const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[file.type];
  const path = crypto.randomUUID() + '.' + extension;
  const { error } = await client.storage
    .from('case-images')
    .upload(path, file, { contentType: file.type });
  check(error);
  return client.storage.from('case-images').getPublicUrl(path).data.publicUrl;
}
