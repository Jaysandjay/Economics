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
    l => l.path === "/a-brief-history-of-the-economy-part-2/the-crash-of-2008"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheCrashOf2008() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Crash of 2008</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Crash of 2008 </h2>

      <p>
        Eventually, people just couldn't afford to make the payments on the loans they had been given. Those loans had been bought and sold and re-packed a million times over in the realm of finance, as we discussed in Module 2, and it meant that big financial firms like Lehman Brothers were holding millions—even trillions—of dollars in 'toxic assets' (pieces of paper that had once been valuable and became worthless). These financial wizards had created a house of cards that collapsed on top of them and so, as of 2008, capitalism found itself staring into the abyss of crisis yet again.
      </p>

      <p>
        The slow-acting spark for the 2008 crash was the bursting bubble of 'subprime mortgages.' In simple terms, mortgages are large loans that banks provide to people who want to buy a house. Houses are too expensive for most people to buy in cash, so they ask the bank for a loan and promise to pay it off over many years while they live in that house.
      </p>

      <p>
        But remember: by the mid-2000s, neoliberalism had dramatically pushed down the wages of working people and created all kinds of new costs. Life was expensive and we just didn't have the money to be buying houses. But the system needed us to keep buying things and real estate is a very important industry, so the banks offered mortgages—loans—with extremely low interest rates.
      </p>

      <p>
        You remember interest rates from Module 3. If you want someone to borrow money, you set a low interest rate. So, the banks offered people mortgages with interest rates that were called “subprime” because they were lower than the prime interest rate which normally provides a baseline. And this was during a period when the prime rate tended to be already very low.
      </p>

      <p>
        Imagine if you, as a working person, are offered a loan that starts out with interest rates that are almost zero so that you can buy a house. This sounds like the greatest deal on earth. So, you take it! Of course you do. The bank knows that you're not making much at your job at Walmart, but if they approve your loan they must know what they're doing right? They're the bank! They mention to you that after 4 or 5 years, the interest rate on your mortgage will go up, and it will go up more and more over the years.
      </p>

      <p>
        “But don't worry about that! You're approved. You're moving up in the world. We have confidence that you will keep making money and you'll have no problem as the interest rates go up.”
      </p>

      <p>
        The banks did not and could not have any certainty that it would be 'no problem' but they didn't care. The priority was to keep people spending right now. And in the meantime, they would have that big piece of debt to gamble with at the casino called Wall Street. Throughout the financial system, in fact, there was an understanding that this was all incredibly risky. But they convinced themselves that it would all, somehow, work out.
      </p>

      <p>
        It didn't. When those mortgages' higher interest rates began to kick in, many of the people couldn't afford to pay them. Their jobs at Walmart didn't bump up their wages, they hadn't been promoted, and they didn't win the lottery. Capitalism was still capitalism, and they were still the working poor. When they couldn't afford to pay their mortgage, the bank kicked them out of the house and repossessed it with the intention of selling to some other fool. But somewhere out there in the financial system was a big piece of finance based on the original fool's mortgage. And it just became worthless because that 3is broke.
      </p>

      <p>
        But are working people really the fools here? All we wanted was to live comfortably and if the bank offered a mortgage, why wouldn't we take it? Arguably, the real fools were in those big banks playing with our money.
      </p>

      <p>
        This house of cards collapsed in September 2008 when the largest financial institutions on Wall Street imploded—Lehman Brothers, Citigroup, Merrill Lynch, Freddie Mac, Fannie Mae, AIG, Wachovia and others—sending the entire global capitalist system into a crisis which it only barely survived. These banks were heavily invested in bundles of mortgages, which they bought and sold amongst themselves, but when people started to look closely at their balance sheets, it became clear that many of these mortgages were the 'subprime' mortgages whose original debtors couldn't pay their debts.
      </p>

      <p>
        These 'paper claims to future wealth' no longer reflected any future wealth. They were just paper. There were so many of these worthless pieces of paper that many of the banks were, in fact, bankrupt.
      </p>

      <p>
        It was a wild week on Wall Street, and it looked like a repeat of 1929. Fears of a global Great Depression were real. Under the threat of a total and catastrophic economic meltdown, the US government agreed to give a “bailout” to the largest financial firms, calling them “too big to fail” and claiming that we would all suffer if they were allowed to go bankrupt. One of the first acts of the Obama administration was to give trillions of dollars to the banks that had lost that money through their own choices.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image20.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            In June 2007, when this photo was taken of Lehman Brothers' midtown Manhattan head office, they were one of the most profitable investment banks in America, and it seemed like nothing could diminish their power. Barely a year later, Lehman Brothers was bankrupt. Check out this very good micro-level analysis of the Lehmans crash, if you're interested. One last interesting note about Lehmans; one of its high-level executives in the lead-up to the crash was Joseph Gentile, who moved on after the crash to become Chief Administrative Officer at the Silicon Valley Bank… which itself crashed in early 2023, losing $80 billion and setting off a new set of bank bailouts.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by Felix Lipov / Shutterstock
            
          </span>
        </figcaption>
      </figure>

      <h2>The Great Recession</h2>

      <p>
        For better and for worse, the Crash of 2008 did not set off the full crisis that was building. Obama's decision to bail out the banks steadied the system and kept it floating along for another decade. But the cost of that steady ship was yet another dose of pain and austerity for the working classes, who suffered even worse in the 2010s in what has been called a Great Recession (recession is a term for a milder form of economic depression.)
      </p>

      <p>
        Was Obama right to say the banks were “too big to fail?” Perhaps he was; these institutions are at the centre of our economic system. At the same time, they are also incredibly profitable corporations who reward the relatively small number of people in their companies with huge salaries and bonuses. They failed at their own game and brought us all down with them, and so we gave them trillions of dollars to try again… I doubt our government would be so generous to you or me if we ran our businesses into bankruptcy.
      </p>

      <p>
        The bailout money kept capitalism functioning, but the money that saved them was money that was supposed to be spent on whatever was left of the Keynesian welfare state, on hospitals, food banks, welfare systems, highway repair, public transportation. Money that might have been used to create a subsidized child-care program; or to make sure that every person can always have free medical care for any illness or injury; or to ensure that everyone has a roof over their head.
      </p>

      <p>
        Instead, it was gifted to the banks, whose managers rewarded themselves with lavish bonuses and changed little about their operations in the ensuing decade. The bailouts pumped liquidity (money) into the system, which prevented a full-fledged collapse in 2008. But this massive transfer of wealth from the public purse to private corporations meant that the US government had little money left over to spend on public institutions like education, welfare, or social housing.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image21.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
          The bailout prevented a collapse of the global banking system, but it also forced working people to suffer the pain of a crash they didn't create. This injustice led to a swell of anger against corporate greed that culminated in the Occupy Wall Street movement, in which protesters filled public spaces across North America (and the world) to demand that the rich be made to pay for the crisis. Ultimately, the protests did not impact policy; Obama's campaign promises of 'hope' and 'change' did not pan out, and his time in office (2008-2015) saw a marked decline in the standard of living for the poorest Americans. It also set the stage for the crisis we are now living through.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by lev radin / Shutterstoc
            
          </span>
        </figcaption>
      </figure>

      <p>
        The decade that followed the 2008 crash was a decade of 'austerity'—meaning even lower wages and fewer social services—and the only way the ruling class was able to keep the machine moving was by continuing to give us access to credit. Interest rates were even lower than they had been in the early 2000s, and this cheap credit was what sustained our economy through the 2010s. But it is now unraveling in the wake of the COVID-19 pandemic.
      </p>

      <p>
        The pandemic shutdowns in early 2020 exposed just how precarious the capitalist economy had become. Even the very brief periods of lockdown (public health measures that saved lives) were met with protest from businesses that desperately needed to keep exploiting their workers to allow the profits to flow. When those businesses got what they wanted, workers were exposed to the virus and often got sick and died, to keep the profits rolling for the owners of meatpacking plants and box stores and Amazon, whose owner celebrated by taking a trip to space.
      </p>

      <p>
        But no amount of “let's get back to normal” could get the economy back to normal, because the problem wasn't COVID. The problem was, and is, that most jobs do not pay people enough to cover their basic costs of living. If we can't cover our basic costs, then we certainly can't pay for any of the extra things capitalism wants/needs to sell us.
      </p>

      <p>
        For two decades we continued to buy things because we had almost unlimited access to cheap credit. Now, that cheap credit is drying up, as interest rates are being driven back up to try to rein in the inflationary dynamics it has set off. These higher interest rates will throw millions of people out of their homes and make it impossible for them to keep buying cars and going on vacations and paying for eleven different streaming services.
      </p>

      <p>
        What will capitalism do as this starts happening? I don't know.
      </p>

      <p>
        It does not appear at the moment that there is any particular solution to the problem being pursued, besides to let it play out and hope it doesn't create a complete social breakdown. As usual in a situation like this, junky financial assets are being pushed upon us—investments with absolutely no underlying value from cryptocurrencies to non-fungible tokens (NFTs)—all destined to collapse soon, earning a quick buck for their pushers and pain for their buyers (more on this next week.)
      </p>

      <p>
        When Joe Biden ran for the US Presidency in 2020, he had to convince his party that he was a better candidate than the very popular Bernie Sanders; Sanders was promising a kind of Keynesian program of reform, so Biden claimed he would do the same. Once in office, Biden's reforms fizzled into almost nothing. Is there some other plan that will materialize in the coming years?
      </p>

      <p>
        Looking around in the mid-2020s, one can't help but feel nervous about what the future holds. But understanding these problems is the best first step to charting our solutions for them. In these last lessons we have developed our sense of how we got here. Next, we will zero in on specific elements of the system as it currently stands to see what kinds of policies might have the impacts we would want.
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