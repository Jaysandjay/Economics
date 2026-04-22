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
    l => l.path === "/adventures-in-capitalism/the-neoclassical-school"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheNeoclassicalSchool() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Neoclassical School</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>The Neoclassical School</h2>
  <p>The mainstream school of economics is called the &ldquo;neoclassical&rdquo; school because it is a modern version of what is usually called the &ldquo;classical&rdquo; school of economic thought. That classical school is made up of the earliest theorists of capitalism, as it was first emerging as a new economic mode of production. </p>
  <p>We have talked about Adam Smith already in this course, and he will come up again in this lesson because he is the most famous of the classical economists. He studied the emerging capitalist system carefully and came up with a lot of pretty valuable insights about how it all worked. Of course, he was working right at the start of the system, so there were things that did not go as he had anticipated. But the work that he and others at that time did still gave us a decent foundation for how to understand capitalism. And many theories of economics still draw from the classical school, including both Keynesianism and Marxism. </p>
  <p>But the neoclassical school insists that they are the true inheritors of Adam Smith&apos;s legacy, and they have built a very rosy picture of capitalism, claiming that it is a wonderful system that brings out the best in people and drives humanity forward. Adam Smith did believe that capitalism was going to be a positive force but, as you will see, he was not naïve about it the way the neoclassical school often is. </p>
  <p>This relentless positivity and belief in capitalism has led neoclassical economists into a series of very embarrassing blunders. Despite claiming to be the true science of economics, it has routinely made incorrect predictions about how the system would perform, which is usually an indication that something might be wrong with the theory. </p>
  <p>For instance, one of the most widely used economics textbooks in the United States claimed, in 1969, that capitalism would never go into crisis again. Capitalism almost immediately thereafter went into a deep ten-year recession. More recently, if you were to look at any of the economics textbooks in circulation between the years 2000-2008, you would find almost no indication that the system was at risk in any way. And then, in 2008, the system went into a full-fledged convulsion and the five largest firms on Wall Street collapsed, and for a moment it looked like capitalism was finished. </p>
  <p>That&apos;s a pretty big miss! Had you dug around at that same time to see what the other schools of thought were saying, many of them were desperately trying to raise the alarm about the stagnation of profits, the decline of workers&apos; purchasing power, the massive risks that were embedded in subprime mortgages and refinancing of homes, the chaotic trading on deregulated financial markets that were leveraging by ratios of more than 40:1, and so on. </p>
  <p>But neoclassical economics said everything was fine. Indeed, the statements of the most prominent neoclassical economists in 2008&mdash;after the crash&mdash;are very revealing. Here&apos;s what Alan Greenspan, long-time chair of the central bank of the United States (arguably the most important man in capitalism), had to say in the weeks following the crash: </p>


            <figure>
        <img
          src="/src/assets/modules/module12/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>In his testimony following the crash, Alan Greenspan said: &ldquo;I made a mistake in presuming that the self-interests of organizations, specifically banks and others, were such as that they were best capable of protecting their own shareholders and their equity in the firms… the whole intellectual edifice [of neoclassical economics has] collapsed.&rdquo;
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:Mvc-017x.jpg">See page for author</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>What Greenspan was saying was that <a href="https://www.c-span.org/video/?c3342718/user-clip-waxman-greenspan-testimony">he assumed</a>, like all neoclassicals, that if you just let the market do its thing, everything will work out. He was wrong. </p>
  <p>You would think that an admission like this would spark a move away from neoclassical economics to find a way of studying capitalism that actually explains how it works. But that hasn&apos;t really happened, even despite the student petitions demanding a wider view in their programs. Perhaps that is because studying capitalism more carefully would force us to admit that it has some pretty significant flaws; most of the other schools of thought are more critical than the neoclassicals, some by a little and some by a lot. </p>
  <h2>Classical vs. Neoclassical</h2>


            <figure>
        <img
          src="/src/assets/modules/module12/image4.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>You won&apos;t hear many neoclassical economists praise taxation; in fact, people like Milton Friedman have constantly claimed that taxes are bad for the system and discourage economic activity. But in order to say that, they have to ignore what their hero Adam Smith wrote in the book they so celebrate, <cite>The Wealth of Nations</cite>; Smith was openly in favour of progressive taxation (which means that the more you earn, the higher percentage of tax you pay.) &ldquo;It is not unreasonable,&rdquo; he wrote, &ldquo;that the rich should contribute to the public expense, not only in proportion to their revenue, but something more than that proportion.&rdquo;
        <br/><span ><a href="https://commons.wikimedia.org/wiki/File:AdamSmith1790b.jpg">John Kay</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>As I noted above, it is a bit odd that the neoclassicals who claim intellectual lineage from scholars like Adam Smith and David Ricardo actually deviate from them in significant ways. </p>
  <p>Yes, Adam Smith believed that capitalism would be a positive step overall. He correctly predicted that it would increase the total amount of production that took place, since capitalists would be motivated to force people to work harder and longer and with newer tools so that they would produce more. He recognized that this drive to produce would create tremendous wealth for the early capitalist classes, and he welcomed the erosion of aristocratic power that came with capitalism. </p>
  <p>Fair enough. The feudal nobility had enjoyed great wealth and power for centuries, and capitalism was going to change the balance of power, moving it away from these aristocrats and giving it to the capitalist class instead. In this sense, Adam Smith was convinced that capitalism meant progress, and he certainly makes a valid point here. Many later economists agreed with him on this, even Karl Marx, whose critique of capitalism still suggested that it had rendered a positive service to humanity by ending the inherited power of kings and queens. </p>
  <p>But Smith (and certainly many who came after him) also understood that capitalism was going to be profoundly unequal and, unlike the capitalist cheerleaders of the 2020s, Adam Smith didn&apos;t think this was a good thing. As we <a href="../9/3.html">discussed in Module 9</a>, Adam Smith knew that capitalism would make a small number of people very wealthy and leave everyone else struggling at the bottom, which was why he had argued that capitalism was going to need a permanent police force to protect the wealth of the rich from the justifiably angry majority who would not share in the wealth they were producing. </p>
  <p>Listen to what Adam Smith had to say about the inequality of capitalism: </p>
  <blockquote>Servants, labourers, and workmen of different kinds make up the far greater part of every great political society. But what improves the circumstances of the greater part can never be regarded as an inconvenience to the whole. <strong>No society can surely be flourishing and happy while the greater part are poor and miserable</strong>. It is by equity that they who feed, clothe, and lodge the whole body of people should have such a share of the produce of their own labour as to be themselves tolerably well fed, clothed, and lodged.</blockquote>
  <p>Smith is explicitly saying that inequality is harmful for all of society–that if you build a society where the people who produce wealth are not allowed to enjoy it, the whole society will fail. </p>
  <p>If you look at the modern neoclassical school of economics, while they claim to draw from Adam Smith, they aren&apos;t very interested in engaging with any of his critical views. They do their best to pretend that such criticisms do not exist, and they dismiss their critics as fools. </p>
  <p>The most famous modern neoclassical economist was Milton Friedman, who often laid claim to the legacy of Adam Smith. But he only borrowed selectively from Smith, taking the parts that suited him but ignoring Smith&apos;s more critical eye. Let&apos;s investigate the claims of the neoclassicals to see how their defence of capitalism holds up. </p>
  
	



    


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