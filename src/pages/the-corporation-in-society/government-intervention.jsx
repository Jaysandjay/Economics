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
    l => l.path === "/the-corporation-in-society/government-intervention"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function GovernmentIntervention() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Government Intervention</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
<h2>Government Intervention</h2>

<p>The most obvious place to find the solution would seem to be governments. Governments create the rules that corporations have to follow&mdash;in fact, it was governments that created the corporation itself! Surely, this is the institution best positioned to re-design those rules to reduce corporate power and hold corporations accountable for the harm that they do?</p>

<p>And yet, why hasn&rsquo;t that already happened? Corporate power isn&rsquo;t new. Governments have had many chances to fix the rules. Many different political parties have governed. In the United States, we&rsquo;ve seen Democrats and Republicans. In Canada, there have been Liberals and Conservatives, and many provinces even have New Democratic Party (NDP) leadership, which claims to be more willing to stand up to corporations. And yet, nothing has changed.</p>

<p>If this seems confusing, perhaps we should ask who in the government would make those changes? Whose interests does the government represent? Think back to the very beginnings of capitalism, which we discussed in Module 4. The turning-point in capitalism&rsquo;s history was when the capitalists took control of the English state. Once they had won the civil war and taken real power away from the monarchy, they placed members of their own class into the government. This new capitalist government changed the laws to facilitate the new economic system.</p>

<p>This link between our government and capitalism remains strong to this day. There are some obvious manifestations of this, like the fact that politicians need campaign financing from businesses or the wealthy individuals who run them. If your chances of winning an election are dependent on a donation from Exxon, you are going to make sure to not upset Exxon when you are in office by voting to force Exxon to clean up its messes or pay more taxes. Otherwise, they will not finance your next campaign, and you will not be reelected, and it will have all been for nothing. </p> 

<p>The problem of campaign financing is quite obvious, but there are deeper and more subtle ways that governments remain in the service of capital. Consider this: most politicians come from the wealthiest classes in society, so they come into their political life with a set of interests that are <em>already</em> aligned with the business elite. </p> 

<p>This is no conspiracy; it is a logical outcome of the system itself. If you&rsquo;ve got a job at a grocery store and you&rsquo;re driving for Uber just to pay your rent, when will you have the time or resources to enter politics? How will you manage being unemployed for many months while you try to generate support for your candidacy? How will you convince a political party to bring you into the fold? Planning to run as an independent? Let me know how you are going to pay for the TV ads and lawn signs and billboards.</p>

<p>The reality is that you need to have pretty deep pockets to even get into politics in the first place. And that makes it unlikely&mdash;though not impossible&mdash;that you will have much concern for the plight of the common worker.</p>

<p>But suppose you are the exception. You maybe came from a wealthy family, but you care about all people and the future of this planet, and you will not be bought out by Loblaws! Sure, you might start out that way, but once you are in office you will be subject to immense pressure from lobby groups and from the other politicians around you.</p>

<p>Lobbyists are people who are paid to speak to politicians on behalf of companies or industries, to try to get those politicians to support them. Lobbyists work hard, and spend lots of money, trying to &lsquo;buy&rsquo; politicians to their cause. The average person can&rsquo;t afford to hire a lobbyist, but big corporations have lots of money set aside for lobbying, because they recognize its importance to protect their profits.</p> 

<p>You might go in with good intentions, but lobbyists hammer away at you for years, insisting that Loblaws needs to raise its prices to keep up and the consequences of forcing Loblaws to reduce its prices would be devastating! You might weaken. Especially when other members of your political party say “come on, we are all going to support Loblaws on this; be part of the team. If you don&rsquo;t support us, maybe we will have to kick you out of the party.”</p>



<figure>
        <img
          src="/src/assets/modules/module7/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>This photo was taken by Jackie McVickar, a Canadian activist who works with communities in Guatemala who are trying to oppose mining projects like Tahoe&rsquo;s Escobal mine. This 2018 protest in Guatemala City was part of the community&rsquo;s efforts to stop the harm that Tahoe was inflicting upon them. The sign reads “we don&rsquo;t want the looting of Guatemala&rsquo;s resources&mdash;out with all mining companies.” The mine is currently owned by another Canadian company&mdash;Pan American Silver&mdash;which claims to be consulting with the local community before re-starting full operations. The community insists that the consultation process has been a sham and a <a href="https://www.resistescobal.com/wp-content/uploads/2020/04/Escobal-consultation-at-risk-9.6.2019.pdf">smokescreen for the company</a> as it gets back to its destructive operations. At the Pan American Silver shareholders meeting in 2021, the chairman of the board of directors brushed off questions about the social and environmental harm caused by the mine as &lsquo;<a href="https://www.resistescobal.com/community-and-environmental-concerns-not-pertinent-to-pan-american-silvers-business/">not pertinent&rsquo</a>; to the discussion.
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Guatemalan_anti-mining_protester_with_sign.jpg">EARTHWORKS</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>

        </figcaption>
      </figure>

<p>Let&rsquo;s look at a real example. When a Canadian mining company called Tahoe Resources was poisoning a river in Guatemala, it was very difficult for the small, poor, community of San Rafael Las Flores to have their voice heard in parliament in Ottawa. But the mining company has a permanent staff of people whose job is to keep politicians on-side. When pressure mounted in the 2010s against the company Tahoe Resources, they spent tens of thousands of dollars flying Canadian politicians to Guatemala to wine-and-dine them and take them on sanitized tours of their facilities to try to win them over. It worked, as Canadian officials <a href="https://warktimes.com/2022/09/12/mt-a-profs-new-book-examines-corporate-plunder-in-canada-and-abroad/">aggressively supported the company</a> against the wishes of Indigenous Guatemalans. </p>

<p>If the community had a chance to speak to those politicians, they might have showed them the skin diseases, the brown water, the flooded farmland, or even the bodies of activists murdered by Tahoe security forces, like <a href="https://www.ciel.org/news/impunity-reigns-history-repeats-anti-mining-activist-survives-second-armed-attack/">Merilyn Topacio Reynoso</a>. But they didn&rsquo;t have a lobby group. They had a few committed activists with very limited resources up against a company that was worth $1.1 billion when it was bought out in 2018.</p>

<p>Of course, even if government officials had seen those things, they likely would have still supported the company. The Canadian government almost always supports companies despite the harms they do, from companies that operated in <a href="https://canadiandimension.com/articles/view/10-years-after-the-marikana-massacre-must-recognize-canadas-role-in-empowering-mining-companies-in-south-africa/">Apartheid South Africa</a> to sweatshop employers <a href="https://socialistproject.ca/2011/08/b538/">like Gildan</a> that prey upon the poorest people, and even within Canada&rsquo;s borders: Indigenous people at Lubicon Lake insisted that they did not want the TransCanada (now TC Energy) oil pipeline built through their territory, but Canada&rsquo;s government supported the pipeline and <a href="https://www.theglobeandmail.com/news/national/halt-oil-pipeline-lubicon-cree-and-amnesty-urge/article17972707/">ignored the people</a> of Lubicon Lake. A few years later, <a href="https://www.cbc.ca/news/canada/edmonton/2nd-largest-pipeline-spill-in-alberta-history-leads-to-charges-1.1311723">the pipeline burst</a> causing irreparable damage to Indigenous land.</p> 

<p>Canada&rsquo;s government is not unique in this behaviour; rather,  it reflects the behaviour of most capitalist governments, regardless of political party. In the US, for instance, large rail companies lobbied for years to get the government to eliminate safety regulations so that they could expand their profit margins. The US government <a href="https://www.socialistalternative.org/2023/02/16/for-profit-railroads-caused-the-disaster-in-east-palestine/">scrapped the rules</a>&mdash;and intervened to <a href="https://www.socialistalternative.org/2022/12/16/115000-railroad-workers-lost-their-right-to-strike-what-happened/">block action by workers</a>&mdash;to help out the companies. The result is thousands of dangerous train derailments every year, including the disastrous explosion in Ohio in early 2023.</p>



<figure>
        <img
          src="/src/assets/modules/module7/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption> Sometimes the punishment people face for defying corporate power is even worse. One infamous example was the September 11, 1973 murder of the democratically-elected President of Chile, Salvador Allende. The coup was planned by the Central Intelligence Agency (CIA) of the United States, which was upset that Allende was so popular for policies that curbed corporate power and supported the working class. Allende won the 1970 election and was giving people more power in their daily lives, gradually adjusting the Chilean economy to benefit people instead of foreign corporations. This policy was unacceptable to the US and Chileans corporate elite, so they killed Allende and installed a military dictator, Augusto Pinochet, who murdered tens of thousands of people in a campaign of terror to re-establish the dominance of the corporate elite with <a href="https://www.theguardian.com/world/2019/oct/30/pinochet-economic-model-current-crisis-chile">policies that still haunt the country</a>.
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Allende_supporters.jpg">James N. Wallace</a>, Public domain, via Wikimedia Commons</span>

        </figcaption>
      </figure>

<p>Looking to the government to rein in the harmful behaviour of corporations is probably not going to get us very far, unless we are able to put in place a very different kind of government. </p>

<p>Those kinds of governments have existed. But when governments in poor countries have tried to write rules that defy the interests of big corporations, they find themselves under pressure to change. Sometimes the pressure is subtle: a government raises taxes on foreign corporations to try to force them to leave some wealth in the local community to spend on education or health care, but then the company packs up and goes to a different country where the taxes are lower. So, even though the government tried to stand up to the corporation, they were punished for it.</p>

<p>We will examine these kinds of situations in much more detail in our lesson on globalization, but for now let us note that governments around the world have been overthrown, their leaders assassinated and their parliaments dissolved when they have tried to defy the will of corporate power. In a spectrum of actions that range from light sanctions and interference to full-scale invasions and regime changes, opposing the will of big capital has proven to be a difficult and dangerous thing, even when you are the democratic leadership of a sovereign nation.</p>

<p>So, while the government obviously must play some role in the dismantling of corporate power, it may not be a simple task. Many governments have tried, and many governments have failed. And many other governments work very hard to maintain corporate power. It is important to remember that the modern state form itself is a product of capitalism; the state as we know it literally exists to protect capitalism. While governments have sometimes regulated capitalism to protect it from its own crisis-driven logic, there is no real precedent for governments to regulate capitalism simply for the greater good.</p>

     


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
