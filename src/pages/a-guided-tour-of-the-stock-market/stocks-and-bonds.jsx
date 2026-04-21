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
    l => l.path === "/a-guided-tour-of-the-stock-market/stocks-and-bonds"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function StocksAndBonds() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Stocks</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <h2>Stocks</h2> 

<p>Let us begin with the simplest of all financial assets: stocks. Stocks are tiny pieces of ownership of a company. That&rsquo;s it, nothing too complicated. Sometimes they are called shares or equities, and the people who own them are often called stockholders or shareholders.</p>

<p>If a person owns 20% of the stock in a company, it means they own 20% of the company. While we often think of companies as being owned by one person, one family, or a small group of people (a partnership), the majority of large businesses today are publicly-traded corporations, which means that there are many different people who own various percentages of the stock in that company.</p>

<p>Often, a company will begin with only one or two owners, and most of these ventures will fail within the first five years (statistics vary, and they depend upon the time and place we look at, but most estimates range from 50-90% failure rate). However, if the company survives and reaches a certain size, its owners may need to raise money to expand (to avoid joining the failure statistics) and for that reason they might choose to incorporate and issue stock. This can be done privately (selling stock directly to people they know) or publicly (allowing anyone to buy stock in the company on a stock market).</p> 

<figure>
        <img
          src="/src/assets/modules/module6/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            Stocks today are usually tracked online, but in earlier eras you could have a physical paper to reflect your ownership of stock, like these stocks for the American Bicycle Company from 1900. These truly were ‘paper claims to future wealth,’ provided that wealth actually came around.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:American_Bicycle_Company_100_shares_of_stock_(1900).jpg">
              Printed by American Bank Note Company, New York., 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

    

<p>The advantages of buying stock are fairly obvious on the surface. If it is a profitable company, stockholders get to enjoy a piece of those profits. If you own 5% of Tesla stock and it posts profits, then you would be entitled to 5% of those profits. The reverse is also true, which is why so many of Tesla&rsquo;s investors were angry at Elon Musk when his <a href ="https://fortune.com/2022/10/27/elon-musk-twitter-purchase-most-overpaid-tech-history-dan-ives-wedbush/">embarrassing overpayment</a> for Twitter in 2022 and related public antics began undermining the profitability of the Tesla company.</p> 

<p>So, people buy stock in a company if they think it is a great company that is going to be very profitable, right? Well, in theory, yes. A corporation&rsquo;s profits are shared with the stockholders in the form of dividends&mdash;another jargon word, which literally just means a divide of the profits, like a piece of the cake.</p>

<p>But in practice, corporations complicate the process by sometimes choosing not to pay dividends. Often, the people who run the corporation will say to the shareholders, “we made great profits this year, but instead of giving it to you, we would like to use that money to build new factories and expand our operations so that there will be even <em>more</em>profit next year.” This may happen year after year, since all businesses in capitalism are in competition and therefore always have to be growing to stave off potential competitors.</p> 

<p>You might think that this defeats the purpose of buying stock. In theory, yes, it does. But most investors are not terribly bothered by companies that don&rsquo;t regularly issue dividends on their profits, because that wasn&rsquo;t the reason they invested at all.</p> 

<p>Huh?! What&rsquo;s the point of buying stock in a company if not to take a share of the profits?</p> 

<p>Well, in fact, most investment in the stock market is not intended to be long term. Instead, it is usually short-term and speculative. It is designed to buy today, make a quick buck, and sell tomorrow. The investor looks at the price of the stock and thinks, “today, one Apple stock costs $50, but I bet tomorrow it will be worth $55, so I will buy a bunch of stocks today and sell tomorrow, earning $5 in profit for every share I buy/sell.”</p> 

<p>This is called speculation because, quite literally, the investor is speculating (or guessing) what the future price will be. So, the purpose of buying stock is not to be a long-term owner of the company; it is just to buy and sell stock quickly in order to make an immediate profit. The vast majority of trades are undertaken for this purpose, and this practice adds inherent volatility to stock markets, because it means the stock value can jump up and down rapidly and sometimes without any relationship to what is happening in the company. We will return to this point in a moment.</p>

<h2>Bonds</h2>

<p>Bonds are actually loans, not so different from when you borrow money from the bank, except that the consumer (buyer) of the bond is the lender. So, when someone buys a bond, they are actually only <em>loaning</em> money to whomever issued the bond. Theoretically, they should get that money back!</p>

<p>Bonds typically have a &lsquo;maturity&rsquo; date, meaning a point at which the issuer of the bond has to pay back that money to the owner of the bond. In the meantime, the owner is paid interest on the loan, based either on a fixed interest rate predetermined in the terms of the bond, or a variable (changing) interest rate based on some other metric. Each bond has its own specific terms.</p> 

<p>So, suppose Daniela buys a ten-year Walmart bond in which she loans $1000 to the big retail company. In the meantime, they agree to pay her an annual interest rate of 5%, which is $50 a year, until the end of the ten years. At that point, the bond matures, and she would receive her initial $1000 back.</p>

<figure>
        <img
          src="/src/assets/modules/module6/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            Advertisements for war bonds were a ubiquitous part of daily life during the World Wars, like this one from 1942, as governments which typically starved themselves of resources by refusing to tax their friends in big business suddenly realized they needed money to buy war materials. The ads for war bonds doubled as effective propaganda materials too.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:UNCLE_SAM_-_BUY_WAR_BONDS_(window_card).jpg">
              See page for author, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

    

<p>Bonds are often issued by companies that are looking to raise money quickly&mdash;indeed, <a href="https://www.reuters.com/business/retail-consumer/walmart-announces-5-bln-bond-offerings-2022-09-07/">Walmart and other major corporations</a> were selling a lot of bonds in 2022 in anticipation of a recession (hoping to get their hands on extra cash before things slow down so that they can maintain their operations.) But bonds are often also issued by governments. In fact, some of the most famous bonds were those issued by the US and Canadian governments during World War Two. The governments used these loans to purchase weapons and other war materials.</p>

<p>Bonds are typically viewed as relatively safe investments because, unlike stocks, the owner of a bond does not have their profits tied so directly to the success of the company and they are, theoretically, entitled to receive all of their money back in the end. Of course, companies might still go bankrupt in the meantime, and while bondholders are usually among the first to be paid back during a bankruptcy, sometimes a company simply does not have the money. If you&rsquo;ve ever heard of “junk bonds,” these are bonds issued by companies that have a high possibility of going bankrupt. They will often offer higher interest rates to try to entice people to buy their bonds (i.e., loan them money) but the company may well collapse, and the bondholder might lose the money they loaned.</p>

<p>But there is one more wrinkle. Recall what I said about stocks: most investment is short-term and speculative. Well, in the great casino that is Wall Street, bonds can also be bought and sold on secondary markets after the initial bond has been purchased.</p>   

<p>So, in this case, let&rsquo;s say Daniela buys that ten-year bond from Walmart, giving them $1000 and getting an extra $50/year in interest. But rather than sit with it and let the relatively small amount of money roll in, Daniela packages up the bond with four others of the same value she has purchased, and she sells them all to Bruno for an immediate cash payment of $6000.</p>

<p>Why would Daniela do this? Well, she just paid a total of $5000 for all five bonds, she immediately sold them for $6000, meaning that she just made $1000 in an instant. Not bad for a day&rsquo;s work. Why would Bruno do this? Well, in addition to the $5000, each bond is expected to pay an extra $500 in interest over the ten years. So, over the total lifespan of the bonds they should be worth $7500, meaning that Bruno&rsquo;s investment should earn him $1500 when the bonds mature. </p>  

<p>Realistically, of course, we know how casinos work. Bruno probably isn&rsquo;t planning to hold onto the bonds for ten years just to make $1500. He more likely has a plan to package them up with some other bonds and sell them. The secondary market in bonds means that people can go to the stock market and buy and sell bonds just like they were stocks, hoping to catch them when they are worth a smaller amount and then sell them when they are worth more. As always, the chaos of deregulated finance means that almost anything is possible, and only the very shrewd, very rich, and somewhat lucky will be the winners. </p>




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
