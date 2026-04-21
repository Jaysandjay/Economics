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
    l => l.path === "/alternatives-to-capitalism/theory-and-practice"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheoryAndPractice() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Theory and Practice</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>Theory and Practice</h2>

  <p>Again, I know many of you have heard or have thought that what might sound good about socialism in theory would never work in practice. This is a common reaction to socialism, but it is not rooted in any actual data or evidence. The assumption behind that claim is that people are inherently selfish and cruel, and so any system that asks people to be unselfish will fail because selfish people will take advantage of it. </p>
  
  <p>But here&apos;s the thing: I absolutely do understand why you might think this when you look around the capitalist world you live in, where everyone has to take on a significant amount of selfishness just to survive. We do! To deny this would be foolish. Every day we all make selfish decisions, to the point where it starts to get ingrained in many of us, and we just think &ldquo;ah well, it is what it is&rdquo; and go on with our day. So, I get why, from that perspective, it would seem like socialism couldn&apos;t possibly work. </p>
  
  <p>And yet, it is a completely false leap to imagine that this selfishness is an inherent human trait because the history of humanity shows us overwhelmingly living in economies based on <em>unselfish</em> behaviour. This has been by far the most common way humans have lived. We will look at this fact in much more detail in the final module. </p>
  
  <p>Many people have a hard time believing that humanity has been so characterized by unselfish behaviours , and I get it. Thinking about alternatives to capitalism is complicated, because most of us have spent our entire lives in capitalism. It is truly hard to picture an alternative and sometimes it feels like the chaos of changing to a new system would be worse than just gutting it out with the current one. &lsquo;Better the devil you know,&rsquo; as the saying goes. Even if a new system sounds like a better idea, it might feel surreal and impossible to imagine it happening. </p>
  
  <p>Thinking about dramatic change is made even harder by the fact that many of us have been told our entire lives that socialism is scary and bad and people get killed. There will always be another &lsquo;expert&rsquo; online or in our life who says &ldquo;I&apos;ve lived in socialism and it was awful! &rdquo; They may be telling the truth, they might be exaggerating somewhat, or they might be totally lying. It&apos;s hard to know, and that&apos;s why a lesson like this one is so important. After all, many people who live in capitalism find it to be pretty awful too. So, if we are going to have serious conversations about our economic system, we need to make informed decisions. </p>
  
  <p>This lesson has been about trying to cut through that noise a bit to see things differently. The best way to really wrap your head around the idea of socialism is to learn more about it&mdash;and not necessarily from some joker on YouTube called “communism_sucks” or something like that. It&apos;s better to learn about real people who fought for or lived in socialist societies. </p>
  

      <figure>
        <img
          src="/src/assets/modules/module11/image17.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>One of the most important communist organizations in US history was the Black Panther Party, which recognized that the intense racial injustices of American society were fortified and maintain by and for capitalism. They provided their communities with free food and protection from police violence, recognizing the importance of self-defence against both direct and indirect forms of harm. This 1972 flyer advertises that 10,000 free bags of groceries will be distributed over three days at a conference for the black community.
          <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Flier_for_the_Black_Community_Survival_Conference.jpg">Black Panther Party, American, 1966 - 1982</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          "
        </figcaption>
      </figure>
  
  <p>What motivated German revolutionary communist Rosa Luxemburg? Why was Chilean musician Victor Jara a socialist? What contribution did Indian communist M.N. Roy make? Or the famous Nicaraguan guerrilla fighter and writer Gioconda Belli? You could watch the film <cite>Lumumba</cite> to learn why people in the Congo voted for socialism. You could look up the <em>bolsa familia</em> to see what a difference a bit of socialism made for people in Brazil. Or you could learn about the Black Panther Party, perhaps the most impressive communist organization in recent American history, or the revolutionary American Indian Movement (AIM) that brought together Indigenous struggles that could offer us a blueprint for a better future. </p>
  
  <p>There are so many stories that can give you a more complete picture of how people have responded to capitalism and socialism and the complicated debates about them. If nothing else, I hope this course has shown you that when it comes to economics, there is far more to think about than what we are usually told! </p>

    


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