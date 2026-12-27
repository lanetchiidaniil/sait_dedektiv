export default function TreasureMapIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className="treasure-map-icon"
    >
      <path d="M3.5 6.5 10 4l8 2 6.5-2v17.5L18 24l-8-2-6.5 2z" />
      <path d="M10 4v18m8-16v18M6.5 10c2-1 3.2.5 4.7-.2 1.7-.8 3.2-1 4.8.1 1.7 1.1 3.2 1.2 5-.1" />
      <path
        d="M7 15.5c2 1.3 3.7 1.4 5.7.2 2-1.3 4-1.1 6 .3"
        className="map-route-icon"
      />
      <path
        d="m18.3 13 1.2 2.3 2.5.4-1.8 1.7.4 2.5-2.3-1.2-2.2 1.2.4-2.5-1.9-1.7 2.6-.4z"
        className="map-treasure-icon"
      />
    </svg>
  );
}
