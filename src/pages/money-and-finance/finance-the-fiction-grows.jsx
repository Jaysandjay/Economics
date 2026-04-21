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
    l => l.path === "/money-and-finance/finance-the-fiction-grows"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function AboutThisCourse() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Finance: The Fiction Grows</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Finance: The Fiction Grows</h2>

      <p>
        If the existence of paper money builds a kind of instability into an economic system, as we have seen, then the existence of finance is a bit like building a sandcastle at the summit of a house of cards.
      </p>

      <p>
        What is finance? Have you ever tried to explain it? We talk about it all the time, and often we just use it as a word that vaguely describes “money stuff.” But finance is a specific form of money: it is pretend money.
      </p>

      <p>
        I'm not being silly. It is pretend money, or a paper claim on future wealth.
      </p>

      <p>
        At its core, finance is the realm of debt. Finance is when people loan or borrow money, and then use the existence of that loan to generate new profits. Finance is a great way for people who have money to make more of it, by squeezing people who need money. And it takes the risk built into money systems and multiplies it... which is why it shouldn't have been any great surprise in 2008 when the financial system collapsed into crisis, sending the five largest financial firms in the world into bankruptcy and wiping out the savings of millions of working-class people around the world. But we will get to that in a moment.
      </p>

      <p>
        First, let's be sure we understand finance. Suppose for a moment we were a real class in a real classroom doing a real lesson. It is 3:00 in the afternoon and Gareth is feeling sleepy, so he decides to get a Booster Juice. But he doesn't have any cash, so he asks me if he can borrow $5 to buy a smoothie. Sure, I can do that, I've got the cash and Gareth is looking pretty parched.
      </p>

      <p>
        My real motivation is that I want to charge Gareth interest. For each day that he doesn't pay me back, I will demand $1. Steep interest rate, I know, but hey I'm the lender here so I get to decide! So, we make the deal and I give Gareth a $5 bill and he gives me a piece of paper that says “Gareth owes Tyler $5 and will pay $1 in interest each day until he pays back in full.”
      </p>

      <p>
        BOOM. We just created a financial commodity. That piece of paper that says Gareth owes me money is a thing that I can profit from. Out of thin air, we have created a valuable commodity. And since it is such a great deal for me, I am going to offer the same to everyone in the class. Shantelle, Olga, Jaspreet, and Andre all agree to borrow $5 with the same interest rate, so now I have a whole stack of pieces of paper saying that people owe me money. Amazing! I can sit back and let the money roll in. And I didn't have to do anything except have money.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module2/image8.png"
          style={{ width: "60%", height: "auto" }}
        />
        <figcaption>
          The Manhattan headquarters of Lehman Brothers, one of Wall Street's oldest financial firms, on Sept 15, 2008, the day it crashed into bankruptcy.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Lehman_Brothers-20080915.jpg">
              Robert Scoble
            </a>
            <a href="https://creativecommons.org/licenses/by/2.0">
              CC BY 2.0,
            </a>
            via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        But I'm ambitious, and instead of just collecting interest, I want to make a big chunk of money right now. So, I wrap up all those pieces of paper in a bundle and wander across the hall to the room where Professor Kuhnle teaches. “Lee, I have a great deal for you. I will sell you this bundle of debts for $50.” Professor Kuhnle takes a look and sees that the debt could be valuable to him; he would collect those interest payments for awhile, and then eventually he would get the original $25 too. So, he decides to take me up on my offer and buys the bundle of debt.
      </p>

      <p>
        BOOM AGAIN. I just made $50 selling nothing at all. Just the promise of future money. This is the realm of finance. As you can see, it can be very lucrative for people who have money and know how to play with it. But wait.
      </p>

      <p>
        Professor Kuhnle is also in the game. He takes the bundle of debt I sold him, and bundles it with some debt he owns from loans he made to his own students. He then sells the new bundle to Professor Hassan. She bundles them into some new packages, using debt she already owned, and sells them to Professor Bidaye. He does the same. Everyone is doing it. There is debt flying around the world, as people buy and sell it and re-package it and buy it and sell it again. And it is all premised on the idea that Gareth, Shantelle, Olga, Jaspreet, and Andre can keep making their payments on the money they borrowed to buy a Booster Juice.
      </p>

      <h2>The Crash of 2008</h2>
    
      <p>
        But what if they can't make those payments? Times are tough. As you will see, it is a bad time to be poor, as working-class jobs pay less and less and expect more and more. Gareth lost his job and went bankrupt. So did Shantelle and Jaspreet. The same thing happened to Andre and Olga a few months later. Somewhere in the high-flying world of finance, some slick suit is walking down Wall Street thinking he is the king of the world, but a piece of paper he owns, which says “Gareth owes $5 and will pay $1 a day until the debt is clear” just became worthless. Because Gareth is broke, and he has no money to pay anyone anything.
      </p>
      
      <p>
        We call these “toxic assets,” because they were once valuable and then they are suddenly worthless. And it wasn't just Gareth who went bankrupt. Millions of people find themselves unable to pay their debts, and there are pieces of paper scattered throughout the financial system that suddenly become toxic, worthless. That slick suit on Wall Street is suddenly broke and he doesn't even know it yet.
      </p>

      <p>
        This is a simplified version of what happened in 2008 when Wall Street experienced its greatest collapse since 1929. In addition to all the buying and selling of packages of debt, financial “wizards” had created a whole variety of complicated financial assets that they were also buying and selling. Worried that you might be holding some debt that could go toxic? You could buy insurance against the possibility of those loans going bust. It's a great deal for the insurers, as long as there aren't too many loans that go bust. Have a feeling a debt bundle is about to get more (or less) valuable? You could buy a piece of finance that essentially bets on the future price of another piece of finance.
      </p>

      <p>
        Sound a bit absurd? Chaotic? Doomed to fall apart? Yep, well, it did.
      </p>

      <p>
        The collapse of 2008 was monumental. It erased trillions—TRILLIONS—of dollars out of existence, and it prompted the US government to bail out the Wall Street firms that got themselves into the mess in the first place. It ushered in the era of “austerity,” where governments tell people they can't afford to pay for hospitals, schools, welfare, garbage collection, and other public services... including public health and pandemic management. One of the reasons they can't afford these things is because so much money was given to the banks after they collapsed. We are now living the consequences of all of this, as Canada and the US have been two of the hardest-hit countries by the global pandemic.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module2/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
          George W. Bush awarded a Presidential Medal to Alan Greenspan, the head of the US Federal Reserve, in 2005. Greenspan would describe himself as “shocked” by the crash just three years later.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Greenspan,_Alan_(Whitehouse).jpg">
              White House photo by Shealah Craighead
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        So that's finance. Yikes. It is sometimes presented as a lot of fun, but it really depends on where you are positioned in the system… it's not fun for everyone. And it can explode with pretty disastrous consequences for all of us. In this course, we are going to examine the world of capital and finance with a critical eye, to try to see it in a broader light, from the standpoint of people. And not just the privileged few people who get to play with money they already have, but also the many who struggle every day just to get enough money to pay their bills, and often have to borrow money just to get by.
      </p>

      <p>
        After all, most of us are in the latter category and this is a major concern for us all right now, since the crisis of 2008 that was narrowly avoided is now coming to its final fruition in the 2020s. More on that later.
      </p>

      <p>
        By the way, if this stuff about finance seems complicated, it's all right. It is complicated! The readings and videos will help you understand, so be sure to stay on top of them and try to take in as much as you can. It will all become clearer as we move along.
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