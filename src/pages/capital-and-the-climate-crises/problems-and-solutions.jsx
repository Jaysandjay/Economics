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
    l => l.path === "/capital-and-the-climate-crises/problems-and-solutions"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function ProblemsAndSolutions() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Problems and Solutions</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 
  <h2>Problems and Solutions</h2>

  <p>Even in a city like Toronto where temperatures are moderate and we don&apos;t get hurricanes, we will be affected. We&apos;ve already experienced the toxic fumes from forest fires which now burn at a much higher rate than ever before. </p>

  
  <p>Meanwhile, Lake Ontario is already more than <a href="https://www.nrdc.org/stories/great-lakes-levels-are-rising-sign-things-come">2 full degrees</a> warmer than normal, causing sharp increases in precipitation and storm activity. Already we are seeing cycles of abnormally high and low water levels; consider how much of Toronto&apos;s new construction is happening along the lakeshore. Imagine what would happen if those lakefront condos were to face regular flooding from higher lake levels and greater storms? </p>
    


     <figure>
        <img
          src="/src/assets/modules/module10/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
            <figcaption>Yes, these waterfront condos that have become such a prominent part of the Toronto landscape are a very good example of the necessarily short-term thinking of capitalism. These buildings have gone up at an incredible pace because developers know they will sell them quickly, especially to investors who want to own the property without living in it. So many of the units sit empty, and with so many people trying to find places to live in the city, housing prices continue to rise because options are limited. As those prices rise, eventually the owners of these empty condos decide to cash in, selling for much more than they paid initially. This is the cycle that induces the boom in lakefront condo construction. It is all about immediate profits for a few key players. This behaviour does not consider the long-term consequences of creating small, cheaply-made condo units on land destined to be affected by climate-related problems. Thus, our city gets a new set of problems, instead of the safe, long-term, affordable housing that people actually need.
              <br/><span><a href="https://commons.wikimedia.org/wiki/File:Condos_at_harbourfront_(701193398).jpg">Lord of the Wings© from Toronto, Canada</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>

  <p>For one thing, it would be unsafe. People could be stranded in their buildings, it would be difficult to get essential items like food or bathroom supplies, water and sanitation systems would be damaged, and power would go out. Think what that will do to the property values of those condos that have sold for millions of dollars. Imagine paying a million dollars for a condo and then seeing its value drop to half that because of climate change. </p>
  


       <figure>
        <img
          src="/src/assets/modules/module10/image6.png"
          style={{ width: "20%", height: "auto" }}
        />
      <figcaption>I do not recommend this book by Bill Gates, wherein he offers a range of unsatisfying and superficial measures to combat climate change, all safety nestled within the overarching logic of capitalism. But it is nevertheless interesting to note that some members of the capitalist class do recognize the problems climate change will create for themselves and their class. It is often the extremely rich, like Gates, who are so comfortable in their wealth that they are free to ruminate about these long-term problems, as opposed to capitalists who are still in the process of accumulating their wealth and cannot interrupt that process to start caring about the environment. Still, we should probably be wary of billionaires who promise us solutions to climate change after they have spent their careers and used our labour to create that very problem.
        <br/><span><a href="https://commons.wikimedia.org/wiki/File:How_to_Avoid_a_Climate_Disaster_(Bill_Gates).png">Bill Gates</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

 
  <p>Hard to imagine that, I know, since none of us are millionaires! But it is a reminder that not even the rich are entirely safe from the effects of climate change. </p>
  
  <p>In the short term, the rich <em>will</em> find ways to insulate themselves from the worst effects. What will happen along the lakeshore is that, eventually, those fancy condos will become cheap, underserviced and not very safe housing for poor people, while rich people will move to places more comfortable and desirable. But the accumulating effects of all of these problems will wreak havoc with the basic functioning of the capitalist system. </p>
 
  <p>And, in that sense, even the richest of the rich have something to lose if the climate crisis is not addressed. So, I&apos;m sure if we check in with the wealthy and powerful in our society, we will find them taking urgent and serious steps to address the problem before it is too late, right? Right? </p>
   
  <p>Alas, no, that is not what we are seeing. Canadian leaders, for instance, talk big about climate change when the cameras are rolling. But in reality, Canada has <a href="https://www.cbc.ca/news/politics/climate-change-canada-emissions-1.6397776">failed to meet</a> every emissions target it has ever set. In fact, a few years ago, comedian Hasan Minhaj <a href="https://www.youtube.com/watch?v=38dqOdQFdRI">confronted</a> the Canadian Prime Minister with the hypocrisy of framing his government as &lsquo;green&rsquo; and then purchasing an environmentally disastrous oil and gas pipeline project. And it&apos;s not just Canada; <a href="https://earth.org/every-g20-country-is-failing-to-meet-paris-agreement-on-climate-change/">every country</a> that signed the 2015 Paris Agreement on climate change has failed to live up to its promises, and only one country (Gambia) put a plan in place that comes even close. </p>
   
  <p>It&apos;s the same old conundrum for the capitalist class. The smart ones all understand that climate change is going to harm their long-term ability to run the world and make profits, which is why you will find some billionaires like Bill Gates or capitalist magazines like <cite>Forbes</cite> talking a lot about climate change. But in practice, most corporations are not going to be willing to radically alter their processes&mdash;sacrificing immediate profits&mdash;for the vague idea of saving the planet. </p>
  
  <p>If you think back to Modules 4 and 5, we talked a lot about the contradiction in capitalism wherein capitalists must exploit labour to make profits, but when they exploit labour too much their workers can no longer purchase their products and the system collapses. Asking an individual capitalist to stop exploiting so much doesn&apos;t make sense if the other capitalists are all exploiting. But during the Keynesian era, governments passed laws that forced all capitalists to exploit a bit less, for the overall health of the system. </p>
  
  <p>In many ways, capitalism faces a similar situation with respect to the climate crisis. It is the relentless pursuit of profits that leads corporations to keep exploiting the environment in ways that undermine the whole biosphere and, by extension, the capitalist system. But asking an individual business to be more environmentally conscious won&apos;t make sense unless they are all forced to adjust at the same time. In Module 7, we discussed the challenges of forcing corporations to do anything, though we did leave room for the possibility that working people could be the source of change if they&mdash;if we&mdash;decide to take a stand. </p>
  

   
    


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
