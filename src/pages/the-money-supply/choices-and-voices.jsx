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
    l => l.path === "/the-money-supply/choices-and-voices"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function ChoicesAndVoices() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Choices and Voices</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Choices and Voices </h2>

      <p>
        As you've probably already discovered, economics is not a simple ‘science’ where you can simply study how the machine works and then you'll know how to fix the machine. Money and markets were made by people, not nature. So, the choices we make about money and markets will always be contested and debated. Some people will say “x is good” and others will say “x is bad” and it may be the case that x is, in fact, good for some people and bad for others. So, it will always be important to think beyond the limits of the average economics textbook or financial news site, to get as full an understanding of these things as possible.
      </p>

      <p>
        When it comes to inflation, there are the voices of the powerful, like Larry Summers (former US Treasury Secretary), telling us that the problem is working people earning too much money. In Canada, business lobby groups like the C.D. Howe Institute . tell us that for the overall health of the economy, poor people need to suffer the effects of a recession (easy to say when you won't be the one suffering!) But then there are economists with different perspectives—those like Tim Barker, and Joseph Stiglitz—who point out that purchasing power isn't actually driving the inflationary wave, or those like Doug Henwood and Lauren Melodia, or Hadas Their, who show us that, from the standpoint of average people, inflation itself might not be as bad as the pain governments will inflict with their ‘solution.'
      </p>

      <p>
        As an immediate measure, the government could intervene to set the prices of key commodities to prevent them from rising. For instance, it used to be more common for governments to control the cost of renting housing; there were laws ensuring that rent prices did not become too high. This could be done again to ensure that housing costs did not inflate in the ways they have recently, which have made the cost of living such a burden for many people. (However, the province of Ontario recently moved in the opposite direction, raising the maximum rent increases by more than double.)
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image10.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            In 2022, Ontario Premier Doug Ford raised the maximum allowable rent increase from 1.2% to 2.5%. In Toronto, the average rent for a one-bedroom apartment in 2022 was $2470 per month. Under the new regulation, that rent would become $2531 the following year, an increase of $61/month or $732 over a full year. This is an example of inflation that is clearly not linked to workers' wages.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Doug_Ford_at_campaign_rally_May_2022_(cropped).jpg">
              Robert T Bell,
            </a>
            <a href="https://creativecommons.org/licenses/by/2.0">
              CC BY 2.0,
            </a>
               via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

    
      <p>
        Thinking more long-term, disruptions caused by climate change or fossil fuel shortages are clearly going to continue to be a problem, unless we find ways to address climate change itself and/or build economic systems that are more sustainable and less vulnerable to these shocks. We will talk about this more in the second half of the course.
      </p>
    
      <p>
        How we address inflation depends on how we understand the problem and whose interests we want to prioritize. Controlling the price of food or housing would be good for average people but would cut into the profits of grocery conglomerates and landlords. Allowing the wider purchase of Russian oil and gas would mitigate the skyrocketing costs of fuel (thus lowering prices throughout the economy), but this act would have political consequences for the ongoing conflict in Ukraine.
      </p>
    
      <p>
        Many of the issues we have raised here will come back again and again in the coming weeks. The study of economics is not a simple ‘science’ where we crunch a few numbers and calculate the best thing for ‘the economy.’ It is a series of choices we make about what—and whom—we think is most important.
      </p>
    
      <p>
        Next week, we will look at the history of those choices in one of the most interesting lessons of the first half of the course, as we walk through the early history of capitalism!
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