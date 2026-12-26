import Icon from './Icon.jsx';

const layoutOptions = [
  { id: 'list', label: 'Один столбец' },
  { id: 'two', label: 'Два столбца' },
  { id: 'three', label: 'Три столбца' },
  { id: 'compact', label: 'Только значки' },
];

export function readCaseLayout() {
  try {
    const saved = localStorage.getItem('dedektiv-case-layout');
    return layoutOptions.some((option) => option.id === saved) ? saved : 'list';
  } catch {
    return 'list';
  }
}

export function nextCaseLayout(current) {
  return layoutOptions[
    (layoutOptions.findIndex((option) => option.id === current) + 1) % layoutOptions.length
  ].id;
}

function LayoutIcon({ layout }) {
  const icons = { list: 'list', two: 'columns', three: 'columns-3', compact: 'list' };
  return (
    <Icon
      name={icons[layout] || 'list'}
      size={22}
      strokeWidth={1.7}
    />
  );
}

/** Each press advances through the available catalog views. */
export default function CaseLayoutSwitch({ layout, onChange, t }) {
  const current = layoutOptions.find((option) => option.id === layout) || layoutOptions[0];
  const next = layoutOptions.find((option) => option.id === nextCaseLayout(layout));
  return (
    <button
      type="button"
      className="case-layout-switch"
      onClick={() => onChange(next.id)}
      title={`${t('Следующий вид')}: ${t(next.label)}`}
      aria-label={`${t('Вид списка дел')}: ${t(current.label)}. ${t('Следующий вид')}: ${t(next.label)}`}
    >
      <LayoutIcon layout={layout} />
      <span>
        <small>{t('Вид списка дел')}</small>
        <strong>{t(current.label)}</strong>
        {layout === 'three' && <em className="case-layout-mobile-note">{t('На телефоне · 2')}</em>}
      </span>
    </button>
  );
}
