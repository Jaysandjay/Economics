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
    l => l.path === "/alternatives-to-capitalism/the-elephant-in-the-room"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheElephantInTheRoom() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Elephant in the Room</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

<h2>The Elephant in the Room</h2>

  <p>Across the last few modules, we have taken a hard look at how capitalism actually operates in the world, and we have been forced to address some problems that usually go unspoken. In the last lesson, we faced up to the reality that capitalism&apos;s logic inherently drives us deeper into a climate crisis that could threaten our very future as a species. Before that, we grappled with the stark fact that capitalism was spread around the world not by popular choice, but by violence, conquest, and subterfuge. </p>
  
  <p>At the macro level, we have surveyed capitalism&apos;s history to identify a repeating pattern of destructive, intermittent crises (one of which we are entering in the 2020s). At the micro level, we have discussed the way that capitalism transforms our labour&mdash;the work we do to contribute to our society and express our very humanity&mdash;into a commodity we sell to bosses who exploit us. This is a world in which the thing we spend most of our lives doing&mdash;working&mdash;can be dangerous and drudgerous, and it is almost always undertaken to enrich someone else. </p>
  
  <p>When you start assembling these facts, you cannot help but ask why we do it this way. Is there no alternative? Is human life simply an endless cycle of pain and misery from which there is no escape, and the best we can hope for is to find temporary reprieve in our distractions in between work shifts? </p>
  
  <p>The simple answer to that question is no: that is not the only possibility for humanity. We know this because we have thousands of years of history to draw from, and there is ample evidence of different ways that humans have lived. Remember, the non-capitalist part of human history is much, much, much longer than the capitalist part. Of course, some of the other economic systems of the past have also been exploitative and cruel. But that does not mean they all are. </p>



    <figure>
        <img
          src="/src/assets/modules/module11/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>For all the discomfort it evokes in the most official corners of our society, socialism has been popular among working people for more than a century. This image from New York City in 1912 represents just one of hundreds of thousands of gatherings of socialists that have taken place in North America alone in the past 150 years, a reminder that this idea is not as distant and radical as it is sometimes made to seem.
          <br/><span> <a href="https://commons.wikimedia.org/wiki/File:Socialists_in_Union_Square,_N.Y.C..jpg">The Library of Congress</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
      <p>And so, with all of that in mind, we are going to finally address the elephant in the room: socialism. </p>
  
  <p>In fact, we will talk about several different versions of socialism&mdash;a whole range of potential alternatives to the capitalist dystopia that we have been discussing. It is a bit strange that we don&apos;t talk about it more! If you&apos;re in a business program, has the topic of socialism ever come up? When it&apos;s time to vote in an election, do you ever consider voting for the socialist candidate? </p>
  
  <p>Socialism has become a strange, unspoken topic, lurking just below the surface of our lives and institutions. We live the often-bleak realities of capitalism, but we are led to believe that &lsquo;that&apos;s just life&rsquo; and told we should grind a little harder to improve our situation. To even bring up the topic of socialism seems surreal&mdash;this is an economics course, let&apos;s not get &lsquo;ideological&rsquo; right? </p>
  
  <p>But what is economics? It is the study of how we produce, organize, and divide our resources, our labour, and our wealth. We currently use capitalism as the organizing system for how to do that, but why would we not study the primary alternative way of doing economics? </p>
  
  <p>I&apos;ll come back to this point in the next lesson when we reflect on the discipline of economics itself but, for now, let&apos;s just say this: no study of capitalism is complete without also studying its alternatives. So, let&apos;s set our historical baggage aside and take a serious, scholarly look at the history and practice of socialism. </p>
  

      

    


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