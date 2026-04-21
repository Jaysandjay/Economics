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
    l => l.path === "/a-guided-tour-of-the-stock-market/corporations-and-production"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CorporationsAndProduction() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Corporations and Production</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Corporations and Production</h2>

    <p>As we have wandered through the streets and alleys of the financial markets in this module, we have seen some bizarre and wondrous things&mdash;money being pulled out of hats and disappearing into thin air. And yet, despite all that appearance of magic, all of the wealth that is thrown around the stock exchanges is premised upon the real process of production wherein wealth is created. </p>
    
    <p>To return to the metaphor of sports betting&mdash;there may be an incredibly complex array of possible bets you can make about what will happen in a given match, but for any of it to have any value, someone has to go onto that court/field/pitch/ice and do something with a ball. There is no sports betting without Vladimir Guerrero Jr, Pascal Siakam, Naomi Osaka or Lionel Messi. In the same way, there is no Gamestop bubble without the writers, programmers and play-testers of video games. </p> 
    
    <p>All of those writers and programmers got a paycheque, which they used to survive. Maybe they took on mortgages and maybe those mortgages became tradeable &lsquo;mortgage-backed securities&rsquo; on Wall Street. Maybe some bank decided to create a futures contract so that people could bet on the future prices of the mortgage-backed securities. Maybe another bank offered &lsquo;credit-default swaps&rsquo; on those mortgage-backed securities, in case they went bust. Maybe commercial banks managed mutual funds that invested in the banks which were issuing those credit-default swaps. </p> 

      <figure>
        <img
          src="/src/assets/modules/module6/image13.png"
          style={{ width: "50%", height: "auto" }}
        />
            <figcaption>The financial world might seem very far away from this factory in India, but the reality is that all wealth still has to be created somewhere by workers. Focusing only on the world of finance gives us a very skewed picture of the economy; most people in the world work for wages, while only a privileged few play the financial markets using wealth created by those workers.
              <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Garment-factory.jpg">Thenetparadigm</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons

            
          </span>
        </figcaption>
      </figure>

    <p>And while a few people may have made money during the temporary bubble of Gamestop&rsquo;s stock, the company&rsquo;s profits just kept dwindling away and eventually had to shut down most of its retail stores. At that point maybe video game producers lost a key customer and had to lay off half of their writers and programmers. And now those writers and programmers can&rsquo;t pay their mortgages, and the whole magical financial house of cards falls apart, because the foundation was no longer solid. </p>
        
    <p>So, now that we have exhausted the surface froth of capitalist finance, it is time to get into the heart of the system, the realm of production. This is where all wealth is generated and to properly understand the system, we need to understand production. Next week, we will take a systematic look at the corporation, the most important contemporary form that capitalist business takes. It is corporations that issue stock&mdash;one of the most basic elements of the financial markets&mdash;but it is also corporations that produce nearly everything that is sold in the real economy. </p>
    

    
      <p>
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
