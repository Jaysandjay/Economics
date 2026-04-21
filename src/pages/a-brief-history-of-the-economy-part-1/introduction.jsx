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
    l => l.path === "/a-brief-history-of-the-economy-part-1/introduction"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function Intro() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Introduction</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Introduction </h2>

      <p>
        In our last lesson, we looked at the money supply and the ways that central banks try to manage the very complicated system that we have set up. Along the way, I noted several times that money creates risks—more and more and more risks, every time we move further away from real things and more towards abstract promises of future wealth. When you trade a pair of shoes for a skipping rope, you are immediately getting something of value in exchange for something of value. But when you sell those shoes for money, you are trading them for a piece of paper that you hope will be worth something later. The realm of finance makes these risks even greater, and the proliferation of financial junk assets like crypto and NFTs (non-fungible tokens) multiplies those risks. It also shows us that we are on the edge of a significant crisis.
      </p>

      <p>
        But how did we get here? Was everything fine until the COVID-19 pandemic? Or were there deeper problems lurking below the surface? It is strange to think that we are sliding into another crisis barely a decade after the economic meltdown of 2008. How often are these kinds of things supposed to happen?
      </p>

      <p>
        This lesson will begin to answer that question. In order to understand what is happening now, we are going to backtrack all the way through the history of capitalism. Yes, capitalism—the whole thing! It's only been around for a few hundred years, so it's not a long history to tell. We will deal with its origins and early history in part one and follow up with the more recent events in our next lesson (part two). In moving through this history, we will see why the current crisis was actually quite predictable.
      </p>

      <h2>What is the Economy?</h2>

      <p>
        Have you ever heard people talk about ‘the economy’ and wondered what that actually meant?
      </p>

      <p>
        “The economy shows signs of getting stronger this year,” says a TV news anchor.
        “Phew!” we all exclaim. “What a relief! We're so happy to hear this.”
        “The economy remains in trouble as recovery is sluggish,” says the newspaper.
        “DOOM AND GLOOM!” we all imagine. “Let's panic! This is awful!”
      </p>

      <p>
        But why? What does it actually mean for the economy to be good or bad?
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image1.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            In 1929 when the stock market crashed the headlines were right to cry doom and gloom, as it was indeed the start of a deep crisis. This image captures the chaos of that fateful day on Wall Street. But only a few weeks earlier those same papers had been trumpeting a wonderful economy even though people were starving and struggling. So, we must be precise in what we mean by a “good” or “bad” economy.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Crowds_gathering_outside_New_York_Stock_Exchange.jpg">
              Associated Press
            </a>
             Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        Well, here's the funny thing. A good economy isn't always good news for people, and a bad economy isn't always bad news. That's because when economists tell us about ‘the economy,’ what they usually mean is ‘profits for the largest corporations.'
      </p>

      <p>
        So, if profits are up, and most of the largest businesses are doing well, we are typically told that ‘the economy’ is doing well. If profits are down and most of those firms are earning less profits across the board, we typically hear that ‘the economy’ is doing poorly. ‘The economy’ is essentially a measurement of how things are going for the super-rich.
      </p>

      <p>
        Are you the CEO of Amazon? Are you a majority shareholder in Apple Corporation? Are you the Chair of General Motors? If so, then the health of ‘the economy’ matters a great deal to you. If not, then maybe you shouldn't react too quickly to news of the economy's ups and downs.
      </p>
 
      <p>
        Sometimes a strong economy is good news for most people and sometimes it's not. In the 1960s, profits were up, and working conditions were also decent for a lot of people. In the 1970s, profits went down a bit so the economy was said to be doing badly. But average people were still doing relatively well. In the 1980s, businesses cracked down on working people, slashed their wages, cut jobs, reduced benefits, and took other measures to increase their profits… and lo and behold, profits went back up. The economy was good again! But for average people, this ‘good' economy was accomplished by making their lives harder.
      </p>
 
      <p>
        So, when you hear that the economy is doing well, do not assume that this is good news for you. It might be, but it might not be. As we walk through the history of capitalism, we will chart the ups and downs of the economy. We will examine what these different moments looked like for the rich and also for common people like ourselves.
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