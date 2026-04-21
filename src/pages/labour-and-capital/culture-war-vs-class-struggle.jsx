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
    l => l.path === "/labour-and-capital/culture-war-vs-class-struggle"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CultureWarVsClassStruggle() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Culture War vs. Class Struggle</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Culture War vs Class Struggle</h2>

<p>This is really the heart of it. The rich have always tried to turn us against each other, mobilizing us to be racist, sexist, homophobic and to denigrate other working people in a range of ways, rather than standing together in solidarity against those who exploit us. &ldquo;Don&apos;t be mad at Amazon, &rdquo; they tell us, &ldquo;be mad at China. &rdquo;</p> 

<p>This is an old capitalist tactic. Think of the way we are told that Mexicans and other Latin Americans come to North America to &ldquo;steal our jobs.&rdquo; Everyone needs a job! No one is stealing from anyone. We are all being exploited, and people who travel from Latin America to find work are trying to escape their own capitalist dystopia, and when they are given jobs in the US or Canada they are usually paid less than domestic workers. It&apos;s like we are in a cage match, being forced to fight with one another, while the capitalists sit outside the cage laughing and placing bets.</p>




      <figure>
        <img
          src="/src/assets/modules/module8/image16.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption> These protestors in London understood the way that the capitalist class uses immigrants as scapegoats for the harsh realities of capitalism. While the protestors are specifically responding to former US President Donald Trump and former UK Prime Minister Theresa May, this can be applied to most leaders in the capitalist world.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Trump_and_May_-_%22We_love_immigrants._They_were_great_scapegoats.%22_-_Anti-Trump_protesters_in_London%27s_Parliament_Square._(32653121650).jpg">Alisdare Hickson from Canterbury, United Kingdom</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
<p>Especially when times are tough, we are taught to blame some group of people that probably have nothing to do with it: Arabs, Muslims, Russians, Asians, transgender teenagers, &apos;antifa&apos; activists, BLM protestors, critical race theory, pronouns, climate scientists, &apos;cancel culture,&apos; &apos;wokeism,&apos; fifteen-minute cities… always our anger being channeled <em>away</em> from the capitalists whose exploitation of our labour has the most profound impact on our actual lives.</p> 

<p>Stretching all the way back to early American capitalism, racism towards black people was often used by the rich to secure the support of poor white people. In fact, one common tactic by capitalist employers was that if white workers went on strike, the company would hire black people as scabs to replace them. This would turn the white workers against the black workers and get them fighting with one another, instead of focusing on their real problem, which was the employer! There is a great film about one such incident called <cite><a href="https://jacobin.com/2021/03/john-sayles-matewan-left-wing-organizing">Matewan</a></cite>.</p>

<p>We will discuss all of this in more detail in our lesson on globalization. But for now it&apos;s enough to note one thing: a smart working class will learn to not be sucked into the cruel and self-defeating dead-ends of racism, sexism and other aspects of so-called “culture wars.” It has only ever benefitted the rich to have the poor fight amongst themselves about things as stupid as how we dress, where we were born, or the colour of our skin.</p> 

<p>Next time you encounter these &ldquo;culture warriors&rdquo;on YouTube or TikTok trying to whip up your anger&mdash;Jordan Peterson or Ben Shapiro or any of these characters&mdash;consider the things they a<em>don&apos;t</em> want you to be angry about. The most fundamental thing that will shape your life is your job and how much it pays you. But they <em>never</em> tell you to be angry at the boss who pays for luxury cruises by exploiting your labour while you work yourself to exhaustion trying to pay the rent. They <em>never</em> suggest that you organize a union with your workmates and fight back. They <em>never</em> tell you that we would be economically stronger if we were less racist and sexist. And they don&apos;t usually tell you how much money they make by monetizing their &ldquo;culture wars&rdquo; platforms either.</p>

<p>These silly &ldquo;culture wars&rdquo; mask and ignore what is arguably the most important reality of your life: that you are and will be exploited by one of a handful of wealthy corporations for most of your life. Maybe Peterson and Shapiro have enough money that they can ignore economic facts, but for those of us out here working for a wage, economic facts shape everything we do!</p>


    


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