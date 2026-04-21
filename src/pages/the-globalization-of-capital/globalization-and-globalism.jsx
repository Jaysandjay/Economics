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
    l => l.path === "/the-globalization-of-capital/globalization-and-globalism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function GlobalizationAndGlobalism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Globalization and 'Globalism'</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

<h2>Globalization and &lsquo;Globalism&rsquo;</h2>

  <p>In the early 1990s, there was a new buzzword in corporate advertising, government PR and even in schools and universities: &ldquo;globalization.&rdquo; We were told that the world was getting smaller, as people were more and more connected. The internet, smartphones, electronic money transfers&mdash;it was all about technology and information and the idea of a happier world where we were all, somehow, together.</p> 
  
  <p>This narrative remained especially strong in the business world. The average economics textbook always seems to include a quaint story about how our products come from all over the world in complicated supply chains… &rdquo;the rubber in your tires came from Brazil, and was shipped to Belarus to have a steel frame attached, and then sent to Frankfurt to get put onto a car, and then the car was put on a Swedish ship and taken to New Jersey,&rdquo; and so on.</p> 
  
  <p>This narrative was almost always presented as a happy story&mdash;an exciting new development in capitalism&apos;s rational and advancing development of the world. But many people looked at this situation and saw something else: capitalists from rich countries creating a radically wasteful and inefficient process in order to take advantage of virtual slave-labour in poor countries, not to mention pressuring the governments of those countries to reduce taxes and further impoverish their own people so that Nike and Reebok and Gildan could get richer.</p>
  

       <figure>
        <img
          src="/src/assets/modules/module9/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Heavily armed riot police came to Toronto from all over the country to stop people from protesting against the G20 summit in 2010&mdash;a set of meetings where business and government leaders would work out many of the details of capitalist globalization. The entire downtown core was in lockdown with sections fenced off so that those leaders would not have to see or hear the protests. Meanwhile, hundreds of protestors and passersby were injured and arrested by police without just cause; the police ultimately admitted this fact and paid a <a href="https://www.cbc.ca/news/canada/toronto/settlement-class-action-g20-summit-1.5689329">$16.5 million settlement</a> for breaking their own laws, but they were successful in breaking the spirit of the protestors and illustrating that capitalist globalization would tolerate no dissent.
    <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:G8_G20_Toronto_2010_Riot_Police_on_Yonge_St._(4736355911).jpg">Chris Huggins from Toronto, ON, Canada</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons </span>
          
        </figcaption>
      </figure>
  
  <p>By the late 1990s, there was a growing left-wing &ldquo;anti-globalization&rdquo; movement. This movement recognized that what was being called &ldquo;globalization&rdquo; was mostly just an expansion of capitalism, and they were opposed to the harm that capitalism was imposing upon people in the world&apos;s poorest places. Massive protests interrupted the meetings where capitalist leaders devised the new architecture of capitalism&mdash;from the &lsquo;<a href="https://inthesetimes.com/article/seattle-world-trade-organization-labor-protests-wto-trade">Battle in Seattle</a>&rsquo;to the protests in Quebec City, Genoa and here in Toronto&mdash;but capitalism kept expanding and exploiting every opportunity it could find in the new &lsquo;global village&rsquo;.</p>
  
  <p>By the late 2010s, the energy of the anti-globalization movement had taken a different form&mdash;people still opposed capitalism, but they used different terms and reference points. But around the same time, far-right movements began using a slightly modified term, &ldquo;globalism,&rdquo; and cited it as one of <em>their</em> many enemies.</p> 
  
  <p>But &ldquo;anti-globalism&rdquo; is very different. The far-right doesn&apos;t oppose capitalism. Their complaint about &ldquo;globalism&rdquo; was that it encouraged immigration and movement of people, and that it had a liberal and environmental agenda (none of these things is accurate). The fear they mobilized was usually rooted in a conspiracy theory where one or two <em>specific</em> billionaires were said to be using their money to force this &apos;liberal agenda&apos; upon us all. (They often pick Jewish billionaires like George Soros, due to longstanding antisemitism on the far-right).</p>
  
  <p>This is not at all how globalization operates. The world is not a puppet on the strings of two or three conspiratorial bankers; globalization is a process driven by the <em>entire</em> capitalist class. And this elite capitalist class most certainly does <em>not</em>have an environmental agenda, given that their policies consistently harm the environment for the sake of profits.</p> 
  
  <p>No, the original &ldquo;anti-globalization&rdquo; protestors were much closer to the truth; globalization was always just capitalism, ensuring the smooth flow of profits by whatever means. Ultimately, we can choose to view this globalization as a good thing or a bad thing&mdash;depending on whether we like capitalism or not&mdash;but our starting point has to be based in this reality.</p>
  
  <h3>A Polarized World</h3>
  
  <p>This lesson will be about the process of globalization, ongoing since the beginning of capitalism, and the many people who opposed this process along the way. Because, again, if we are going to assess this system properly, we have to address its real history, not the fairytale versions of it we normally hear.</p>
  
  <p>And the real story is filled with conflict. The stark reality is that people have rarely chosen capitalism by any democratic process. In most cases, it was forced upon people who haven&apos;t always wanted it, and if you think about what you already know about the system, this shouldn&apos;t necessarily be a surprise.</p>
  
  <p>We already know that capitalism is a class society where a relatively small number of people gain control of the things we need to produce wealth. That is, they take control of the land where we grow food and the resources we use to make things, which leaves the rest of us dependent on that small group of people for our very survival. If we want to eat, we need to buy food from them. Which means we need money, and the only way to get money is by selling the one thing we still possess: our ability to work.</p>
  
  <p>So, we go work for a capitalist in what is a patently unequal and often alienating experience where we are paid less money than the actual value we produce. We often don&apos;t like it, and we wish we didn&apos;t have to do this, but we have no choice because the alternative is to starve or freeze to death on the streets.</p> 
  


       <figure>
        <img
          src="/src/assets/modules/module9/image2.png"
          style={{ width: "30%", height: "auto" }}
        />
    <figcaption>There are many different ways we can chart out the incredible inequality that has developed over the last two centuries, and the graph above is just one among many more that you can find <a href="https://wir2022.wid.world/executive-summary/">in this report</a>. Above, we see what a massive slice of the total wealth in this world is held by a small number of rich people and how little is left over for the poorest half of humanity. This graph measures the entire world, but you would also find the same types of inequalities within countries&mdash;in Canada, for instance, the 50 richest billionaires <a href="https://www.thestar.com/business/2023/01/18/theyve-outdone-even-their-wildest-dreams-canadian-billionaires-saw-wealth-jump-51-during-pandemic.html">possess more wealth</a> than the poorest 15,300,000 people.
    <br/><span >Courtesy Humber College</span>
          
        </figcaption>
      </figure>
  
  <p>From that standpoint, capitalism is a system that clearly favours one class over the other. So why does the working class accept it? Well, that&apos;s why this lesson is important. Many of us are given to believe that working class people have always just accepted it and that the best we can do is just try to get by and not complain too much. But this is not accurate. As capitalism travelled around the globe&mdash;usually at the point of a sword or the barrel of a gun&mdash;people have always fought back.</p>
  
  <p>This lesson will trace that globalization process, which we sort of skipped past a bit when we did our history of capitalism in the first half of the course. We will fill in some of the gaps that we missed&mdash;gaps I promised we would come back to!</p> 
  
  <p>But before we detail that process, it is useful to start at the end. Here we are in the 2020s, living in what is materially the most unequal social conditions that have ever existed. According to <a href="https://oxfamilibrary.openrepository.com/bitstream/handle/10546/621341/bp-inequality-kills-170122-summ-en.pdf">statistics from 2022</a>, the top 1% of earners have made more than twenty times more than the poorest 50% since 1995. The wealth of 252 rich men surpasses than of more than 1,000,000,000 people in poorer countries. An overwhelming amount of the world&apos;s total wealth sits in a handful of rich countries while hunger kills more than 2 million people every year and lack of access to medical care kills another 5.6 million.</p> 
  
  <p>We talk a lot these days about living in a &apos;polarized&apos; world. Usually what people mean when they say this is that political divisions and debates have become more extreme. This is true, but the reason these political questions feel so much more intense is because those of us engaged in them are increasingly squeezed to our limit. The real polarization that has happened is between the rich and the poor, and many people believe we&apos;ve pushed this divide as far as it can go without serious consequences.</p>
  
  <p>Knowing that this is where capitalist globalization has brought us, let us now look back at the times and places people tried to <em>stop</em> this from happening. Maybe this perspective will give us a clue as to how we found ourselves in such a dire predicament today.</p>
  

 

    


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