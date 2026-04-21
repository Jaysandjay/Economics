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
    l => l.path === "/the-money-supply/inflation-in-the-2020s"
  );
 
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function IflationInThe2020s() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Inflation in the 2020s</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Inflation in the 2020s </h2>

      <p>
        Inflation does, indeed, affect us all. Many of you have probably already noticed the rising prices of basic goods, most notably groceries and gas. Still, when we hear stories about inflation, we tend to imagine that it is an inevitable economic force, as though Loblaws and Sobeys have no choice but to raise their prices. The fact that the big grocery corporations have made record profits during this period precisely by raising their prices is a reminder that inflation doesn’t leave us as powerless as it sometimes seems.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image9.png"
          style={{ width: "40%", height: "auto" }}
        />
        <figcaption>
            A Toronto Loblaws store in 2022 thanks its customers for their “kindness and trust,” perhaps aware that people were running low on trust in the grocery retailer that was raising prices while its owners made record profits.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-photo/toronto-ontario-canada-october-8-2022-2211584757">
              TRMCanada
            </a>
             via Shutterstock
          </span>
        </figcaption>
      </figure>

    
      <p>
        And yet, it is clear in the early 2020s that the response to this inflationary situation is going to be to use the interest rate to punish those in debt and drive down wages, rather than confronting large companies like Loblaws about the prices they set. This response will have devastating consequences for many people and their families. Increasing the interest rate might solve the inflation problem, but then again, it might not.
      </p>
    
      <p>
        In truth, this round of inflation had several causes. Underlying everything was the large amount of money that was already in circulation, as we’ve already discussed. This was always a powder keg waiting to explode. Unless the government was committed to using taxes to redistribute wealth from the very rich back to average people to help them pay these debts, it was only a matter of time before the debts became too heavy to bear. Even before the COVID pandemic hit, nearly half of the people in Canada were on the brink of bankruptcy from their debts. The raising of interest rates was an inevitability that would eventually set off this problem, with or without the pandemic.
      </p>
    
      <p>
        But the inflation itself—the rising prices throughout the economy—was not only a product of a large money supply. Many of the big news media—owned by wealthy corporations—have framed the problem as being about wages. They tell us that wages are too high and thus businesses have been forced to raise their prices to deal with higher labour costs.
      </p>
    
      <p>
        This claim does not hold up to critical scrutiny because wages have risen at a rate lower than inflation. Any strategy to tackle inflation that punishes workers by attacking their wages will not solve the inflation problem, even if it does help Jeff Bezos save money by paying his workers in the Amazon warehouse a bit less.
      </p>
    
      <p>
        Inflation in the 2020s was a consequence of multiple different factors all at once. The pandemic was, of course, the spark. Supply chains for a range of products became interrupted by shutdowns and also by the constant and continuing sicknesses after workers were forced back to work. These disruptions meant that many products became more expensive as they were harder to come by.
      </p>
    
      <p>
        These problems were exacerbated by specific issues in key industries:
      </p>

      <ul>
        
        <li>
          Housing costs have been skyrocketing in North American cities, in large part due to speculative purchasing of real estate, which reduces the total supply of available housing.
        </li>

        <li>
          Auto manufacturers experienced a major disruption to the supply of chips which put a damper on new car production.
        </li>

        <li>
          The supply of oil and gas took a major hit as a result of the conflict in Ukraine, since Russia was a major supplier and several North American and European countries thus refused to purchase Russian petroleum products. This shortage drove the price higher since oil and gas were in shorter supply.
        </li>

        <li>
          The effects of climate change—droughts, floods, unusual storms, extreme temperatures and precipitation—have begun to undermine our global food supply, raising prices of key staple foods.
        </li>

      </ul>
    
      <p>
        So, in these key areas, there were inflationary pressures that were unrelated to the usual problems. Given these specific causes of the inflationary wave, there are actually many different measures that could be taken to address the problem.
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