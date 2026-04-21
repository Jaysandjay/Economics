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
    l => l.path === "/capital-and-the-climate-crises/modern-dystopia"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function ModernDystopia() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Modern Dystopia</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
<h2>Modern Dystopia</h2>

<p>In the previous lesson, we saw that capitalism creates a clear divide between the minority who possess wealth and capital, and the many who do not. From that perspective, it would seem like capitalism has winners and losers; the winners are going to favour the system while those shut out of its rewards will reject it. </p>

<p>This logic would hold for most of the capitalist era, but, by the 2020s, there is a new factor at play that raises the possibility that capitalism might have a hidden harm even for those who seem to be winning. While the worst impacts of the climate and environmental crises can be downloaded to the working classes, the stark reality is that a planet increasingly inhospitable to human life will not be a good planet for the rich, either. </p>

<p>This lesson may, at times, possess an aura of dystopia. The terrifying reality is that climate change is already upon us and many of its impacts are already unavoidable. We may be exhausted of hearing about the climate crises&mdash;just as we are exhausted of hearing about COVID-19&mdash;but it has become increasingly clear in both cases that ignoring a problem does not make it go away. </p>


       <figure>
        <img
          src="/src/assets/modules/module10/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>For a snapshot of our climate crisis, you could do worse than this image of billowing smokestacks spewing pollution into an already-hazy sky next to a billboard featuring a radiant Nicole Kidman selling perfume. Not only does the poster convey something of the oblivious rich, unaware of the devastation spreading around them, it also speaks to the very processes that are causing the problem. The fragrance industry is just one of many that makes a <a href="https://www.greenmatters.com/p/environmental-impect-scented-products-synthetic-fragrance">significant contribution</a> to the climate crisis.
    <br/><span><a href="https://commons.wikimedia.org/wiki/File:Fighting_Climate_Change_(228793419).jpeg">Erwin Bosman</a>, CC0, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>So, as we work through this lesson, try to stay with me. We need to genuinely address the scope of the crises we face. But we can&apos;t let ourselves be so overwhelmed by the fear of a collapsing planet that we become numb and nihilistic about the possibility of solving these crises. </p>

<p>Despair is an understandable reaction, and one that I feel myself at times. We will return to this idea of nihilism&mdash;giving up on the possibility of a better world&mdash;and I will try to persuade you that we don&apos;t need to give up hope yet. It doesn&apos;t mean I do not sympathize with that feeling. The world&apos;s problems feel overwhelming, and this lesson will certainly add a layer to that. But it will help you if you pay attention to one key element: where do we locate the <em>source</em> of the problem? </p>

<p>If the problem is &ldquo;people,&rdquo; then we are in big trouble. If the only way we can imagine managing the climate crises is for people to individually do more recycling or pay for organic groceries or reduce their carbon footprint by riding a bike, then&mdash;I&apos;m going to be honest with you&mdash;we probably cannot solve the problem. We&apos;ve already addressed in Module 7 the difficulty of getting scattered individuals to sacrifice their immediate needs for some vague idea of &lsquo;doing the right thing.&apos; It&apos;s just not a reasonable ask in the current context for most people. </p>

<p>But&mdash;and this is at the heart of everything we are doing in this lesson&mdash;if the problem is more specifically rooted in the dynamics of capitalism that we have been analyzing in this course, then there may be reason to have hope. Because capitalism can be changed. In fact, as long as humanity continues to exist, capitalism <em>will</em> eventually change or disappear entirely. This is the nature of human history: we evolve and adapt and change. History is always in motion. We might even be able to speed it up if we want to&mdash;and we will talk about that in upcoming lessons. </p>

<p>So, as we go through this module, keep your eye on that very important detail, lest you slip into nihilistic dystopian malaise. In other words, don&apos;t give up! The most important step in solving any problem is correctly identifying that problem, and that is our goal in this module. </p>


 

    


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