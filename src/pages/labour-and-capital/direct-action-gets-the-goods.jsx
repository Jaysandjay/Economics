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
    l => l.path === "/labour-and-capital/direct-action-gets-the-goods"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function DirectActionGetsTheGoods() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Direct Action Gets the Goods</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Direct Action Gets the Goods</h2>

  <p>You can see how, in theory, a union can be a very powerful tool. But perhaps it would be better to look at how unions have operated in practice. After all, I&apos;m sure you&apos;ve all heard some version of the argument that &ldquo;unions were important a long time ago when labour conditions were bad, but they are outdated today and only interfere with worker&apos;s lives and take a cut of their pay.&rdquo; This is a common argument that you will hear from business newspapers and people who read them, and if you don&apos;t know any better, you could easily be led to thinking it is true. So, let&apos;s take a quick scan of some of what unions have done in the past and present.</p>
  
  <p>In the early industrial era, workers were routinely worked to the point that they got sick and died. If you&apos;ve ever read any of the great works of <a href="https://www.britannica.com/biography/Charles-Dickens-British-novelist">Charles Dickens</a> (or watched my personal favourite Dickens adaptation <cite><a href="https://www.youtube.com/watch?v=pNo-Q0IDJi0&ab_channel=RottenTomatoesClassicTrailers">The Muppet Christmas Carol</a></cite>) you&apos;ll notice that there are always a lot of impoverished, orphaned children in the streets of London, and that there were horrible places called <a href="https://www.historic-uk.com/HistoryUK/HistoryofBritain/Victorian-Workhouse/">workhouses</a>. Dickens was reflecting the reality of industrial England, where so many working-class parents died in factories, mines or shipyards, leaving their children penniless, homeless, and without parents, and even when parents survived, many would have no other choice than to live in the squalor of the workhouse if they became too disabled, injured, or ill to keep up with the grueling conditions set by employers.</p>
  
  <p>In response to such appalling conditions, workers began forming unions to fight for their rights. At first they did so illegally because governments refused to condone associations of working people. Companies could attack their workers and have them <a href="https://en.wikipedia.org/wiki/Anti-union_violence_in_the_United_States">arrested, beaten or even killed</a> for even trying to form a union.</p>
  
  <p>But workers kept organizing to defend themselves, and eventually the governments of capitalist countries decided it would be better to allow the formation of unions because it was too disruptive to have to fight workers all the time.</p>
  
  <p>And it was action by workers in their unions&mdash;and sometimes working together with other unions&mdash;that generated nearly every bit of protection working people have ever had. You may have heard the expression: “unions, the people who brought you the weekend.” And it&apos;s true: it was common in early capitalism for workers to be expected for work every day, but unions fought for the 40-hour week, with weekends off.</p> 
  
  <p>Of course, by the 2020s, many of us have to work on the weekend, so it&apos;s clear that capitalism has adapted, and we&apos;ve lost some of the ground we won in earlier times. But nearly every law that still exists to protect workers&mdash;health and safety protections, overtime pay, mandated break time, minimum wage, and so on&mdash;was won by unions of working people standing firm to demand it.</p>
  
  <p>For instance, in Toronto in 1872, the people who printed the newspapers demanded that their work day be reduced from ten to nine hours, and walked off the job to strengthen this demand. Strikes were illegal at the time, and the owner of Toronto&apos;s largest newspaper had the leaders arrested and tried to hire replacement workers. But people in Toronto supported the workers, the strike continued, and massive demonstrations at Queen&apos;s Park led the government to finally allow workers to form unions and negotiate their own contracts.</p>
  
  <p>By the way, the owner of that newspaper was George Brown, and you might know his name because it is now given to one of Toronto&apos;s largest <a href="https://www.georgebrown.ca/">colleges</a>. I wonder if any of the workers he threw in jail have colleges named after them… I doubt it. Our society doesn&apos;t typically celebrate the achievements of working people, but instead makes heroes of the rich who profited from their workers&apos; labour.</p> 
  
  <p>Perhaps that is because, as I suggested at the start of this lesson, unions give working people the possibility of levelling the power imbalance with the capitalist class. The last thing they want is for us to feel confident and inspired by people like <a href="https://en.wikipedia.org/wiki/Alice_Amelia_Chown">Alice Chown</a> (who struggled against police in the streets of Toronto in support of mostly-Jewish women on strike against Eaton&apos;s department store), <a href="https://www.rankandfile.ca/our-history-albert-ginger-goodwin/">Ginger Goodwin</a> (a BC miner who helped organize a massive strike before being tracked and murdered by the police), or <a href="https://migrantworkersalliance.org/luis-mendoza-presente-migrant-farmworker-leader/">Luis Mendoza</a> (who spent 30 years as a &apos;temporary&apos; migrant farm worker in Canada, slowly building organizations of migrant workers to protect themselves.)</p> 
  
  <p>We are taught to pay attention to what rich people think, subjected to a constant stream of the opinions of Elon Musk and Galen Weston, and so we don&apos;t always realize that our world has partly been shaped by workers, unions, and strikes. This is true in our own society but also all over the world, where many of the most important popular movements of the last century have centred around labour disputes.</p>
  
  <h2>Workers in Action</h2>


  <figure>
        <img
          src="/src/assets/modules/module8/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Against what seemed like the Goliath force of the United Fruit Company, poor Hondurans stood together and supported one another to force the company to listen. There is more information and images from the 69-day strike as part of the <a href="https://visualizingtheamericas.utm.utoronto.ca/">Visualizing the Americas</a> project hosted by University of Toronto Mississauga.
    <br/><span >Photo by Rafael Platero Paz, Used with permission from the Visualizing the Americas project.</span>
          
        </figcaption>
      </figure>
  
  <p>Until 1954, workers in Honduras were exploited mercilessly by the big banana companies like United Fruit (now called Chiquita). Workers lived on the plantations in unsanitary and cramped conditions and did backbreaking labour in what they called a &ldquo;green prison&rdquo; under the supervision of company bosses. The wages were so paltry that many considered it to be a form of slavery, and workers routinely became ill and died on the job.</p>
  
  <p>Their anger at this treatment bubbled below the surface until it finally exploded in a <a href="https://www.workers.org/2014/04/13964/">massive strike in 1954</a>. The workers did not have any official union because unions were not legal in the country, but after a worker was fired for dropping a single stem of bananas at the port of Puerto Cortes, workers refused to continue.</p> 
  
  <p>News of the strike spread, and workers in other parts of the economy joined in. Stevedores, railroad operators and plantations workers in several cities in Northern Honduras flat-out refused to work until the company gave them the legal right to a union that could bargain a fair contract for everyone. The workers had the support of almost everyone in Honduras, and the banana companies were forced to concede. The government allowed the creation of a union, and henceforth workers had a say in their contracts. Honduras workers were inspired by the victory, and began pushing back in every industry. By 1959, they had forced the government to pass a series of laws protecting working people.</p>
  


  <figure>
        <img
          src="/src/assets/modules/module8/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This famous image from the 1990 police attack against the janitors in Los Angeles also serves as a reminder of the link between racism and capitalism, as predominantly white police assaulted mostly Latin American workers. Less than a year later, LAPD officers would brutally attack a black man named Rodney King, setting off a massive wave of protests in LA that highlighted both the racism of the LAPD and the <a href="https://www.npr.org/2017/04/26/524744989/when-la-erupted-in-anger-a-look-back-at-the-rodney-king-riots">complicated racial tensions</a> throughout the city. We&apos;ll talk about this in more detail later in the course.
    <br/><span >Photo by Unknown Author, Used under the educational exception, via <a href="https://inthesetimes.com/article/lessons-from-justice-for-janitors">In These Times</a></span>
          
        </figcaption>
      </figure>
  
  <p>Other unions have transformed entire industries and, in fighting for workers&apos; rights, they also fight against racism and sexism. Perhaps some of you have heard of the &ldquo;Justice for Janitors&rdquo; campaign, which began in major US cities like Washington and Los Angeles in the 1980s and 1990s. Many of the people who worked as janitors in that city were heavily exploited and treated deplorably by tyrannical bosses (as portrayed by George Lopez in the film <cite><a href="https://www.youtube.com/watch?v=_G8kh8kDnpw&ab_channel=ClaireRAVIER">Bread and Roses)</a></cite>. Most of these workers were Latina women, some with limited English language skills, which made it easier for the bosses to manipulate and trick them out of fair wages.</p>
  
  <p>But the janitors worked hard to build relationships of trust and solidarity with one another, and pushed to be allowed to form a union. In 1990, Los Angeles <a href="https://talkpoverty.org/2015/06/16/justice-for-janitors/">police attacked</a> a janitors&apos; march, arresting more than 60 people, hospitalizing dozens of others, and causing two women to miscarry. In spite of this violence, the janitors stood firm in their belief that they deserved fair treatment.</p> 
  
  <p>Good news! By standing firm, the janitors formed that union, got a first contract that doubled their pay, and spawned a campaign that still inspires janitors to fight for better conditions <a href="https://jacobin.com/2022/07/south-florida-miami-janitors-for-justice-custodial-workers-union">to this day</a>.</p>

  <p>Everywhere we look, we find that working people are so much stronger when they stand together. <a href="https://ilwulocal142.org/blog/the-1946-sugar-strike/">Workers in Hawai&apos;i</a>, which had been colonized by the United States and where workers were treated like virtual slaves on sugar plantations, rose up in defiance of martial law in 1946 to win rights that reshaped the sugar industry. It was labour strikes by black workers in <a href="https://thetricontinental.org/dossier-1973-durban-strikes/">Durban</a>, South Africa that helped spur on the defeat of the racist Apartheid system. It was <a href="https://www.csmonitor.com/Business/2011/1105/Ten-economic-protests-that-changed-history/Brazilian-labor-strikes-1979">workers in Brazil</a> whose widespread strike actions helped end the era of military dictatorship and give working people basic rights. In 2006, teachers on strike in <a href="https://blogs.brown.edu/amst-1700k-s01-2019-spring/group-4/">Oaxaca, Mexico</a> were attacked by police, and in response the entire province rose up in defiance to support the teachers.</p>
  
  <p>We are made to think that strikes are rare and negative interruptions of life, but the truth is that the list of major strikes that had a positive impact for people could go on forever. As recently as 2020, working people in India staged a strike that has been called the <a href="https://www.workers.org/2020/01/45470/">largest in human history</a>, in support of mostly Punjabi farmers fighting against &apos;agrarian reform&apos; laws that would have imposed a deeper form of capitalism and undermined millions of farming families.</p>
  
  <p>Here in North America, labour organizing is actually on the rise again after several decades of defeats (more on that in a moment). These stories don&apos;t get as much coverage as they deserve, even when the workers have support&mdash;like when <a href="https://www.cnn.com/2019/10/27/entertainment/snl-chance-the-rapper-teacher-strike-trnd/index.html">Chance the Rapper</a> wore a sweater supporting striking teachers in Chicago while hosting Saturday Night Live in 2019. Nevertheless, it cannot escape our attention that workers in some of the biggest North American companies have been demanding fair treatment and forming unions to protect themselves, from <a href="https://www.theatlantic.com/business/archive/2015/06/how-walmart-convinces-its-employees-not-to-unionize/395051/">Walmart</a> to <a href="https://www.cnbc.com/2022/12/09/map-of-starbucks-stores-that-voted-to-unionize.html">Starbucks</a> to <a href="https://www.vox.com/recode/23005336/amazon-union-new-york-warehouse">Amazon</a>. But it hasn&apos;t been easy&mdash;all three of these companies (indeed, most large corporations) are hyper-aggressive in their efforts to block workers from forming unions.</p> 
  

  

      <figure>
        <img
          src="/src/assets/modules/module8/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Withdrawing our labour is such a good way to illustrate its importance that women have actually used the tactic of the strike as a way to bring attention to their unpaid domestic labour. The work of maintaining homes and raising children largely falls to women and does not earn a wage and yet, without it, our society would not be functional. To prove how important this work was and demand that it earn respect&mdash;and maybe wages&mdash;these <a href="https://www.bbc.com/news/magazine-34602822">women in Iceland walked off the domestic job in 1975</a>, shutting down much of the country.
    <br/><span>Photo by Unknown Author, Used under the educational exception, via <a href="https://kvennasogusafn.is/uploads/images/Gallery/Kvennafri1975/KSS%201%20002%20SZ.jpg">Kvennasögusafn Islands</a></span>
          
        </figcaption>
      </figure>

    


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

