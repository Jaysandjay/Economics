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
    l => l.path === "/a-brief-history-of-the-economy-part-2/circuits-of-capital"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CircuitsOfCapital() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Circuits of Capital</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Circuits of Capital </h2>

      <p>
        Before we follow capitalism into its latest phase, let us pause briefly to reflect on how the capitalist system changes our relationship to money. This sectiongets a bit theoretical, but it will help you understand why the 'Golden Age' model was abandoned.
      </p>

      <p>
        You'll remember from our first modules that, while capitalism is quite a recent phenomenon, money has been around for a very long time. So, money was already in the picture in most economic systems before capitalism; feudal societies, for example, had markets and money.
      </p>

      <p>
        What capitalism does is change the relationships we have with those things and with each other. We've already talked about how capitalism makes us all dependent on the market; that is, instead of viewing the market as a place to dabble in a few extra items here or there, capitalism puts our very means of existence on the market, our food, the roof over our head, the clothes on our back, and so on. Now let's take a closer look at how capitalism changes our relationship to money.
      </p>

      <p>
        First, let's map out a barter exchange. A person trades an apple for an orange. One commodity for another. Simple enough. Both commodities come to the market, where they are traded, and then both leave the market to be consumed. Using emojis, which translate as C for “commodity,” we can visualize this trade as:
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image8.png"
          style={{ width: "60%", height: "auto" }}
        />
      </figure>

    
      <p>
        Now let's add money to the transaction. Suppose the same person brings their apple to the market but they sell it for money. Next, they use the money to purchase an orange elsewhere in the market. It's still a pretty simple transaction, but, using M for “money,” we can see how it has been added in the middle:
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image9.png"
          style={{ width: "60%", height: "auto" }}
        />
      </figure>

      <p>
        This new circuit is the common way things are exchanged in money economies across human history. C➡M➡C reflects an obvious truth about trading; sometimes we have something we don't need, so we sell it for money that we use to get something we do need. Just like the barter transaction, we know that both commodities are going to be taken home from the market and consumed. I want the orange for its great tangy taste, after all. But what happens to the M?
      </p>

      <p>
        If we follow the M, it has landed in the pocket of the person selling oranges. And what shall they do with it? Commodities are designed to be consumed: you eat an orange, or you wear a hat, or you take pictures on an iPhone, and this is what we mean by consuming the commodity. But you can't consume money! Money has only one utility and that is to be traded in exchange for other commodities.
      </p>

      <p>
        So, the money just sits in the pocket of whomever has it, waiting to be spent on something. The very existence of money, then, encourages more trades and a greater overall amount of economic activity.
      </p>

      <p>
        So far this is all pretty simple. But here's where it is going to get very strange, from a philosophical and logical point of view. We are going to consider how the circuit changes in capitalism, where money becomes “capital.”
      </p>

      <p>
        Normally we started with some commodity, and our end goal was to get some other commodity. I want oranges because they are yummy. That is my goal. But capitalism transforms this entirely. If you are a capitalist, the thing you start with is money. And you want to use that money to make more money. Let's look at how the circuit changes:
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image10.png"
          style={{ width: "80%", height: "auto" }}
        />
      </figure>

      <p>
        The capitalist begins by using money to purchase the items necessary to produce something to sell on the market. Those purchased items will invariably include some raw materials, some quantity of human labour (hiring workers!), and some place where those workers can transform the raw materials into something different, maybe shoes or hats or iPhones. Then, when those new commodities are sold on the market, the capitalist gets more money (M+). And the purpose of getting that M+ is to invest in the business, to get more materials and labour in pursuit of even more money (M++).
      </p>
            
      <figure>
        <img
          src="/src/assets/modules/module5/image11.png"
          style={{ width: "80%", height: "auto" }}
        />
      </figure>

      <p>
        On and on we go. This is capitalism, and we are all familiar with how it operates. But when you look at it from a philosophical perspective, it can suddenly appear quite strange. The initial circuit (C➡M➡C) made sense: the end goal was to get things we want. But the new one (M➡C➡M+) has no logical endpoint; it is a limitless quest for more money.
      </p>

      <p>
        But money was created to represent real commodities! Its purpose is to allow you to get the apples and oranges and shoes and hats and iphones you want. What does it mean if the logic of our economic system treats the means of getting things as though it were the end itself? Money is desirable because it allows us to have things. But in capitalism, it is almost like things only exist to generate money. There is something quite odd about that, when you reflect on it.
      </p>

      <p>
        There is much more to say about this, but it's time to get out of the abstract realm and back to the concrete world. Knowing that capitalism is hard-wired to drive its capitalists towards endless accumulation of wealth, in order to use that wealth to create more wealth, in order to use that wealth to build more wealth… we might be able to better understand why the Golden Age came to an end.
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
