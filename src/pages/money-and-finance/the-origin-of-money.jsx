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
    l => l.path === "/money-and-finance/the-origin-of-money"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheOriginOfMoney() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Origin of Money</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Origin of Money</h2>

      <p>
        So where did it all start? When did someone start the process of calling something “money?”
      </p>

      <p>
        Before there was money, wealth was distributed primarily through direct sharing, communal use, gift-giving, or barter. Generally speaking, human societies tended to be built on frameworks of sharing and gift-giving, among communities of people who lived together. (We will talk more about this later in the course.) In such situations, money was not needed.
      </p>

      <p>
        In fact, ‘commercial trade' as we know it—strangers exchanging items at an agreed arrangement for mutual benefit—did not seem to emerge internally within human communities, but externally. That is, people within Ancient Egyptian communities did not haggle over prices in trading with each other; wealth was mostly shared and gifted, and it was considered anti-social and strange to be covetous and greedy. Rather, such trade only took place with people from outside the community.
      </p>

      <p>
        Thus emerged the marketplace, a space set up for people from different places to meet and exchange items in barter agreements. Barter means there is no money involved; a community might have too many oranges, so someone takes some of them to the market to trade them for grapes. Oranges traded for grapes. Simple and easy. But this story has a very dark underbelly.
      </p>

      <p>
        It may shock you to discover that the most significant commodity that was bartered, when such transactions began to take place, was enslaved people. In fact, it is the trading of enslaved people that actually led to the growth of marketplaces and the need to go beyond barter arrangements and create a thing called money.
      </p>


      <figure>
        <h2>21st-Century Barter</h2>
        <figcaption>
            In recent years in North America, people have tried to create new barter networks, to try to take money out of the equation and encourage people to not throw things out but instead trade them for other things they need. Examples of this trend include “bunz,” an online market where people would barter with one another and then meet up to make the trade. While it was likely successful in reducing waste, since many items ended up being used instead of sent to a landfill, it had an ironic problem: people kept trying to create money! Actual dollars were not allowed, but over time the bunz networks had unofficial currencies (in Toronto, it was TTC tokens, which used to be the way you took the transit system.) A network created to eliminate money had actually re-created a new form of money to facilitate easier and quicker transactions, illustrating that any program to eliminate money would face significant challenges.
          <br />
        </figcaption>
      </figure>

      <p>
        Slavery in the ancient world typically followed war. In Ancient Greece, between about 700 BCE and 400 BCE, the various cities found themselves increasingly at war with one another. This was not normal; many people mistakenly believe that war is a natural and normal part of human history but, in fact, it tended to be quite rare until more recent times. Greece was an exception, for complicated reasons, and one of those reasons was that the leaders of the Greek cities found that they could make great profits by raiding other cities and kidnapping people to sell as slaves.
      </p>

      <p>
        Greek marketplaces teemed with slavers—military men who had captured people from other cities and wanted to exchange them for other forms of wealth. After all, these markets also had oranges, grapes, and many other items that people wanted. Selling slaves became one of Ancient Greece's most profitable ventures. In fact, it has been suggested that it was precisely the growth of war and slavery that led to the emergence of coinage as we know it. I'll come back to this point in a moment.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module2/image3.png"
          style={{ width: "100%", height: "auto" }}

        />
        <figcaption>
          This cave painting depicts enslaved people working in a mine near the ancient Greek city of Corinth. It is not a coincidence that Corinth was also one of the first cities to mint coins.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Mines_1.jpg">
             Huesca 
            </a>
              Public domain, via Wikimedia Commons
            
          </span>
        </figcaption>
      </figure>

      <h2>The Rise of Money</h2>

      <p>
        But first, let's return to the marketplace, and—while we acknowledge the dark reality that it was a place where enslaved people were traded—let's focus for now on more benign commodities like grapes and oranges. As these markets grew, the difficulties of bartering began to emerge. Some commodities are so different that it would be difficult to determine their relative value.
      </p>

      <p>
        How do you measure the value of a handkerchief against the value of a fried egg? We could spend all day debating the relative usefulness of these things. Fried eggs are definitely tastier than handkerchiefs. But if you get coffee on your nose right before going on a date, good luck wiping that up with an egg, especially if it's fried. We could go on and on about this and pretty soon it will be nightfall, the market will be closed up, and we will have failed to accomplish the trade.
      </p>

      <p>
        What was needed was some kind of quantitative measurement that all could agree upon. This is how money begins. All items might be measured against the value of copper, for instance. A handkerchief is worth 6 ounces of copper. An egg is worth 3 ounces of copper. Therefore, a handkerchief is worth the same as two eggs.
      </p>

      <p>
        In early marketplaces, there didn't even need to be any actual copper there. People could just use copper as the mental measuring stick, and then make the trade without exchanging any copper. Copper—or any other item—could act as a universal equivalent for all other items. It could stand in for anything. Any commodity can be measured as a quantity of copper.
      </p>

      <p>
        And it didn't have to be copper. It could be any item that was abundant and had value that most people understood. One of the most common forms that money took in early human societies was cattle. Yes, cows. For nomadic civilizations (which had no fixed “home” but rather moved around following weather and food patterns) cattle were a valuable thing to have around. So, if I spend six months weaving a beautiful basket, I might sell it for the value of six cows, with the intention of using those cows to purchase a new pair of sandals.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module2/image4.png"
          style={{ width: "100%", height: "auto" }}
      
        />
        <figcaption>
            Ancient Egyptian art often depicts cattle in marketplace transactions.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-vector/life-egyptians-agriculture-workmanship-fishery-farm-2108893238">
             matrioshka 
            </a>
              on Shutterstock
            
          </span>
        </figcaption>
        </figure>

        <p>
          But there is something important here that we need to highlight. Cows could only be money if society collectively imagined it so. People in the society must agree, as a group, to give cows the properties of “money.” When you pause and think about it, this is actually a rather remarkable thing. After all, it doesn't work if only one person imagines it that way. I couldn't waltz into a Shopper's Drug Mart today with two cows named Daisy and Bluebell and try to buy a bottle of shampoo and some ice cream sandwiches. “But I imagined that cows were money,” I might protest, while security escorted me (and Daisy and Bluebell) off the premises.
        </p>

        <p>
          No, money only works if we all agree. Everyone has to collectively pretend that cows can represent all other commodities, while agreeing that horses, turtles, crabs, and crocodiles do not.
        </p>

        <p>
          Of course, we can change our mind and use something else. But we have to do so collectively, and this is a complicated process, since we all have to be on the same page. After all, cows are not money today, so it wouldn't do you much good to hold your life savings in cows.
        </p>

        <p>
          But this raises another important point about money. The very existence of money creates a certain amount of risk, which, as you will see, gets riskier and riskier over time.
        </p>

        <h2>Risky Business</h2>

        <p>
          Suppose you spend three years growing potatoes. Each harvest season, you set aside all the potatoes you need to eat, and you bring the rest to the market, where you sell the potatoes. Since cattle is the currency, all the potatoes you sell in exchange for cows. Over time, you accumulate a herd of 60 cows, which represent the value of all those potatoes you grew and sold. That's three years of hard work, represented by 60 cows. But now that you have 60 cows, you can finally afford to purchase what you really wanted: a deep fryer. (Why grow potatoes if you can't make french fries, right?)
        </p>

        <p>
          So, you round up the herd and bring your cows to the market to purchase a deep fryer. But guess what? While you were toiling away in the fields, society changed its mind and decided not to use cows as money anymore. WHAT? Yeah, sorry. We're using sapphire stones now. They are easier to carry. Cows? No, we really can't accept those.
        </p>

        <p>
          Well, this is a drag. You held your life savings in cows and now those cows don't count as money anymore. They're just cows now. I mean cows are still nice, and they still have some value. You can still sell them, and people may want to buy them for their milk or meat, but not everyone needs a cow, now that cows aren't the accepted currency.
        </p>

        <p>
          This may seem like a silly example, but it is a very real consequence of the existence of money. As you will see in a few weeks, this scenario has actually played out several times in very recent years. In 1997, people woke up one morning in Thailand to find that the value of the currency had plummeted to almost nothing, and everyone who held their savings in the Thai currency, the baht, essentially had no money. They had some pretty pieces of paper, but those pieces of paper could not be exchanged for actual items. (This historical event is detailed in your course reading by Peter Gowan.) So, this whole business of using our collective imagination to call something “money” can seem like a lot of fun, but it also builds some pretty big risks into the system.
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