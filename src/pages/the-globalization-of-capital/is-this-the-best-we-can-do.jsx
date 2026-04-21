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
    l => l.path === "/the-globalization-of-capital/is-this-the-best-we-can-do"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function IsThisTheBestWeCanDo() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Is This the Best We Can Do?</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
  <h2>Is This the Best We Can Do? </h2>
  
  <p>You should be able to see, by this point, that the government is a central component of the capitalist system. Governments, once captured by the capitalist class, are the institutions that create the rules that capitalism depends on. Governments enforce those rules using their police and judicial systems. Governments will flex whatever power they have to expand the scope of those rules, as when the British Empire came to this land to conquer and impose that system here.</p> 
  
  <p>People who do not truly understand economics will often suggest that there is a struggle between &ldquo;the free market&rdquo; and &ldquo;big government&rdquo; but this is patently incorrect. It is the <em>type</em> of government that matters more than its size: is the government going to help capitalism or undermine it? The United States has a massive government, with <a href="https://www.aljazeera.com/news/2021/9/10/infographic-us-military-presence-around-the-world-interactive">the largest military</a> in human history, and it uses that government to support capitalism. Cuba is a very small country, and its government is a fraction of the size of the United States, but it uses that government to maintain a different kind of economic system.</p> 
  
  <p>And perhaps Cuba is a useful place for us to finish. This module has been pretty heavy, and I wouldn&apos;t blame you if you feel a bit overwhelmed. It might seem like I&apos;m telling you that no change is possible because capitalism will always stop it.</p>

        <figure>
        <img
          src="/src/assets/modules/module9/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Though it spends about ten times less than the United States on health care, Cuba provides a longer life expectancy (79 years) than the US (76 years) as of 2022. Dr. Ernesto Prieto works in an oncology lab in Havana, where Cuban medical researchers developed a vaccine for lung cancer. <a href="https://www.usatoday.com/story/news/world/2018/01/09/cuba-has-lung-cancer-vaccine-many-u-s-patients-cant-get-without-breaking-law/1019093001/">Many US citizens</a> wish they could access it, but the US trade embargo will not allow it.
    <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Ernesto_Prieto.jpg">Ciencia Objetiva</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>I think it is clear that the leaders of capitalism will always try to stop change from happening. Why would any ruling class willingly give up its luxury and power? But the leaders of capitalism have not always <em>succeeded</em> in blocking change from happening. We are going to spend the last two modules talking about this.</p>
  
  <p>Cuba is a perfect example of this. When Cuban rebels overthrew the US-backed <a href="https://en.wikipedia.org/wiki/Fulgencio_Batista">Batista dictatorship</a> in 1959, the United States almost immediately tried to invade the country and block the changes that were happening. But that invasion at the <a href="https://en.wikipedia.org/wiki/Bay_of_Pigs_Invasion">Bay of Pigs</a> failed, as did the hundreds of <a href="https://www.vox.com/2016/11/26/13752514/us-fidel-castro-assassination">attempts to murder</a> the leaders of the Cuban Revolution. The US and its allies have never stopped trying to undermine Cuba&apos;s decision to go a different way&mdash;kidnapping Cuban children in <a href="https://digitaltamiment.hosting.nyu.edu/s/bravo/item/1098">Operation Peter Pan</a> or trying to starve Cubans out by <a href="https://www.wola.org/2021/05/biden-inaction-aggravating-cuba-food-crisis/">blocking them from trade</a>&mdash;but most Cubans have continued to support a different economic program in spite of this adversity, and have built systems of health care and education that are better than many capitalist countries.</p>
  
  <p>We will look at the strengths and weaknesses of alternate economic systems like socialism in a future lesson, but it is enough for now to note that change <em>is</em> possible. Whether we want to see minor adjustments or major overhauls, we don&apos;t need to feel like there is no alternative to the current status quo. This is especially important given that the current economic course is leading us into a catastrophic collapse of this planet&apos;s capacity to sustain human life as we know it. In the next lesson, we will examine the economics of the climate crisis.</p> 
  

   

    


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
