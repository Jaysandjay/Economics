import { useState } from "react";
import { Link } from "react-router";

export default function ExpandableCard({ title, description, links, moduleNumber }) {
  const [open, setOpen] = useState(false);
  const lessonCount = Object.keys(links).length;

  return (
    <div className="module-card">
      <div className="module-card__header">
        <p className="module-card__number">Module {moduleNumber}</p>
        <p className="module-card__title">{title.replace(/^Module \d+: /, "")}</p>
        {description && (
          <p className="module-card__desc">{description}</p>
        )}
      </div>

      <button
        className="module-card__toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{open ? `Hide lessons` : `${lessonCount} lessons`}</span>
        <svg
          className={`chevron${open ? " open" : ""}`}
          xmlns="http://www.w3.org/2000/svg"
          width="14" height="14"
          viewBox="0 0 24 24"
          fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div className={`module-card__lessons${open ? " open" : ""}`}>
        <div className="module-card__lessons-inner">
          <div className="lessons-list">
            {Object.entries(links).map(([label, path], index) => (
              <Link key={label} to={path} className="lesson-link">
                <span className="lesson-link__num">{index + 1}</span>
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
