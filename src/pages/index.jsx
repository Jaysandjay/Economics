import ExpandableCard from "../components/ExpandableCard"
import data from "../cardData"

export default function Dashboard() {
  return (
    <div>
      <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.25rem" }}>
        Course Modules
      </h2>
      <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: 0 }}>
        {data.length} modules · Select a module to view its lessons
      </p>
      <div className="modules-grid">
        {data.map((d, i) => (
          <ExpandableCard
            key={d.title}
            title={d.title}
            description={d.description}
            links={d.links}
            moduleNumber={i + 1}
          />
        ))}
      </div>
    </div>
  )
}
