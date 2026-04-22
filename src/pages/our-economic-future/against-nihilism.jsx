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
    l => l.path === "/our-economic-future/against-nihilism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function AgainstNihilism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Against Nihilism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>Against Nihilism</h2>



<figure>
        <img
          src="/src/assets/modules/module13/image2.png"
          style={{ width: "20%", height: "auto" }}
        />
	<figcaption>The Goth look has proven to be a durable fashion and culture phenomenon, still going strong more than 50 years after it first emerged. The all-black aesthetic is meant to convey something of a relationship with darkness and death, but also sadness and misery. Goth fashion is a nod to Gothic literature, the horror stories that came out of the late modern era, like <cite>Frankenstein</cite > or <cite>Dracula</cite> which itself took the term <cite>Gothic</cite> in reference to the architecture of the Gothic people (a civilization in the Middle Ages that lived in what is now Germany). The Goths built dramatic, angular towers and spires which came to resonate with doom, perhaps because this style was a dominant architectural form during the Black Plague and the civilizational collapse of the Twelfth to Fourteenth Centuries in Europe. Living in dark times can produce a kind of belief that life is shaped by horror, death, and misery, and we see this in the cultural forms that come out of such times. Twenty-First Century goths like the people in this photo may not actually be miserable; they might just like the style. In fact, there is a very good chance that the true nihilists of our time don&apos;t wear all-black at all, but they look like you and me&mdash;they dress in the common fashions of our time. Let us hope that jeans and sneakers will not be associated with death and destruction by people in the Twenty-Fourth Century!
  <br/><span>Image by <a href="https://commons.wikimedia.org/wiki/File:Goth_guy_and_girl_-_Flickr_-_Sergey_Galyonkin.jpg">Sergey Galyonkin from Kyiv, Ukraine</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>There are a lot of different ways you might be feeling after engaging with the material in this course. Depressed. Angry. Overwhelmed. These would all be pretty legitimate responses.</p> 

<p>In fact, I feel those emotions sometimes even when I am teaching the stuff, especially in the 2020s, as the full scope of capitalism&apos;s contradictions are beginning to crash around us and the visceral effects of climate change keep interrupting our lives. It&apos;s hard to wade through the terrible things happening in the world without feeling the weight of it all. When we feel that weight, we often retreat from it into a position that could be described as nihilism.</p>

<p>Nihilism is essentially the idea that everything is awful and there is nothing we can do about it, so we might as well just give up trying. It is a kind of deep defeatism. Typically, we picture people who are nihilists as being really dark, maybe wearing a lot of black makeup and heavy boots and playing heavy metal music and so on, but actually, the truth is that many people in our society are nihilistic.</p> 

<p>You don&apos;t have to wear black makeup to be a nihilist. It is arguably the dominant position that people hold today, even if we don&apos;t speak it out loud. You, yourself, might be a bit of a nihilist without even realizing it.</p>

<p>And why not? The world <em>is</em> filled with horrible things, many of which we documented in this course, and many of which fill up our newsfeeds every day. Feeling helpless to change this, we often try to ignore the terrible things, hope they don&apos;t happen to us, and focus on the things we can control in our own life. This is a very natural response.</p>

<p>The problem is that it does nothing to <em>solve</em> the problems we face, problems which&mdash;sooner or later&mdash;will affect us all (especially those of us who don&apos;t own private jets).</p> 

<p>So, if we don&apos;t want to breathe smoke, catch a debilitating illness, lose our ability to earn wages, be left to fend for ourselves without income or shelter, or if we care about these things happening to our friends, family and community, then we have to find a path to a better world.</p> 

<p>The good news is that I think there are very strong arguments against nihilism. While I am very sympathetic to why we feel that way sometimes, the evidence suggests overwhelmingly that the world <em>will</em> change. It always has; no social system has ever been permanent, and the more permanent they felt, the more completely they disappeared!</p> 

<p>If you don&apos;t believe me, try to name a place where the land still belongs to a god and is ruled on behalf of that god by a monarch. Even in places that still maintain the symbolic pageantry and circus of having ruling monarchs&mdash;like Great Britain or Saudi Arabia&mdash;the land is parceled into private property, and the economic system is capitalism not feudalism.</p> 

<p>If you tried telling someone in fourteenth-century England or Saudi Arabia (then part of the Islamic Empire) that their entire way of life would disappear in a few hundred years, they would never have believed it.</p> 

<p>But history is always moving. The only question is how things will change, and who will benefit from the changes.</p>

<p>So, this economics professor is not giving up on the world. Quite the opposite: I think there are good reasons to remain optimistic, provided we remain committed to the idea of building that better world. But in order to maintain that hopeful perspective, I&apos;m going to have to address nihilism&apos;s favourite argument: the claim that humans are &lsquo;naturally&apos; selfish and therefore we will never do anything positive for one another.</p>

	
      

    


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
