import { Link } from "react-router";
import data from "../../cardData";

function getLessonNav() {
  const all = data.flatMap(m =>
    Object.entries(m.links).map(([label, path]) => ({
      label,
      path,
      moduleTitle: m.title
    }))
  );

  const idx = all.findIndex(
    l => l.path === "/a-brief-history-of-the-economy-part-1/capitalism-early-returns"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CapitalismEarlyReturns() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Capitalism's Early Returns</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Capitalism's Early Returns </h2>

      <p>
        Reflecting on the first half of the Twentieth Century, the report card on capitalism is not terribly impressive. First, there was a cataclysmic war in which poor people died against their will in a squabble between factions of the rich over who should have access to that wealth. Next, the system collapsed into a depression in which businesses went bankrupt and people became destitute, homeless and without hope. Then, out of the horror of the depression, arose a hyper-violent form of capitalism called fascism, which orchestrated some of the worst horrors of modern history and necessitated a second, and even larger, world war.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image16.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            For many who survived fascist violence during World War Two, the primary aim was to build a better society so that these horrors could be prevented from ever happening again. For some, this meant socialism. But the western capitalist powers would not allow it; when Winston Churchill's British forces arrived in Greece to fight the Nazis, they discovered that the Nazis had already been kicked out by local Greek communists. Greek people were ready to try a new path forward, but Churchill would not allow it, opening fire in the streets of Athens against the very Greeks who had just defeated the Nazis, and launching a six-year civil war to ensure that Greece remained capitalist.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:5th_Scottish_Parachute_Battalion_Athens_1944.jpg">
               Powell-Davies (Lt), No 2 Army Film & Photographic Unit., 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

    
      <p>
        You could be forgiven for thinking, at that point, that capitalism was not the way forward. In fact, at the end of the Second World War, there was another huge wave of interest and commitment to socialism and communism which, again, was largely crushed by force.
      </p>

      <p>
        But a strange thing happened next. Faced with so much discontent, the architects of capitalism knew they needed to find a solution to their crisis that would satisfy a larger number of people. And so, they came up with a new approach to capitalism that would better serve the working classes. As you will see next week, this new version of capitalism would create a ‘Golden Age’ that lasted for nearly 30 years and seemed to suggest that it was possible to solve capitalism's deep-rooted problems.
      </p>


      <div className="lesson-nav">
        {nav.prev && (
          <Link to={nav.prev.path} className="btn-lesson btn-lesson--outline">
            ← {nav.prev.label}
          </Link>
        )}

        {nav.next && (
          <Link to={nav.next.path} className="btn-lesson">
            {nav.next.label} →
          </Link>
        )}
      </div>

    </div>
  );
}