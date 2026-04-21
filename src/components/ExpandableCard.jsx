import { useState } from "react";
import { Link } from "react-router";

export default function ExpandableCard({title, description, links}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card" style={{ width: 400, borderRadius: 12, overflow: "hidden", margin: 8 }}>
      {/* Top content */}
      <div className="card-body">
        <div className="d-flex align-items-center gap-2 mb-2">

          <div>
            <p className="mb-0 fw-medium">{title}</p>
          </div>

        </div>
        <p className="text-muted mb-0" style={{ fontSize: 13 }}>
          {description}
        </p>
      </div>

      {/* Expandable bottom */}
      <div className="border-top">
        <button
          className="btn w-100 d-flex align-items-center justify-content-between px-3 py-2"
          onClick={() => setOpen(!open)}
          style={{ borderRadius: 0, fontSize: 13 }}
        >
          <span>{open ? "Hide details" : "View details"}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14" height="14"
            viewBox="0 0 24 24"
            fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.25s ease",
            }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateRows: open ? "1fr" : "0fr",
            transition: "grid-template-rows 0.3s ease",
          }}
        >
          <div style={{ overflow: "hidden" }}>
            <div className="p-3 border-top bg-light">
              <div className="row g-2 mb-2">
                {Object.entries(links).map(([label, path], index) => (
                  <div className="col-6" key={label}>
                      <Link to={path} style={{ all: "unset", cursor: "pointer" }}>
                        <div className="bg-white border rounded p-2">
                          <p className="mb-0 fw-medium" style={{ fontSize: 10 }}>{index +1}: {label}</p>
                        </div>
                      </Link>
                    </div>
                ))}
              </div>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}