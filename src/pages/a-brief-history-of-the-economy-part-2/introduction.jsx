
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
    l => l.path === "/a-brief-history-of-the-economy-part-2/introduction"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function Introduction() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Introduction</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Introduction </h2>

      <p>
        We are working through the history of the capitalist system, and where we left things last week looked pretty bleak. Capitalism had radically transformed the world, spreading through processes that were undeniably violent—colonialism, slavery, and genocide brought capitalism to all corners of the globe and helped create a radically wealthy class of people living next to a perpetually poor working class.
      </p>

      <p>
        As if that wasn't enough, even those places where capitalism seemed to be creating some improvements found themselves reeling in the early Twentieth Century. Two catastrophic world wars, fought over access to the spoils of capitalist expansion, were the bookends of depression so deep that millions of people became convinced that capitalism needed to be replaced by something more organized and humane.
      </p>

      <p>
        The Second World War ended in 1945, and it was around that time that capitalism had its most serious gut check. If the system could not solve its problems and produce a better life for more people, it was likely not going to survive. And thus, to many peoples' surprise, capitalism changed! We turn now to the Golden Age of capitalism, the one time in its history when capitalism truly made good on its promise of providing a better life for working people.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            One year after the war ended, 38% of Italian voters chose either the socialist or communist party. These two separate (but similar) parties realized that they would easily win the 1948 election if they simply worked together, and so the United States spent millions of dollars influencing the Italian elections and threatened to withdraw reconstruction aid from the country if Italians voted for the left. Italy was just one example of a place where people were ready to reject capitalism and try something new.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:1946_Italian_general_election_-_Seat_Distribution.svg">
               Erinthecute,
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/4.0">
               CC BY-SA 4.0, 
            </a>
            via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <h2>The Golden Age</h2>
    
      <p>
        Any person who survived the disasters of the world wars and the depression had seen the absolute worst of what the capitalist world had to offer. Pain, poverty, misery, suffering, conflict, violence—it was all there. So, it should not surprise us that by 1945 most people were ready to try something new. The primary alternative to capitalism was to propose a form of wealth-sharing and economic planning called socialism, which sought to prevent the irrational crises of capitalism as well as its obscene inequalities.
      </p>
    
      <p>
        We will talk more about socialism later in the course, and you might be surprised by what you learn. But for now, let us view it as the capitalists did: as a threat. If people elected socialism over capitalism, it would be the end of the party for the rich.
      </p>
    
      <p>
        And people were electing socialism. The Soviet Union had just defeated the Nazis. Workers and peasants in China and Korea were building socialism in the aftermath of Japanese occupation. All across Latin America, working people were rising up against the capitalist dictatorships that ruled over them. In Italy and France, masses of people were voting for some kind of socialism. Everywhere, working people were trying to form trade unions and build a better future.
      </p>
    
      <p>
        For the capitalists, this was a nightmare situation. If they wanted to keep extracting profits, they needed to come up with something. The solution seems obvious in retrospect, but now that you understand the logic of capitalism, I'm sure you can see why they were so reluctant to do it.
      </p>
    
      <p>
        The solution was to share the wealth.
      </p>
    
      <p>
        Huh?! Yes, the people in charge of capitalism, particularly in the US and Britain (which were the key capitalist powers after World War II) recognized that the only thing that would stop a full-fledged socialist revolution was to adopt a little bit of the socialist mentality into capitalism. If people were angry that the rich got to enjoy the luxurious life while the poor were worked to the bone and this made them choose socialism, then capitalism needed to take some of that money from the rich and give it back to the poor.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module5/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            Old age pension was just one of the many reforms of the welfare state, responding to demands that working people had made for decades, hoping that this concession would blunt the edge of class struggle and help kick-start capitalism once again.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Social_Security_Poster_of_an_Old_Man_-_NARA_-_195880.tif">
              National Archives and Records Administration, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>
      
      <p>
        Thus was born the “welfare state.” This term is sometimes used pejoratively—as if it were a bad thing—but it reflected a very different kind of capitalism, where the government would take a much larger role in regulating and managing the dynamics of capitalism. This oversight would entail many different things but at its core was the idea that the state would actually take care of people—it would pay attention to our welfare—to ensure that capitalism didn't completely destroy us.
      </p>
      
      <p>
        Some leaders viewed this change as a natural, good thing to do. Others saw it as a necessary evil; they wished things could go on as they had, but knew that they needed to give people something or they would all become socialists. Either way, it was agreed that this compromise was the only way for capitalism to emerge from its major crisis.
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
