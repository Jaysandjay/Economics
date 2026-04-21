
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
    l => l.path === "/a-brief-history-of-the-economy-part-1/crisis-response-fordism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CrisisResponseFordism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Crisis Response: Fordism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Crisis Response: Fordism </h2>

      <p>
        In North America, the primary solution was a shift in the nature of production itself, to a system called ‘Fordism.’ The idea, credited to Henry Ford (though he wasn't the first to think of it) was to re-design the workplace to make workers more efficient. The technology most commonly associated with Fordism was the assembly line, which meant that instead of doing more complicated tasks, workers stood in one place and did the same thing over and over again.
      </p>

      <p>
        The result was that they produced far more commodities in the same amount of time, which was a huge boost to profits, because the items were produced so cheaply that the capitalist could lower the price and still make a bigger chunk of profit. Lower prices made it easier for workers to be able to afford these products, giving a boost to sales. Increased efficiency also meant that some capitalists could raise wages slightly while still maintaining a higher rate of exploitation.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The Fordist assembly line transformed the workplace profoundly, making it much more efficient for the owners and often much more difficult for workers.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Ford_assembly_line_-_1913.jpg">
              See page for author, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

    
      <p>
        Think of it this way: before the assembly line, workers in my shoe factory produced $100 worth of shoes in a day. After I installed the assembly line, that same worker produced $500 worth of shoes in a day. So now, I can raise wages from $10 to $20, meaning workers can afford to buy things again, but I still make far more in profit than I did before I installed the assembly line.
      </p>
    
      <p>
        Meanwhile, the experience of work became much more difficult and unpleasant for many working people, who not only experienced long-term injuries from repetitive motions, but also found that their jobs had been ‘de-skilled.’ That is, the jobs were easier to do, and therefore the worker was easier to replace. Before the assembly line, a person might say, “I demand a better wage; I am the only person here who knows how to build a wheel.” Now, no one built wheels. Instead, everyone did one tiny task in the building of the wheel, and thus no one could claim that their labour was irreplaceable.
      </p>
    
      <p>
        So, initially, Fordism seemed to solve the problem by providing higher wages for workers and making it easier for them to purchase products. However, as time passed and more capitalists followed the Fordist model, the same old problem would re-emerge, because once every factory had an assembly line, the only way to compete with your rivals was to squeeze workers again. And with workers more easily replaceable, this would eventually lead to a general reduction in wages, which set the stage for the same problem to come back around.
      </p>

      <h2>Crisis Response: Colonialism</h2>
    
      <p>
        Meanwhile, in Europe, the assembly line was a less popular option because the factories were older and not as easily re-organized. Instead, a simpler solution was proposed: theft.
      </p>
    
      <p>
        Well, that's not what anyone said openly. But colonialism—the process where one country goes to another place, conquers and claims that place and people for itself—is essentially robbery. And the European powers were the very best at it, having spent much of the last three centuries doing just that. So, in order to solve their problem, a general lack of profits, they rushed to grab every shred of territory they could from the rest of the world, carving up what was left of Asia and Africa.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module4/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            This map shows the extent of European colonization of Africa on the eve of the First World War. The rapidly expanding German capitalist empire had been late getting into the ‘game' and felt it desperately needed access to more colonies. The British and French refused to give up any of the territory they had seized. Of course, no one asked the people who actually lived there; Africans were subjected to exploitation if they accepted colonial rule and violence if they resisted.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Colonial_Africa_1913,_pre_WWI.svg">
               Whiplashoo21,
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/4.0">
               CC BY-SA 4.0
            </a>
            via Wikimedia Commons
            
          </span>
        </figcaption>
      </figure>
    
      <p>
        The idea was this: if the French army went to Algeria, killed some people and stuck a French flag in the ground, it would mean that only French capitalists could build factories there and exploit the workers inside, and that only French capitalists could sell their products to Algerians. It was hoped that this expansion would provide some relief from the economic problems they were facing, and all of the European powers rushed to get in on the spoils of colonialism, especially Britain and France.
      </p>


     <figure>
        <img
          src="/src/assets/modules/module4/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            In this map you can see that the entire world was essentially carved up by the Euro-American powers by 1914. The grey countries were technically ‘independent,’ but while China was not conquered by one specific colonial power, its government had been brought to its knees by the combined weight of colonial interventions (including two British invasions) and had allowed all foreign powers to take territorial and trade concessions. Meanwhile, Latin America was all treated like a colony of the United States, which sent its military to routinely invade and overthrow Latin American governments it didn't like. The US also directly occupied places like Cuba, Philippines, Guam, Hawai'i and Puerto Rico (it still controls several of these places today).
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:World_1914_empires_colonies_territory.PNG">
               Andrew0921, 
            </a>
            <a href="https://creativecommons.org/licenses/by/3.0">
                CC BY 3.0, 
            </a>
            via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

       <p>
        Of course, they couldn't just say they were going to Africa to steal land, harvest resources, and exploit workers. Instead, they claimed they were bringing ‘civilization’ to backwards people. Europeans constructed a whole ‘racial science’ in which Europeans were the most advanced race, and everyone else fell somewhere down the evolutionary ladder. It was nonsense, of course, but it justified a process that was obviously violent, cruel, inhumane and racist.
      </p>
    
      <p>
        For all that violence and cruelty, it didn't even solve the problem. While Britain and France carved up the world to resolve their economic problems, they refused to allow other powers to do the same—most notably the growing capitalist power in Germany. So, while Britain and France temporarily got profits back on track, Germany was left out of the game, and grew increasingly anxious about its need to find colonies to solve the contradictions of capitalism.
      </p>
    
      <p>
        Ultimately, the German ruling class decided that if it wouldn't be allowed to have colonies in Africa, it would have to take colonies in Europe, and this was the start of the First World War (1914-18)—one of the greatest calamities in human history. As Europe burned itself apart in four years of terrible war, it was clear that colonialism had not solved the problems of capitalism, and the violence Europe had brought to the colonies finally came home to Europe itself.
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
