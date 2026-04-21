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
    l => l.path === "/the-corporation-in-society/at-the-point-of-production"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function AtThePointOfProduction() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>At the Point of Production</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>At the Point of Production</h2>

  <p>The prospects for corporate social responsibility can look pretty bleak. Consumers have little impact, governments have limited interest in changing corporate behaviour, and corporations themselves are hardwired to prevent any deviation from the imperative of generating profits.</p>
  
  <p>But I don&rsquo;t want to imply that nothing can possibly change. If there&rsquo;s one constant in history, it is that things are always changing. I will come back to this near the end of the course, but it is good to remember. Human history never &lsquo;ends;&rsquo; it is always in motion.</p>
  
  <p>So, let me leave you this week with an idea for where change might come to the corporate world as we know it. Think back to our history of capitalism when I described the circuit of capital (M-C-M+). Corporations start with money, which they use to purchase a bunch of commodities&mdash;raw materials, a factory, and people to work in it&mdash;and after changing those commodities into a new form, they sell them on the market for more money.</p>

  
      <figure>
        <img
          src="/src/assets/modules/module7/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
            <figcaption>Here is a graphic illustration of the circuit of capital we&rsquo;ve been talking about. As you can see, something crucial happens in the middle&mdash;using workers and materials&mdash;that transforms money into more money. This is the hidden abode of production!
              <br/>
              <span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Graphic_depiction_of_capitalism.png">Rcragun</a>, <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a>, via Wikimedia Commons</span>

        </figcaption>
      </figure>
  
  <p>Production, in economic terms, is that process of transforming raw materials, using human labour, into more valuable commodities. Lumber, glue, tools, a shed and four workers are brought together to produce tables. The capitalist used money to purchase those things and then, after they are made into something the capitalism can sell, they are taken to the market and sold for more than what it cost to produce them.</p>
  
  <p>As we have discussed, this process of production&mdash;and the exploitation inherent in it&mdash;is the key to making profits. If the capitalist bought the lumber and glue and then just sold it as lumber and glue, there would be no profit in that. The market price for lumber and glue will not have changed. What is crucial is that the capitalist brought in workers and had them transform the lumber and glue into tables. Tables can be sold for more than the lumber and glue.</p>
  
  <p>And as you know, the capitalist will need to pay the workers less than the amount of value they add to those raw materials. The workers might generate $100 in value for an hour&rsquo;s worth of table production, in which case the capitalist has to ensure that they earn less than $100 in wages per hour.</p>
  
  <p>All of a sudden, something interesting starts to appear here: the workers turn out to be extremely important. We&rsquo;ve discussed this already, but it is worth remembering again. You&rsquo;d never guess it, given the way that workers tend to be treated, but they hold the key to capitalist profits.</p>
  
  <p>With that in mind, let&rsquo;s conclude this lesson by acknowledging that if there is a vulnerable place in profit-generating machinery of the corporation, it must be the point of production. That place where workers generate profits is crucial for the capitalist, and it is dependent on the willingness of a group of working people to do what the capitalist wants, when they want it, how they want it, and for the wage they want to pay.</p> 
  
  <p>So, if we are serious about changing the way corporations behave, we have to return to the question of labour, unions, and strikes.</p>
  
  <p>We know the corporate world and its media representatives hate the words “union” and “strike.” As we've discussed, our society has long been trained to think these things are bad. Nearly every time a group of workers goes on strike, we hear repeatedly that they are &lsquo;greedy,&rsquo; &lsquo;selfish,&rsquo; &lsquo;entitled,&rsquo; and any number of other bad things.</p>
  
  <p>There is a kind of desperation to turn us against the idea of workers joining together and refusing to work until certain conditions are met. This suggests to me that the corporate elite are very concerned about the consequences of working people questioning their absolute control of the workplace&mdash;the point of production&mdash;from which all profits are generated.</p>
  
  <p>Maybe, then, we have stumbled upon one place where corporate behaviour could actually be impacted. And how convenient, since we are almost all located at one of these points of production! Every time you go to work, you are at the point of production, helping the owner of your labour generate profits. You may feel powerless, but as we discussed a few lessons ago, you might actually have much more economic power in that place than you realize.</p>
  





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