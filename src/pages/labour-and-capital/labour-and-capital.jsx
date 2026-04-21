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
    l => l.path === "/labour-and-capital/labour-and-capital"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function LabourAndCapital() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Labour and Capital</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Labour and Capital</h2>

<p>At this stage of the course, we are going to begin to ask some tougher questions about how the system operates. In the first half, our attention was mostly focused on figuring out how the basic dynamics of the system work. We asked what brought people, money and markets together, and how these things interacted with one another. We now have some idea of how a capitalist economic system works.</p>

<p>But what remains to be solved is the question: what is to be done? Is the system healthy and benefitting most people? Or is it causing life to be unnecessarily difficult for more people than it should? Are the problems we see superficial, requiring minor adjustments to the rules and regulations? Or do they run deeper, leading us to rethink whether this system is actually the best way to solve our economic problems? </p>

<p>These are questions that are hard to answer in a simple way, and many of us will disagree on what answers to give. But one thing is certain: the system looks very different depending on where you sit within it.</p> 

<p>And that brings us to this module on labour and capital. As you know, most economic systems have class structures&mdash;or groupings of people whose lives are shaped by their position in the economic system. In capitalism, that class system is primarily the divide between labour (people who work for a wage in order to survive) and capital (the people who own the very means of creating more wealth, including other people&apos;s labour).</p>



    <figure>
        <img
          src="/src/assets/modules/module8/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
	      <figcaption>Pause for a moment and consider how many hours you are awake for most days. Now consider how many of those hours you will probably spend working for a wage, generating profits for the owner of your labour. Whether it&apos;s Uber, Amazon, Toyota, or Loblaws, that&apos;s a lot of your life&apos;s energy making someone else rich.
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:Uber_Eats_806-EZV_20201010.jpg">Solomon203</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>


<p>This fundamental class division shapes our experience of the system, and often determines what we think of it. If your father is the CEO of a major corporation and you grow up comfortable and content, then it is perfectly natural that you will feel like the system works pretty well. If your family runs a small but struggling business, you might be conflicted, knowing that you&apos;ve got some benefits from the system, but that it also causes strain and uncertainty. If you are among the many people whose lives are devoted to working for someone else&apos;s profits, trying to cobble together the wages you need to survive, you could be forgiven for thinking the system sucks.</p>

<p>Whatever your view, anyone who studies capitalism seriously know this: the struggle between labour and capital is at the heart of how the system operates. As you&apos;ve already seen, working people are placed in a position where we <em>need</em>capitalists to purchase our labour. Since we do not have access to land of our own on which to grow/build/produce our basic necessities, we have to purchase these things (food, housing, clothing, etc) on the market. And that means we need a job. Ideally, one that pays us well.</p>

<p>That need can feel heightened based on factors often beyond our control, like the rising prices during a period of inflation, or a change in market patterns that makes our skill set less &lsquo;valuable&rsquo; on the labour market. Maybe as we get older, it becomes harder to do the physical or mental tasks that our job demands. Perhaps the company we work for changes ownership, and the new bosses want to go in a different direction. Maybe the economy is rocked by a recession and the company lays off half its staff. These events can be like storms that roll into our lives as working people, creating chaos and crisis that we may be powerless to prevent.</p>

<p>But just as we need our job, capital <em>needs</em>labour in order to generate profits. At the end of the last lesson, I suggested to you that even the largest corporations have a weak spot: they still rely on exploiting real, human labour in order to produce the profits they enjoy. Starbucks needs someone to grow the coffee beans, it needs someone to produce the paper cups, and it needs someone to pour coffee into them. There are no profits for Starbucks if they cannot find workers to do these tasks for a wage low enough that Starbucks will have more money at the end of its chain of operations.
This lesson will explore both of those needs and the way they shape what is possible in the capitalist workplace. Work, after all, is what you will spend most of your life doing&mdash;around <a href="https://medium.com/illumination/how-many-years-do-you-spend-working-in-your-lifetime-f5bfd4c7e5f0">90,000 of your best hours</a>, more than any other activity.</p> 

<h2>Exploitation</h2>

<p>Let&apos;s go back to something you already know and work from there. Fundamental to the process of generating profit in capitalism is the process of exploitation. We discussed this in Module 4: the process of exploiting labour is paying the workers less than the value they produce for you.</p>

<p>We can illustrate it with a simple example: I pay you $10/hour to make shoes, and each hour you produce $50 worth of shoes. That means every hour I am exploiting you for $40 of wealth that you create by your labour. From my perspective, I set up the shoe factory in a way that I knew you would produce much more than $10 worth of shoes each hour, so I set that wage with this in mind. From your perspective, you need to pay the rent, so you&apos;ll take whatever job you can get. You don&apos;t own a shoe factory and you can&apos;t afford to start one, so you have to accept the wages being offered.</p>

<p>This is a very simplistic example, of course. Modern corporations have far more sophisticated systems with workers producing value at multiple places within the operation. But the same basic logic holds at every step. The person responsible for captaining the ship that transports the shoes from Indonesia to Seattle is making a wage. The person cleaning that ship is making a wage. The person who organized the route the ship will take and got all the permits for the ship to dock is being paid a wage.</p>

<p>It would be a tricky calculation to figure out exactly how much each of these different workers is contributing to the total value of Adidas&apos; shoe sales. But it is a fact that Adidas needs all these people (and many others) to perform their labour in order for Adidas to get the shoes produced, transported, marketed, and sold to their customers. Each of these workers is adding value to the shoe because without them the shoe could not be sold and no profits could be made.</p>

<p>Adidas needs to ensure that the amount of money it makes selling all those shoes amounts to more than what it paid to all the workers who produced them. So, Adidas needs to keep its wages as low as possible for all these different workers, not just the workers who are physically making the shoes.</p> 



    <figure>
        <img
          src="/src/assets/modules/module8/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>Here is the first Adidas factory in Germany in 1928. Founders Adi and Rudolf Dassler joined the Nazi party in 1933 and provided support for a range of Nazi programs like the Hitler Youth. Both brothers collaborated closely with the Nazis, with evidence linking Rudolf to the SS death squads at Dachau. During the height of the war, Adi begged the Nazi government to provide him with war prisoners to work in his factory, a reminder that capitalism can coexist with fascist dictatorship quite comfortably. When you dig into the histories of our largest corporations, these dark realities are quite common.
            <br/><span><a href="https://commons.wikimedia.org/wiki/File:Dassler_shoe_factory.jpg">Unknown author</a>, Public domain, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>


<p>From that perspective, exploitation starts to seem less like a personal attack against a specific worker and more like a scientific calculation that all companies have to make. And this is important to remember, because <em>all</em>profitable companies make this calculation. If they didn&apos;t, they would not be profitable!</p>

<p>And you know what happens to a company that isn&apos;t profitable. It goes the way of <a href="https://www.retaildive.com/news/the-story-of-toys-r-us-bankruptcy-is-still-unfolding-and-it-still-matters/617429/">Toys R Us</a> and files for bankruptcy. And while giants like Toys R Us often have owners with deep enough pockets that they can stage <a href="https://www.businessinsider.com/the-tumultuous-history-of-toys-r-us-photos-2020-8">multiple resurrections</a>, most medium and small businesses do not have that luxury. They exploit their labour because the alternative is that they will bottom out and become workers themselves.</p>

<p>And they do not want to become workers. Would you? Given the choice between operating your own business, making your own choices, feeling like your destiny is in your own hands… or doing what the boss tells you, when they tell you, how they tell you, for whatever wage they are willing to give you… what choice would you make?</p>

<p>Faced with those options, most of us would prefer the dignity and self-respect of making our own decisions. As we will discuss later, there can be something deeply alienating and unsatisfying&mdash;maybe even embarrassing&mdash;about being forced to work on someone else&apos;s terms and at their command.</p> 

<p>So, if you are the owner of capital and you are in that lucky position, you will probably do whatever it takes to stay there. Thus, the system is set up to compel you to exploit other people&apos;s labour, as efficiently and effectively as you can, so that you can keep generating profits and stay in business.</p>

<p>Suddenly the exploiting capitalist doesn&apos;t seem so &lsquo;evil.&rsquo; Instead, it seems more like there is a system in place that forces all capitalists to behave this way.</p>


  
    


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
