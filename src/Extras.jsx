import { RideButton, stations } from "./RidePass";
import { Arrow } from "./Arrow";
import { useState, useEffect, useRef } from "react";

const images = import.meta.glob(
  "./photos/{portrait,travel}.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);
const photos = ["portrait", "travel"].map(
  (name) =>
    Object.entries(images).find(([path]) =>
      path.startsWith("./photos/" + name + "."),
    )?.[1],
);

function Postcard({ city }) {
  const id = city ? "city" : "hills";
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={
        city ? "New York skyline illustration" : "Mountain lake illustration"
      }
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={city ? "#342291" : "#0857a1"} />
          <stop offset=".62" stopColor={city ? "#ff8bcc" : "#75ffdc"} />
          <stop offset="1" stopColor="#28205d" />
        </linearGradient>
        <pattern
          id="windows"
          width="10"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <path d="M2 1h3v5H2Z" fill="#c7baff" opacity=".6" />
        </pattern>
      </defs>
      <rect width="240" height="240" fill={`url(#${id})`} />
      <circle cx={city ? 168 : 73} cy="87" r="37" fill="#fff3f6" />
      <path
        stroke="white"
        d="M30 30v14m-7-7h14m57 23v8m-4-4h8m95-39v14m-7-7h14"
      />
      {city ? (
        <>
          <path
            fill="#6647a7"
            d="M0 202V98H17V148H37V76H53V141H81V121H153V100H173V130H188V82H208V125H240V202Z"
          />
          <path
            id="skyline"
            fill="#171842"
            d="M0 210V139H27V107H50V175H69V135H86V91H95V71H102L105 30L108 71H115V91H124V161H135V126H160V185H180V144H202V112H240V210Z"
          />
          <use
            href="#skyline"
            fill="url(#windows)"
            style={{ mixBlendMode: "screen" }}
          />
          <path fill="#18163e" d="M0 194h240v20H0z" />
          <path
            stroke="#ffabe6"
            strokeWidth="2"
            d="M6 220h71m21 6h58m-8-9h54m-80 16h33m-135 0h42"
          />
        </>
      ) : (
        <>
          <path fill="#348eb3" d="M0 150L80 87L120 128L171 55L240 142V200H0Z" />
          <path
            fill="#d2fffb"
            d="M139 101L171 55L203 95L175 80L166 95L161 83Z"
          />
          <path fill="#185481" d="M0 92L112 174L240 111V195H0Z" />
          <path fill="#278994" d="M0 166H240V240H0Z" />
          <path
            stroke="#71ffdf"
            strokeWidth="2"
            d="M83 179h58m-36 9h47m-84 18h59m-32 11h69m-58 14h35"
          />
          <path
            fill="#102749"
            d="M0 114L32 175L51 130L69 192L95 199L0 211ZM240 107L207 180L189 151L165 203L130 210L240 222Z"
          />
        </>
      )}
    </svg>
  );
}

export function PhotoStack() {
  const [front, setFront] = useState(0);
  const drag = useRef(null);
  const swiped = useRef(false);
  const flip = () => setFront((current) => 1 - current);
  function move(event) {
    if (!event.isPrimary) return;
    const card = event.currentTarget;
    if (drag.current) {
      const dx = event.clientX - drag.current.x;
      card.style.setProperty("--drag", Math.max(-55, Math.min(55, dx)) + "px");
    } else if (event.pointerType === "mouse") {
      const rect = card.getBoundingClientRect();
      card.style.setProperty(
        "--tilt",
        ((event.clientX - rect.left) / rect.width - 0.5) * 12 + "deg",
      );
      card.style.setProperty(
        "--lift",
        (0.5 - (event.clientY - rect.top) / rect.height) * 10 + "deg",
      );
    }
  }
  function reset(event) {
    drag.current = null;
    for (const key of ["--tilt", "--lift", "--drag"])
      event.currentTarget.style.removeProperty(key);
  }
  return (
    <button
      type="button"
      className="photos"
      aria-live="polite"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        swiped.current = false;
        drag.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={(event) => {
        if (!drag.current || !event.isPrimary) return;
        const dx = Math.abs(event.clientX - drag.current.x);
        if (dx > 36 && dx > Math.abs(event.clientY - drag.current.y)) {
          swiped.current = true;
          flip();
        }
        reset(event);
      }}
      onClick={(event) => {
        if (!swiped.current || event.detail === 0) flip();
      }}
    >
      <span className="sr-only">Show next photo. Currently showing</span>
      {[0, 1].map((i) => (
        <span
          key={i}
          aria-hidden={front !== i}
          className={front === i ? "snapshot front" : "snapshot back"}
        >
          {photos[i] ? (
            <img
              src={photos[i]}
              alt={i ? "Travel photo" : "Vidhi Ajbani"}
              loading="lazy"
              draggable={false}
            />
          ) : (
            <Postcard city={!i} />
          )}
          <span>
            {i ? "Away" : "NYC"} <span>0{i + 1} / 02</span>
          </span>
        </span>
      ))}
      <span className="swap" aria-hidden="true">
        <Arrow direction="replay" />
      </span>
    </button>
  );
}

const sections = [["home", "Home"], ...stations];
export function SectionGuide({ ride, visited, setVisited }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      const active = targets.findLastIndex(
        (el) => el.getBoundingClientRect().top <= innerHeight * 0.45,
      );
      setCurrent(Math.max(0, active));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!current) return;
    const id = sections[current][0];
    // Don't stamp intermediate stops when a navigation link scrolls past them.
    const timer = setTimeout(() => {
      setVisited((stops) => (stops.includes(id) ? stops : [...stops, id]));
    }, 450);
    return () => clearTimeout(timer);
  }, [current, setVisited]);
  return (
    <nav className="guide" aria-label="Jump to section" hidden={current === 0}>
      {sections.map(([id, label, color], i) => (
        <a
          key={id}
          href={"#" + id}
          style={{ "--station": color }}
          data-stamped={visited.includes(id)}
          aria-label={label}
          aria-current={current === i ? "location" : undefined}
        >
          <span>{label}</span>
        </a>
      ))}
      <RideButton {...ride} compact />
    </nav>
  );
}
