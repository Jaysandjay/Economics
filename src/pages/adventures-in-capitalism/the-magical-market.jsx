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
    l => l.path === "/adventures-in-capitalism/the-magical-market"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheMagicalMarket() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Magical Market</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
 <h2>The Magical Market</h2>
<p>In capitalism, the central mechanism of wealth distribution is the market. That is, who gets to be rich, who gets to be poor, how rich, how poor, and so on&mdash;this is all left to the market to decide. As we know, the result has been to distribute that wealth on very uneven terms, with a handful of people controlling most of it, and everyone else sharing the little bit that is left over. </p>
<p>Most people instinctively think this is a bad thing, or at least that it is not a good thing. But neoclassical economists would insist that this is just the market magically making the correct decisions about who to reward for their contributions to society. </p>


    <figure>
        <img
          src="/src/assets/modules/module12/image7.png"
          style={{ width: "30%", height: "auto" }}
        />
      <figcaption>Here is how the average neoclassical economist thinks capitalism works. This lesson will address each of these assumptions and we will see how they are either incomplete or totally inaccurate. You should already be able to recognize many of those flaws. Test yourself! How would you respond to each of these claims?
        <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Invisible_hand.jpg">Yhy188</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>

<p>You know how this argument works. People like Milton Friedman explain that if some capitalist creates a really great product that everyone loves, people will buy it, and the capitalist will be rewarded with wealth. If a capitalist produces a bad product, no one will buy it, and that capitalist will be punished. Thus, by the magic of the &ldquo;invisible hand&rdquo; of the market, our society will get the things we need and weed out the things we don&apos;t need. And the people who give us those good things will get wealth in exchange, which will motivate other people to try to create more good products. </p>
<p>It all sounds so neat and tidy like that! Whenever I see it laid out for me like that, I always think &ldquo;hey, yeah, that totally makes sense&rdquo; and for a moment I become a true believer of neoclassical economics! </p>
<p>But as soon as we start to pull at threads of this argument, using things that we can easily prove to be economic facts, it all starts to fall apart. </p>
<p>At the heart of Milton Friedman&apos;s philosophy of capitalism is his claim that &ldquo;the market will reward those who produce what society needs.&rdquo; That sounds like a good idea, and nearly everything that the neoclassical school assumes about capitalism starts from that. So, let&apos;s look at this closely. </p>
<p>The idea is that the market will respond positively to good products, thus providing us with a constant flow of innovative and valuable new things to make our lives better. But when I look around at the things capitalism is producing, I see a lot of things that society doesn&apos;t really need at all. For instance, I see that capitalism keeps producing larger and larger trucks that emit a <a href="https://news.umich.edu/study-greater-greenhouse-gas-reductions-for-pickup-truck-electrification-than-for-other-light-duty-vehicles/">huge amount of carbon</a> and are <a href="https://www.bloomberg.com/news/articles/2021-03-11/the-dangerous-rise-of-the-supersized-pickup-truck">exceptionally dangerous</a> to drive in cities. No doubt there are some people who need these larger Dodge Rams and Ford F-150s for work purposes, but most of the people driving these around a city like Toronto don&apos;t <em>need</em> them; they simply want them. </p>
<p>I&apos;m not here to police anyone&apos;s tastes, maybe it&apos;s fun to drive a huge truck. But Friedman said the market would produce what society needs, and as you know from a few lessons back, what society desperately needs is to stop pumping carbon into the air and warming the planet. We are already at the point where climate change has a growing death toll, and it&apos;s going to get higher as long as we fail to resolve it. So, this seems like a pretty obvious example where the market is rewarding companies that are doing harm, rather than giving us what we need. </p>
<p>And if you think back to that lesson on the climate crisis, we catalogued a whole list of companies and industries where this was the case. Companies like Goldcorp, which were rewarded with tremendous profits after poisoning the water, harming local communities, even assassinating people who opposed their operations. Does society need poisoned water and murdered community leaders? Because Friedman&apos;s magical market rewarded that behaviour. </p>
<p>In fact, if you think back to our lessons on the basic dynamics of the corporation, we examined the types of behaviours that generate profits (i.e., the rewards bestowed by the market.) If I were to ask you to list the behaviours that a corporation needs to exhibit in order to generate profits, what would you say? </p>
<p>If we look back at those lessons, there are several behaviours we can come up with. Profits are a direct result of exploitation of labour, so a successful corporation has to be exploitative. We could add that they must prioritize their own profits over other concerns, so they must be selfish. They obviously have to want profits, so throw greed into the mix. They are in constant competition, so they have to be ruthless if they are going to beat out their competitors. We know that corporations lie, steal, manipulate, harm, and even kill people in their pursuit of profits, and the corporations that do these things most effectively are the ones who generate the most profits. </p>
<p>Which means that the market is rewarding those who most effectively lie, steal, manipulate, exploit, and harm. </p>
<p>Is that an accurate reflection of what we value in people? When you choose your friends, do you look for people who are selfish and deceptive? If you had children, would you teach them to hurt and exploit people? When you imagine yourself at the end of your life, reflecting on how it all went, would you want to be remembered as ruthless and cunning? </p>
<p>When you think about it that way, it seems a little odd that we have built an economic system that rewards precisely those traits. </p>
<p>Milton Friedman prefers not to focus on those behaviours when he talks about the rewards of capitalism. But, to be fair to Friedman, he never actually said that the market would reward people for being decent; he said they would be rewarded for producing what society needs. So, let&apos;s come back around to that. </p>

    <figure>
        <img
          src="/src/assets/modules/module12/image8.png"
          style={{ width: "30%", height: "auto" }}
        />
      <figcaption>I&apos;m so glad capitalism gave us packaging for bananas! Because up until now the banana didn&apos;t have any casing at all, no protective outer layer that would preserve and protect the fruit within! We really needed this.
        <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Individually_wrapped_bananas_in_Thailand.jpg">Christophe95</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
<p>Some very valuable things have been produced in the capitalist era, but capitalism has also produced some incredibly silly products that made their owners very rich. When I was a kid, I remember seeing ads for the <a href="https://www.youtube.com/watch?v=Nm2nQ4Er93A">Flow-Bee</a>, a ludicrous device that looked like a hair-dryer but it actually sucked your hair up like a vacuum and snipped it, so you could give yourself a haircut at home. I&apos;m begging you: do not ever give yourself a Flow-Bee haircut, you will regret it. The company made millions because it became a pop culture phenomenon for how silly it was. But at the end of the day, was society pushed forward by the existence of the Flow-Bee? </p>
<p>Milton Friedman would have to say yes. And he would have to assure us that every other ridiculous product that made some capitalist rich was a reflection of what society needed; from the Flow-Bee to the <a href="https://snuggiestore.com/">Snuggie</a> to the <a href="https://www.snuggy.com/collections/dogs">Snuggie For Dogs</a> to the <a href="https://www.awesomeinventions.com/pet-petter/">Pet Petter</a> to the <a href="https://www.pinterest.co.uk/pin/236579786649104265/">Crib Dribbler</a> to <a href="https://www.amazon.com/Accoutrements-11951-Handerpants/dp/B002Q0L6UK">Handerpants</a> or a <a href="https://bitrebels.com/geek/candy-lollipop-wooden-case/">beltclip to hold your lollipop</a>, capitalism gives us an endless list of <a href="https://worldwideinterweb.com/the-20-dumbest-products-ever-made/">incredibly stupid items</a> that solve problems we do not have, like how to <a href="https://www.independent.co.uk/life-style/food-and-drink/banana-packaging-ripe-hack-korea-supermarket-e-mart-ssg-plastic-waste-a8485066.html">package a banana</a> or play <a href="https://www.walmart.ca/en/ip/Tee-Time-Guaranteed-Potty-Golf-Toy-Set-Toilet-Game-Toilet-Mini-Golf-Great-Gift-For-Any-Golf-Fan/PRD2C7IMELV7OFI">golf on the toilet</a>. </p>
<p>Okay, so there are some silly products out there. But sometimes silly things like the Flow-Bee give us a much-needed laugh, a gag-gift for someone&apos;s birthday maybe, so what&apos;s the harm in this? No, it may not be what society absolutely needs, but entertainment is important and human life is enriched not just by meeting our needs but also by indulging in our wants. But unfortunately, Friedman&apos;s theory hits another snag here. </p>


      

    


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