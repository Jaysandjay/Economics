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
    l => l.path === "/a-brief-history-of-the-economy-part-1/capitalism-and-contradiction"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CapitalismAndContradiction() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Capitalism and Contradiction</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Capitalism and Contradiction </h2>

      <p>
        Having acknowledged the violent birth of the capitalist world system, let us set aside for a moment the ethical questions raised by this history. I promise we will return to this subject and discuss the moral problems and consequences of an entire economic system being built on blood and conquest. How could we not? But it is always best to draw moral conclusions only after we have a complete picture of things, and that means finishing this history first.
      </p>

      <p>
        So, the history of capitalism flows from England (and this is why the British Empire became the largest and most powerful of its time). Western European kingdoms soon imitated the English process, and the rest of the world was gradually incorporated into the capitalist world system through conquest and colonialism.
      </p>

      <p>
        By the middle of the 1800s, we could say that there was a truly global capitalist economy; while there were still many people and places that were not yet fully incorporated into it, enough of the world was networked into international capital that events taking place in London affected New York and Buenos Aires and Tokyo and so on. The Industrial Revolution had seen factories become massive operations churning out products at a pace hitherto unimaginable, and new technologies like automobiles and electricity seemed to herald an exciting new age for humanity—at least if you ignored the ‘idyllic proceedings’ upon which the system was founded.
      </p>

      <p>
        But here's the funny thing about capitalism. It creates dynamic growth, yes, and immense profits for capitalists. At first. But capitalism is a system that has contradictions built into its logic—contradictions it has never been able to resolve. So, despite creating such growth and profit, the history of capitalism is a history of nearly constant crisis.
      </p>

      <p>
        Yes, crisis. From the moment that it became a global system, capitalism has gone into crisis at regular intervals, and no capitalist has yet figured out a way to stop that from happening.
      </p>

      <p>
        When I explain this contradiction, you might be surprised you never thought about it before, because it is actually quite obvious. Let's take a look.
      </p>

      <h2>Exploitation and Profits</h2>

      <p>
        Capitalism generates profits by paying its workers less than the value of the commodities they produce. Simple enough, right? If my worker produces $100 worth of shoes today at the factory, I don't want to pay her $100 in wages, or I won't get any profit. So, I pay her $20 in wages and pocket the other $80. This is called ‘exploitation’ of labour and although the term sounds dramatic, it is actually just a standard element of capitalist production. Different capitalists will use different calculations, but any successful business makes its profits through the skillful exploitation of labour.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module4/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            This image comes from a factory in the UK in the late 1800s, producing electrical fuses. You may notice that most of the workers in the picture are women: working class women typically had to work just like men did, to earn enough money to survive in industrial capitalism. Children were also part of the workforce of capitalism until some countries began to outlaw the practice of employing children.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Workers_in_the_fuse_factory_Woolwich_Arsenal_Flickr_4615367952_d40a18ec24_o.jpg">
              See page for author,
            </a>
             No restrictions, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        So far so good. But we all know that what drives the capitalist system forward and gives it such dynamism is competition. I'm not the only shoe factory owner on the block; there is another factory right across the street owned by my rival, Justin Bieber. Justin Bieber wants to sell his shoes cheaper than I do, so he pays his workers $15 in wages, which allows him to lower the price to $95 while still making healthy profits. Consumers are not going to buy my shoes if they can buy Justin Bieber's shoes for $5 less. So, I have to lower my prices. I don't want to give up my profits, so I have to start paying my workers $15.
      </p>

      <p>
        This is where the problem starts to set in. Because Justin Bieber and I are in a competition to the death (of our companies), every dollar he makes is a dollar I didn't get. In order to compete with each other, we will keep trying to lower the cost of our shoes. This may sound great—cheap shoes for everyone! But the only way we maintain profits as the price drops is by paying our workers less and less.
      </p>

      <p>
        Fine. No problem. We have set moral questions aside anyway; we don't care about how the workers are being treated, right?
      </p>

      <p>
        Unfortunately for capitalism, there is a problem that goes beyond the moral realm. If workers in factories are being paid less and less and less to make the commodities that are being sold in the market, there is going to be a certain point at which those workers simply will not make enough money to buy anything at the market. Justin Bieber and I have been exploiting our labourers without considering that they are also our consumers, and they make so little at their jobs that they can no longer afford to buy new shoes.
      </p>

      <p>
        If I can't sell these shoes in the market, then it doesn't matter how little I paid my workers; I will not be realizing any profits. I will just end up with a bunch of shoes I can't sell. And if this happens to many capitalists across the entire economic system, then the system is in big trouble. Because now I can't afford to maintain my factory and I have to close it down. No profits for me, no more wages for my workers—meaning none of us can afford to buy shoes anytime soon. If businesses are closing all through the system, and more and more people are becoming unemployed, how will they keep buying things? Thus, even more businesses will go bankrupt and have to close down. And this vicious circle just keeps spiraling until all across the capitalist system you see poor people with no jobs and no income, and factories shut down with no one working inside.
      </p>

      <p>
        This is the contradiction at the heart of the system and, as you can see, it isn't a moral or ethical failing as much as it is a structural problem. This issue endangers the entire system—even the capitalists themselves.
      </p>

      <p>
        For that reason, the entire history of capitalism has been one of crisis-and-reaction. Each time the system starts into its crisis, the people in power try to come up with some kind of solution. In some cases, the solutions worked fairly well for a while, and in some cases they did not. Sometimes the solutions made life a little better for common people, and sometimes they made things a whole lot worse. But one thing is for sure: none of the steps that have been taken have ever solved the problem permanently, and that is why we face yet another of these crises in the 2020s.
      </p>

      <h2>The First Crisis</h2>

      <p>
        The first global crisis of capitalism began in 1873, when capitalism was still a relatively new system but had grown to become a globally integrated network. And let's be clear: if just one business goes bankrupt, that's not a crisis; it's just a business that made bad business decisions. But when lots of businesses go bankrupt, it means the entire system is failing.
      </p>

      <p>
        That's what happened in 1873. After a dramatic crash on the major stock markets sent a panic through the system, businesses throughout the capitalist world saw their profits collapse. The workers in their factories simply couldn't afford to buy their products anymore, and what had been a gradual slump in profits suddenly became a wave of bankruptcies and foreclosures.
      </p>
      
      
      <figure>
        <img
          src="/src/assets/modules/module4/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The panic in 1873 was the start of capitalism's first global depression, but it would not be the last.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:The_Great_Financial_Panic_of_1873_-_Closing_the_door_of_the_Stock_Exchange_on_its_members,_Saturday,_Sept._20th_LCCN99614016.jpg">
              Miscellaneous Items in High Demand, PPOC, Library of Congress, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        What would the capitalist class do? How would it solve this problem? At this early stage in the history of capitalism, most people had no idea. The word “capitalism” had only been added to the Oxford English dictionary in 1854, and while people like Adam Smith, David Ricardo and Karl Marx had written extensively about the system, most of the people writing policy were not reading the great texts of political economy.
      </p>

      <p>
        The capitalist world had two geographical centres in the 1870s. On the one hand, the British Empire was still at the heart of the capitalist world, and the other great European powers were similarly important. Across the Atlantic, the United States was on the verge of emerging as a central power, but had not yet inherited that role. In colonies oriented toward permanent European settlement—like Canada, the United States, Brazil and Australia—the European elite who settled in the colony had gradually asserted their independence from Europe, all while continuing the process of occupying and colonizing Indigenous territory for their own gain.
      </p>

      <p>
        The US, in particular, brought together the various thread of colonialism, slavery, and industrialization to emerge as a significant new centre of capitalism. Each of these two centres of capitalism would pursue a different path out of the 1873 crisis, although the tactics of each often overlapped with the other.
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