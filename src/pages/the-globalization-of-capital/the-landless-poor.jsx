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
    l => l.path === "/the-globalization-of-capital/the-landless-poor"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheLandlessPoor() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Landless Poor</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>The Landless Poor</h2>

  <p>So, why haven&apos;t the leaders of capitalism given us a choice? Why do they push capitalism even upon people who do not want it? The answer is complicated, because in each particular moment there are different specific details at play. But two things seem to be at the core of it.</p> 
  
  <p>The first is that capitalism <em>needs</em> to be always expanding and finding new sources of profit, as we discussed in Modules 4 and 5. Capital has an insatiable appetite for profits; the game never ends, and new competitors are always entering the ring. The smart capitalist views every person as a potential value-producer and/or consumer. Anytime a group of people in some place say &ldquo;no, you can&apos;t do capitalism here, there will be no exploitation of our labour&rdquo; it is a loss of potential profits for capitalists.</p>
  
  <p>The second, related, concern is that if a group of people break away from capitalism and <em>enjoy</em> it, other people will try to break away too. This module has emphasized the fact that people had to be forced to accept capitalism in the first place. Smart capitalists&mdash;even Adam Smith&mdash;have always understood that this is a coercive system in many ways, and people would love to break free of it if they felt they could. Watching someone else break free of it can be an inspirational example.</p> 
  
  <p>In fact, this inspiration appeared repeatedly in the Twentieth Century, and it was at the heart of the Cold War itself. The US government used to call it &ldquo;domino theory&rdquo;&mdash;the idea that if one country became communist, others would fall into it like dominos. This fear is the reason they pulverized people in <a href="https://canadiandimension.com/articles/view/canada-needs-to-acknowledge-its-violent-history-in-korea">Korea</a> and <a href="https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/wars-effect-vietnamese-land-and-people">Vietnam</a> with so much death and destruction; they needed to send a message to people everywhere that there would be punishment for choosing a different path.</p> 
  
  <p>Their strategy had mixed results. The devastation they brought to those countries certainly scared people. But it also made people angry and strengthened their resolve to try to break free of capitalist domination. The Vietnamese resistance to US occupation, in particular, inspired people across Asia, Africa and Latin America to rise up in defiance.</p> 
  
  <p>It may seem like capitalism ultimately won, but I wonder what the world will look like in the 2050s? Perhaps the story is not yet finished.</p>
  
 
   <figure>
        <img
          src="/src/assets/modules/module9/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Capitalism wrenched people out of the countryside and into the cities, where they hoped to find work to survive. But the reality of most cities&mdash;especially in poorer countries&mdash;is that small wealthy districts are surrounded by massive, sprawling slums, like this one in Manila. Here we find the landless poor, people who have been structured out of options and will choose to be exploited by big companies like Nike because the only alternative is to go hungry. It is easy to see why so many people have opposed this system since it was created a few short centuries ago.
      <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Flooded_urban_poor_area_in_Manila_(4046572382).jpg">SuSanA Secretariat</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
 
  <p>For now, of course, we do still live in the 2020s. And as we look at the different case studies in this module, we see a consistent pattern in the globalization of capitalism. In every place, we see the creation and maintenance of a large section of society that is landless and poor. These are people who do not have access to land where they might grow food for themselves, and who do not have other sources of capital, and thus they must become wage labourers.</p> 

  <p>This doesn&apos;t make it into many business textbooks, but it is a basic and fundamental aspect of capitalism. It&apos;s not complicated. If people have access to land, then they don&apos;t need to go work for someone else; they can just grow food for themselves (as most people did, for most of human history). But if people do not have access to land, then they have to sell their labour on the market.</p> 
   
  <p>And if there are a lot of people in this situation, capitalists can force this working class to compete with one another for jobs. &ldquo;Don&apos;t complain about your job&rdquo; says the capitalist, &ldquo;<a href="https://www.cbc.ca/news/canada/edmonton/edmonton-workers-told-to-be-thankful-for-jobs-via-whiteboard-message-1.3656047">be thankful for it</a>, because we could easily replace you.&rdquo; As long as there are a lot of desperate people, the capitalist class has a lot of power, and can demand that we grovel in gratitude for their choice to exploit us.</p> 
  
  <p>The key to making this work, for the capitalist, is that the rest of us have to be desperate. This is why capitalism starts in rural areas. It begins by stripping most people of their access to land and forcing them to accept wage labour. Those waged jobs tend to happen in cities, which is why the capitalist era has seen the most dramatic urbanization in humanity&apos;s history. For tens of thousands of years, the vast majority of our species worked the land; now a majority <a href="https://ourworldindata.org/urbanization">live in cities</a> and do not produce their own food.</p>
  
  <p>From there, it&apos;s a lot easier for the capitalists; if people are dependent on the market for their survival, they&apos;ll be willing to do a lot of crappy jobs in order to pay the bills, because the alternative is worse. I didn&apos;t <em>want</em> to work as a minimum wage &ldquo;sandwich artist&rdquo; at Subway, but I didn&apos;t want to go hungry either. As <a href="https://toggl.com/blog/wp-content/uploads/2022/06/interviewer-why-do-you-want-this-job-me-ive-always-been-passionate-about-being-able-to-afford-food.jpg">this vintage meme</a> reminds us, the capitalist will often put us through demeaning interviews where we have to claim that we have some innate passion for cleaning toilets or frying potatoes when, in fact, we simply need a paycheque.</p>
  

     

    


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