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
    l => l.path === "/a-guided-tour-of-the-stock-market/mutual-funds-and-hedge-funds"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function MutualFundsAndHedgeFunds() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Mutual Funds and Hedge Funds</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

     
  <h2>Mutual Funds and Hedge Funds</h2>

<p>Trading in stocks, bonds and other financial assets is a daunting task, even for the very rich. After all, being rich doesn&rsquo;t necessarily make you smart. For people who have money but aren&rsquo;t sure how to invest it, one way they might invest in a manner that feels safer is to be part of a mutual fund. </p>

<p>The premise of a mutual fund is quite simple. A group of people get together and pool their money, so that they can trade in a larger volume, and then they hire someone to make their investment decisions for them. These types of funds are usually organized and managed by banks, which try to invest the money in stocks, bonds or other financial assets that are rising in value so that the owners of the mutual fund will make profits. Naturally, the managers of the mutual fund take some portion of the proceeds. </p>

<p>Often, mutual funds will try to hedge against taking great risks by following closely certain stock market indexes. An index in this context is a measurement of the performance of a group of stocks. For instance, the Dow Jones Industrial Average is an index of a handful of the wealthiest stocks that trade on Wall Street. When you hear a report about how the Dow Jones is doing, it is a report on how all of those stocks are performing on average. Another index is the S&P 500 which averages the performance of 500 different stocks, or the NASDAQ composite, which measures a broad range of mostly tech industry stocks. </p>

<p>These indexes are generally there to provide information for investors, but many mutual funds will simplify their process by investing in the exact same stocks that are measured by an index, and then using that index to track their investments. So, if a mutual fund invests in the same stocks as the Dow Jones measures, then whatever the Dow Jones is reporting will be how that mutual fund is doing. </p>

<p>To invest through a mutual fund is usually a choice anyone can make (provided they have the money to contribute), but sometimes such participation happens automatically and indirectly. For instance, teachers in Ontario have a pension plan which sets aside money for all teachers when they retire. But the pension plan actively invests its money, buying and selling stocks in an effort to &lsquo;grow&rsquo; the pool of money that teachers can draw from when they retire. In this sense, all teachers are playing the stock market, albeit in a very indirect way. Still, it means that a stock market crash could wipe out a huge amount of the savings teachers have set aside for themselves. </p>

<p>Again, let&rsquo;s remember that most of these funds are put together by people with a lot of money. After all, most people in Canada are in debt, and therefore they simply do not have money to put into such funds. So, when these mutual funds are playing the market, they are typically doing so on behalf of wealthy clients. </p>

<p>This is especially true of hedge funds, which are massive mutual funds. The premise of a hedge fund is the same, except that these are designed for very wealthy players to put their money together and create a block of capital so large that anything it buys or sells will have its market price affected by that transaction. There is always a minimum amount each contributor can make to a hedge fund, and it is often well into the millions of dollars. </p>

<p>The term &lsquo;hedge&rsquo; here is a reference to old English terminology about trying to avoid risk, and that is precisely what a hedge fund is designed for. By pooling such a huge amount of money, a hedge fund actively impacts the price of whatever it invests in, and protects its owners from risk. These big investors have so much money that they can risk more than anyone else and, in so doing, they actually minimize the risk involved. Remember what I said earlier: the market always favours the already-rich. </p>

<p>Let&rsquo;s look at a quick case study to illustrate how this works. Last lesson I talked about the hedge fund attacks that set off the Asian Crisis of 1997-98. Essentially, massive hedge funds purchased a huge amount of currency of Thailand&mdash;the baht&mdash;which sent a signal to the market that the baht was in high demand. “Look how much baht is being purchased!” say the other traders. “Its value must be going up. I&rsquo;d better get in on this and buy some while it is going up!” And so, the value of the baht went up.</p>

<p>This is what I meant when I said that the hedge fund is so large that it impacts the very markets it invests in. So, after the hedge funds bought the baht, they sat with it for a few days while other traders joined the frenzy and purchased the Thai currency. Then, quickly, the hedge funds sold all of their baht for other currencies. This flooded the market with baht, sending the reverse signal. “Oh no,” think the other traders, “the baht is crashing. I&rsquo;d better sell all my baht quickly.” </p>

<p>In this way, the hedge fund owners make a profit because they bought the baht when it was relatively low, and sold after its value had gone up. And remember, these are massive hedge funds, so the volume of money is enormous; some estimates have the hedge funds making profits in the tens of millions of dollars on the basis of these attacks (which they later replicated in other Asian markets.) </p>

      <figure>

        <img
          src="/src/assets/modules/module6/image5.png"
          style={{ width: "50%", height: "auto" }}
          />
          <figcaption>
            As you can see from this graph, several of the largest economies in Asia were rocked by the crisis, which had cascading consequences through the region. The hedge fund attacks were motivated by the typical desire to profit, but they were also connected to a wider US interest in weakening the Asian markets. I have summarized a simplified version of how the process played out here in the module, but if you would like to understand the hedge fund attacks in greater detail, take a look at pages 91-100 of the reading by Peter Gowan (The Global Gamble) in your supplementary readings.
            <br/>
            <span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Asienkrise.svg">Max Roser</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>, via Wikimedia Commons
            </span>
        </figcaption>
      </figure>
    

  <p>Meanwhile, of course, it was bad news for anyone holding the Thai currency. For normal people in Thailand who were not playing the stock market and simply held their savings in the local currency, as most people do, they watched the value of their money diminish before their very eyes, like some kind of dark magic. But it was not magic; it was simply financial capitalism. </p>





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
