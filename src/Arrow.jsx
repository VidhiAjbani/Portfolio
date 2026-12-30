export function Arrow({ direction = "diagonal" }) {
  const paths = {
    diagonal: "M5 19 19 5M6 5h13v13",
    right: "M3 12h18m-8-8 8 8-8 8",
    down: "M12 3v18m-8-8 8 8 8-8",
    up: "M12 21V3m-8 8 8-8 8 8",
    replay: "M21 4v6h-6M21 10a9 9 0 1 0-2 8",
  };
  return (
    <svg
      className="arrow"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
