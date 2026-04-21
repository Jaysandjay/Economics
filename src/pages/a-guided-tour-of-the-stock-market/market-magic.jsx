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
    l => l.path === "/a-guided-tour-of-the-stock-market/market-magic"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function MarketMagic() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Market Magic</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Market Magic </h2>

      <p>
        The realm of finance is often portrayed like some sort of magic show—you invest your $20, and a man in a fancy hat waves a wand, and POOF! You’ve got $30. Wealth has been conjured out of a hat with no one having to do anything.
      </p>

      <p>
        This ‘magical’ effect is magnified by the fact that a lot of the language of economics and finance sounds very complicated and technical, making normal people feel like we can’t possibly understand it. Words like ‘stocks’ and ‘bonds,& rsquo; ‘shares,‘ ‘equity,& rsquo; ‘hedging‘ or ‘leveraging’ are used primarily by people in that field, and they act as a gateway to the club. If you don’t know those words, you might feel like you can’t participate in the discussion, and you should just let the financial wizards work their magic. (Just wait until we get to ‘collateralized debt obligations’ and ‘mortgage-backed securities!’)
      </p>

      <p>
        We call such terms jargon (I know, it’s a weird word to describe weird words), and they often serve to scare people away from expressing opinions about these things. But let’s not be intimidated by economic language because—when you strip away the strange words—it‘s all pretty simple to understand, and we need to participate in the discussion if our own interests are ever going to be taken into account.
      </p>

      <p>
        Yes, indeed, magic can usually be explained by science, and in this course we are doing social science.
      </p>

      <p>
        So while it may seem strange when wealth just goes up or down on a ticker somewhere on Wall Street—like Tesla’s stock price rising to over $400 in 2021 and dropping to barely $100 in 2022—everything that happens in the realm of finance is still premised upon what happens in the real world. We live in a time where a great deal of our attention is drawn to the financial world, but, as you now know, this is due in part to the fact that the real economy is in deep trouble, and finance is the miracle cream we hope will cover that up.
      </p>

      <p>
        But there is no miracle cream and no magician in a fancy hat. All wealth is produced by someone, somewhere, usually for low wages. In this lesson we will work through a range of different forms of finance to arrive back at the places upon which it is all founded: the farms, factories, depots and delivery apps owned by the world’s largest corporations.
      </p>

      <p>
        It is these corporations that issue stock, one of the central elements of the realm of finance and the nominal reason for the existence of stock markets, and that is where we will begin.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module6/image1.png"
          style={{ width: "20%", height: "auto" }}
        />
        <figcaption>
            With so much of our economic system mystified and made to seem like magic, it is easy to get tricked by people offering us rules and guidelines for how to get rich. If it were that simple, the 27 million people who read Rich Dad, Poor Dad would all be rich! But the lead author of this bestselling book, Robert Kiyosaki, was not rich before his book became a hit, which should make us wonder how he could have possibly known the secrets of becoming rich. In fact, most of his book is nonsense, and even his primary tale about the rich father of his friend appears to have been an invention. Kiyosaki’s story does illustrate one thing: people are understandably desperate for a way to get some wealth and will believe almost anything—even a con artist like Kiyosaki—to help them get there.

          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Book_6.jpg">
              Lhekha
            </a>
            
          </span>
        </figcaption>
      </figure>

      <h2>The Big Players</h2>

      <p>
        From the outset, as we begin discussing the various forms that finance can take, there is one thing we need to be very clear about: the overwhelming majority of the transactions of these assets is undertaken by the very rich. In fact, most of the volume of financial trades that take place involve massive corporations and banks, not individual consumers. This fact has long been acknowledged by the largest financial institutions, which cater and market most of their financial assets to the rich.
      </p>

      <p>
        I start with this point because it is easy to slip into the mindset where we imagine ourselves as the trader, wheeling and dealing on Wall Street (or at least on our laptop), and making big money by playing the markets. This fantasy is a lot of fun, just like the fantasy where you are the top NBA prospect—the next Steph Curry!—and every team is trying to sign you. While it is technically possible that you, the student reading this lesson, will be the greatest 3-point shooter in history… it is exceptionally unlikely.
      </p>

      <p>
        The same is true of our ‘play the market’ fantasy. Playing the market is similar to going to a casino; there is no rule against winning at the casino, the games are fairly clear, and you have the legal right to play. But mathematically, the games are designed such that the casino will ultimately be the winner. A handful of patrons might leave with more money than they started, but the majority will lose. This is because the casino games have been designed with odds that ultimately favour the house.
      </p>

      <p>
        The world of finance is very similar. Of course, you could put $50 on a stock right now and an hour later you might have $52 and you might think, “see! The professor is wrong, he doesn’t have the gift for investing that I have!” That may be true, but it is also true that in the long run you are likely to lose that extra $2, and maybe the original $50, for two reasons:
      </p>

      <ul>
        
        <li>
          The financial markets are far more complicated than they appear, and even those people who spend their whole lives working in them still often fail to accurately predict their movements, which means normal people with normal jobs are at a tremendous informational disadvantage.
        </li>

        <li>
          The financial markets favour those who have a huge amount of money available to risk, and who do not have to worry that one bad trade could prevent them from paying the rent or tuition, meaning normal people with normal jobs are at a tremendous resource disadvantage.
        </li>
      </ul>

      <p>
        Playing the markets with your last $100 is a losing venture, because the markets are set up to benefit those who are playing with $1,000,000 that they don’t really need. Playing with large volumes of money and being unafraid of losing money is the way some traders are able to make profits in the realm of finance, and that kind of gambit is simply unavailable to most of us.
      </p>

      <p>
        So please do not think of this lesson as my offering you a menu of financial options to choose from. Rather, we are surveying the behaviour of the wealthiest corporations and individuals and how they have maintained their profitable earnings even when the normal processes failed (for instance, when General Motors was failing to make profits by selling cars, it made up for this failure by generating profits from its financial transactions) so that we can better understand how this system actually affects us.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module6/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The fact that finance is the realm of the rich is not a conspiracy theory; it is simply an economic reality that has long been understood in the industry. While big firms like Citigroup have certain products that they market to working people—mortgages and crypto, for instance—the majority of their products are for the super-rich or, as they themselves called them, the ‘plutocrats.’ In a leaked report from 2005, Citigroup analysts acknowledged that they needed to focus on “rich consumers, few in number, but disproportionate in the gigantic slice of income and consumption they take” as opposed to “the rest, the ‘non-rich,’ the multitudinous many, only accounting for surprisingly small bites of the national pie.” While the banks do not usually talk about these things openly, it is only sensible that they would want to understand exactly who their customers are and what they can hope to sell them. High finance is sold to the rich, because it is only the rich who can really afford to play.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Citi_Field_NY_Mets_202.jpg">
               Zakarie Faibis, 
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/4.0">
               CC BY-SA 4.0, 
            </a>
            via Wikimedia Commons
          </span>
        </figcaption>
      </figure>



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
