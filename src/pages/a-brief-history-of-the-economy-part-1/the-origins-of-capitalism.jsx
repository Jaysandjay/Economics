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
    l => l.path === "/a-brief-history-of-the-economy-part-1/the-origins-of-capitalism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheOriginsOfCapitalism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Origins of Capitalism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Origins of Capitalism </h2>

      <p>
        Capitalism didn't have a specific starting date. There was never a vote in which people chose capitalism. In fact, if people had been allowed to vote at the beginning, the majority would have voted against it! We know this because common people fought very hard against the dynamics of capitalism when they were first imposed. You'll see why; capitalism made life more difficult for most people.
      </p>

      <p>
        So, no specific date, no vote, no ‘Capitalism Day’ in which the system was born. Instead, capitalism took root in a gradual process that first played out in England, in the 1500s and 1600s. It didn't really fully take hold until the 1800s, and it was a global system by the 1900s.
      </p>

      <p>
        Why England? Have you ever wondered why England (and later the United States, a former English colony) became the centre of world power? Why is English the international language, which so many people feel they need to learn?
      </p>

      <p>
        Were the English smarter than everyone else? More civilized? More advanced technologically or culturally?
      </p>

        <figure>
        <img
          src="/src/assets/modules/module4/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            As you can see from this graphic, the Bubonic Plague travelled quickly in along trade routes in Europe, Asia and North Africa. But Europe was hit hardest because it was the most poorly equipped to manage and mitigate against the crisis. As we have learned since 2020, dealing with a pandemic requires a population that is either willing or forced to take health measures to solve the problem, and that usually requires a strong central authority to administer them. The Empires of Asia and Africa at that time had much stronger governance structures, so the plague was managed more effectively than in Europe. In cities like London, as many as 50-60% of the people living there died of the plague. This only added to the chaos of these isolated and backwards medieval kingdoms.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Spread-Of-The-Black-Death.gif">
              Timemaps
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/3.0">
              CC BY-SA 3.0,
            </a>
             via Wikimedia Commons

          </span>
        </figcaption>
      </figure>

      <p>
        Nope, quite the opposite. Despite what English writers and leaders later claimed, England emerged as the birthplace of capitalism because it was on the periphery of the world system in the 1500s. It was a small and fragmented feudal kingdom that had little influence beyond its borders and would have been considered culturally insignificant in its time, compared to the great empires in other parts of the world.
      </p>

      <p>
        In the Middle Ages, there were several large and powerful empires with ‘feudal’ or ‘tributary’ economic systems (which I will describe in a moment). The Chinese dynasties, the Moghuls in India, the Islamic empire… these were far more advanced than any of the Kingdoms of Europe, which had slid into stagnation after the fall of Rome in the 500s. Remember the Black Plague, when nearly a third of all people in Europe died from disease? Its severity was largely due to a lack of sanitation; Europeans basically lived in their own filth because they lacked functional sewage systems.
      </p>

      <p>
        Poor sanitation wasn't the case in the Islamic empire or many of the other great dynasties of the time. They were far more advanced than the Europeans when it came to building towns and cities with functional engineering and sanitation. And it wasn't just sanitation; the fundamental political and economic structures of these other empires were much stronger than in Europe. And of all of the European Kingdoms, one of the most backward was England. So why did capitalism start in such a backward, marginal place?
      </p>

      <h2>The Strange Case of Feudal England</h2>

      <p>
        History can be funny; sometimes the most dramatic and sweeping transformations in human society come from the outer edges of the system. And that is exactly what happened here.
      </p>

      <p>
        Feudalism is an economic system that is very different from capitalism. In feudalism, the majority of people are farmers (sometimes called “peasants”) who are allowed small plots of land to grow food for themselves, and pay tax to a noble family who is in charge of that land. The noble family pays taxes to an even higher noble family who controls their estate, and that noble family pays taxes to an even higher noble family who runs a whole region of estates. Eventually, as you work your way up this system, you come to the supreme ruler: the monarch. They might be a king or queen or emperor or some other title, but they are the final authority.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            This simplified image of the feudal order shows the peasants (campesinos) at the bottom. In the middle are the nobles, typically born into the aristocratic courts, and the clergy or church people, who exercised a huge amount of moral authority in feudalism. Above all sits the king (el rey) or monarch, who rules over all by forging an alliance with the church and relying on the support of the nobles, who extract taxes from the peasantry.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Estamentos.gif">
              Judith 018,
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/4.0">
              CC BY-SA 4.0,
            </a>
               via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        All of the land in this feudal system belongs to the monarchy. The monarch is not a private capitalist ‘owner’ of the land, but instead, the land is said to belong to a god or gods, and the monarch rules over the land on behalf of that god. Thus, the land belongs to everyone, and the king sets the rules for that land (rules which conveniently give the king a wildly luxurious life compared to the majority of people who have to work the land all year round.)
      </p>

      <p>
        To run a feudal kingdom, you need an effective monarchy that can keep the system functioning. Now let's be clear: feudal monarchies are not necessarily the best economic and political systems we've ever devised. In fact, there are many criticisms to be made of them. Nevertheless, whatever we think of the ethics of the system, it is still possible to distinguish between places where the system runs smoothly and places where it does not. (Just like a person might say “I don't like prisons, but I can see that prison A is functioning the way it is intended, and prison B is in chaos.”)
      </p>

      <p>
        Well, England was the ‘prison B’ of feudal kingdoms. It was a chaotic monarchy; various wealthy families constantly battled for control of the crown, and normal people were constantly being pulled in one direction or another by the wars between these rich families. All of these would-be monarchs were so busy fighting with one another that they didn't spend enough time building a functional kingdom, and so they just didn't have the kind of control over their dominion that the Islamic or Indian or Aztec rulers had over theirs.
      </p>

      <p>
        So, in the chaos of backwards feudal England, a new class of people began to assert power, and the ruling monarchy was not able to stop them. These people would eventually be called ‘capitalists.’
      </p>

      <p>
        In the beginning, they didn't use that term, they didn't even fully realize they were creating a new system. For the most part, these were people called merchants—a small segment of society who normally travelled great distances to purchase commodities that were rare in their homeland, and then brought them home and sold them to the nobles at a huge mark-up. Such traders had existed for a long time, and the goods they purchased kept the noble families enjoying great luxury. For the traders, the job was difficult and dangerous, but they were rewarded with wealth which they could sometimes use to enter into the noble classes themselves and enjoy the luxuries other traders provided. You may have heard of Marco Polo—he came from a merchant family and travelled to China with his father on just such a journey.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            As you can see from this map, Marco Polo travelled a great distance to generate his family's wealth. The merchants who ended up creating capitalism were trying to find a way to get rich without embarking on such a perilous journey.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-illustration/map-marco-polo-voyages-through-asia-1856725699">
              Dimitrios Karamitros,
            </a>
            <a href="https://creativecommons.org/licenses/by/2.0">
              CC BY 2.0,
            </a>
              via Shutterstock
          </span>
        </figcaption>
      </figure>

      <p>
        Merchants in England saw an opportunity in the 1500s and 1600s to make money without having to endure the long journey to places like China and India. Instead of trading in those luxury goods, they decided to claim pieces of land in England as their own private property, and force people to work harder and produce more on that land in exchange for a wage. If this sounds like capitalism, it's because it is! The early stages of it.
      </p>

      <h2>The Glorious Revolution</h2>

      <p>
        The problem for these merchants was that owning land was illegal and heretical. English land belonged to God and was protected by the monarchy, which meant that these ambitious merchants were breaking God's laws and the laws of England. In most feudal kingdoms this would land a person in jail (or worse!) But remember: the English monarchy couldn't even decide among themselves who was truly in charge. They barely even noticed what the merchants were doing. (If you watched the show Game of Thrones, it was based on the squabbling noble families of England. House Stark refers to the historical house of York, and House Lannister refers to the Lancasters.)
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The real-life Game of Thrones was called The War of the Roses and it was part of an almost endless string of conflicts between different factions of the English nobility. While these wars made great fodder for Shakespearean drama, they weakened an already-marginal English feudalism and accidentally paved the way for the rise of capitalism.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:The_Death_of_the_Earl_of_Warwick_(frame).jpg">
              Painting by John Adam Houston (1812–1884),[3] engraved by T. Brown,
            </a>
              Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        While the Yorks (Starks) and Lancasters (Lannisters) were busy fighting each other, English merchants continued to transform the land into private property and employ wage labourers to produce crops for them, which proved to be a much easier and safer way to make money than travelling to China to buy silk. On the other hand, the people who were doing the work were unhappy—but we'll come back to them in a moment.
      </p>

      <p>
        For now, let's stay with these merchants, who gradually grew more and more powerful as they stole more land and used it to generate profits, which could be used to buy weapons to protect what they had stolen. Eventually, the monarchy did realize what was happening and tried to intervene to stop it. But they were too late—this new class of merchants worked together and raised an army to fight against the monarchy, and they won.
      </p>

      <p>
        They called it the Glorious Revolution of 1688, and from that point on it was these merchants—now becoming capitalists—who were in charge of England. Technically the monarchy was still there, but it no longer had real power, which now belonged with the parliament. The parliament was the place where these new capitalists came together to make laws that suited them. The most important law was to make private ownership of land legal. The land no longer belonged to God or king, but to the person with the most money in their pocket. What was once a sin against God was now a perfectly legal economic transaction.
      </p>

      <p>
        England was still a tiny corner of the world, and this probably didn't seem like a big deal at the time. But looking back, we see that it was a huge transformation. For the first time in history, capitalists were in charge of a state and could craft laws to favour capitalism. There was no election, no discussion; they simply created the laws they wanted. England was to be the first experiment in capitalism, and it went very well for some people and very badly for everyone else.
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