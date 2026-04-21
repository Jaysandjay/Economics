import { Link } from "react-router";
import data from "../../cardData";

function getLessonNav() {
  const all = data.flatMap(m => Object.entries(m.links).map(([label, path]) => ({ label, path, moduleTitle: m.title })));
  const idx = all.findIndex(l => l.path === "/introduction/the-modern-capitalist-world");
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle,
  };
}

export default function TheModernCapitalistWorld() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Modern Capitalist World</span>
      </div>

      <div className="lesson-progress">
        <div className="lesson-progress__fill" style={{ width: `${progress}%` }} />
      </div>

      <h2>The Modern Capitalist World</h2>

      <p>
        I have mentioned capitalism a few times already. This may seem strange to you because, for most of us, we never even think about capitalism. And yet, capitalism cannot be disentangled from the study of modern economics. It's like the air we breathe—it is all around us and shapes our lives in a hundred different ways, but we never stop to consider it. Do we understand it? Do we like it? Is there any other way the world could be?
      </p>

      <p>
        You may not know it, but capitalism is a fairly recent phenomenon! People, money and markets have all existed for thousands of years, but capitalism has only been our way of organizing those things for a few hundred years. You can think of capitalism as an organizing system—a way of running society and economics (i.e., people, money, and markets). It emerged gradually between about the 1600s and 1800s, developing as a revolutionary break from European feudal systems (kings and queens and castles, etc.) We will talk more about the transformation later.
      </p>

      <p>
        In the grand sweep of human history, this is a very recent change! Take a look at the graphic below and you can see that in the entirety of human history, the era of capitalism only covers that tiny little bit near the end.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module1/image2.png"
          style={{ width: "100%", height: "auto" }}
          alt="A timeline showing the whole of human history. Capitalism takes up just a very small portion of time near the end."
        />
        <figcaption>
          When we look at the entirety of humankind's existence, we see that capitalism has existed for a very short time.
        </figcaption>
      </figure>

      <p>
        The many different organizing systems that have emerged throughout human history are very important to keep in mind as we go forward because, as you will see, capitalism is only one out of many different ways to arrange our economic life. And it may or may not be the best way! We only have a very short experience with it from which to judge, but as you will see, the results are mixed.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module1/image3.png"
          style={{ width: "100%", height: "auto" }}
          alt="Workers manufacture telephone lines in a factory in Spain, 1924."
        />
        <figcaption>
          Workers manufacture telephone lines in a factory in Spain, 1924.<br />
          <span style={{ fontSize: "11px" }}>
            Image by <a href="https://commons.wikimedia.org/wiki/File:Ericsson_factory_in_Getafe,_Spain_-_Manufacturing_of_telephone_lines_(1924).jpg">Telefonaktiebolaget LM Ericsson</a>, Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>In the chapter by Jim Stanford, he notes two key features of capitalism:</p>

      <ul>
        <li>
          <strong>Production for profit.</strong> For most of human history, most things that were made were produced for immediate use. A person might weave a basket because they need a basket, want to give it to a child, or share it with their community. But in capitalism, most things around us are produced by a company for the purpose of selling for profit. As you will see, this is a very different kind of world!
        </li>
        <li>
          <strong>Wage labour.</strong> In every society, people have to work to produce the things they need to survive. Usually, people have done agricultural labour on land where they lived, or worked as part of a community. But in capitalism the primary form of labour we do is waged — we sell our ability to work to (usually) a stranger who pays us a certain amount of money for that labour. Later in the course we will talk about what this means for us.
        </li>
      </ul>

      <p>
        As important as these are, there is a third, more fundamental feature of capitalism which truly defines the system and distinguishes it from any other economic model. Capitalism is an economic system that takes the market—which has always existed in human societies—and makes it the central mechanism of wealth distribution. <em>In capitalism, everyone is dependent on the market for their survival.</em> This is a very important point that we will come back to again and again this semester.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module1/image4.png"
          style={{ width: "100%", height: "auto" }}
          alt="Workers manufacture clothes in a factory in Bangladesh, 2010s."
        />
        <figcaption>
          Workers manufacture clothes in a factory in Bangladesh, 2010s.<br />
          <span style={{ fontSize: "11px" }}>
            Image by <a href="https://commons.wikimedia.org/wiki/File:Garments_Factory_in_Bangladesh.JPG">Fahad Faisal</a>,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <h3>The Market and Your Survival</h3>

      <p>
        Yes, I said <em>survival</em>. Where do you get the food you eat? The market. Where do you get the roof over your head, the clothes on your back, the gas in your car, and the new Harry Styles album? The answer, of course, is the market.
      </p>

      <p>
        And if you own a company, you sure better know your way around the market, otherwise you won't own a business for very long. In capitalism, we are all dependent on the market, and you will be surprised to discover how many of the choices you have made in your life come down to that very simple fact.
      </p>

      <p>
        Capitalism is a recent invention—a new way to answer those very old questions. As this course progresses, we will ask some tough questions of this economic system to see if it makes sense for the people who live in it.
      </p>

      <p>
        But that's a question we will come back to later! First, we will need to establish some basics about one of the most common units of economics: money. Next week, we will dig into the history of money, which goes way back to ancient civilizations, and figure out how it has operated over these thousands of years.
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