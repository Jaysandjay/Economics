import { useState } from "react";

export default function ExpandableCard({}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card" style={{ width: 380, borderRadius: 12, overflow: "hidden" }}>
      {/* Top content */}
      <div className="card-body">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div
            style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "#E6F1FB", display: "flex",
              alignItems: "center", justifyContent: "center",
              fontWeight: 500, fontSize: 14, color: "#0C447C",
            }}
          >
            JD
          </div>
          <div>
            <p className="mb-0 fw-medium">John Doe</p>
            <p className="mb-0 text-muted" style={{ fontSize: 12 }}>Product Designer</p>
          </div>
          <span className="badge ms-auto text-bg-success" style={{ fontWeight: 400 }}>Active</span>
        </div>
        <p className="text-muted mb-0" style={{ fontSize: 13 }}>
          Working on the new dashboard redesign and component library overhaul.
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
                {[
                  { label: "Department", value: "Design" },
                  { label: "Location", value: "Toronto, CA" },
                  { label: "Joined", value: "Mar 2022" },
                  { label: "Projects", value: "14 active" },
                ].map(({ label, value }) => (
                  <div className="col-6" key={label}>
                    <div className="bg-white border rounded p-2">
                      <p className="text-muted mb-0" style={{ fontSize: 11 }}>{label}</p>
                      <p className="mb-0 fw-medium" style={{ fontSize: 13 }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-outline-secondary btn-sm flex-fill" style={{ fontSize: 12 }}>Message</button>
                <button className="btn btn-primary btn-sm flex-fill" style={{ fontSize: 12 }}>View Profile</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}