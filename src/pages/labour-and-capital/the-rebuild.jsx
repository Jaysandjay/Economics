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
    l => l.path === "/labour-and-capital/the-rebuild"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheRebuild() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Rebuild</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>The Rebuild</h2>

  <p>If any of you are into pro sports, you&apos;ll know that there is often a debate within a struggling team&apos;s management: are we strong enough to try to win right now? Or should we tear it all down and rebuild from the ground up? (There is another option, in the case of my unfortunate Vancouver Canucks: failing to commit to either option, and neither winning nor rebuilding!)</p>
  
  <p>In some ways, that is the position facing working people in the 2020s, particularly in North America. Workers are as weak as we have been in perhaps more than a century. The organizations and networks we created to connect with one another and fight together have been broken apart or ossified into static bureaucracies. Many of us don&apos;t even view ourselves as workers, but as future-capitalists, despite its statistical improbability. Or perhaps we focus on other aspects of our identity, and hide or ignore our working-class reality. When small pockets of workers try to push back against the tide, they are usually isolated and face the full weight of the capitalist establishment.</p>
  
  <p>How did we get here, and what must be done?</p> 
  
  <p>If you think back to our lessons on the history of capitalism, you will remember that in the early 1980s, the capitalist leadership launched a new offensive against working class power. They wanted to break unions and destroy the bonds between working people so that they could better exploit us. Since that time, the working class has lost ground: our wages and working conditions have gotten worse.</p>
  
  <p>And the primary reason for that is that we have stopped fighting. Fewer and fewer workers are protected by unions, and those that do have unions are less likely to go on strike. The figures are quite clear.</p>
  

   <figure>
        <img
          src="/src/assets/modules/module8/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
       
      </figure>


  <p>These charts measure the percentage of workers who are protected by unions, and as you can see, that protection has been disappearing. In the chart on the left, you can see the way things have gone in Western Europe and North America since the &lsquo;Golden Age&rsquo; of capitalism in the 1960s. The real turning point is the 1980s, about 40 years ago, and since that time fewer and fewer people have had union protection.</p> 
  
  <p>On the right, you can see what happened to people in the former Soviet bloc. When the Soviet Union collapsed in the early 1990s, workers in those countries were forced to accept a new capitalist system. We will talk about this more near the end of the course, but for now, take note: from being some of the strongest and best protected workers in the world, they have since become some of the weakest, with even lower union density than in the West. As you will see, the introduction of capitalism in Eastern Europe was devastating and painful for working people.</p> 
  


 <figure>
        <img
          src="/src/assets/modules/module8/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
   
      </figure>

  
  <p>The fact that fewer workers have union protection is mirrored in the fact that fewer workers are taking strike action. From its peak in the 1960s and 70s&mdash;again, the &lsquo;Golden Age&rsquo; of capitalism&mdash;workers have gone on fewer and fewer strikes, the strikes have been shorter, and the workers have been more easily defeated. The neoliberal state came at working people hard, and we have not been able to regain our militancy. And now, here are the results of this decline in labour action:</p>
  

   <figure>
        <img
          src="/src/assets/modules/module8/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
          
        </figcaption>
      </figure>


 
  <p>There you have it. As we have had less protection from unions and gone on strike less frequently, our share of income has gone down. These graphs show the wealth share of the bottom 90% of society. In a relatively equal society, they ought to have around 90% of the wealth. But even at the height of the &lsquo;Golden Age&rsquo; the top 10% were taking more than their share. Since then, they&apos;ve taken more and more, especially in the post-Soviet countries, where workers have taken a huge hit.</p>

  <p>This final set of graphs juxtaposes the average decline trends in these three areas: union membership, strike action, and wealth share. By averaging the data into a trend line and juxtaposing these lines, we can see how the declines coincide. Although some data points are impacted more than others, the correlation is clear.</p>
  

   <figure>
        <img
          src="/src/assets/modules/module8/image13.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
          
        </figcaption>
      </figure>



  
  
  <p>There are many different versions of these data that you can find online, including the following examples:</p> 
  <ul>
  <li><a href=" http://aflcionc.org/wp-content/uploads/2014/01/as-union-membership-decreases-middle-class-incomes-shrink-2012.jpg">Decreasing union membership and middle-class incomes (1967 – 2012)</a></li>
  <li><a href=" https://upload.wikimedia.org/wikipedia/commons/3/3e/United_States_union_membership_and_inequality%2C_top_1%25_income_share%2C_1910_to_2010.png">United States union membership and inequality, top 1% income share (1910 to 2010) </a></li>
  <li><a href=" https://www.bls.gov/opub/ted/2020/images/25-major-work-stoppages-in-2019-involving-425500-workers.png">Annual work stoppages involving 1000 or more people in the US (1947-2019) </a></li>
  <li><a href=" https://i0.wp.com/cdn.americanprogress.org/content/uploads/sites/2/2017/09/14150838/UnionCensusColumn-Fig12.png?resize=693%2C647&ssl=1">U.S. union membership rate and middle-class share or income have fallen to post-1967 lows</a></li>
  <li><a href=" https://fred.stlouisfed.org/series/WFRBSN09161">Share of total net worth held by the 90th to 99th wealth percentiles</a></li>
  <li><a href=" https://socialistproject.ca/content/uploads/2019/05/strike-days.jpg">Number of person-days lost to strikes, US and Canada (1911 – 2016) </a></li>
  <li><a href=" https://policyalternatives.ca/sites/default/files/uploads/publications/National%20Office/2010/12/Richest%201%20Percent.pdf">The Rise of Canada&apos;s Richest 1%</a></li>
  <li><a href=" https://oxfamilibrary.openrepository.com/bitstream/handle/10546/621477/bp-survival-of-the-richest-160123-en.pdf">Survival of the Richest</a></li>
  </ul>
  
  <p>All of these data point to the same clear conclusion: the best predictor of working class wealth is the status of our organized labour movement. That is, do we have unions? Are those unions prepared to fight?</p>
  
  <p>The answer has increasingly been &ldquo;no&rdquo; in the last 40 years. This is great news for capitalists, but terrible news for working people.</p> 
  
  <p>It is worth concluding this module by thinking about the possible futures the labour movement could envision. One option is to keep pretending there is no problem, keep imagining that we are all destined to be in the capitalist class one day, and do whatever we think will get us there. Suck up to the boss, play nice, do extra work, and hope that you get rewarded for your good behaviour. Perhaps join the office lottery pool. Who knows, maybe you&apos;ll get lucky.</p>
  
  <p>Alternatively, we could try to rebuild a labour movement that is willing to fight. This will mean challenging not only the capitalists who try so hard to block union drives and prevent strikes, but also confronting the bureaucrats who run many of the major unions today.</p>
  
  <h3>Your Union</h3>
  
  <p>Over many decades, the leadership of many of the large unions has increasingly become a professional bureaucracy, made up of people who may have had good intentions of supporting fellow workers, but gradually became part of an apparatus that is resistant to real struggles.</p>
  
  <p>You&apos;ll recall that earlier in this module I explained that workers forming a union can either create their own independent union or they can join one of the larger, existing labour organizations like CUPE or SEIU. We discussed the advantages of those large organizations, but we didn&apos;t talk about the problems with them.</p>
  
  <p>The problem is that large networks of unions need to hire a range of professionals in various fields to help them function. CUPE has over 715,000 members across Canada. A union of that size needs to hire lawyers, PR professionals, social media managers, accountants, and a whole range of other people to keep the union itself functioning. As this happens, the organization starts to have its own inertia, its own &ldquo;normal&rdquo; way of operating, salaries that need to be paid, offices that need to be kept up, and so on.</p>
  
  <p>This can make those organizations nervous about major confrontations. If a group of CUPE workers goes on strike, the main CUPE organization has to do a lot of work to support the strike, to pay its costs, to support the striking workers and so on. Sometimes, that layer of professionals who work for the union simply do not want the disruption that this would cause. Sometimes the leaders do not want to spend all that money for one group of workers. Sometimes the leaders of these big unions develop relationships with powerful capitalists or government officials and do not want to sacrifice those relationships by supporting a major strike.</p>
  
  <p>In short, the big unions can become very conservative and reluctant to support strong action by workers. We saw an excellent example of this in 2022 when education workers in Ontario were prepared to go on strike, with many of them earning below-poverty wages while doing difficult and important work with children. Premier Doug Ford&apos;s government passed a law that would make it illegal for them to go on strike, and working people across Ontario became very angry.</p> 
  


   <figure>
        <img
          src="/src/assets/modules/module8/image14.png"
          style={{ width: "50%", height: "auto" }}
        />
       <figcaption>In response to Doug Ford&apos;s anti-union law, workers across the province rallied behind the education workers, and many unions were prepared to declare themselves on strike&mdash;defying the law&mdash;in support of those education workers. This is what is known as a general strike, when multiple unions strike together&mdash;
      and with so many groups of workers angry at the government, it was a real opportunity to build that kind of solidarity.<br/><span>© Tyler Shipley. Used with permission.</span>
    </figcaption>
      </figure>
  
  <p>Many people recognized that this legislation could impact everyone, and even media personalities like <a href="https://twitter.com/breakfasttv/status/1588488053781417984">Sid Seixeiro</a> supported the workers. Defying Doug Ford&apos;s new law, the education workers went on strike anyway, with a huge amount of support across the province. The government threatened to slap them with fines and even arrest leaders for breaking the new law, but workers stood firm, and Ford was forced to back down and rescind the law.</p>
  
  <p>At that pivotal moment, the CUPE leadership decided to take down the picket lines and ask the workers to go back to work, even though they still didn&apos;t have a contract. The workers had all the momentum and public opinion on their side, but CUPE&apos;s leadership didn&apos;t want to harm its relationship with the government, so they backed down at just the moment that the workers were in a position to make real gains. With the picket lines taken down and the momentum lost, the education workers ended up accepting a contract that hardly improved their situation at all.</p>
  
  <p>This is an example of the conservatism and weakness of the organized labour movement. It is one of many similar cases, where a group of workers are ready to take the risks necessary to truly fight for a better life, but the big unions don&apos;t want to support such a risk.</p> 
  
  <p>Capitalists always tell us that big risks lead to big rewards. Normally, this statement is in reference to the stock market or the crypto grift, but what if we applied that lesson to class struggle? Unlike the crypto markets, the numbers are actually much more favourable when it comes to strikes. When a group of workers is willing to take the risk of a strike together and stick together through it, they are much more likely to win better wages and working conditions.</p> 
  
  <p>So, whether it means creating new, independent unions, or perhaps working within the larger networks to change them and make them more militant, the best hope for working people is to <a href="https://www.rankandfile.ca/building-an-organizing-union/">build stronger unions</a> and be prepared to take direct strike action to improve their lives.</p> 
  
  <p>Recall something I said earlier: unions can be <em>whatever</em> their members want them to be. The legal structures that are in place may seem like a straitjacket, but remember: unions themselves were once illegal! The very act of coming together as workers was against the law. The law, it turns out, is not some fixed moral code we must abide at all times, but rather a thing that changes constantly, based on the goals of the government in place at any given moment. The story of the Ontario General Strike illustrates how quickly laws can change to suit the needs of those in power&mdash;and change again when the people work together.</p>
  
  <p>When unions and strikes were illegal, workers pursued these strategies anyway, because they understood that those laws existed to facilitate their exploitation and prevent them from standing up for themselves. They stood up anyway and proved that by working together, they had more strength than it seemed.</p>
  
  <p>Again, capitalists love to tell us we should pick ourselves up by our bootstraps and take care of ourselves. Forming unions and fighting for our rights sounds like an excellent way to do that.</p>  
  
  <p>So, thinking back to our discussion in the last module, perhaps the working class&mdash;strategically positioned at the heart of the capitalist process&mdash;is the place we should look for a way to force corporations to behave differently and forge a better world. The exploitation of labour is crucial to the production of capitalist profits. Working people choosing not to be exploited seems like a relatively simple way to throw a wrench in the machine and force it to change.</p>


     

    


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
