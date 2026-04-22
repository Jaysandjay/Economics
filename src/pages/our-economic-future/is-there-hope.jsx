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
    l => l.path === "/our-economic-future/is-there-hope"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function IsThereHope() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Is There Hope?</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
<h2>Is There Hope?</h2>

<p>Congratulations! You&apos;ve made it to the final lesson of this course. If you&apos;ve been dutifully following along, then I&apos;m sure you are feeling like it has been a bumpy ride. A simple little course about money ballooned into an analysis that spanned the entire planet and the full scope of human history.</p>




 <figure>
        <img
          src="/src/assets/modules/module13/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption>You met Howard Zinn in the documentary The Corporation, talking about the history of US corporations. He passed away a few years ago but spent his life teaching and talking about the need to build a better world, and he always reminded his students that he did not want them to be neutral on the important issues. As he put it in one interview: “I would tell them, &apos;you can&apos;t be neutral on a moving train.&apos; Events are already moving in certain deadly directions, and to be neutral means to accept that.”
    <br/><span>Image by <a href="https://commons.wikimedia.org/wiki/File:HowardZinn.jpg">Slobodandimitrov</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>


<p>But how could it not? Economics is as fundamental to life as anything. Economics is how we survive, how we organize ourselves, how we make the things we need, how we get the things we need, how we decide who gets how much, and so on. It is everywhere at all times, shaping our lives far more than we realize.</p>

<p>This final module will offer a few final thoughts that might help inform your next steps in this world. After all, you <em>will</em> have an impact on where this all ends up going. As <a href="https://www.zinnedproject.org/materials/you-cant-be-neutral-book">Howard Zinn famously said</a>, “you can&apos;t be neutral on a moving train,” and this train is careening towards the edge of a cliff. Each one of us will either help it change course or speed it closer to the edge.</p>

<p>I can understand if everything feels overwhelming and pointless. Can you, one small person with limited wealth and power, possibly make any difference against an ocean of forces pushing us in the wrong direction? It seems unfathomable.</p> 

<p>And in a certain sense, it is. You, alone, will not be able to save us. You can make every &lsquo;ethical&apos; consumption decision, treat every person with respect, donate every extra cent you have to charity… and it will probably change nothing about where we are headed.</p> 

<p>That may sound bleak, but I hope you&apos;ve learned by now that I am not here to feed you empty platitudes. I&apos;m here to talk to you about the real world we live in and, in that world, each individual working-class person is almost totally powerless. Almost. But there is one way we are not powerless.</p> 

<p>Together, we make up the vast majority of the world&apos;s people. Together, we have an incredible amount of untapped power that no CEO or President could possibly overwhelm. Together, we absolutely can change the direction of the world we inhabit.</p>

<p>So, how do we make that happen? Can we come together meaningfully on anything? The answer is absolutely yes: we can, we have, and I hope for all our sakes that we will again soon. So, let&apos;s start this lesson by talking about why there is reason to be hopeful even now.</p>


     
    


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