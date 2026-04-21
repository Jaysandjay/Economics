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
    l => l.path === "/money-and-finance/cows-to-owls"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CowsToOwls() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Cows to Owls</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Cows to Owls</h2>

      <p>
        Early money took a lot of different forms. Cattle was common, but there were a lot of other commodities that became “money.” Most societies gradually moved away from using slaves or cattle as money, and switched to using precious metals like gold and silver as money. There were a few reasons why this made sense.
      </p>

      <p>
        Imagine going to the market with 17 cows. What a nightmare. Everyone is mooing, they won't walk fast enough, one decides to go off in another direction... It's just cumbersome. Little pieces of metal are a lot easier to carry! But there are other considerations: what if your money (a cow) gets sick and dies? That seems unfair. Or suppose you take your cow to the market but find yourself in an argument with someone about the quality of your money (the cows.) Some cows are fat, some are thin, some are healthy, some are sick… but as money they would all be worth the same. That could get messy. And what if you wanted to buy something that cost half a cow? Will you cut it in half? Which side is worth more, the head or the rump? Speaking of messy, yikes.
      </p>

      <p>
        Many economists stop here. These are good enough reasons to stop using cows and switch to gold coins, and so they assume that people just spontaneously made this decision and switched.
      </p>

      <p>
        But history is always more complicated than we expect. The switch to coinage didn't happen by accident; it happened because the ruling classes in ancient societies wanted to control the money supply.
      </p>

      <h2>The Athenian Owl</h2>

      <p>
        The first monetary coins appeared in the Lydian Empire (modern day Turkey) around 600 BCE and shortly thereafter they were minted in the Greek cities like Corinth and Athens. The leaders of these city-states wanted to use the coins to consolidate their own power—after all, if there is only one form of money, everyone must use it, and you control it, then you will have a lot of power over everyone else.
      </p>

      <p>
        People didn't necessarily have need for gold coins. Most of the exchanges of goods that they made were small and could be managed by simple barter. But the rulers wanted to create dependency on coinage that they controlled, so people were compelled to use coins for things like taxes or fines to the state. Any time the rulers distributed prizes for games and contests, they did so in coins instead of the customary gifts (like fancy cloaks and jackets.) Venders in the markets were told that they must accept coins, and all government functions now used coins to pay their own fees, debts, wages and so on.
      </p>

      <p>
        In this sense, coinage was pressed upon the people rather than the people choosing to use coins. And once the coins were in circulation, they present an interesting problem; what are you going to do with them, besides spend them? If you trade oranges for grapes, you eat those grapes and the story is over. But if you sell oranges for coins, you suddenly find yourself with a pocketful of coins and you can't do anything with them except… buy things. So, the very existence of coinage can accelerate the trade circuit, for better and worse.
      </p>

      <p>
        Of course, there were advantages to using coins, for those who were doing large volumes of trade. And here, unfortunately, we must remind ourselves that the people who got the most use of coins were the people who led armies (and thus had to pay wages to their soldiers) to enslave people and sell them (in exchange for coins to pay their armies.) Coinage grew up alongside war and slavery—a fact that we should always keep in mind.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module2/image5.png"
          style={{ width: "60%", height: "auto" }}
        />
        <figcaption>
          Artwork depicting ancient Greek soldiers fighting over the body of Achilles. It is easy to forget that the widespread emergence of money happened alongside an uncommonly warlike period of history.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:EB1911_Greek_Art_-_Fight_over_the_Body_of_Achilles.jpg">
              Equifax
            </a>
            Public domain, via Wikimedia Commons
            
          </span>
        </figcaption>
      </figure>

      <p>
        Eventually, coinage became a common standard, and its advantages were always obvious: precious metals like silver and gold are ideal for money because they are uniform and they are measurable. They are uniform, meaning that every piece of gold is exactly the same as every other piece of gold and the only difference between two piles of gold is the amount that is there. And these metals are easily measurable; you can melt gold down and cut it into any size you want, from the very small to the very large.
      </p>

      <p>
        By the way, if you've ever wondered why so many currency names still use weights, this is why! The British pound, once upon a time, was literally a pound of silver.
      </p>

      <p>
        But remember when I said money required our collective imagination? Well, now that we were using pieces of metal as money, this became even more true. Because at the end of the day, if you hold your life savings in cattle, even if they cease to be money, you still have some cows, and they still have some uses. But if you hold your life savings in pieces of gold, and one day society decides that they will only accept cows as money, you've got a big problem. Gold may be shiny, but it doesn't have a lot of uses, unless you are a skilled jeweler. You can't eat it, you can't live in it—you can't really do much with it at all. So you'd better hope that people still accept gold as money when you want to buy something.
      </p>
        
  

      <figure>
        <img
          src="/src/assets/modules/module2/image6.png"
          style={{ width: "40%", height: "auto" }}
        />
        <figcaption>
          The Athenian Owl was the first currency to transcend its own borders and become dominant across lines of international trade. This was a result of both its natural properties and also the power vested in it by the Athenian ruling class.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Complete_strike_of_Athenian_tetradrachm..jpg">
              Numismati
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/4.0">
              CC BY-SA 4.0
            </a>
            via Wikimedia Commons
            
          </span>
        </figcaption>
      </figure>

    
      <p>
        Granted, certain metals like gold and silver retained some intrinsic value to people even when they could not be used as money. Even at the time, it was understood that coins which were legitimately made from those precious metals would be better than coins made from cheaper, less valuable materials. This is why the coinage produced in Athens—the Athenian Owl, a coin made of pure silver—became the dominant money form in the entire Greek peninsula. Of all the cities' money, it was the one people trusted most because its value was not only symbolic, but also intrinsic.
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