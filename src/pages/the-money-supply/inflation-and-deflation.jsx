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
    l => l.path === "/the-money-supply/inflation-and-deflation"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function InflationAndDeflation() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Inflation and Deflation</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Inflation and Deflation </h2>

      <p>
        So, central banks regulate the amount of money in society by using the interest rate to encourage or discourage borrowing. Fair enough. But how to they decide where to set that interest rate? What criteria do they consider when establishing the interest rate? Do they want us to borrow money or not?
      </p>

      <p>
        The first thing to keep in mind is that central banks' primary purpose is to facilitate the smooth functioning of the capitalist economy. This isn't easy because, as you will learn next week, capitalism is prone to recurrent crises. The central bank is one of the institutions that tries to mitigate those crises and nurse the system through them. Of course, the central bank is going to prioritize some people's needs over others. More on that later.
      </p>

      <p>
        Broadly speaking, when it comes to the supply of money, central banks are typically trying to navigate a line between inflation and deflation, or the rising and falling value of their currency.
      </p>

      <p>
        The idea is simple: if Canadian dollars are being printed too fast and there are too many of them out there, the value will go down. Economists might say the ‘supply' of currency is too high, but let's try to get to the more fundamental level.
      </p>

      <p>
        Remember last week, we said that everyone has to agree that paper money has value and can represent real commodities in the economy, right? Ok then, so what would happen if everyone had a printer that could create perfect counterfeit money? If everyone could get money easily like that, it would lose its value, because these pieces of paper are supposed to mean something!
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image6.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            When the Bank of Canada gives its approval, money is printed at the Royal Canadian Mint in Winnipeg. The picturesque location makes for a lovely postcard, but what goes on inside has enormous consequences for us all.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-photo/winnipeg-manitobacanada-september-2019-royal-canadian-1513053146">
             Salvador Maniquiz, 
            </a>
             via Shutterstock
          </span>
        </figcaption>
      </figure>

    
      <p>
        The value of money is based on our collective imagination—our shared belief that it does, in fact, have value. If money literally grew on trees, and everyone had a money tree, then no one would accept money as payment because it would cease to have any meaning. We would demand something more valuable in exchange for the things we are trading away.
      </p>
    
      <p>
        So: if there is a perception that there is too much money, shopkeepers may demand more of it for the same items, and we call this inflation. It appears as prices going up across the entire economy, but in fact it is often better to understand this cost increase as the value of money going down.
      </p>
    
      <p>
        Of course, there are reasons central banks sometimes keep interest rates low to encourage borrowing. More borrowing means more spending. For capitalist enterprises to make profits, they need people to spend money. If I own a shoe company, I can't make profits from producing shoes if no one can afford to buy new shoes. But I also don't want to pay my employees much to make the shoes, because I want to keep the profits. So, the people who physically make the shoes in my factory need to borrow money in order to buy shoes. This is why a central bank might set the interest rate low. They want to encourage people to keep buying things, so that businesses can keep making profits.
      </p>
    
      <p>
        Central banks often allow some inflation to take place; a bit of inflation isn't usually a serious problem. But sometimes inflation can become a crisis, if it gets out of control, and people lose faith in the value of the currency.
      </p>
    
      <figure>
        <img
          src="/src/assets/modules/module3/image7.png"
          style={{ width: "30S%", height: "auto" }}
        />
        <figcaption>
            This is one of the most famous photos from Germany's inflation crisis after the First World War. This woman in Berlin in the 1920s recognized that the money she had was worth so little it would be more valuable to her as kindling to light the stove.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-illustration/this-berlin-woman-realizing-that-fuel-238329010">
              Everett Collection,
            </a>
             via Shutterstock
          </span>
        </figcaption>
      </figure>

      <p>
        One of the most famous examples of uncontrolled inflation was in Germany after the First World War. The currency—the Deutsche mark—became almost totally worthless as the German economy went into total collapse under the combined pressures of global capitalist crisis and post-war reparations payments to Britain and France. The mark became so worthless that they had to print banknotes worth 1 billion marks. People went to the store to buy a loaf of bread with a wheelbarrow full of marks. Some people actually burned money to light the stove, that's how worthless it had become.
      </p>
    
      <p>
        These types of crises don't happen every day, and it is important to note that this degree of inflation is highly unlikely in the current round of inflation. But such things are, nevertheless, a real risk in a money system such as the one we have created. So, central banks do sometimes take deflationary measures—decisions designed to push the value of the currency back up.
      </p>
    
      <p>
        These deflationary measures sometimes mean jacking up the interest rate, to make it more difficult (expensive) to get access to credit. This action reduces the amount of money circulating through the system, and it typically means that many businesses and individuals go bankrupt and face major hardships (because so many rely on credit).
      </p>
    
      <p>
        But increasing the interest rate also has the effect of making the currency more valuable, which is good in the long run for profitable businesses. When Heath Ledger's Joker burned a stack of money in The Dark Knight (2008), economists joked that he was simply taking deflationary measures, trying to reduce the money supply to prop up the value of the currency. Though it was a joke, the metaphor was apt. When central banks take these measures, they do so, perhaps like the Joker, with little regard for the harmful consequences of their actions.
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