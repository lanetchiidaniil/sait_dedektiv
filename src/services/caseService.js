import { getClient, teamBackendConfigured } from './teamService.js';

export const cmsOnline = teamBackendConfigured;
const publishedKey = 'dedektiv-cms-published-v1';
const draftsKey = 'dedektiv-cms-drafts-v1';

function read(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function write(key, documents) {
  try { localStorage.setItem(key, JSON.stringify(documents)); }
  catch { throw new Error('Хранилище браузера заполнено. Уменьшите размер изображений.'); }
}
function upsertLocal(key, doc) {
  const documents = read(key).filter((item) => item.catalog.id !== doc.catalog.id);
  write(key, [...documents, doc]);
}
function check(error) { if (error) throw new Error(error.message || 'Ошибка Supabase.'); }

export async function loadPublished() {
  if (!cmsOnline) return read(publishedKey);
  const { data, error } = await getClient().from('case_documents').select('document').eq('published', true);
  check(error);
  return (data || []).map((row) => row.document);
}
export async function loadDrafts() {
  if (!cmsOnline) return read(draftsKey);
  const { data, error } = await getClient().from('case_drafts').select('document');
  check(error);
  return (data || []).map((row) => row.document);
}
export async function saveDraft(doc) {
  if (!cmsOnline) { upsertLocal(draftsKey, doc); return; }
  const { error } = await getClient().from('case_drafts').upsert({ id: doc.catalog.id, document: doc });
  check(error);
}
export async function publishDocument(doc) {
  if (!cmsOnline) { upsertLocal(publishedKey, doc); upsertLocal(draftsKey, doc); return; }
  const { error } = await getClient().from('case_documents').upsert({ id: doc.catalog.id, document: doc, published: true });
  check(error);
}
export async function unpublishDocument(id) {
  if (!cmsOnline) { write(publishedKey, read(publishedKey).filter((doc) => doc.catalog.id !== id)); return; }
  const { error } = await getClient().from('case_documents').update({ published: false }).eq('id', id);
  check(error);
}
export async function getAdminSession() {
  if (!cmsOnline) return { authorized: true, email: '' };
  const client = getClient();
  const { data: { session }, error } = await client.auth.getSession();
  check(error);
  if (!session || session.user.is_anonymous) return { authorized: false, email: '' };
  const result = await client.rpc('is_site_admin');
  check(result.error);
  return { authorized: Boolean(result.data), email: session.user.email || '' };
}
export async function sendAdminLink(email) {
  const redirect = new URL(window.location.href);
  redirect.hash = '';
  redirect.search = '';
  redirect.searchParams.set('admin', '1');
  const { error } = await getClient().auth.signInWithOtp({ email, options: { emailRedirectTo: redirect.toString() } });
  check(error);
}
export async function signOutAdmin() {
  const { error } = await getClient().auth.signOut();
  check(error);
}
export async function uploadCaseImage(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) throw new Error('Выберите PNG, JPEG или WebP до 2 МБ.');
  if (!cmsOnline) return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Не удалось прочитать изображение.'));
    reader.readAsDataURL(file);
  });
  const client = getClient();
  const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[file.type];
  const path = crypto.randomUUID() + '.' + extension;
  const { error } = await client.storage.from('case-images').upload(path, file, { contentType: file.type });
  check(error);
  return client.storage.from('case-images').getPublicUrl(path).data.publicUrl;
}
