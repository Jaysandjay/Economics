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
    l => l.path === "/adventures-in-capitalism/effective-demand"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function EffectiveDemand() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Effective Demand</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 
  <h2>Effective Demand</h2>
  <p>Once again, Milton Friedman&apos;s claim that is so central to his defense of capitalism is that &ldquo;the market will reward those who produce what society needs.&rdquo; Up to now, we have been pulling at Friedman&apos;s idea of what society <em>needs</em>. But if we accept an expanded definition of what society needs, then I would like to focus for a moment on who we mean when we say &ldquo;society.&rdquo; </p>
  <p> &ldquo;Society&rdquo; is supposed to mean everyone. The community, the collective, the social whole, the greater good. And this is where some of those frivolous wants pose a larger problem. Suppose Taylor Swift, Kylie Jenner and Drake want to have <a href="https://www.rollingstone.com/music/music-news/kylies-17-minute-flight-has-nothing-on-the-170-trips-taylor-swifts-private-jets-took-this-year-1390083/">private planes</a> to make short flights across Los Angeles to visit with friends. Some capitalist firm had its workers produce these planes and was rewarded by the market for selling them. But does society benefit from Kylie and her boyfriend taking <a href="https://www.theguardian.com/environment/2022/jul/21/kylie-jenner-short-private-jet-flights-super-rich-climate-crisis">one 17-minute flight</a> that created the same carbon emissions as the average person creates in their lifetime? </p>

      
      <figure>
        <img
          src="/src/assets/modules/module12/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Even if you like Kylie Jenner and think that her being born into extravagant wealth makes her interesting and deserving of more wealth, it is hard to argue that society benefits from her taking private flights across Los Angeles.
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:Kylie_Jenner_for_Nip_%2B_Fab.jpg">Marc Zapanta ThePrinceOfVanity</a>, <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  <p>It seems like the market rewarded what Kylie Jenner wanted, but not what society needed or wanted. In fact, society was actively harmed by Kylie&apos;s purchase and use of a private jet, which raises serious questions about Friedman&apos;s thesis. </p>
  <p>And this brings me to the concept of &ldquo;effective demand.&rdquo; </p>
  <p>We haven&apos;t talked about supply and demand in this class and you&apos;re about to find out why. In neoclassical economics, the hallowed categories of supply and demand are supposed to explain (and justify) nearly everything that happens in the market. Supply is the total amount of a product that is available, and demand is a measure of how much people want that product. </p>
  <p>But, importantly, demand is measured by sales of those product. If your desires can be expressed through purchases, then the market will reflect that; you like crop tops? Then buy more crop tops. It will show that demand for crop tops is high, and capitalists will keep making crop tops. </p>
  <p>But what if the thing you need cannot be purchased? What if society needs buildings to be outfitted with HEPA filtration devices strong enough to filter out the tiny particles of COVID-19 that get into our lungs and attack our bodies&apos; immune systems, greatly increase our risk of heart attacks, and fuse our brain cells together? I don&apos;t know how to get that reflected in the economic category neoclassical economists call &ldquo;demand&rdquo; because I can&apos;t purchase it&mdash;only the owners of those buildings can. And they don&apos;t care if we get sick. </p>
  <p>Some things that we need cannot be purchased at all! I can&apos;t purchase &ldquo;reduce carbon emissions to save humanity&rdquo; and yet, what society absolutely needs is to reduce carbon emissions to save humanity. But mainstream economics cannot measure a &lsquo;demand&rsquo; that isn&apos;t purchased. </p>
  <p>It turns out, if you interrogate the category of &ldquo;demand,&rdquo; it starts to become quite ridiculous. So ridiculous that neoclassical economists had to acknowledge the limitations of the model and create a new term called &ldquo;effective demand&rdquo; which they uncomfortably incorporate into their theories, trying not to draw too much attention to it, because it undermines the whole thing. </p>
  <p>This may seem a bit confusing, so let me explain in more detail, using a simple example. Suppose Jeff Bezos and I go to 7-11 for a late-night snack. Bezos likes Skittles, but I prefer M&Ms. So, we go to the store to buy what we want, two people, 50% of whom like Skittles and 50% of whom like M&Ms. The below chart should reflect the &lsquo;demand&rsquo; in this situation, right? </p>

      
      <figure>
        <img
          src="/src/assets/modules/module12/image10.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption><span>Courtesy Humber College</span>
          
        </figcaption>
      </figure>

  <p>But it just so happens that Bezos is a multi-billionaire and I, your humble economics professor, have more student loans than savings. So, I can only afford to buy one pack of M&Ms. But Bezos goes hog wild and buys every bag of Skittles in the store because he can. Now if you only look at the numbers of what is purchased, it would appear that &ldquo;society&rdquo; wants Skittles. All the Skittles were sold, while only one pack of M&Ms was sold. The people have spoken! Skittles it is! Hail the free market for reflecting what society needs! </p>
  
      <figure>
        <img
          src="/src/assets/modules/module12/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption><span>Courtesy Humber College.</span>
          
        </figcaption>
      </figure>

  <p>The above chart is what economists call &lsquo;demand.&rsquo; But of the two people in question, we were 50/50 on Skittles and M&Ms. The only difference was that Bezos could afford to spend more on what he liked, and so the market signaled that &ldquo;society&rdquo; liked Skittles. You can see how this data fails to capture what &ldquo;society&rdquo; actually wants, and instead, it tells us what wealthy people in society want. </p>
  <p>This anecdote is simple, but the dynamic is reproduced in much bigger and more significant ways throughout the capitalist economy. For instance, there is a food crisis in parts of Africa, the Caribbean, and Asia. People don&apos;t have enough to eat. Clearly, they need food. But these are poor people and they don&apos;t have much money to spend on food, so if you&apos;re going into capitalist business, selling food to impoverished people isn&apos;t going to be very profitable. By contrast, if your business sells Jet-Skis to rich people you&apos;re likely going to do much better because those people have the wealth to purchase Jet-Skis. Does <em>society</em> need Jet-Skis for the rich more than it needs food for people who are starving? Clearly not. And yet, the market provides us with Jet-Skis even while people go hungry. </p>
  <p>This contradiction in neoclassical economics is so obvious that they had to come up with a term to explain it: &ldquo;effective demand.&rdquo; This term was used to describe the fact that some people have more effect on the economic category called &ldquo;demand&rdquo; than others. That is, rich people. </p>
  <p>The more money you have, the more power you have to shape demand, which then shapes supply (because a smart capitalist isn&apos;t going to produce something that they can&apos;t sell.) In this way, the market ensures that we get the products that rich people want, regardless of whether the rest of society needs or wants them and whether they will be used to take 17-minute flights between the suburbs of LA. </p>
  

    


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