import ExpandableCard from "../components/ExpandableCard"
import data from "../cardData"

export default function Dashboard(){

    return (
        <div className="d-flex flex-row flex-wrap justify-content-center">
           {data.map(d => (
            <ExpandableCard
            key={d.title}
            title={d.title}
            description={d.description}
            links={d.links}
            />
           ))}
        </div>
    )
}