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
    l => l.path === "/the-money-supply/punishing-debt"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function PunishingDebt() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Punishing Debt</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Punishing Debt </h2>

      <p>
        So, some twenty years of low interest rates have pumped a huge amount of money into the system, keeping us spending our way into debt. Now, faced with mild (so far) inflation, the central bank is ratcheting up interest rates, punishing people in debt and discouraging us from going further into debt. They draw you into debt and then punish you for it; you could be forgiven for feeling like a pawn in someone else's game.
      </p>

      <p>
        A secondary impact of raising interest rates is that a large number of smaller and medium-sized businesses will go bankrupt. Most small businesses rely on credit, and low interest rates make it possible to manage going into debt. But as interest rates go up, it will become harder and harder for small businesses to make their payments, and this will force many to fold. Canada has an especially high number of ‘zombie’ companies (companies which cannot meet their interest payments.) By 2022, this wave of bankruptcies had already started, and people who worked for these companies found themselves without a job, without income, and probably relying on debt to pay their bills.
      </p>

      <p>
        Medium and larger businesses are more likely to survive the interest rate hikes, but they will need to cut costs to stay afloat, and when businesses look to cut costs, that usually means firing people or freezing their salaries.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            These boarded-up shops in the UK in 2020 reflect the reality of the recession that is coming.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-photo/cheltenham-gloucestershire-uk-18-september-2020-1818180314">
              Donna Gibbs,
            </a>
              via Shutterstock
          </span>
        </figcaption>
      </figure>

      <p>
        The net effect is that a lot of people will lose their jobs and find themselves thrown onto the job market desperate for work in a context where their interest payments are getting steep. This situation, if you can believe it, is seen as a good thing from the standpoint of the central bank, because it will push wages down.
      </p>

      <p>
        We will talk about this in more detail later in the course, but the idea is simple: if there are more people desperate for work, it weakens the bargaining power of workers to demand better wages. Thus, a large pool of unemployed people will push wages down across the economy.
      </p>

      <p>
        Ok, this all sounds bad, but isn't inflation itself also bad? Doesn't it mean that the cost of living for working people goes up?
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