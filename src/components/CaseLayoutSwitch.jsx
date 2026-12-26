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
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {layout === 'list' && (
        <>
          <rect
            x="3"
            y="4"
            width="18"
            height="6"
            rx="1.5"
          />
          <rect
            x="3"
            y="14"
            width="18"
            height="6"
            rx="1.5"
          />
        </>
      )}
      {layout === 'two' && (
        <>
          <rect
            x="3"
            y="4"
            width="8"
            height="16"
            rx="1.5"
          />
          <rect
            x="13"
            y="4"
            width="8"
            height="16"
            rx="1.5"
          />
        </>
      )}
      {layout === 'three' &&
        [3, 9.5, 16].map((x) => (
          <rect
            key={x}
            x={x}
            y="4"
            width="5"
            height="16"
            rx="1.2"
          />
        ))}
      {layout === 'compact' &&
        [5, 10, 15, 20].map((y) => (
          <path
            key={y}
            d={`M4 ${y}h3 M10 ${y}h10`}
          />
        ))}
    </svg>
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
