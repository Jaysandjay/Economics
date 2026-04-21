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
    l => l.path === "/the-corporation-in-society/consumer-power"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function ConsumerPower() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Consumer Power</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
<h2>Consumer Power</h2>

<p>These days, we are often told that consumers are a powerful group within society. In fact, we are often encouraged to think of ourselves as &lsquo;consumers&rsquo;&mdash;to make this a central way in which we identify or see ourselves in society. This perspective is quite interesting, because it asks us to focus on the part of our lives where we buy stuff, and not identify with the part where we produce wealth for someone else (by working!)</p>

<p>But let&rsquo;s set that idea aside for now&mdash;we will return to our role as workers later in this lesson. Instead, let&rsquo;s think about what it could mean to take action as consumers. “Vote with your dollars!” say the consumer activists. “If you don&rsquo;t like the way a corporation behaves, punch it in the profit!”</p>

<p>The logic makes sense. We know that corporations are legally designed and logically structured to prioritize their profits, and this is often the source of their destructive behaviour. If we made it profitable to do good in the world, instead of harm, then maybe we would solve this problem.</p>

<p>It&rsquo;s a good idea in theory, but in practice, it&rsquo;s not that simple. Have you ever tried to organize a consumer boycott? It&rsquo;s not easy. You have to marshal enough resources to convince people to stop buying something they would otherwise buy. How will you do that? Posters? Radio spots? Social media? How will you reach enough people? A clever meme? These things are often presented as though they were easy, but they&rsquo;re not&mdash;our attention is constantly being demanded by a million different things, and all honest content creators will tell you that it is very difficult to get your account or cause into people&rsquo;s eyes and minds.</p>

<p>I don&rsquo;t mean to be dismissive&mdash;I&rsquo;m not saying these things aren&rsquo;t worth doing sometimes. Heck, I&rsquo;ve done them. But is it realistic to think that we could do this to every corporation that is being harmful in the world?</p> 

<p>Suppose you were able to convince everyone in the world that they should stop buying Nike shoes because Nike exploits the labour of young children in its sweatshop factories. Great, so we all stop buying Nike shoes, and switch to… New Balance? Guess what. Sweatshop central over at New Balance. Switch to Adidas? While these companies will periodically spent a lot of money marketing themselves as ethical, they&rsquo;re all <a href="https://www.choice.com.au/health-and-body/diet-and-fitness/sportswear-and-shoes/articles/shoe-factory-working-conditions">in the same game</a> In fact, many of these brands use the same suppliers, making it almost impossible to avoid sweatshop-made sneakers.</p>

<p>The reality, as we know, is that harmful behaviour is not unique to one corporation or even a handful of them. It is standard practice. So, a consumer boycott of one company misses the point a little. Unless we could find a way to boycott at a larger level, it isn&rsquo;t clear how punishing one harmful company while supporting another harmful company would really change things in a lasting way.</p>



      <figure>
        <img
          src="/src/assets/modules/module7/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>This image of a protest against Nike in 1999 is a reminder of one of the largest consumer boycott campaigns in recent capitalist history. But despite the major protests and events, the company outlasted the boycott.
            <br/><span>Photo by <a href="https://www.flickr.com/photos/13475784@N07/1764706486/in/photolist-3FWzKU-P4bGZZ-4cFmkM-2nFcq8r-2jdncNp-2a9iMzy-2jooB7H-biu8Fv-5K4aRi-2ndCa6V-2kUJGf7-4Wim61-2mWz6Ny-2mWsoC2-2mWsoAy-2mWB2Mj-2mWB2MK-2mWB2M9-2n8kcRr-4V5CET-342GZ-7N7v7a-2j4bvK-2j4byi-2j8MBJ-bqGeVK-DCnwMp-D5VnjB-7zkmNs-9815MX-243FukH-4Eg6c9-2kLjVU9-8enptv-dgFVeR-dvdxcU-qbuQ16-284wufu-2kCcsKm-51szs5-22gAZGf-hcDy8x-dvdxb3-2jCo7tq-8mg6pj-FMT69-2j4bxM-2iVA7CQ-8SvpVZ-Qx1GSs">Filipinoj</a>, via Flickr</span>

        </figcaption>
      </figure>

<p>In fact, I chose the example of Nike a moment ago because it is probably the most famous example of a consumer boycott in recent memory. When Nike&rsquo;s use of sweatshop labour became widely-reported news, many people were upset, and the image of Nike&rsquo;s child labour became a very prominent part of pop culture in the 1990s. Bands and artists and magazines all got behind a very strong movement to boycott the brand, and it worked well enough that many people still make the association between Nike and sweatshops. </p>

<p>But guess what? Nike survived. They&rsquo;re here. They make about <a href="https://www.macrotrends.net/stocks/charts/NKE/nike/gross-profit#:~:text=NIKE%20gross%20profit%20for%20the%20twelve%20months%20ending%20November%2030,a%2022.91%25%20increase%20from%202020.">$40 billion</a> in profits per year. The consumer boycott didn&rsquo;t stop Nike, which still uses sweatshop labour and is engaged in a range of other <a href="https://www.lemonde.fr/en/summer-reads/article/2022/07/23/the-nike-saga-winning-at-all-costs_5991163_183.html">dubious practices</a>.</p>

<p>It should also be noted that while it is good to make ethical choices when we buy things, sometimes this isn&rsquo;t as easy as it sounds. Many companies today insist that their products are &lsquo;ethically produced,&rsquo; but there is almost no oversight to measure the truth in that claim, and the reality behind many of these &lsquo;ethical&rsquo; companies would shock their customers.</p>

<p>Legitimate &lsquo;ethically produced&rsquo; goods are usually much more expensive, because their producers actually pay their workers, clean up their messes, etc. On the other hand, Walmart&rsquo;s stuff is cheap because they buy products from suppliers that are cheap, and those suppliers are cheap because they exploit labour, land, the environment, etc.</p> 

<p>Realistically, many working-class people rely on stores like Walmart, because otherwise we would not be able to keep our own expenses manageable. So, if you ask people to boycott Walmart, you might be asking them to push themselves even further into poverty. It&rsquo;s like we are trapped in a cycle of harm. What a mess!</p>


    
 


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
