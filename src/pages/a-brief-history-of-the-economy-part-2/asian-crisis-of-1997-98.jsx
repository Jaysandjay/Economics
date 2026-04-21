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
    l => l.path === "/a-brief-history-of-the-economy-part-2/asian-crisis-of-1997-98"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function AsianCrisisOf199798() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Asian Crisis of 1997-98</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Asian Crisis of 1997-98 </h2>

      <p>
        It became clear that a new crisis was brewing in the mid-1990s. The neoliberal recovery was faltering. The 'globalization' of capitalism had created new spaces of rapid capitalist development in places like Thailand, Malaysia, Argentina and Brazil, but workers in these countries were too heavily exploited at their workplaces to be able to emerge as a consumeristic 'middle class.'
      </p>

      <p>
        The first spark was set off in 1997, when currency speculators sent the Thai economy into a freefall. The speculation in question was actually a coordinated financial 'attack' conducted by US hedge funds against the Thai currency, the baht. (We will talk more about this in a few weeks but, essentially, a huge block of wealthy investors bet against the Thai currency, causing it to crash.)
      </p>

      <p>
        This sent the Thai economy into crisis, which soon triggered a dramatic meltdown all throughout the East Asian economic zone in 1997-98. In the ensuing years there would be aftershocks in the form of economic meltdowns in other 'emerging' capitalist markets like Brazil, Argentina, and Russia. The hedge fund attacks were the spark, but not the cause.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image18.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The crisis in Thailand began in June 1997 and by October the scene at the Stock Exchange of Thailand in Bangkok was a disaster, as traders watched the economy melt down while protests against the Thai government raged outside.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by Sakchai Lalit / AP
            
          </span>
        </figcaption>
      </figure>

    
      <p>
        The cause of the problem was as old as capitalism itself. Capitalist businesses are driven by competition to exploit their workers as much as they possibly can. But in successfully exploiting the working classes, they undercut their own ability to sell their products because working classes people are also consumers. And poor consumers cannot purchase commodities.
      </p>
    
      <p>
        By the early 2000s, two decades of neoliberalism had broken the working classes. We lost our ability and often our willingness to fight back against the businesses that exploited us; fewer and fewer workers had union protection and fewer of us went on strike. The services that helped us out when our wages faltered were being reduced or taken away. Welfare was cut, unemployment insurance was made more difficult to access, health and dental care was increasingly privatized, pensions were reduced and support for the elderly and disabled were slashed; all of the mechanisms by which we cared for one another were slowly being taken away or replaced by for-profit systems that were inaccessible to the poor.
      </p>
    
      <p>
        With all of these factors working against us, people grew increasingly poor and desperate. The capitalist classes may not have cared about this from a compassionate perspective, but they did have a concern, because how were we going to buy their products if we couldn't afford care for our elderly parents? How would we buy a new house if we couldn't pay for our kids' daycare? Where was the money for a vacation cruise if it was all going to pay for dental bills?
      </p>

      <h2>The Financial Frontier</h2>
    
      <p>
        The crisis of 1997-98 rocked the East Asian economies in ways that have never fully recovered. And it signaled what would happen everywhere if a new solution wasn't found. So, in the late 1990s, the leaders of capitalism, especially in the United States, turned to an old trick they learned in the 1920s: they de-regulated the realm of finance.
      </p>
    
      <p>
        I briefly mentioned this in our last lesson, but here's a quick reminder. After the First World War, with the Fordist boom running out and colonialism failing to generate the boost capitalism needed, bankers opened up the realm of finance to try to keep the engine of capitalism running. Recall in Module 2, I described finance as 'paper claims to future wealth,' or pieces of paper that their owner hopes will someday be equivalent to real money. When we walked through the various forms that finance can take, I'm sure you noticed that it was all pretty precarious.
      </p>
    
      <p>
        You would be right to think so. Sometimes there are tight rules (regulations) placed around what kinds of things can be done in the realm of finance to minimize the risks that the finance can place upon the system as a whole. But when the system is already in bad shape, sometimes the leaders of our capitalist economy open up finance and turn it into a crazy casino to try to get things rolling.
      </p>
    
      <p>
        This is what they did in the 1920s, and it certainly made things roar for a few years. But, in scrapping the regulations that kept finance in check, they opened up all kinds of bizarre and risky behaviour, which ultimately led to the crash of the entire stock market in 1929—the spark that set off the Great Depression.
      </p>
    
      <p>
        Fast forward to the late 1990s. This time will be different, right?
      </p>
    
      <p>
        Of course not. The de-regulation of finance in the late 1990s had an almost identical impact; it delayed the crisis by about a decade, but set the stage for a more dramatic collapse. In 2008, everything came crashing down, and it was much worse because of the ten years of casinorama that had preceded it.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module5/image19.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The Bill Clinton governments (1992-1999) drew attention to their elimination of regulations – what they called 'red tape' – to give businesses a free hand to do whatever they wanted. Most of the rules they scrapped were designed to prevent big financial firms from speculating wildly on complex financial assets that carried huge risks. The Clinton administration was trying to sustain the profits of neoliberal capitalism but the effect of his deregulation was to set the table for the Crash of 2008 and our current crisis.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by Marcy Nighswander / AP
            
          </span>
        </figcaption>
      </figure>
    
      <p>
        So, was the de-regulation of finance just a complete blunder? Why would they do something so obviously destructive?
      </p>
    
      <p>
        Remember, the problem was workers were not making enough money to be able to afford to buy the things capitalists were producing. So, one way you could potentially deal with that problem would be to loan money to the workers. A person working two jobs at McDonalds and Starbucks might not make enough money to buy a Mazda 3, but if you tell them they really need a Mazda 3 and the bank offers to give them a loan and Mazda offers them a long-term payment plan… well, great! McDonalds and Starbucks still get cheap, exploitable labour to profit from. Mazda still gets to sell its product to realize a profit. The bank gets to charge interest on the loan it extended to that person, and the worker gets to drive a Mazda 3. Everyone wins! For now.
      </p>
    
      <p>
        That is how the economy was kept afloat between the late 1990s and the late 2000s. The extension of credit—loans—to working people allowed us to keep buying things even while our jobs paid less and less. With access to credit, we could still buy houses, cars, and other products, and the motor of capitalism kept chugging along. Meanwhile, the debts we owed to the banks could be bought and sold among the titans of Wall Street to create massive and extravagant profits on the premise that those pieces of paper would someday be valuable as we paid off our debts.
      </p>
    
      <p>
        But if you've ever seen the old cartoons where Wile E. Coyote runs off a cliff and for the first few seconds he doesn't notice…
      </p>
    
      <p>
        …then, he notices, and falls…
      </p>
    
      <p>
        …well, that was capitalism from 1998-2008. In 2008, it looked down, and it fell.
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