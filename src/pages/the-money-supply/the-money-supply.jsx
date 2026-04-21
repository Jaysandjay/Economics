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
    l => l.path === "/the-money-supply/the-money-supply"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheMoneySupply() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Money Supply</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Money Supply </h2>

      <p>
        No single person decides how much money there will be—in fact, no single government can make that decision since there are so many currencies.
      </p>

      <p>
        Indeed, if we agreed last week that money is a complicated thing, our money system is made even more complicated by the fact that there are multiple currencies in the world, and most of these currencies are no longer linked to gold, as they used to be. As a result, currencies today are like commodities themselves, bought and sold by speculators hoping to make a profit. Their values are determined, in most cases, by the free market. This means that currency values are extremely volatile. They can jump up and down at the whims of the market, and people's savings multiply or disappear with them. We will come back to this when we talk about stock market bubbles and crashes.
      </p>

      <p>
        So, each country is making their own money supply decisions. And within most countries, generally speaking, the decision to produce more money comes from that country’s’ central bank.
      </p>

      <p>
        Central banks are like the banks for the bankers in each country. When commercial banks like CIBC or TD or Bank of Montreal want money, they borrow from the central bank. In Canada, this is called the Bank of Canada; in the US, it is called the Federal Reserve, or ‘the Fed.’ So, the central bank lends money to commercial banks like CIBC, and then CIBC lends money to smaller banks or businesses and individuals.
      </p>

      <p>
        Central banks are usually autonomous from governments, meaning that they are not directly governed by our elected officials, which is rather interesting when you consider how powerful they are. In a democratic society, you might think we all have input into something as significant as the supply of money. But ultimately, Justin Trudeau is not ‘in charge’ of the Bank of Canada, and Joe Biden is not ‘in charge’ of the Federal Reserve, which some people think makes it much too powerful. Some other countries do it differently, but this is the common practice in North America.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image3.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            This chart illustrates the process by which money is created, from Central Bank to your bank account.
          <br />
        </figcaption>
      </figure>

      <p>
        Now, having said all that, our central banks usually work very closely together with the government. When the Bank of Canada makes a big decision, it usually does so after much consultation with the Canadian government. But technically, it makes its own decisions; this custom might have been put to the test if, for instance, Bernie Sanders had won the 2020 US elections. He might have asked the central bank to behave differently, and the central bank might have refused. So, it is always important to remember that there is a possibility things could change.
      </p>

      <p>
        But wait, what kinds of behaviour are we talking about? What decisions? What do central banks do?
      </p>

      <p>
        Well, they have many roles, but arguably their primary purpose is to regulate the money supply—managing the amount of money in society. The Bank of Canada even says this at the top of their website. They do this by setting an interest rate, which then sets the tone for all the money-lending that takes place through the economy. As you will see, this decision has an enormous ripple effect, especially for average working people.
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