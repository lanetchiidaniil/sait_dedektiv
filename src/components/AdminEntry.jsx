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
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
        <path d="m10 14 1-4 7-7 3 3-7 7-4 1Z M16 5l3 3" />
      </svg>
    </button>
  );
}
