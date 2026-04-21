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
    l => l.path === "/a-guided-tour-of-the-stock-market/bubbles-and-mania"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function BubblesAndMania() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Bubbles and Mania</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Bubbles and Mania</h2>

<p>By this point in the course you have heard about several market meltdowns. They are all unique historical events, but they also tend to share a number of factors. One of those things is that in the moment they seem to come out of nowhere, shocking everyone, but in retrospect they are the most obvious thing in the world. </p>

<p>Hopefully, this course will help you to understand that these blowouts are never really a surprise. As you come to understand the basic operating principles of capitalist economics, these crises should start to make a lot more sense. We are so often told that the capitalist free market is a rational system that generates rational outcomes, and yet, it is pretty easy to find evidence to the contrary. For a few years, people went wild trying to get their hands on Beanie Baby toys as the resale prices shot through the roof… and then crashed back down. Those people <a href="https://public.com/learn/beanie-babies-boom#:~:text=The%20height%20of%20the%20mania,%241%20billion%20in%20annual%20sales.">seem like fools</a> in retrospect, but are they any different from NFT collectors? </p>

<p>Financial markets are constructed in a way that magnifies absurd, chaotic and irrational economic behaviour, as traders try to capitalize on other people&rsquo;s mistakes or misreads. And they are governed by a kind of short-term thinking that often sets the table for predictable calamities; remember, in capitalism, you need money now. A business is not going to survive if it isn&rsquo;t profiting today. So, the average capitalist cannot afford to ignore their immediate needs, and this fact is something that will be important in our analysis of the system. </p>

<p>When this logic is applied at the New York Stock Exchange, it manifests as short-term speculation instead of reasoned, long-term investment. This speculation makes stocks very vulnerable to bubbles&mdash;situations where a stock or a group of stocks see a very high volume of trade, and the price of the stock goes up in a way that isn&rsquo;t directly connected to anything the company is actually doing. In fact, traders and financial experts often don&rsquo;t even know what the companies they trade <a href="https://humberital-my.sharepoint.com/personal/n01012872_humber_ca/_layouts/15/stream.aspx?id=%2Fpersonal%2Fn01012872%5Fhumber%5Fca%2FDocuments%2FVideos%2FCNBC%20Power%20Lunch%20clip%2C%20Aug%202022%2Emov&wdLOR=c84E7DB5F%2D4D7A%2D4617%2D8F19%2D1D353CF9ACF7&ga=1">actually do in the real world</a>!</p>

<p>After all, the price of a stock isn&rsquo;t directly connected to the profitability of the corporation that issues it. This may seem absurd&mdash;surely the point of investing in a company is that it is posting strong profits?! Well, yes, theoretically. But the price of a stock is determined by the free market, and when you combine that with traders&rsquo; emphasis on short term speculation, you create the conditions for ridiculous bubbles that will, inevitably, burst. </p>



 <figure>
        <img
          src="/src/assets/modules/module6/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>This Gamestop store in Florida was set to liquidate all of its remaining stock in early 2020, a sign of the company&rsquo;s looming bankruptcy or sale.
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Gamestop_Liquidation_-_Melbourne_Square_Mall_-_Melbourne,_FL.jpg">Keith C</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons

          </span>
        </figcaption>
      </figure>

<p>We could use the real example of Gamestop stock in 2020. The company&rsquo;s stock was going down because the company was not posting profits, and big investors were expecting that trend to continue. But a group of traders thought it would be funny to buy up a huge amount of Gamestop stock to try to drive the stock value up despite the company&rsquo;s actual losses. </p> 

<p>Everyone on the market knew that the company was losing money, but with so many traders in on the joke and buying the stocks, other traders&mdash;thinking short-term&mdash;decided to hop on the train, hoping to ride the wave for a few days or weeks and then selling when the joke got old and the value peaked. But with so many traders all thinking the same way, it meant there was a rush to buy Gamestop stock, and this rush drove the price even higher! </p>

<p>Gamestop had not become a profitable enterprise. It was still posting losses and would likely go bankrupt or be bought out. And yet, tiny pieces of the ownership of this failing company briefly became incredibly valuable. Not only did this highlight the absurdity of the stock market, it also meant that some people got lucky and made a lot of money, and some people got unlucky and lost a lot of money. </p>

<p>Because bubbles always burst. While the financial markets may seem like they are untethered from the real economy, they are not. A piece of paper that promises future wealth eventually has to deliver that wealth. And real wealth still needs to be produced somewhere. Someone still has to turn leather and rope into shoes that will be bought.</p>

<p>But first, let&rsquo;s check back in on our bursting bubble. The lucky traders got in while the value was rising and sold before it dropped. The unlucky ones waited too long and were left holding stocks that they paid top dollar for, watching their value disintegrate as the bubble burst and the price collapsed. With everyone trying desperately to sell their stock at the same time, the value plummeted and, in such cases, it usually drops to a level that is actually lower than what would reflect the company&prsquo;s actual performance. Both the high and low points of many bubbles prove to be absurd (although in the current case of crypto and NFTs, the low point will likely be very low with good reason.) </p> 

<p>These bubbles often form around the discovery of something new (maybe a new technology, or management strategy, or a new financial derivative), and have formed around such varied commodities as tulips (yes, the flower!), web domains (the dot.com bubble), and mortgages (the subprime scandal).</p>

<p>This last one, a manifestation of the broader housing bubble that still exists, remains very significant and is still shaping the world we live in. In a city like Toronto, where housing is considered to be massively overvalued, the bubble keeps filling up and prices keep going higher and higher, but this will only make the crash much more dramatic when it arrives. Predicting these things is not easy, because there are too many factors that we cannot anticipate, but most economists would agree that what goes too far up will invariably come down. </p>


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
