import { RidePass, RideButton } from "./RidePass";
import { Arrow } from "./Arrow";
import { contactEndpoint } from "./contact.js";
import { PhotoStack, SectionGuide } from "./Extras";
import { useEffect, useState, useRef } from "react";
import {
  about,
  projects,
  publication,
  jobs,
  skills,
  milestones,
} from "./portfolio";
import { useScrollEffects } from "./useScrollEffects";

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "2-digit",
  minute: "2-digit",
});
function NewYorkTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <time dateTime={now.toISOString()}>{localTime.format(now)}</time>;
}

function Heading({ children }) {
  return (
    <h2 className="section-heading">
      <span>{children}</span>
    </h2>
  );
}
function Hero({ ride }) {
  return (
    <header
      id="home"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const el = event.currentTarget;
        const box = el.getBoundingClientRect();
        el.style.setProperty(
          "--mx",
          (event.clientX - box.left) / box.width - 0.5,
        );
        el.style.setProperty(
          "--my",
          (event.clientY - box.top) / box.height - 0.5,
        );
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--mx");
        event.currentTarget.style.removeProperty("--my");
      }}
    >
      <div className="mesh" aria-hidden="true">
        <img
          src="mesh.webp"
          width="1800"
          height="1800"
          alt=""
          fetchPriority="high"
        />
      </div>
      <a className="logo" href="#home" aria-label="Vidhi Ajbani home">
        <img src="favicon.svg" alt="VA" width="64" height="48" />
      </a>
      <a className="cta" href="#contact">
        Contact <Arrow />
      </a>
      <nav aria-label="Main">
        <a href="#about">About Me</a>
        <a href="#experience">Experience</a>
        <a href="#work">Work</a>
        <a
          href="Vidhi_Ajbani_Resume.pdf"
          target="_blank"
          rel="noopener"
          aria-label="Résumé (PDF, opens in a new tab)"
        >
          Résumé
        </a>
      </nav>
      <div className="social">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="mailto:vidhiajbani22@gmail.com"
          aria-label="Email Vidhi"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.linkedin.com/in/vidhi-ajbani-5858b1200/"
          aria-label="LinkedIn"
        >
          <span className="brand-icon linkedin" aria-hidden="true" />
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/VidhiAjbani"
          aria-label="GitHub"
        >
          <span className="brand-icon github" aria-hidden="true" />
        </a>
      </div>
      <div className="intro">
        <div className="location">
          NEW YORK, NY <NewYorkTime />
        </div>
        <h1>
          <span>Vidhi</span> <span>Ajbani</span>
        </h1>
        <div className="role">AI Engineer</div>
        <RideButton {...ride} />
      </div>
      <a className="stack" href="#skills">
        <span className="sr-only">See technical skills</span>
        <i>Py</i>
        <i>TS</i>
        <i>⚛</i>
        <i>SQL</i>
        <i>Git</i>
        <i>+</i>
      </a>
    </header>
  );
}
import { additionalArtwork } from "./ProjectArt";
const artwork = {
  ...additionalArtwork,
  transit: (
    <div className="visual transit" aria-hidden="true">
      <svg viewBox="0 0 480 260" fill="none" strokeWidth="8">
        <path
          stroke="#9694ff"
          className="route"
          pathLength="100"
          d="M-10 45H94Q114 45 131 62L285 216Q300 231 321 231H490"
        />
        <path
          stroke="#27f6ca"
          className="route"
          pathLength="100"
          d="M-10 207H122Q142 207 160 189L280 69Q296 53 316 53H490"
        />
        <path
          stroke="#46aaff"
          className="route"
          pathLength="100"
          d="M86 270V164Q86 144 106 144H325Q345 144 360 129L490 -1"
        />
        <g stroke="#092533" strokeWidth="4" fill="white">
          <circle cx="86" cy="207" r="9" />
          <circle cx="220" cy="129" r="11" />
          <circle cx="150" cy="144" r="8" />
          <circle cx="360" cy="129" r="9" />
          <circle cx="436" cy="53" r="10" />
          <circle cx="333" cy="231" r="8" />
          <circle cx="60" cy="45" r="8" />
        </g>
      </svg>
      <b>400+ routes</b>
    </div>
  ),
  med: (
    <div className="visual med" aria-hidden="true">
      <svg viewBox="0 0 480 260" fill="none" strokeWidth="3">
        <path stroke="#508492" d="M0 132H480M240 0V260" strokeDasharray="3 7" />
        <path stroke="#b4a1ff" d="M0 160Q100 55 163 140T300 130T490 130" />
        <path
          stroke="#18ffe3"
          strokeLinejoin="round"
          d="M0 132H130L150 110 165 154 180 132H207L226 46 246 210 266 112 282 132H350L372 105 390 132H480"
        />
        <circle cx="226" cy="46" r="6" fill="white" />
      </svg>
      <b>5+ models</b>
    </div>
  ),
};
const portfolioItems = [...projects, publication];

function ProjectDetails({ project: initial }) {
  const [project, setProject] = useState(initial);
  const touch = useRef(null);
  const position = portfolioItems.indexOf(project);
  function browse(step) {
    const count = portfolioItems.length;
    setProject(portfolioItems[(position + step + count) % count]);
    dialog.current.querySelector(".project-body").scrollTop = 0;
  }
  const dialog = useRef(null);
  const label = initial.id + "-title";
  return (
    <>
      <button
        type="button"
        className="project-open"
        aria-haspopup="dialog"
        aria-label={`View details for ${initial.title}`}
        onClick={() => {
          dialog.current.showModal();
          dialog.current.querySelector(".project-body").scrollTop = 0;
        }}
      >
        View details{" "}
        <span aria-hidden="true">
          <Arrow />
        </span>
      </button>
      <dialog
        ref={dialog}
        className="project-modal"
        onClose={() => setProject(initial)}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
            return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            browse(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        aria-labelledby={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <div className="project-panel">
          <div className="project-bar">
            <small>{project.period}</small>
            <div className="browse-projects">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => browse(-1)}
              >
                <svg
                  aria-hidden="true"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 12H4m7-7-7 7 7 7" />
                </svg>
              </button>
              <span>
                {position + 1} / {portfolioItems.length}
              </span>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => browse(1)}
              >
                <svg
                  aria-hidden="true"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
              </button>
            </div>
            <button
              type="button"
              className="project-close"
              aria-label="Close project"
              onClick={() => dialog.current.close()}
            >
              ×
            </button>
          </div>
          <div
            className="project-body"
            onTouchStart={(event) => {
              touch.current =
                event.touches.length === 1 ? event.touches[0] : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(event) => {
              const start = touch.current;
              touch.current = null;
              if (!start || event.touches.length) return;
              const end = event.changedTouches[0];
              const dx = end.clientX - start.clientX;
              if (
                Math.abs(dx) > 65 &&
                Math.abs(dx) > 2 * Math.abs(end.clientY - start.clientY)
              )
                browse(dx < 0 ? 1 : -1);
            }}
            tabIndex={0}
            role="region"
            aria-label="Project information"
          >
            <div className="project-intro">
              <div>
                <h2 id={label} aria-live="polite">
                  {project.title}
                </h2>
                <p>{project.summary}</p>
              </div>
              {artwork[project.id]}
            </div>
            <h3>Technology &amp; methods</h3>
            <ul className="tech-tags">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <h3>How it works</h3>
            <p>{project.details}</p>
            <ol className="project-flow">
              {project.flow.map(([step, text], index) => (
                <li key={step}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <strong>{step}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            {project.sections.map(([heading, text]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            ))}
            {project.url && (
              <a
                className="download"
                target="_blank"
                rel="noopener noreferrer"
                href={project.url}
              >
                {project.linkLabel} <Arrow />
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
function Projects() {
  return (
    <section id="work">
      <Heading>Projects</Heading>
      <div className="projects">
        {portfolioItems.map((project) => (
          <article key={project.id} id={project.id}>
            {artwork[project.id]}
            <small>{project.period}</small>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <ProjectDetails project={project} />
            {project.id === publication.id && (
              <a
                className="paper-link"
                target="_blank"
                rel="noopener noreferrer"
                href={publication.url}
              >
                Read paper <Arrow />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
function Experience() {
  const [active, setActive] = useState(jobs[0].id);
  const list = useRef(null);
  useEffect(() => {
    const roles = Array.from(list.current.children);
    function updateRole() {
      const current = roles.findLast(
        (role) => role.getBoundingClientRect().top <= window.innerHeight * 0.35,
      );
      setActive(current?.id ?? jobs[0].id);
    }
    updateRole();
    window.addEventListener("scroll", updateRole, { passive: true });
    window.addEventListener("resize", updateRole);
    return () => {
      window.removeEventListener("scroll", updateRole);
      window.removeEventListener("resize", updateRole);
    };
  }, []);

  return (
    <section id="experience">
      <div className="career-index">
        <Heading>Experience</Heading>
        <nav className="role-jumps" aria-label="Jump to a role">
          {jobs.map((job, i) => (
            <a
              key={job.id}
              href={`#${job.id}`}
              aria-current={active === job.id ? "location" : undefined}
            >
              <span className="role-index">0{i + 1}</span>
              <span className="role-label">{job.title}</span>
              <span className="short-role">
                {job.shortTitle}
                <span className="sr-only"> — {job.title}</span>
              </span>
            </a>
          ))}
        </nav>
      </div>
      <div className="list" ref={list}>
        {jobs.map((job) => (
          <article
            key={job.title}
            id={job.id}
            className={active === job.id ? "active-role" : undefined}
          >
            {job.period && <small>{job.period}</small>}
            <h3>{job.title}</h3>
            {job.company && <strong>{job.company}</strong>}
            {job.location && (
              <span className="job-location"> · {job.location}</span>
            )}
            {job.description && <p>{job.description}</p>}
            {job.highlights?.length > 0 && (
              <ul className="job-highlights">
                {job.highlights.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
            {job.technologies.length > 0 && (
              <>
                <h4>{job.stackLabel}</h4>
                <ul className="tech-tags" aria-label={job.stackLabel}>
                  {job.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
function About() {
  const [index, setIndex] = useState(0);
  const { stops } = about;
  const stop = stops[index];
  return (
    <section id="about">
      <div className="about-art">
        <Heading>About Me</Heading>
        <PhotoStack />
      </div>
      <div>
        <h3>
          Hey, I’m <em>Vidhi!</em>
        </h3>
        <p>{about.intro}</p>
        <div className="journey">
          <div className="route-title">
            <b>V</b> The local line{" "}
            <span>
              0{index + 1} / 0{stops.length}
            </span>
          </div>
          <div className="stops" role="group" aria-label="Get to know Vidhi">
            {stops.map(({ place }, i) => (
              <button
                key={place}
                type="button"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                {place}
              </button>
            ))}
          </div>
          <div
            key={stop.place}
            className="stop-info"
            aria-live="polite"
            aria-atomic="true"
          >
            <strong>{stop.title}</strong>
            <p>
              {stop.detail}
              {stop.invitation && (
                <>
                  {" "}
                  <a href="#contact">
                    <u>{stop.invitation}</u>
                  </a>
                </>
              )}
            </p>
          </div>
          <button
            className="next-stop"
            type="button"
            onClick={() => setIndex((index + 1) % stops.length)}
          >
            {index === stops.length - 1 ? (
              <>
                Ride again <Arrow direction="replay" />
              </>
            ) : (
              <>
                Next stop <Arrow direction="right" />
              </>
            )}
          </button>
        </div>
        <a className="download" href="Vidhi_Ajbani_Resume.pdf" download>
          Download résumé <Arrow direction="down" />
        </a>
      </div>
    </section>
  );
}

function Coursework({ courses }) {
  return (
    <div className="coursework">
      <h4>Coursework</h4>
      <ul className="tech-tags">
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </div>
  );
}

function Education() {
  return (
    <section id="education" className="background-section">
      <Heading>Education</Heading>
      <div className="milestones">
        <article>
          <small>May 2026 · GPA 3.59 / 4.00</small>
          <h3>New York University</h3>
          <p>M.S. in Computer Engineering</p>
          <Coursework
            courses={[
              "Machine Learning",
              "Deep Learning",
              "MLOps",
              "ML for Cybersecurity",
              "Computing Systems Architecture",
              "Data Visualization",
            ]}
          />
        </article>
        <article>
          <small>May 2024 · GPA 3.40 / 4.00</small>
          <h3>Vellore Institute of Technology</h3>
          <p>B.Tech. in Computer Science &amp; Engineering (AI)</p>
          <Coursework
            courses={[
              "AI",
              "Machine Learning",
              "Data Analytics",
              "Database Management",
              "Web Development",
              "App Development",
              "Management",
            ]}
          />
        </article>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section id="leadership" className="background-section">
      <Heading>Leadership &amp; Awards</Heading>
      {milestones.map(({ category, entries }) => (
        <div className="milestone-group" key={category}>
          <h3>{category}</h3>
          <div className="milestones">
            {entries.map(({ name, role, description }) => (
              <article key={name}>
                <small>{role}</small>
                <h4>{name}</h4>
                {description && <p>{description}</p>}
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

const skillAliases = {
  Express: "Express.js",
  "Natural language processing": "NLP",
  ChatGPT: "LLM applications",
};

function skillExamples(skill) {
  return [...projects, publication, ...jobs].filter((entry) =>
    entry.technologies.some((tech) => (skillAliases[tech] ?? tech) === skill),
  );
}

function Skills() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="skills">
      <div className="skills-heading">
        <Heading>Skills</Heading>
        <small>
          Tap a skill marked <Arrow /> to see where I used it.
        </small>
      </div>
      <div className="tools">
        {skills.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d={group.icon} />
              </svg>
              {group.title}
            </h3>
            <ul role="list">
              {group.items.map((item) => (
                <li key={item}>
                  {skillExamples(item).length ? (
                    <button
                      type="button"
                      className="skill-link"
                      aria-expanded={selected === item}
                      onClick={() =>
                        setSelected(selected === item ? null : item)
                      }
                    >
                      {item}{" "}
                      <span aria-hidden="true">
                        <Arrow />
                      </span>
                    </button>
                  ) : (
                    item
                  )}
                </li>
              ))}
            </ul>
            {group.items.includes(selected) && (
              <div className="skill-examples" key={selected} aria-live="polite">
                <strong>{selected} in action</strong>
                {skillExamples(selected).map((entry) => (
                  <a href={`#${entry.id}`} key={entry.id}>
                    <span>
                      {entry.company ? entry.company + " · " : ""}
                      {entry.title}
                    </span>
                    <span aria-hidden="true">
                      <Arrow direction="right" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
function CopyEmail() {
  const [status, setStatus] = useState("Copy email");
  useEffect(() => {
    if (status === "Copy email") return;
    const timer = setTimeout(() => setStatus("Copy email"), 2400);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <button
      type="button"
      className="copy-email"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText("vidhiajbani22@gmail.com");
          setStatus("Copied!");
        } catch {
          setStatus("Select the email to copy");
        }
      }}
    >
      {status}
    </button>
  );
}
const inbox = "vidhiajbani22@gmail.com";
const endpoint = contactEndpoint(import.meta.env.VITE_FORMSPREE_FORM_ID);
function Contact() {
  const [status, setStatus] = useState("idle");
  const [draft, setDraft] = useState("");
  const request = useRef(null);
  const pending = status === "sending" || status === "slow";

  function readMessage(form) {
    const fields = new URLSearchParams(new FormData(form));
    const body =
      fields.get("message") +
      "\n\n" +
      fields.get("name") +
      " <" +
      fields.get("email") +
      ">";
    return { fields, body };
  }

  function openGmail(event) {
    const form = event.currentTarget.form;
    if (pending || !form.reportValidity()) return;
    const { fields, body } = readMessage(form);
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: inbox,
      su: fields.get("subject"),
      body,
    });
    window.open(
      "https://mail.google.com/mail/?" + params,
      "_blank",
      "noopener,noreferrer",
    );
    setStatus("draft");
  }

  async function sendMessage(event) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const { fields, body } = readMessage(form);
    setDraft(
      "mailto:" +
        inbox +
        "?subject=" +
        encodeURIComponent(fields.get("subject")) +
        "&body=" +
        encodeURIComponent(body),
    );
    setStatus("sending");
    const controller = new AbortController();
    request.current = controller;
    const delayNotice = setTimeout(() => setStatus("slow"), 8000);
    const timer = setTimeout(() => controller.abort(), 60000);
    try {
      fields.set("subject", fields.get("subject").trim());
      const response = await fetch(endpoint, {
        redirect: "error",
        method: "POST",
        headers: { Accept: "application/json" },
        body: fields,
        signal: controller.signal,
      });
      if (response.status >= 500) {
        setStatus("unavailable");
        return;
      }
      const data = await response.json();
      if (/activat|confirm your email/i.test(data?.message || "")) {
        setStatus("activation");
      } else if (response.ok && data?.ok === true) {
        form.reset();
        setDraft("");
        setStatus("accepted");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("unknown");
    } finally {
      clearTimeout(delayNotice);
      clearTimeout(timer);
      request.current = null;
    }
  }

  return (
    <section id="contact">
      <div>
        <Heading>Contact</Heading>
        <p>
          Have a role, project or research question in mind? I’d love to hear
          from you.
        </p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="mailto:vidhiajbani22@gmail.com"
        >
          vidhiajbani22@gmail.com
        </a>{" "}
        <CopyEmail />
        <div className="links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.linkedin.com/in/vidhi-ajbani-5858b1200/"
          >
            LinkedIn <Arrow />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/VidhiAjbani"
          >
            GitHub <Arrow />
          </a>
        </div>
      </div>
      <form
        method="post"
        onSubmit={sendMessage}
        onInput={() => {
          if (!pending) setStatus("idle");
        }}
      >
        <input
          type="text"
          name="_gotcha"
          hidden
          tabIndex="-1"
          autoComplete="off"
        />
        <label>
          Name
          <input
            readOnly={pending}
            name="name"
            autoComplete="name"
            required
            maxLength="100"
          />
        </label>
        <label>
          Email
          <input
            readOnly={pending}
            type="email"
            name="email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          Subject
          <input readOnly={pending} name="subject" required maxLength="150" />
        </label>
        <label>
          Message
          <textarea
            readOnly={pending}
            name="message"
            rows="5"
            required
            maxLength="5000"
          ></textarea>
        </label>
        <div className="send-actions">
          <button type="submit" disabled={pending} aria-busy={pending}>
            {pending ? (
              "Sending…"
            ) : (
              <>
                Send message <Arrow />
              </>
            )}
          </button>
          <button
            type="button"
            className="gmail-draft"
            disabled={pending}
            onClick={openGmail}
          >
            Open in Gmail <Arrow />
          </button>
        </div>
        <div className="delivery" role="status" aria-live="polite">
          {status === "idle" && (
            <small>Send via Formspree or open a draft to send yourself.</small>
          )}
          {status === "sending" && (
            <p>Sending your message. Please keep this page open.</p>
          )}
          {status === "slow" && (
            <p>
              Still waiting for confirmation. This can take up to a minute.
              Stopping now keeps your text but will not recall a message already
              sent.{" "}
              <button
                type="button"
                className="stop-waiting"
                onClick={() => request.current?.abort()}
              >
                Stop waiting
              </button>
            </p>
          )}
          {status === "draft" && (
            <p>
              Press Send in Gmail to finish. If the draft didn’t open, email{" "}
              {inbox} directly.
            </p>
          )}
          {status === "accepted" && (
            <p>Thanks! Formspree accepted your message for delivery.</p>
          )}
          {["activation", "unknown", "failed", "unavailable"].includes(
            status,
          ) && (
            <p>
              {status === "activation"
                ? "This form still needs activation."
                : status === "unavailable"
                  ? "The email service returned a server error. Delivery is unconfirmed."
                  : status === "unknown"
                    ? "Delivery could not be confirmed. Your message may still arrive."
                    : "The form service declined this message."}{" "}
              Your text is still here. Use Open in Gmail or{" "}
              <a target="_blank" rel="noopener noreferrer" href={draft}>
                open it in your email app
              </a>
              .
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
export default function App() {
  useScrollEffects();
  const dialog = useRef(null);
  const [visited, setVisited] = useState([]);
  const ride = {
    count: visited.length,
    onClick: () => dialog.current.showModal(),
  };

  return (
    <>
      <a className="skip" href="#about">
        Skip to main content
      </a>
      <SectionGuide ride={ride} visited={visited} setVisited={setVisited} />
      <Hero ride={ride} />
      <RidePass dialog={dialog} visited={visited} />
      <main>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Leadership />
        <Contact />
        <footer>
          © 2026 Vidhi Ajbani <RideButton {...ride} />
          <a href="#home">
            Back to top <Arrow direction="up" />
          </a>
        </footer>
      </main>
    </>
  );
}
