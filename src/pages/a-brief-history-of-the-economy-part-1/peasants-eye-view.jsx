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
    l => l.path === "/a-brief-history-of-the-economy-part-1/peasants-eye-view"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function PeasantsEyeView() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Peasants' Eye View</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Peasants' Eye View </h2>

      <p>
        Now let's look more closely at everyone else—the vast numbers of people who had capitalism imposed upon them in this period. They had once been peasants who had their own land and could work at their own pace.
      </p>

      <p>
        Peasant life was not easy; a bad crop year or a ruthless, overtaxing lord could make it tough to survive and feed your family. But there was some degree of independence in knowing that you had a place to live and a piece of land from which to carve out your survival.
      </p>

      <p>
        All this changed with the arrival of the capitalists. Imagine how strange it must have seemed; some guy shows up on a horse with a fancy shirt and sword and tells you that he owns the land you live on. Remember: land could not be owned by anyone; the idea was absurd. It would be like me showing up at your house and telling you I own the air you are breathing, and you will have to pay me a premium to be allowed to keep breathing.
      </p>

      <p>
        You wouldn't like me very much if I did that. And most peasants did not take kindly to these wealthy visitors claiming the land, but when it came down to it, these wealthy men had swords and most peasants did not. At swordpoint, peasants were kicked off the land where they had lived—perhaps for generations—and told that if they wanted a job they could come work for a wage on that same land.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            “The law locks up the man or woman / Who steals the goose from off the common / But lets the greater felon loose / Who steals the common from the goose.” This excerpt from a famous anonymous poem reflected popular discontent about the early establishment of capitalism. The poem points out that common lands had been seized and claimed by private capitalists who would throw someone in jail for ‘stealing' a goose from that land. But, says the poet, none of these new capitalists were being held accountable for stealing the land itself.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Courtesy of Tyler Shipley
          </span>
        </figcaption>
      </figure>
    
      <p>
        This was a bad situation for the peasants. Without access to land, the only place they were going to get food was at the market. And buying food at a market requires money. The only way to get money is to go work for someone else and get paid in wages. And since you are desperate for these wages because your family is hungry, you will probably accept whatever is being offered even if it is very meagre.
      </p>
    
      <p>
        And just like that, you've become dependent on the capitalist labour market. You are no longer an independent peasant, but a worker. Where once you had access to land and the ability to grow your own food, now you rely on wages. Where once you worked however you thought was best and lived with the consequences of it, now you worked however the boss told you to work, and gained nothing of the rewards. Before, every carrot you grew was a carrot you could eat or share with the people you loved. Now, every carrot you grew belonged to the capitalist.
      </p>
    
      <p>
        Later in this course, we will look in more detail at the ways that people rejected this new system and fought against it. It may surprise you to know that peasants were furious about these changes and organized into massive rebellions against the new capitalist system. The English parliament had to create a large repressive force (what we would now call the police) to violently crush these rebellions and force people to accept the new order. What was a ‘glorious’ revolution for the new rich was not so glorious for the people who would create their riches.
      </p>

      <h2>Idyllic Proceedings</h2>
    
      <p>
        Capitalism brought unprecedented wealth to the new class of merchants and lesser nobles who became capitalists. These were generally people who had been wealthy under the old system, who saw that things were changing and used their money to adapt. They bought up land until nearly every square inch of England was owned by some capitalist, kicking millions of peasants out of their homes and sending them out looking for work as wage labourers.
      </p>
    
      <p>
        With so many people desperate for work, English capitalists could pay them very little in wages while forcing them to produce a lot of commodities for sale. This uneven exchange started in agriculture and quickly spread to other industries, where English capitalists could now produce goods like coal, wool, or ships at a tremendous profit. Seeing how much wealth these capitalists were making in England, merchants and nobles in France soon had the same idea, and before long most of Europe was in some stage of the transition to capitalism.
      </p>
    
      <p>
        But capitalism is not a system that embraces limitations—there are always more and bigger profits to be made! If all the land in England has been purchased by some capitalist, then the next capitalist on the scene is going to try to find land elsewhere. This is why the emergence of capitalism happened at the same time as the colonialism and conquest of the rest of the world by European powers.
      </p>

      
      <figure>
        <img
          src="/src/assets/modules/module4/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            This 1872 painting depicts the colonial invasion of the Americas as an expression of God's faith in white people to bring ‘civilization' to the ‘dark' places in the world. European settlers who were engaged in a violent process of exterminating Indigenous people had to convince themselves that it was ‘for the greater good' and paintings like this express that idea. Of course, Indigenous people whose lives and land were taken would disagree that any of this violence pushed humanity forward, but – since history is written by those in power—we are often still taught that capitalism created a better world for all people.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:American_Progress_(John_Gast_painting).jpg">
             John Gast, 
            </a>
             Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>
    
      <p>
        In a different course, I would spend a lot more time detailing this colonization process, which began in the 1500s and proceeded well into the 1900s. The world was completely transformed by the emergence of a wealthy capitalist class in England and later in France, Belgium, the Netherlands, and still later in Spain, Portugal, Germany and Italy. Through the exploitation of the labour of millions of peasants in these countries, the new capitalist classes of Europe were in a position to build massive and well-equipped armies to conquer the rest of the world and subject the same capitalist system upon the peoples of Asia, Africa and the Americas.
      </p>
    
      <p>
        To say that colonization was a horrific process is a tremendous understatement. It is not possible to convey just how devastating each part of this process was, never mind the whole thing. In the western hemisphere, a population of 80-100 million Indigenous people was reduced to around 10 million in a genocide that has never been fully addressed. In Africa, a commercial slave trade was established that destroyed the fabric of civilizations, killed millions of people and dislocated millions more into generations of slavery. In Asia, civilizations that had achieved incredible advances in science, technology, art and architecture were reduced to groveling to European conquerors who worked people to death in mines, fields and factories and presided over some of the worst famines in human history.
      </p>
    
      <p>
        This gruesome chapter in human history might seem far removed from questions of economics but, unfortunately, economics is at the heart of the story. It was the quest for capital that sent these European conquerors abroad, and their ‘success’ in crushing resistance, enslaving locals, and imposing capitalism upon the people of the world remade human society as we know it, that created a capitalist world market. Whatever conclusions we will later draw about capitalism in the Twenty-first Century, we cannot deny that these “idyllic proceedings,” as Karl Marx sarcastically noted, mean that capitalism came into the world “dripping from head to foot with blood and dirt.”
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