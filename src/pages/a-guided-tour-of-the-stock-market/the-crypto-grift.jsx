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
    l => l.path === "/a-guided-tour-of-the-stock-market/the-crypto-grift"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheCryptoGrift() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Crypto Grift</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


<h2>The Crypto Grift</h2>

<p>“But professor, there <em>is</em> a world currency! It&rsquo;s called crypto and it is the future of money!” </p>

<p>Ok, settle in my friends, you might not like what you are about to hear, but it is very important that you hear it. Crypto is not a form of currency, and there is no reason to think it ever will be. </p> 

<p>The hype train on crypto gathered a massive head of steam going into the 2020s, but already it has begun to collapse in the early part of this decade. Some of the most well-known economists have denounced crypto as a scam; <a href="https://www.bloomberg.com/news/articles/2013-12-04/greenspan-says-bitcoin-a-bubble-without-intrinsic-currency-value#xj4y7vzkg">Alan Greenspan</a>, <a href="https://www.cnbc.com/2018/06/07/warren-buffett-and-jamie-dimon-on-bitcoin-beware.html">Warren Buffett</a>, <a href="https://www.scmp.com/tech/enterprises/article/2146648/theres-bitcoin-bubble-says-alibaba-executive-chairman-jack-ma">Jack Ma</a>, <a href="https://www.bloomberg.com/news/articles/2017-11-29/bitcoin-ought-to-be-outlawed-nobel-prize-winner-stiglitz-says-jal10hxd#xj4y7vzkg">Joseph Stiglitz</a>, <a href="https://www.cnbc.com/2022/06/15/bill-gates-says-crypto-and-nfts-are-based-on-greater-fool-theory.html">Bill Gates</a>, <a href="https://www.businessinsider.com/paul-krugman-says-bitcoin-is-a-bubble-2017-12">Paul Krugman</a> and <a href="https://www.nytimes.com/2014/03/02/business/in-search-of-a-stable-electronic-currency.html?_r=0">Robert Shiller</a> are rarely in agreement on anything, but they all agree that crypto is a mirage, a bubble, a fraud, a money-laundering scheme and an example of the &lsquo;<a href="https://en.wikipedia.org/wiki/Greater_fool_theory">greater fool theory</a>.&rsquo;</p>



      <figure>
        <img
          src="/src/assets/modules/module6/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
       <figcaption>Charles Ponzi, shown here after his arrest in 1920, having lost around $20 million of his investors&rsquo; money (the equivalent of nearly $200 million today).
        <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Charles_Ponzi_mug_shot.jpg">US Goverment</a>, Public domain, via Wikimedia Commons 

            
          </span>
        </figcaption>
      </figure>

<p>As one of your assigned readings this week, I asked you to watch Doug Henwood&rsquo;s <a href="https://www.youtube.com/watch?v=0AAUrMuMPlo&ab_channel=TheGravelInstitute">short video</a> about crypto in which he describes it as a “Ponzi scheme.” We use this term to describe a con where some commodity with very little real value is sold as something that is about to blow up and you! the smart customer! YOU are going to get in on the ground floor! Your ticket to riches has arrived, so don&rsquo;t get caught waiting at the station! </p> 

<p>Then, once you are in, you realize that the commodity is worthless, and the only way you can make this profitable is if you find some other sucker stupid enough to buy the worthless thing from you. So, you had better keep the hype train running long enough to sell to the next fool, who will try to keep in running long enough to sell to the next fool, and so on. This is that &lsquo;greater fool theory&rsquo; in action. </p>

<p>These types of schemes are technically illegal, but with the world of finance so deregulated, it is easy to get around the rules that do exist. And the kings of crypto have constructed a very effective con. They claim to be offering the world&rsquo;s first universal currency, free from all government control, and if you buy it up now you will be way ahead of everyone else. </p>

<p>In reality, what they are selling you are lines of code that represent math puzzles solved by computers. Think back to our second module when we talked about what it takes to create a currency. In the early days, an ideal representation of value was something that was abundant and had some inherent value, like cows or precious metals. Crypto is not abundant (it costs a great deal to run the computer software to solve the puzzles that create the codes), and it has no inherent value (if the money system collapses, I would rather have a cow than a line of code that no computer can access). </p> 

<p>When money became more abstract, taking the form of coins, paper and bank accounts, people were given guarantees by state officials that these tokens would be upheld and their value would be protected. It was never perfect, there were always risks, and we have discussed the ways in which those risks have been magnified over the years. But most currencies continue to function because, in principle, they are guaranteed by the state and the institutional authorities that govern our money system. </p>


      <figure>
        <img
          src="/src/assets/modules/module6/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>El Salvador&rsquo;s President Nayib Bukele fashions himself a tech savvy crypto bro, but his experiment with the financial scheme has been a disaster for most people in El Salvador, who are overwhelmingly poor. Bukele&rsquo;s high-profile decision to make Bitcoin one of El Salvador&rsquo;s legal currencies has meant that the country now hosts many crypto conferences, parties and events, which has been the only real economic gain the decision has had. And while this means that the owners of a few resort hotels have been able to profit from the big events, for average people in the country the only real difference in their lives is that the government has squandered its tax revenues on computer codes that cannot be used to build hospitals and schools or pave roads and fund soccer teams.
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:02.23_%E7%B8%BD%E7%B5%B1%E6%8E%A5%E8%A6%8B%E8%96%A9%E7%88%BE%E7%93%A6%E5%A4%9A%E5%B8%82%E5%B8%82%E9%95%B7%EF%BC%8C%E4%B8%A6%E7%9B%B8%E4%BA%92%E4%BA%A4%E6%B5%81_(32936856621)_(cropped).jpg">總統府</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons

            
          </span>
        </figcaption>
      </figure>

<p>Crypto has none of these things going for it. There are very few reasons any government would give up its control over its monetary system by abandoning its own currency for crypto. Economists have <a href="https://www.fooledbyrandomness.com/BTC-QF.pdf">documented</a> that crypto possesses none of the defining characteristics of currencies and in the one recorded case where a politician made that foolish decision, it has been a <a href="https://www.cnbc.com/2022/10/13/el-salvadors-bitcoin-holdings-down-60percent-to-60-million-one-year-later.html">catastrophe</a>. Only a very small minority of people in that country&mdash;El Salvador&mdash;actually use crypto in their <a href="https://cointelegraph.com/magazine/what-actually-use-bitcoin-el-salvador/">daily transactions</a> (most people still use US dollars or Salvadoran pesos), and the country&rsquo;s central bank lost at least $60 million by converting savings to a commodity that has consistently lost value since 2021. </p> 

<p>And I want to draw your attention to what I just called it: a commodity. Crypto, be it Bitcoin, Ethereum or any of the other versions of this phenomenon, is undoubtedly a financial commodity. It is a &lsquo;paper claim to future wealth&rsquo; albeit without the paper. The problem is, compared to other pieces of finance, the claim to future wealth is extremely shaky. I can draw a picture of a bird on a napkin and tell you that someday it will be worth millions, but just because I say it does not make it true. </p>

<p>Crypto has so many influencers and celebrities telling us that the picture of the bird on a napkin is going to be worth millions, and they fill our media with the idea so often, that many of us get sucked into believing it. In believing it, we start to imbue it with value. By purchasing crypto, we actually drive up its market price, and this convinces other people around us that maybe they should also buy it, that maybe the hype is real! </p> 

<p>It is no different from any other stock being hyped up, except that when the hype dies out there will be absolutely nothing of value in your hand. </p> 

<p>If Apple stock gets overhyped, you might lose money on a bad investment, but you will still have a piece of the ownership of a big company. As long as Apple continues to be a profitable company, Apple stock will have some inherent value. </p> 

<p>If the Thai currency gets attacked by hedge funds, you might lose money by holding that currency, but you will still have something that most people in Thailand are going to use. When the dust settles, you will still be able to buy phat kaphrao on the Khaosan road in Bangkok. </p>

<p>But when Bitcoin and Ethereum crash for good, which they will, you will be left with absolutely nothing at all. Not even a picture of a bird on a napkin. </p>

<h3>NFT Craze and Crash</h3>

<p>On that note, if we want to get a sense of what the crypto market really looks like, we could simply take note of what happened to the NFT craze. For a very brief moment, our popular culture was overwhelmed with advertising for NFTs (non-fungible tokens). In purchasing an NFT, you would purchase the exclusive legal rights to ownership over some piece of art that supposedly existed on the internet somewhere. </p>

<p>The premise was that because each NFT represented a unique piece of digital art, it would be a completely unique asset that would forever have value. Once you owned the rights to it, you could sell those rights online for cash, in what basically was a stock market for individual pieces of digital art. </p> 



      <figure>
        <img
          src="/src/assets/modules/module6/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>As you can see, NFT art is often garish and uninteresting, perhaps to add emphasis to the fact that its only value is its exclusivity. But the idea that something has inherent value simply because it is exclusive is nonsense. The painting <cite>Mona Lisa</cite> is extremely valuable not just because it is the only copy but because it has had great meaning attached to it for hundreds of years for a wide range of historical and aesthetic reasons. The same cannot be said of the above.
        <br/><span>Photo by <a href="https://en.wikipedia.org/wiki/File:Various_Bored_Ape.jpgg">Yuga Labs</a>, reproduced under Fair Use, via Wikimedia Commons

            
          </span>
        </figcaption>
      </figure>

<p>The problem was that the whole thing was ludicrous. You might be able to claim ownership over the only existing picture of a cartoon ape with a moustache and cigar and blue beret, but that only has value if people all over the world are clamouring to own the rights to that art. Not many people, it turns out, are clamouring to own that art</p>.

<p>The value of NFT markets <a href="https://www.themanual.com/culture/are-nfts-dead/">collapsed</a> in 2022, entering the year with an average value of nearly $4000 and closing it out worth <a href="https://20137703.fs1.hubspotusercontent-na1.net/hubfs/20137703/REPORTS/2022/NonFungible_NFT%20Market%20Report%20_Q32022.pdf?utm_medium=email&_hsmi=228481357&_hsenc=p2ANqtz--lYrCgRAiHtdZO3o2yF0bqGd_faPGqJThkcySzx-KzVLYGadn4KE4UCgmAokCicH9WGyRYB8DaSu2nuJig-zEeO4DE1A&utm_content=228481357&utm_source=hs_automation">around $150</a>. Bad luck for Jimmy Fallon, it seems, whose <a href="https://www.forbes.com/sites/danidiplacido/2022/01/25/awkward-moment-between-paris-hilton-and-jimmy-fallon-shows-the-absurdity-of-nfts/?sh=3a0a70b36ade">cringeworthy efforts</a> to promote NFTs on his show were evidently motivated by his own financial interest in one of the biggest NFT platforms. Jimmy&mdash;<a href="https://www.avclub.com/jimmy-fallon-sued-bored-ape-nfts-gwyneth-paltrow-madonn-1849879075">now being sued</a> for his grift&mdash;wanted you to buy his pictures of apes because he would have profited from your purchase of the worthless art. </p>

<p>The NFT crash is a taste of what is to come with the entire crypto market. The real lesson we should take away from the crypto craze is what it tells us about the state of our overall economy. When the rich resort to selling us junk like crypto, hoping to suck us into scams rather than selling us real commodities with value, it is usually a harbinger of crisis. The last major wave of Ponzi schemes and financial scams of this nature was in the 1920s, on the verge of the Great Depression. </p> 

<p>There are several reasons why it often happens this way, but two stick out. First, with capitalism entering a crisis, profits are harder to come by and&mdash;as you now know&mdash;finance is often a place to turn to in such times. If profits can&rsquo;t be found in the usual financial channels, shadier avenues can sometimes be found. </p> 

<p>Second, in good economic times, people feel like they are making enough money to live decent lives, and they are less likely to be tempted by &lsquo;get rich quick&rsquo; schemes. But in hard times, when we are working longer hours, but still struggling to pay for groceries and rent, we are much more receptive to the fantasy of making &lsquo;one great investment&rsquo; that changes our life. The sellers of crypto and NFTs and other such scams prey upon our desperation to sell us worthless junk that keeps their profits flowing, but empties our own accounts. </p> 
 
<h2>Derivatives</h2>

<p>When something on the financial markets seems really simple (e.g., “crypto is a new currency, buy it now because it is the future”) it is usually being marketed to inexperienced investors to trick them into buying something that will ultimately lose value. On the other hand, when something on financial markets seems very complicated (e.g., check out these <a href="https://www.traileraddict.com/untitled-michael-moore/derivative">equations for derivatives</a>) it is usually a tool used by very experienced traders to manipulate the market to their advantage. </p> 

<p>Derivatives, as the video I linked above illustrates, are impossibly complicated &lsquo;paper claims to future wealth.&rsquo; There is no way I could adequately explain them to you here that would capture the myriad ways they operate and the labyrinth of directions they can go. I will provide you with the most basic explanation that I can, with the promise that I will never ask you to explain derivatives on a test, and on the understanding that the key takeaway here is that these financial instruments are so complex that they add layers of risk into the market that even people in the industry cannot comprehend. </p>

<p>The term &lsquo;derivatives&rsquo; comes from the fact that the value of these paper assets is &lsquo;derived&rsquo; from other assets, and their value will typically move with those other assets. A derivative based on gold, for instance, will usually move in value depending on the price of gold. </p>

<p>But how it will move is a mystery usually known only to the holder of the derivative. Derivatives are usually broken into two categories, locks and options, both of which tend to postpone the actual transaction of an asset into the future. Locks, as per the name, lock the buyer into making a transaction in the future. Options give the buyer the option of not following through on the transaction. </p>

<p>Let&rsquo;s look at one from the first category, called a &lsquo;future.&rsquo; Futures contracts are locks, because when a trader buys a &lsquo;future&rsquo; they are locking themselves into purchasing some asset in a future at a price determined today. Maybe I think the value of General Motors stock is going to go up now that Tesla cars are proving to be <a href="https://www.businessinsider.com/tesla-stops-tunnel-pileup-accidents-driver-says-fsd-enabled-video-2023-1">extremely dangerous</a> on the roads. </p> 

<p>So, I buy a futures contract where I agree to purchase 500 shares of General Motors stock in the year 2030, but when I make that purchase in 2030, I will pay the <em>current</em> price. So, if the stock goes up in value between now and 2030, when I buy the shares in 2030, I will be buying them at a bargain discount. On the other hand, if I am wrong and GM stock drops in value, I am locked into buying them for whatever the price was when I bought the &lsquo;futures&rsquo; contract. </p>


      <figure>
        <img
          src="/src/assets/modules/module6/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>A mathematical formula for a derivative. Seems simple enough, right?
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Derivatives_PRDC.png">MalinTokyo</a>, Public Domain, via Wikimedia Commons

          </span>
        </figcaption>
      </figure>

<p>Pretty bizarre stuff, I will admit, and we might reasonably ask ourselves why this sort of thing is a normal part of the financial system. How is it helping the economy to have people playing such bizarre games with money that could be used to fund hospitals or build schools? </p>

<p>Hold that thought because I want to introduce you to the even stranger side of derivatives, the options. Imagine the same scenario as the above, gambling on the future price of GM stocks. But this time, the buyer is not locked into buying at the future price; they have the option of either paying the price it was worth when they signed the &lsquo;option&rsquo; or the 2030 price when the time comes. In fact, with some &lsquo;options&rsquo; you don&rsquo;t even need to follow through on buying the stock at all. And the seller does not have to follow through on selling the stock. Everyone has options, hence the name. </p>

<p>Confused? I don&rsquo;t blame you. Derivatives are tools used primarily by highly experienced traders to hedge against risk and game the system to their advantage. Think of it like hyper-advanced sports betting, but with incredibly complex rules that only a handful of people understand. Because those handful of people understand the rules&mdash;and are often also the people who <a href="https://www.oecd.org/corruption/integrity-forum/academic-papers/Wirsching.pdf">create the rules</a>&mdash;they are in a position to use them to their advantage. </p>

<p>For the rest of us, the derivatives market is a dangerous place. Individually, we are not likely to be able to play those markets with the confidence and security required to turn big risks into big rewards. And at a broader societal level, we are all harmed when excessively risky behaviour in derivatives markets causes the system to go into crisis and convulsion, as it did dramatically in 2008. Let&rsquo;s finish this module by looking at those convulsions one more time. </p> 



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
