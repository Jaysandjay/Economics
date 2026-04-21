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
    l => l.path === "/alternatives-to-capitalism/justice-and-economics"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function JusticeAndEconomics() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Justice and Economics</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 
  <h2>Justice and Economics</h2>

  <p>A proper understanding of the left-right spectrum should make it clear that one of the main contested elements of politics and economics is the concept of justice. The word &lsquo;justice&rsquo; gets thrown around a lot in contemporary politics. For a few years there, you might have heard the term &lsquo;social justice warrior&rsquo; or &lsquo;SJW&rsquo; used as an insult by some people online against other people online. In this way, the very idea of fighting for justice was framed by some as a bad thing, as though it were frivolous and silly. You may have even thought this yourself. </p>
  
  <p>But ask yourself this question: does it bother you when the Toronto Maple Leafs get a bunch of penalties called against them while the refs miss calls against the other team? Do you wish the refs would at least just be consistent and call it the same for both teams? Does it make you upset when people come along and mock Leafs fans for always crying about the officials? </p>
  
  <p>If so, then you have discovered injustice! And you didn&apos;t like it, which means you want justice. Which makes you a warrior for justice. Adding &lsquo;social&rsquo; to the front of it just means that it&apos;s about people and the Leafs are people, so you, my friend, are an SJW! </p>
  
  <p>Here&apos;s the thing: there was never anything wrong with being an &lsquo;SJW&rsquo; even though the term is silly. No one ever chose that term for themselves, of course; it was an attempt to slander and mock anyone who cared about things that were unfair. But the ironic truth is that most of us do, in fact, care when things are unfair, especially if they affect us in some way. </p>
  
  <p>It seems to be a pretty basic human desire that things be fair. We don&apos;t necessarily always need to &lsquo;win&rsquo; in every situation, but we want to feel like it was fair. I used the example of the Maple Leafs above, but this expectation of fairness could be applied to so many aspects of your life&mdash;dynamics in your family, someone cutting you in the line for the bus, Taylor Swift not touring in Canada, and so on. We experience different forms of injustice, all the time and many of us are actually very sensitive to it. </p>
  
  <p>This idea bears heavily on economics, because one of the fundamental questions we ask of any economic system is: is it fair? Are the rules fair? Are they applied equally? Does everyone have the same chance? </p>
  
  <p>I think our analysis of capitalism in this course leads us to a pretty clear conclusion that capitalism is many things… but it is not fair. Having wealth in capitalism gives you enormous opportunity to generate more wealth for yourself by taking advantage of those who do not have wealth. The idea that we all have the same opportunities to become rich in capitalism is absolute fiction&mdash;a myth peddled to try to keep us supporting the system. </p>
  
  <p>But does that mean the alternatives are <em>more</em> fair? To answer that, we have to actually examine those alternatives. If we were to look closely at the economic system of feudalism, for instance, we would find a system that was very different from capitalism but which still, in many ways, was not fair. If you were born a peasant, like most people, you remained a peasant. If you were born into the aristocracy, you didn&apos;t have to work and you got to live in luxury. </p>


      
      <figure>
        <img
          src="/src/assets/modules/module11/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>When we criticize the class system in capitalism, we must also remember that there were other political-economic systems that were also deeply unequal. We have discussed feudalism in Europe but that basic model existed in many places, including India, where the feudal class system was constructed as a semi-permanent &ldquo;caste&rdquo; system. Clearly this was not necessarily more fair than capitalism. You can click this image to view a magnified version.
          <br/><span><a href="https://sa.wikipedia.org/wiki/%E0%A4%B8%E0%A4%9E%E0%A5%8D%E0%A4%9A%E0%A4%BF%E0%A4%95%E0%A4%BE:Caste_img.jpg#file">Mridula Chari</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>So, feudalism, like capitalism, is an economic system that does not try to create justice or fairness. As we have discussed, feudalism always used religion to justify its inequality, this is why so many religions seem to say things like &ldquo;it&apos;s good to be poor,&rdquo; and always claimed that the rich had been &ldquo;chosen by god&rdquo; for their position. </p>
  
  <p>But these aren&apos;t the only other economic systems out there, and some of them actually <em>were</em> more fair. Indigenous economic systems&mdash;like the economies based around the potlatch that we discussed earlier&mdash;were designed to foster and maintain greater equality, both within communities and between them. Wealth was actively shared, and religion was built around the importance of sharing and redistribution. Of course, there were still some inequalities built into these systems, but in most respects these were economic systems that tried, and succeeded in, creating a sense of fairness for all people. </p>
  
  <p>Most of the world has, historically, used one of these two basic forms of pre-capitalist economic systems. The feudal model was one, and could be found in Europe, in the Islamic world, in India, China, Mexico and elsewhere. The more kinship-based redistributive model&mdash;where wealth was shared&mdash;was the other primary economic model and you would find different versions of it all across the Americas, Africa and Asia. With many variations, these were the two main types of economies before capitalism arose and came to dominate the world. </p>


      
      <figure>
        <img
          src="/src/assets/modules/module11/image9.png"
          style={{ width: "70%", height: "auto" }}
        />
        <figcaption>The Indigenous Six Nations of the Haudenosaunee Confederacy&mdash;pictured here in 1914&mdash;practiced a remarkably democratic and redistributive form of political-economy, in which people had defined roles but those roles were considered to be equal parts of the broader whole. For hundreds of years, there was nothing like the inequalities we see in capitalism or in some forms of feudalism. The conquering governments of Canada and the US made it effectively impossible for the Six Nations to maintain their former political and economic systems, but many of the core values are still reflected in Six Nations culture and communities, and this legacy raises intriguing possibilities for how we might conceive of future economic options.
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:1914_Panoramic_View_of_Iroquois.jpg">Uploaded to EN wiki by Chris 73</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>And that brings us back around, again, to the question of socialism. Many socialist ideas are derived from or reflect the Indigenous societies from all over the world that practiced that more redistributive, sharing economy. Socialism takes from them the fundamental idea that fairness is a good thing, and that we should strive towards it, and then applies this model to the world we live in today. We can&apos;t exactly turn the clock back to before-capitalism; too much has changed, too many of the old systems have been permanently broken. But what we can consider is the possibility of reviving pre-capitalist ideas for a post-capitalist future. </p>
  


    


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
