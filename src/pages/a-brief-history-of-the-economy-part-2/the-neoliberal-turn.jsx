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
    l => l.path === "/a-brief-history-of-the-economy-part-2/the-neoliberal-turn"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheNeoliberalTurn() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Neoliberal Turn</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Neoliberal Turn </h2>

      <p>
        Capitalism after the Second World War had done something it had never done before: it provided a better life for working people. Not all of us, of course; some had it considerably better than others. But even the modest redistribution of wealth from the top to the bottom had made a major difference in the lives of working people—who now tended to think of themselves less as workers and more as “middle class”—and had helped capitalism get out of the Great Depression that had plagued it since the late 1920s.
      </p>

      <p>
        So even while Keynesianism saved capitalism from itself, capitalists worked against it. They tried to cheat on their taxes, break the rules, exploit their workers and outcompete their rivals as they always had. By the 1970s, profits were starting to slow down, especially in Anglo-America, whose capitalists were now facing even more competition from capitalists in West Germany and Japan.
      </p>

      <p>
        But, as the last section noted, capitalism is powered by a logic of endless accumulation of wealth. Every capitalist competes with every other capitalist to try to accumulate more of that wealth, with no real endgame besides to be the biggest and most wealthy capitalist of them all. The taxes, the regulations and the rules that the Keynesian state had placed upon businesses was designed to moderate that tendency to devour everything in the quest for profits. But it meant that every capitalist knew they could be making more money if only those rules and taxes could be avoided.
      </p>

      <p>
        After their defeat in World War II, both Germany and Japan had been essentially occupied by the United States. The US government was afraid that German and Japanese people would turn to socialism after having just been through the nightmare of fascist capitalism, so it took the choice away. Capitalism was imposed in both countries, and the US helped to rebuild the infrastructure needed to make that capitalism functional. (One rather shocking historical detail here is that many of the people chosen by the US to run postwar Germany and Japan were people like Reinhard Gehlen or Kishi Nobusuke, who had collaborated with fascism or even been fascist leaders themselves.)
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            With profits stretched by increased competition, many Americans were encouraged to blame foreigners—especially Japanese—for the decline, rather than to blame the logic of the system that everyone was engaged in. Campaigns to convince people to 'Buy American'—symbolized by this smashing of a Toyota Corolla in 1975 in Detroit—did not stop most consumers from choosing better and more affordable options, especially on large purchases like cars. It stands as a reminder that when capitalism is in crisis we are encouraged to blame other working people instead of the system itself.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by Paul Cannon / AP
            
          </span>
        </figcaption>
      </figure>

      
      <p>
        German and Japanese capitalism caught up quickly and by the 1970s companies like Volkswagen and Nissan were adding to the mounting pressure of capitalist competition. With so many capitalist businesses in the market, and only so many potential customers, profits were starting to slump. There was still a limit on how much working people could buy—one car, maybe. Three cars? Not likely. And, as I noted above, while some working people had a better life in the 'Golden Age,' many were still heavily exploited and unable to purchase all of the products these companies were producing.
      </p>

      <p>
        So, once again, capitalism found itself in crisis. This time, there wasn't a single cataclysmic moment like the Crash of 1929 to set off the crisis; it was more of a slow, grinding recession that increased through the 1970s. A new solution was needed and, this time, the US capitalist class knew exactly what it wanted. What followed was the destruction of the Keynesian welfare state and a return to the free-wheelin' free market.
      </p>

      <h2>The Era of Neoliberalism</h2>
      
      <p>
        We call this period “neoliberalism” which, I know, does not roll off the tongue easily. The reason we use this term is that it was a new (neo) form of the capitalist doctrine of liberalism ('liberating' the market from the 'shackles' of government.) The taxes that had taken from the rich and given to the poor? Cut them! The regulations that had prevented companies from swindling consumers and exposing their workers to danger? Red tape! Allowing workers to form unions and fight for fair wages? Outrageous!
      </p>

       <figure>
        <img
          src="/src/assets/modules/module5/image13.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The symbolic creators of the neoliberal era, Ronald Reagan and Margaret Thatcher, made it the goal of their administrations to destroy the institutions of the welfare state that had sustained the livelihoods of working people for three decades, claiming that they were providing greater 'efficiency' and 'freedom.'
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Reagan_Thatcher.jpg">
               White House Photographic Office, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        All of these things, and nearly everything associated with the Golden Age were to be eliminated. The capitalist class had looked around and decided that the one sure way to restore its profits was to get back to its roots and extract that wealth from working people. Neoliberalism would transform the government from being a guardian against the excesses of capitalism into a facilitator and assistant to those excesses.
      </p>

      <p>
        This process began in the early 1980s and you will recognize some of its key figures. US President Ronald Reagan and British Prime Minister Margaret Thatcher came to symbolize the neoliberal era, and the latter is still generally hated by the British working classes, as symbolized by this famous interview with an elderly Scottish woman during Thatcher's funeral. Canada's key neoliberal was Brian Mulroney. In every case, neoliberal leaders mobilized the language of “too much government spending” to justify cutting government support for things like health care, community centres, schools and colleges, and other public services.
      </p>

      <p>
        Indeed, budget cuts were a key aspect of the neoliberal transformation. Reversing the Keynesian model, neoliberal governments lowered taxes, allowing rich corporations to keep much more of their profits, which meant those governments could not afford to run services like libraries, hospitals and parks in the way they had previously. Some services saw dramatic reductions or were eliminated, while others were privatized.
      </p>

      <p>
        Privatization is the process wherein a public service is sold to a capitalist business. We could use the example of Air Canada, which was originally owned by the Canadian government. Since it technically belonged to all of us, we had some say in how the airline was run, and we could demand that rates be kept affordable. If Air Canada was not a profitable enterprise, this was okay; the Canadian government could choose to lose money on Air Canada to ensure that most people would be able to take flights to visit friends and family.
      </p>

      <p>
        But in 1988, the Canadian government privatized the company, selling it to private capitalists. Good news for these capitalists, who quickly raised the rates and cut services; but flying Air Canada became less affordable and less comfortable, as it became profitable for its new owners.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image14.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            Ironically, when Air Canada became subject to market forces, it struggled to survive. In 2003 it got too greedy and bought out its competitor Canadian Airlines, and then quickly found itself bankrupt and in need of a government bailout. Despite firing workers, cutting wages, and increasing fares, Air Canada still found itself periodically in trouble, and would get bailed out by the government twice more in 2009 and 2021. When it was profitable, of course, the profits flowed to its private owners. But when it failed, it was supported by our taxes. Many people have suggested that if we are going to pay Air Canada's losses, then it should belong to us all and the fares should be made more affordable.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Air_Canada_Airbus_A330_-_C-GHKR_(4766793808)_(2).jpg">
              abdallahh from Montréal, Canada, 
            </a>
            <a href="https://creativecommons.org/licenses/by/2.0">
              CC BY 2.0, 
            </a>
            via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        That was the common pattern with privatization. The government was no longer burdened with running the service, so it could demand less taxes from the rich. But the services themselves became more expensive for ordinary people to access.
      </p>

      <p>
        And working for these private companies almost always meant being more heavily exploited. Again, when the government owned Air Canada, it could choose to pay its workers a fair amount, because part of its purpose was to give people good jobs so that they could afford to participate in the capitalist economy. But once Air Canada was a private business, profits became the primary objective, and that meant that workers' wages needed to be cut back as much as possible.
      </p>

      <p>
        Ironically, now that the company was subject to market forces, it struggled to survive. In 2003 it got too greedy and bought out its competitor Canadian Airlines, and then quickly found itself bankrupt and in need of a government bailout. Despite firing workers, cutting wages, and increasing fares, Air Canada still found itself periodically in trouble, and would get bailed out by the government twice more in 2009 and 2021. When it was profitable, of course, the profits flowed to its private owners. But when it failed, it was supported by our taxes.
      </p>

      <p>
        Indeed, breaking the backs of working people—breaking their unions and breaking their spirits—was a central goal of the new neoliberal governments. They wanted to help capitalists get back to heavy exploitation, but after 30 years of Keynesianism, workers had grown proud of themselves and confident in their right to assert that their work mattered and deserved respect and fair compensation. They would be the primary obstacle to neoliberalism, so—from the capitalists' perspective—they had to be crushed.
      </p>

      <p>
        In the United States, one of Ronald Reagan's first actions as President was to fire every air-traffic controller in the country. Their union was on strike and Reagan wanted to put the working class on notice; a new sheriff was in town and he was on the side of business. In the UK, Thatcher's main enemy was the coal miners' union, whom she defeated with no small amount of police violence. Canada's key moment came a bit earlier, when Prime Minister Pierre Trudeau threw the leader of the Canadian Union of Postal Workers in prison.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module5/image15.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            Margaret Thatcher's confrontation with British coal miners was one of the most intense labour struggles of the neoliberal era; when workers stood firm in their demands, Thatcher sent police to attack them, culminating in several episodes of police violence like the Battle of Orgreave in 1984.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by REX
            
          </span>
        </figcaption>
      </figure>

      <p>
        These were the more dramatic forms that the anti-union crusade took, but it also manifested more subtly. Full-time jobs, which were common in the Golden Age, were reduced and often replaced by part-time jobs, contracting, internships, and other forms of 'flexible' employment. These kinds of jobs typically paid less, had fewer (if any) benefits, and gave the employer much greater power to control when and how a person works. They also avoided most of the laws that governments had passed to protect workers, since those laws typically only applied to full-time workers. You are probably very familiar with these 'flexible' forms of employment, since they are very common now.
      </p>

      <h2>Lean Production</h2>

      <p>
        This new approach was all designed to smooth the road for capitalism, to get businesses back to the basics of exploitation and restoring their profits by taking back what had been temporarily given to working people. Alongside these aggressive measures, businesses also adopted a new production strategy sometimes called “lean production,” which included greater use of robots and computers to reduce the number of workers needed and to speed up the ones who remained.
      </p>

      <p>
        The “lean production” method was combined with the “just-in-time” logistics networks which sought to carefully control every aspect of the production and sales process to keep employees working at the fastest possible pace. The goal was to increase the amount of wealth that each worker was creating for every hour that they worked. So, if a worker used to produce $100 worth of t-shirts in one hour, lean production methods would try to have that worker produce $200 in the same hour. Meanwhile, if the worker was formerly paid $30 in that hour, neoliberal attacks against labour would try to reduce the wage to $15. Thus, each worker was producing far more wealth for the capitalist, and this extra profit was exactly what neoliberalism was all about.
      </p>

      <p>
        One other notable and related aspect of neoliberalism was that it saw many capitalist businesses expand their operations into poor countries to take advantage of working people who were desperate for jobs and willing to accept terrible working conditions. Governments in countries like Canada and the US would sign agreements with poorer countries like Mexico—called 'free trade agreements'—which would lock these poorer countries into accepting favourable terms for foreign businesses.
      </p>


       <figure>
        <img
          src="/src/assets/modules/module5/image16.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            This chart attempts to visualize the ideas of Taiichi Ohno, who detailed a 'lean production' system for the Toyota company which would become the model in neoliberal capitalism (an ironic twist, considering the way that Toyota had been the target of the “Buy American” campaigns of the 1970s.) Ohno's system is like an intensified version of Fordism, where every aspect of the production processed is controlled by management to be as efficient as possible in generating profit. In Ohno's original conception there were only seven forms of waste, but business gurus in the US later added the eighth—misusing talent—in an effort to make the system seem more humane. This eighth form of waste arguably contradicts the other seven, since it is impossible to allow agency and innovation for workers while also micromanaging every second of their workday. Click the image to view a larger version.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Lean_wastes_-_with_examples.jpg">
              Dirk Pons, 
            </a>
            <a href="https://creativecommons.org/licenses/by/4.0">
             CC BY 4.0, 
            </a>
            via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      
      <p>
        So, for instance, under the North American Free Trade Agreement (NAFTA), Mexico would welcome Canadian and US businesses to set up automotive factories in Mexico, where workers would be paid less than workers in Detroit or Oshawa. The Mexican government would agree to keep those wages low, and would give the companies tax breaks so that most of the profits went back to the company and did not stay in Mexico. These were great deals for capitalist companies, though they clearly did not benefit workers in Mexico or in the industrial cities of the northeast.
      </p>

      <p>
        The politicians who signed these agreements on behalf of poor countries were almost always, themselves, among the small wealthy classes of that country, and they knew that their own businesses would be the few who would benefit from the deals. For instance, after 15 years of NAFTA (1994-2009) some 80% of the Mexican population lived in poverty and 0.3% of the population controlled nearly half its wealth. NAFTA is still in place today, and the situation has not improved for Mexican workers.
      </p>

      <p>
        So, the sum effect of all of this was a complete reversal of the Keynesian model that had dominated from the 1940s to the 1970s. Instead of rebalancing capitalism to keep working people spending, neoliberalism sought to stack the deck in favour of the capitalists once again and restore profits by squeezing the working classes of all countries.
      </p>

      <p>
        The economy boomed! Profits went up, taken straight from the pockets of the workers. For those businesses that didn't get on the train quick enough—maybe those who wanted to keep treating their workers with respect—they mostly went bankrupt because their competitors suddenly had an edge. And so capitalism was saved, and the 1980s and 90s were profitable years for the rich.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module5/image17.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The booming neoliberal economy may have been good news for the rich, but for many working people it has meant poverty. This is what housing looks like for people in the Colinas del Río neighbourhood on the outskirts of the city of Monterrey, Mexico, where a huge amount of auto manufacturing moved after the signing of NAFTA.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Marginacion_mexico04.JPG">
               No machine-readable author provided. LeCire assumed (based on copyright claims).,
            </a>
             Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        Of course, they were a series of stunning defeats for working people, who suffered greatly. In fact, that defeat still haunts working people today, as we continue to suffer its consequences. And, in the big picture, neoliberalism did not save capitalism—it only set it back on a course to a new crisis.
      </p>

      <p>
        This should be obvious if you think about it: by taking more money away from average people and making their lives more difficult, they weren't able to spend as much money buying things. And our inability to buy things was the original source of the problem.
      </p>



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
