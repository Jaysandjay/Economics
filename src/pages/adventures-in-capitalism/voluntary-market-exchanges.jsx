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
    l => l.path === "/adventures-in-capitalism/voluntary-market-exchanges"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function VoluntaryMarketExchanges() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Voluntary Market Exchanges</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>



  <h2>Voluntary Market Exchanges</h2>
  <p>Milton Friedman claimed that capitalism provided unprecedented freedom for people, and in particular, he focused on the realm of exchange where he said everyone made free, equal, and voluntary exchanges. </p>
  <p>As Friedman framed it, everyone was allowed to enter the marketplace or leave it as they wish. If they have something to sell, they can set the price. If they want to buy something, they can decide what they are willing to pay. Selling labour is no different than selling platform shoes or pancakes, said Friedman. Both parties agree on a fair price and the deal goes forward. No one is being coerced or forced into any decision. To Friedman, this system made the market the highest place of freedom. </p>
  <p>Now if someone had laid it out for you like this at the start of this course, you might have thought &lsquo;yeah, that sounds right.&rsquo; After all, no one ever holds a gun to your head and forces you to sell your car, or buy a new sweater, or apply for a job at Tim Horton&apos;s. </p>


         <figure>
        <img
          src="/src/assets/modules/module12/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>This image is adapted from a meme that does the rounds every few years and you&apos;ve probably seen it before. The fact that it is so popular reflects the fact that we all know the truth in it. When we go into most job interviews, we have to pretend to be enthusiastic about ridiculous things that we are obviously not enthusiastic about, because ultimately, we need a paycheck. If we workers really had equal power in the market, we wouldn&apos;t be begging the owners for jobs, pretending we love scrubbing floors or toasting bagels or filling out Excel sheets, would we?
          <br/><span>Adapted from <a href="https://commons.wikimedia.org/wiki/File:Young_Man_in_a_Interview.jpg">&quot;Young Man in a Interview&quot; by Amtec Photos is licensed under CC BY-SA 2.0 /Amtec Creative Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  
  <p>And yet, if you reflect on everything you have learned thus far in this course, you may find that this claim is a bit superficial. After all, it may be true that no one person threatened to shoot you if you didn&apos;t try to get that job at Tim&apos;s, but does that mean you chose to pursue the job entirely free of coercion? Let&apos;s be real, does anyone choose to take a job at Tim&apos;s because they truly believe that is where they can make a difference in the world, to fully express themselves, or to put something out there that they can be proud of? </p>
  <p>Of course not. People get jobs at Tim&apos;s because they need money to pay their bills. Could you voluntarily choose not to take that job? Sure. You could choose McDonalds, or Starbucks, or a gas station, or a call centre, or any number of other entry-level jobs. But you can&apos;t really choose to <em>not</em> get a job, unless you want to end up living on the street. </p>
  <p>Sometimes when people want to try to get a bit more enjoyment out of life, they try to get some qualifications (like a college diploma) to get a more satisfying job, but of course that costs money too (as you all know!). So many students have to work even while they are studying, and I know many of you are in that situation. If you had complete freedom, would you choose to go to your job? If the answer is yes, then you are lucky! Most people find their jobs unsatisfying, however, and this reality raises some big questions about the claim that we are taking these jobs from a place of perfect freedom. </p>
  <p>In a way, Friedman&apos;s claim is like a juvenile bully&apos;s prank: the bully threatens to beat you up if you don&apos;t agree to eat a fist full of worms and then laughs at you and says, &ldquo;why would you eat worms? That&apos;s disgusting!&rdquo; Capitalism offers you a choice between taking a low-paying job where you will be treated poorly or… starving. Then, when you choose not to starve by taking a job, capitalism says &ldquo;see, you voluntarily agreed to do this job, for this wage, for these hours, under this boss&apos;s discretion.&rdquo; </p>
  <h3>Equality in the Marketplace</h3>
  <p>So, when Friedman tells us that the capitalist marketplace is a place of freedom and equality, it rings pretty hollow. Almost no one who actually lives in the world and experiences these things could stand behind the claim that the seller of their labour (the worker) is on equal footing with the purchaser (the capitalist). We all intuitively know that the boss has power over us as long as we need the job. </p>
  <p>Think of it this way: when you apply for a job at Tim&apos;s, do you get to interview your boss? </p>
  <p>Do you get to ask, &ldquo;as a store manager, what would you say is your greatest flaw, and how are you working to improve?&rdquo;, and then watch the boss fidget and fumble through answering the question while you take notes? Could you say &ldquo;what is your policy on break time, and do you respect labour laws with respect to paying overtime?&rdquo; </p>
  <p>At the end of the interview, you might finish with, &ldquo;okay, thanks very much, I will be meeting with the managers of a few different fast-food outlets this week, and I will let you know my decision in a few weeks.&rdquo; </p>
  <p>What a world that would be! But we all know it isn&apos;t true. </p>
  <p>In fact, the idea that market exchanges take place between equals is absurd if we just think about the actual world for a minute. The purchaser of labour power (the boss) obviously has more power than the seller of labour power (the worker), and it doesn&apos;t take very long at a job to know this. Do workers and bosses make the rules together? Do they set the shifts together? Do they set the wages together? Do they have equal say in the dress code? The answer is almost always no. And if the worker tries to assert themselves in these kinds of decisions, they often find themselves without a job. </p>
  <p>So, the most fundamental market exchange, at the centre of our entire system of production, masks a profoundly unequal relationship, and what Friedman presents as a &ldquo;voluntary exchange between equals&rdquo; is actually an exchange between someone with power and someone trying to fend off poverty. </p>


         <figure>
        <img
          src="/src/assets/modules/module12/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Ah yes, the mythical capitalist world in which bosses and workers have equal power: two parties that meet in the market and come to a fair, voluntary, and non-coercive agreement that both mutually agree to under conditions of perfect equality! Sounds nice. I&apos;d love to visit this place.
          <br/><span><a href="https://www.shutterstock.com/image-photo/job-recruitment-recruiting-hiring-overhead-view-1930282715">Andrey_Popov</a>, via Shutterstock</span>
          
        </figcaption>
      </figure>

  <p>So, the meeting of the buyer of labour and the seller of labour is clearly not meaningfully equal and voluntary. And yet, Friedman built from this claim, insisting that every individual in capitalism was free to succeed or fail on the basis of their own merits. This has become one of the central pillars of capitalist ideology, as reflected in neoclassical economics: the claim that capitalism gives everyone the opportunity to succeed or fail. </p>
  <p>It sounds great in theory, and if it were true, I suspect most of us would be on board. It appeals to our sense of fairness: if you work hard you will be rewarded, if you are lazy, then you will not. Sounds reasonable. </p>
  <p>The problem is, the facts just don&apos;t play out this story, as you know from our previous lessons. Working people often work very hard (workers work more hours today than they did 40 years ago), and yet the rewards never roll in (real wages haven&apos;t gone up in those 40 years). Meanwhile, there are people who are born into wealth or property and earn passive income on it, for no reason other than being born lucky. Clearly, the claim that capitalism rewards those who work hard needs to be re-assessed. So, let&apos;s take a look at how neoclassical economics addresses the question of who gets rewarded in capitalism. </p>
  
   
    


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
