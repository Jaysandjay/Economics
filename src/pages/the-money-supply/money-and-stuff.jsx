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
    l => l.path === "/the-money-supply/money-and-stuff"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function MoneyAndStuff() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Money and Stuff</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Money and Stuff </h2>

      <p>
        Last week, we covered some basic questions about money. We established that money operates as a universal equivalent for other commodities: it stands in to represent any other commodity on the market. Money can be anything, and it has been many different things in history. Its history is deeply linked to periods of war and slavery, and money currently takes the form of pieces of paper authorized by a central authority to be legitimate representations of value.
      </p>
      
      <p>
        But how many of these pieces of paper are there? How many should there be? Who should decide? These are more complicated questions than they may seem, and they are at the heart of this week's lesson.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            US dollars, hot of the press. Do you know how many of these there are in the world?
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-photo/dollar-money-offset-printing-machine-during-354404702">
              zefart
            </a>
             via Shutterstock
          </span>
        </figcaption>
      </figure>

      <p>
        Pop quiz: do you have any idea how much money there is in the world?
      </p>

      <p>
        Sorry, it's a trick question. No one really knows, although some people have estimated that there may be around $80 trillion US dollars in cash and bank accounts around the world. Of course, if you include other forms of assets, like the complicated financial derivatives we discussed last week, the total could be somewhere in the quadrillions.
      </p>

      <p>
        But how can there be more money than there is ‘stuff?’ If money just represents value, then doesn't it seem odd for there to be more money than there is value in real assets? Or maybe we think there are just more and more valuable assets these days, and so there is more money to go with it?
      </p>

      <p>
        None of the answers to these questions are easy. In fact, even I can't give you straight answers to these questions. As we learned last week, money—especially paper money and especially the realm of finance—puts us in the realm of the imaginary. We are imagining that money has value, and hoping that we are right. Sometimes we are right, and other times we are wrong, as the world found out in 2008.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image2.png"
          style={{ width: "20%", height: "auto" }}
        />
        <figcaption>
            The dragon Smaug, from J.R.R. Tolkien's books, slept atop a massive hoard of gold stolen from a drawf kingdom. We might ask why! What is the use of gold coins if you do not spend them? Did Smaug's hoarding of gold create a monetary crisis in the rest of Middle Earth?
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Smaug_par_David_Demaret.jpg">
               David Demaret,
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/3.0">
               CC BY-SA 3.0
            </a>
             via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        It is worth remembering that money is a leap of faith. In capitalist economic systems, we require money to purchase the things we need to survive—food, shelter, clothing, transportation, etc. So we work hard, often at jobs that we don't like, to earn money, and we save it up so that we can pay for the things we need.
      </p>

      <p>
        But if you have all of your wealth saved up as gold coins and tomorrow society decides that money is going to be silver, you're in big trouble. You've got a bunch of gold that is not going to be able to buy anything at the market. You can lie around in your gold coins like the dragon Smaug, but you can't buy your lunch with it.
      </p>

      <p>
        Or perhaps you lived in Bangkok in 1997, you held your life savings in the local currency—the Thai baht—and woke up one morning to discover that the baht had completely lost its value. Yikes. This is bad news, because now you have a bunch of worthless pieces of paper.
      </p>

      <p>
        So, when we decide to use money systems, there are a lot of risks involved. And that brings us to the main question for today.
      </p>

      <p>
        How do we determine how much money there should be?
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