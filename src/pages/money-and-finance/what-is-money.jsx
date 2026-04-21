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
    l => l.path === "/money-and-finance/what-is-money"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function WhatIsMoney() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>What is Money?</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>What is Money?</h2>

      <p>
        Money is all around us and you would think it needs no introduction. Surely, we all know what money is? We use it every day and we know what would happen if we ran out of it.
      </p>

      <p>
        And yet, when you stop and think a bit deeper about money as a concept, it is remarkable. Imagine if aliens from another planet landed on Earth and found us all exchanging valuable items for pieces of paper. They would have a hard time understanding what could possibly be so important about those pieces of paper.
      </p>

      <p>
        And they would be right: the history of money is littered with stories of failed money! For instance, the Chinese dynasties of the 12th century introduced a paper money system that ultimately collapsed within a few hundred years. More recently, countries around the world have experienced crashing currencies, from Thailand to Russia to Argentina. In 2022, it even looked like the British pound might be in trouble.
      </p>

      <h3>Money and Freedom</h3>


      <p>
        Of course, in popular culture, money tends to be framed as a symbol of status or power. We think of money as being connected to entertainment. We don't have to look very hard to find music videos and TV shows that are basically advertisements for how much stuff some person can afford.
      </p>

      <p>
        But although money is often portrayed as something fun, it is worth remembering that for most people money—or the lack thereof—is a source of stress. Money may be fun for the Kardashians, but for most people it is a hard-earned necessity. Having money in the bank is the result of long hours at difficult and sometimes demeaning jobs, in order to make ends meet and put food on the table.
      </p>
      <figure>
        <img
          src="/src/assets/modules/module2/image1.png"
          style={{ width: "100%", height: "auto" }}
          alt=""
        />
        <figcaption>
          A Tim Horton’s worker in Calgary.<br />
          <span style={{ fontSize: "x-small" }}>
            Photo by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Tim_Hortons,_Calgary,_Alberta_province,_Canada_%F0%9F%8D%81_April_2022_-_04.jpg">
              Sharon Hahn Darlin
            </a>, CC BY 2.0, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        In fact, when students introduce themselves for this course on the discussion board, there are almost always people who explain that they aspire to have "financial freedom," and I think that is a very interesting turn of phrase. If you think about it, most of us don't want money exactly, but the freedom of being able to live our lives without having to worry about money. It's as though most of us live in a state of perpetual unfreedom—forced to do a lot of things we don't want to do in order to get enough money. The goal, it seems, is to never have to think about money. Interesting.
      </p>

      <h3>The Roles of Money</h3>

      <p>
        On a more theoretical level, money has very specific properties or roles that it plays in the functioning of our economic system:
      </p>

      <figure>
        <img
          src="/src/assets/modules/module2/image2.png"
          style={{ width: "100%", height: "auto" }}
          alt=""
        />
        <figcaption>
          A stack of Turkmenistani manat in small denominations.<br />
          <span style={{ fontSize: "x-small" }}>
            Photo by Robert Thomson, Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <ol>
        <li>Money is a means of exchange—facilitates movement of commodities between people.</li>
        <li>Money is a measure of value—we assess worth by cost.</li>
        <li>Money can be an instrument of power—allows authority over others.</li>
        <li>Money can be a symbol of domination—asserting superiority.</li>
        <li>Money is also a means of making more money—money generates money.</li>
      </ol>

      <p>
        But how did this all start? Why do we even use money? Why not just trade things directly for other things we need? These are fair questions: there are historical reasons people have usually chosen to establish money systems, but there are also dangers and problems associated with the creation of money, and we should be aware of both.
      </p>

      <p>
        The first thing we need to know about money is that it can be anything. Yes, anything.
      </p>

      <p>
        Imagine a group of six-year-old kids playing tag. At one point, Harjit is “it.” Harjit doesn't stop being Harjit; Harjit simply acquires the properties associated with being “it.” So, for awhile, Harjit is Harjit, but Harjit is also the person who has to chase everyone else around. Later, Harjit tags Mauricio, and now Mauricio is “it.” Harjit goes back to being just Harjit, no longer carrying the properties of being “it.” Mauricio is now Mauricio and also carries the properties of being “it.”
      </p>

      <p>
       Money is like declaring an object “it.” We could decide that carrots are money. Carrots would continue to be carrots. They would be a moderately tasty vegetable, orange and pointy, usually in need of a good cleaning. They would also be “money,” and would carry all the properties of being money. We could decide that cats are money. Carrots would go back to being just carrots. And cats would be cats, hilarious and strange and hungry for salmon, but also they would be money.
      </p>

      <p>
        The thing we call “money” then depends on us. We decide what will be “money” and then we treat it as “money,” and use it to exchange goods, to measure value, etc. In a poker game, the “money” is poker chips. In prison movies, the "money" is often cigarettes.
      </p>

      <p>
        This all may seem a little obvious at this point, but as money has developed over time, we have made it more and more complicated, and—as you will see—it will become very important to understand its most basic properties.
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