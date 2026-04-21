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
    l => l.path === "/money-and-finance/paper-money"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function PaperMoney() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Paper Money</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Paper Money</h2>

      <p>
        Of course, at some point, somebody went to the market with the intention of buying something really expensive, and said “look, come on, I have the 100 pounds of gold in a vault at home, but do you really want me to bring it here? It's heavy.” And thus, the dollar bill was born.
      </p>

      <p>
        Why must we use actual gold when we trade things? Why not just get a piece of paper that represents the gold? This is the basic principle of paper money. The papers represent a certain amount of the metal that represented all the other commodities. It certainly is easier than carrying gold or silver around everywhere we go.
      </p>

      <p>
        Well, no, it wasn't quite that simple. Again, the ruling classes wanted to use paper money to consolidate their own control. Not just anyone could print the paper, obviously. (Unless you are willing to accept a piece of green construction paper, with the words “LOts oF GoLd” written on it in red crayon by my 6-year-old niece. If so, please email me immediately!)
      </p>

      <p>
        No, if we were all going to trust that these pieces of paper had value, we needed some central authority to print it and assure us that it actually did represent gold or silver. So, as you will see, central banks produce bills that act as a stand-in for the metals we were using as coins. This gives even more power to the producers of that paper—now they can control the money supply without needing to procure gold or silver.
      </p>

      
      <figure>
        <img
          src="/src/assets/modules/module2/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
          The first one-pound note (England's version of a dollar bill) was produced in 1797. This was not the first time paper money had ever been created but, as Britain built a massive colonial empire, its money came to dominate international trade. Yet again, war and slavery were deeply connected to the dominance of new forms of money.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by 
            <a href="https://commons.wikimedia.org/wiki/File:The_First_%C2%A31_note,_1797_-_Bank_of_England_Museum_-_Joy_of_Museums.jpg">
              Joyofmuseums
            </a>
            <a href="https://creativecommons.org/licenses/by-sa/4.0">
              CC BY-SA 4.0
            </a>
             via Wikimedia Commons
            
          </span>
        </figcaption>
      </figure>

      <p>
        And if there was some risk involved in holding your life's savings in pieces of metal, it gets even more risky with these pieces of paper. Because if the situation changes and that paper ceases to be legitimate currency, what are you going to do with it?
      </p>

      <p>
        When people say you can't eat money, they may well be on to something. That paper has almost no use at all, except as “money.” You can't write notes on it, because it's already covered with pictures of the rulers who produced it. You can't clean the table with it because it's too shiny and glossy. You can't even make origami with the new bills because they don't fold properly. So, you'd better hope that we, as a society, all agree to keep using those pieces of paper as legitimate currency.
      </p>

      <p>
        Today, of course, many of us don't even use those pieces of paper very often. Lines of code in the server of some commercial bank serves as the tracking device for our wealth, most of which we never see as dollar bills. This is a change that has happened mostly for convenience as the technology has advanced, and it is not as significant as the initial moves to metal coinage or paper bills. After all, if you want your money in cash, you can still go to a bank and get it.
      </p>

      <p>
        Nevertheless, it is a reminder that our entire monetary system relies on a generalized popular agreement to pretend that money is money. When you think about it in this way, it's a little nerve-racking isn't it?
      </p>

      <p>
        And remember, it does sometimes happen that currencies lose their value and no longer have value as money. In fact, it happens more often these days than it did 50 years ago. As I mentioned above, in the past twenty years, it has happened in Thailand, Russia, Argentina, and Mexico, to name just a few. Many people believe it could happen in the US and Canada, and although such a situation probably isn't imminent, it isn't impossible either. Especially as the crisis of the 2020s unfolds.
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