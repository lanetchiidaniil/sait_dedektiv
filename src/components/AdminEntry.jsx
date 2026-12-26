import Icon from './Icon.jsx';

/** Entry point for the case editor. Access is checked by Supabase. */
export default function AdminEntry({ onClick, label }) {
  return (
    <button
      type="button"
      className="admin-entry-button"
      data-menu-label={label}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <Icon
        name="file-pen"
        size={21}
        strokeWidth={1.6}
      />
    </button>
  );
}
