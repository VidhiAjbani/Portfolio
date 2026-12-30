import { useEffect, useRef, useState } from "react";
import "./ride.css";

export const stations = [
  ["about", "About Me", "#daafff"],
  ["skills", "Skills", "#50ecff"],
  ["experience", "Experience", "#91afff"],
  ["work", "Projects", "#45f3c5"],
  ["education", "Education", "#bca3ff"],
  ["leadership", "Leadership & Awards", "#ff9acd"],
  ["contact", "Contact", "#67fafa"],
];

export function RideButton({ onClick, count, compact = false }) {
  const label =
    count === stations.length
      ? "Golden pass"
      : count
        ? "My NYC pass"
        : "Ride the V line";
  return (
    <button
      type="button"
      data-complete={count === stations.length}
      className={compact ? "ride-button compact" : "ride-button"}
      aria-haspopup="dialog"
      onClick={onClick}
      title={compact ? "Open subway pass" : undefined}
      aria-label={`${label} ${count}/7 stops visited. Open subway pass`}
    >
      <svg
        aria-hidden="true"
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
      >
        <path
          d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4Z"
          strokeLinejoin="round"
        />
        <path d="M16 6v12" strokeDasharray="2 2" />
        <path d="m6 9 3 6 3-6" strokeLinejoin="round" />
      </svg>
      {!compact && (
        <>
          {label}
          <span>{count}/7</span>
        </>
      )}
    </button>
  );
}

// Draw the preview and the downloadable ticket from the same local canvas.
function drawPass(canvas, rider, visited, serial) {
  const c = canvas.getContext("2d");
  const ink = "#07162c";
  const full = visited.length === stations.length;
  const glow = full ? "#fff5a6" : "#91fff0";
  const sky = c.createLinearGradient(0, 0, 950, 470);
  sky.addColorStop(0, glow);
  sky.addColorStop(0.52, full ? "#ebce79" : "#86c7ff");
  sky.addColorStop(1, full ? "#fff4bd" : "#edabff");
  c.fillStyle = sky;
  c.fillRect(0, 0, 1000, 600);
  const dot = (x, y, r, color) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };
  function text(str, x, y, size, color = ink, font = "monospace", width = 900) {
    c.fillStyle = color;
    c.font = `bold ${size}px ${font}`;
    c.fillText(str, x, y, width);
  }
  dot(803, 195, 98, "#ffffff88");
  // Manhattan, with a stepped spire and a suspension bridge.
  c.fillStyle = "#39438855";
  for (let i = 0; i < 24; i++) {
    const height = 24 + ((i * 71) % 93);
    c.fillRect(470 + i * 23, 338 - height, 19, height);
  }
  c.fillStyle = ink;
  for (let i = 0; i < 34; i++) {
    const h = 18 + ((i * 53) % 69);
    c.fillRect(440 + i * 20, 348 - h, 19, h);
  }
  for (const [x, h] of [
    [480, 104],
    [590, 135],
    [711, 175],
    [770, 78],
  ]) {
    c.fillRect(x, 348 - h, 49, h);
    c.fillRect(x + 7, 329 - h, 35, 22);
    c.fillRect(x + 16, 313 - h, 17, 18);
    c.fillRect(x + 23, 274 - h, 3, 40);
    for (let j = 0; j < 4; j++) c.fillRect(x + 5 + j * 11, 337 - h, 4, h - 22);
    c.fillStyle = "#9defff";
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 6; j++)
        if ((i + j) % 3) c.fillRect(x + 6 + i * 10, 360 - h + j * 10, 4, 5);
    c.fillStyle = ink;
  }
  c.strokeStyle = ink;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(755, 322);
  c.quadraticCurveTo(841, 314, 874, 204);
  c.quadraticCurveTo(931, 291, 1010, 222);
  c.stroke();
  c.fillRect(864, 197, 22, 150);
  c.fillRect(0, 345, 1000, 175);
  dot(91, 90, 55, ink);
  text("V", 64, 117, 77, glow, "Arial");
  text("Vidhi Ajbani", 170, 78, 47, ink, "Arial");
  text("INDIA  /  NYC     EST. 2024", 172, 118, 23);
  text(full ? "ALL STOPS  /  NYC" : "NEW YORK CITY", 675, 62, 25);
  text("Local Pass", 40, 236, 77, ink, "Arial", 394);
  text(rider.trim() || "Guest rider", 45, 309, 39, ink, "Arial", 355);
  c.fillStyle = "#4f6582";
  c.fillRect(77, 418, 846, 6);
  stations.forEach(([id], i) => {
    const x = 77 + i * 141;
    const stamped = visited.includes(id);
    dot(x, 421, 32, stamped ? stations[i][2] : "#58708d");
    dot(x, 421, 26, ink);
    if (stamped) {
      c.strokeStyle = stations[i][2];
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(x - 13, 420);
      c.lineTo(x - 3, 431);
      c.lineTo(x + 14, 410);
      c.stroke();
    } else text(String(i + 1), x - 8, 431, 27, "#b4c5db");
  });
  text(
    full ? "ALL 7 STOPS  /  END OF THE LINE" : visited.length + " OF 7 STOPS",
    46,
    499,
    24,
    glow,
  );
  text("VIDHIAJBANI.COM", 740, 499, 24, "white");
  text("VA  /  " + serial, 44, 573, 30);
  text(full ? "CITY EXPLORER" : "SOUVENIR", 728, 573, 28);
  for (let x = 340; x < 675; x += 10) c.fillRect(x, 537, 2 + ((x * 7) % 9), 44);
  c.globalCompositeOperation = "destination-out";
  for (const x of [0, 1000]) dot(x, 345, 24, ink);
  c.globalCompositeOperation = "source-over";
}

export function RidePass({ dialog, visited }) {
  const [rider, setRider] = useState("");
  const [serial] = useState(() =>
    Math.random().toString(36).slice(2, 8).toUpperCase(),
  );
  const canvas = useRef(null);
  const next = stations.find(([id]) => !visited.includes(id));
  useEffect(() => {
    drawPass(canvas.current, rider, visited, serial);
  }, [rider, visited, serial]);
  function download() {
    const link = document.createElement("a");
    link.download = "Vidhi-NYC-Pass-" + serial + ".png";
    link.href = canvas.current.toDataURL("image/png");
    link.click();
  }
  return (
    <dialog
      ref={dialog}
      className="ride-dialog"
      aria-labelledby="ride-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current.close();
      }}
    >
      <div className="ride-panel">
        <button
          className="ride-close"
          aria-label="Close subway pass"
          onClick={() => dialog.current.close()}
        >
          <svg
            width="21"
            height="21"
            aria-hidden="true"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
        <div className="ride-print">
          <h2 id="ride-title">
            {next ? "Ride the V line" : "All seven stops!"}
          </h2>
          <p>
            {next
              ? "I moved from India to NYC in 2024. Explore my story one stop at a time. Collect all seven stamps for a golden pass."
              : "You made it to the end of the V line. Take a piece of NYC with you on your golden pass."}
          </p>
          <canvas
            ref={canvas}
            width="1000"
            height="600"
            role="img"
            aria-label={`New York skyline pass for ${rider.trim() || "Guest rider"}, ${visited.length} stops visited`}
          />
          <label>
            Rider name (optional)
            <input
              maxLength="24"
              autoComplete="off"
              placeholder="Guest rider"
              value={rider}
              onChange={(e) => setRider(e.target.value)}
            />
          </label>
          <button className="save-pass" onClick={download}>
            Save my pass as PNG
          </button>
        </div>
        <nav className="ride-map" aria-label="Choose a subway stop">
          <strong>Choose a stop</strong>
          {stations.map(([id, label, color], index) => (
            <a
              key={id}
              href={"#" + id}
              style={{ "--station": color }}
              data-visited={visited.includes(id)}
              onClick={() => dialog.current.close()}
            >
              <span>{index + 1}</span>
              {label}
              {visited.includes(id) && (
                <svg
                  role="img"
                  aria-label="Visited"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                >
                  <path d="m4 12 5 5L20 6" />
                </svg>
              )}
            </a>
          ))}
          <small>{next ? "Next up: " + next[1] : "Route complete"}</small>
        </nav>
      </div>
    </dialog>
  );
}
