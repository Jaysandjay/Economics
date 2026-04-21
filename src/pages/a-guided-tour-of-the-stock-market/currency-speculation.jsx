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
    l => l.path === "/a-guided-tour-of-the-stock-market/currency-speculation"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CurrencySpeculation() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Currency Speculation</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

     
  <h2>Currency Speculation</h2>

<p>Since we have been talking about currencies, let&rsquo;s quickly address something you already know a bit about: currency speculation. Just as people speculate on the value of stocks, bonds, and other financial assets, they can go to a FOREX (foreign exchange) booth and speculate on the value of currencies.</p> 



<figure>
        <img
          src="/src/assets/modules/module6/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>We are very familiar with foreign exchange shops like this one in Tehran, but while we usually think of them as simply a necessary part of international travel, speculators see opportunities to make profits. A few governments take steps to try to manage the value of their currency by restricting the ways it can be traded; usually this means that the central bank of that country sets the price of the currency in relation to another currency. In practice, this restriction usually means attaching a currency to the value of the US dollar. The Chinese currency, for instance, was for many years pegged at about 8 yuan to 1 US dollar. Today, the system is a bit more complicated, but the value of the Chinese currency remains tethered to the value of the dollar. 
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Foreign_exchange_market_of_Tehran,_9_April_2018_(23648).jpg">Fars Media Corporation</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via Wikimedia Commons

            
          </span>
        </figcaption>
      </figure>

<p>It&rsquo;s fairly simple: do you think the value of the Mexican peso is going up? Then switch some of your Canadian dollars into pesos and let the value rise. Then, when you think the peso has maxed out its value, change your pesos back into Canadian dollars and you&rsquo;ll have more than when you started. </p>

<p>Of course, this is the fairytale version of currency speculation. In reality, your ability to perfectly predict these changes is extremely limited, and as with other financial dealings, if you are betting with your last dollar, you&rsquo;re likely going to lose it. But for the big players with millions of dollars of disposable cash, playing the currency markets is another way to turn money into more money. </p> 

<p>But the very fact that currencies can be treated as financial commodities to buy and sell brings us back to the philosophical problem we identified last lesson. Money, as we have discussed, exists to <em>represent</em> the value of real commodities like trumpets and TVs and Toblerone bars. Money is not supposed to be the commodity. </p> 

<p>But in a world where there are multiple different currencies floating around in a free, global market that assigns them an ever-changing rate of exchange, currencies become just another &lsquo;paper claim to future wealth&rsquo; to be gambled in the great casino of finance.</p>

<p>Conceptually, there is only supposed to be one &lsquo;money.&rsquo; When we discussed money in the second module, we followed its development in contexts where entire societies were unified by one form of money. If this logic had been maintained, we would today have just one single currency, agreed upon by all, and not subject to the whims of currency-trading Wall Street gamers. </p>

<p>But the real world is complicated, and as capitalism expanded from the Sixteenth to the Nineteenth Centuries, the system it developed was one divided by nation-states, each with their own government and legal systems, and each with their own currency. Maybe now, we might think, they should all come together and agree to just create one currency! Sounds simple, but imagine trying to get everyone to agree on which currency to choose and how it should be valued. And imagine how upset it would make those Wall Street suits who profit from currency speculation. Thus, there are many roadblocks to creating a more rational monetary system. </p>


 <figure>
        <img
          src="/src/assets/modules/module6/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Nothing is ever simple in the United States! While the gold standard may seem like a straightforward and rational measure to maintain the stability of currency, using the gold standard was a contested issue in the United States with many people believing it would somehow diminish American autonomy and independence. There was also an understandable distrust on the part of average people about economic wizardry from the robber-barons who had overseen the 1873 Crash and the subsequent recession. This 1896 map purports to show which states supported the gold standard, which states wanted an American-only silver standard, and which states just weren&rsquo;t sure.
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Gold_Standard_Debate._LOC_2013586205.jpg">Hamilton, C.</a>, Public domain, via Wikimedia Commons
            
          </span>
        </figcaption>
      </figure>

<p>In fact, some of you might know that there have already been attempts to make the system a bit more coherent. One thing we didn&rsquo;t talk about in our history of capitalism was that there was something literally golden about the Golden Age; from 1941-1971, the world economy was anchored by the value of gold. It was agreed in the capitalist countries that one US dollar would be worth 1/36 of an ounce of gold, and all currencies would be linked to the dollar such that any person who wanted to get rid of their paper money and trade it for gold could do so. </p>

<p>This was called the &lsquo;gold standard&rsquo; and it was actually the second time world currencies had been linked to gold in an effort to give them some stability and certainty. But in both cases, eventually, the gold standard fell apart. In the first case, it was the First World War and the competition between leading capitalist powers led many to pull out of the system. The second time, it was the United States, fearful that it had printed too many dollars to keep up with its supply of real gold, that chose to unilaterally cancel the arrangement. </p>

<p>Incidentally, since the early 1970s, the US dollar has become the world&rsquo;s primary reserve currency. When the link to gold was broken, central banks around the world decided they wanted to hold a certain amount of their savings in currencies that they felt were stable and would retain their value even during a crisis. The US dollar was considered the strongest currency for that purpose, since the US economy is at the centre of world capitalism. The upshot for the United States is that it can mint a massive amount of US dollars without fearing inflation, because banks around the world are always happy to stash US dollars. There are many benefits to this, for the US government, and I discuss them <a href="https://www.tandfonline.com/doi/abs/10.1080/19187033.2007.11675090">in some detail here</a>. </p>


 

    
      <p>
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
