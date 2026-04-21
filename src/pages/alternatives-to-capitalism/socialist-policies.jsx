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
    l => l.path === "/alternatives-to-capitalism/socialist-policies"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function SocialistPolicies() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Socialist Policies</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>Socialist Policies</h2>

<p>When we talk about socialism, we are usually referring to both the ideas that have been proposed and also the historical cases in which they have been tried. As you have learned, those historical cases are hard to assess because they always faced violence from the capitalist ruling class. </p>

<p>For instance, when Chileans voted for socialism in 1970, they found themselves immediately isolated and punished economically by the United States and Canada (Pierre Trudeau&apos;s government immediately <a href="https://rabble.ca/general/remembering-canadas-support-right-wing-coup-chile/">withdrew all aid</a> and froze Chilean loans). Then <a href="https://www.nytimes.com/2017/10/14/world/americas/chile-coup-cia-museum.html">the CIA worked</a> within Chile to find opponents of the government, and funded those opponents, gave them weapons and training, and encouraged them to sabotage the Chilean economy. After a failed attempt to assassinate the Chilean President in 1971, these CIA-funded opponents successfully murdered him in 1973, and a military dictatorship took power, which massacred tens of thousands of socialists and tortured the rest in jail. </p>

<p>In that context, it&apos;s pretty hard to get a great sense of what socialism would &lsquo;normally&rsquo; look like. That&apos;s part of why the CIA worked so hard to create chaos and crisis in Chile; because if socialism had been allowed to just do its thing, it might have worked. People might have liked it. And the capitalist ruling class fears that more than anything. </p>

<p>So, to figure out what socialism is all about, we have to find a blend of both the general socialist ideas with the ways that socialism has been practiced. Let&apos;s consider some elements that are pretty common in socialist systems, by focusing on some of the things that matter most in our lives. </p>

<h3>1. A Roof Over Your Head</h3>

<p>Why don&apos;t we start with housing? Having a roof over your head is among the most important factors in your life, and in a capitalist society you will spend a huge amount of your time and resources on housing. In a city like Toronto, many people&mdash;especially students&mdash;spend almost their entire income on <a href="https://thevarsity.ca/2023/02/22/rising-costs-and-student-struggles-the-reality-of-living-in-toronto/">paying rent</a>, leaving almost nothing left over for everything else we need. </p>



     <figure>
        <img
          src="/src/assets/modules/module11/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
              <figcaption>You will often hear that housing blocks in socialist countries are ugly, soulless, and drab. That has certainly sometimes been true. Then again, have you looked at the condos in Toronto that sell for millions of dollars lately? Not exactly architectural marvels. At least in socialist countries these uniform and uninspired units would have been free.
                <br/><span><a href="https://commons.wikimedia.org/wiki/File:Toronto_IMG_7581_(3354754131).jpg">松林 Ｌ from Toronto, Canada</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>

<p>Socialists consider housing to be a basic human right, and most socialist societies will guarantee that everyone has access to some kind of housing. Not everyone will live in a mansion, but most of us don&apos;t have mansions in capitalism either. Maybe we don&apos;t all need mansions? In a socialist society, housing would be built by&mdash;and would belong to&mdash;the public. It would be administered by us, the people. (There are many different ways this can be done, but generally you can picture a large group of people elected to be on a housing committee that would help make decisions about where to build, what to build, how to accommodate everyone, and so on.) </p>

<h3>2. Health Care for All</h3>

<p>How about your health? This one is pretty fundamental. You may take your health for granted but as soon as something goes wrong, you know that health care is one of the most important things in your life. Socialism would provide free health care for everyone, simply because it would be considered a basic and obvious right that everyone deserves. </p>

<p>Now a lot of capitalist countries do provide <em>some</em> free health care, because the alternative is pretty bleak. Canada and Great Britain, for instance, are very capitalist countries that adopt the socialist idea of free, universal health care. Of course, there is a lot of health care that is not free in these countries, and provinces like Ontario are <a href="https://www.thestar.com/politics/provincial/2023/02/22/doug-fords-private-health-care-plan-is-the-beginning-of-the-end-of-medicare-critics-charge.html">leading the push</a> for a private, capitalist health care system. Still, in the past, workers in this country were able to force the governments to provide this basic socialist service, and our lives have been much better for it. </p>

<p>By contrast, in the United States, all health care has to be paid for by the sick person or their insurer, and a visit to the ER can cost thousands of dollars. Some 25% of Americans regularly delay necessary health appointments because they cannot afford them, and at least <a href="https://www.theguardian.com/us-news/2020/jan/07/americans-healthcare-medical-costs">45,000 people die</a> in that country every year because health care is too expensive.</p>

<h3>3. Eliminating Poverty</h3>

<p>Socialism is a system premised on the idea that no one should live in poverty while other people live in luxury. So, one of its fundamental goals is to eliminate poverty. This goal can be achieved in many different ways: socialist societies can provide free food for everyone, build housing and make it available for anyone who needs it, and otherwise provide the basic necessities of life. </p>

<p>You might be thinking, “who&apos;s going to pay for it?” because that is the natural reaction for us who live in a capitalist society. But it&apos;s not nearly as difficult as it seems. When you take away the incessant need of the capitalists to extract profit from every part of the economic process, it actually becomes pretty simple. People work in a range of different tasks, producing food, housing, health care, and whatever else we need. In exchange for doing that work, whatever work they do, people are given equitable access to that food, housing, health care, and whatever else we need.</p>

<p>There&apos;s no profits being squeezed out of us along the way, but stuff is still being produced and people are still able to access and consume that stuff. Capitalist economics gets hard-wired into our brains to make it seem like nothing can possibly happen unless someone is profiting from it, but that was not the case for most of human history. It has usually been a lot simpler than that! </p>

<h3>4. Workers&apos; Self-Management</h3>

<p>Here&apos;s one that might intrigue you, since we have talked so much in this course about work. Under socialist systems, the general practice is that our labour should not be exploited. This is because the distinction between workers and owners is eliminated. Instead of one person owning the factory and everyone else working for them, all of the workers collectively own the factory! </p>

<p>This collective ownership can be achieved in many different ways, but the basic model is this: all the workers own the company, except it would not be called a &lsquo;company&rsquo; but a &lsquo;co-operative.&rsquo; Those workers would decide amongst themselves how to do the work, how to divide up the tasks, and how much of their revenues to invest in expanding their operations and how much to pay themselves for their work. This is <em>not</em> exploitation, because working people would receive the full value of what they are producing through their labour, with nothing skimmed off the top by a capitalist owner. </p>


     <figure>
        <img
          src="/src/assets/modules/module11/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
             <figcaption>This plaque includes the slogan “factories for workers” in Serbian. Serbian workers were proud to run their own factories through a complicated but efficient democratic system in which labour was thoughtfully divided up, decisions were made democratically, and profits were shared between the workers. Workers in the former Yugoslavia were among the best compensated for their work in the world until capitalism was restored during the horrific wars of the 1990s. 
              <br/><span><a href="https://commons.wikimedia.org/wiki/File:Fabrike_radnicima_EI.jpg">The original uploader was Cveleglg at Serbian Wikipedia.</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/rs/deed.en">CC BY-SA 3.0 RS</a>, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>

<p>Such co-operatives exist even in capitalist countries&mdash;check out <a href="https://www.alvaradostreetbakery.com/bread/coop">this bakery</a> that is owned and operated by its workers&mdash;but they work best in a context where all the workplaces are like this. In <a href="https://jacobin.com/2020/06/yugoslavia-tito-market-socialism">socialist Yugoslavia</a>, for instance, the entire country was organized into workers&apos; co-ops, and these were linked together by industry so that the economy could be carefully planned to ensure that the right amounts of different things were being produced. </p>

<p>The effect of worker co-ops is that the people who work do not have a terrible boss looming over them at all times, telling them to work harder/faster/differently/etc. These workers make their own decisions, and they know that they are working for themselves, their co-workers, and their community. They are compensated for the value they produce, and they know that the things they make will be used by people who need them. </p>

<p>Having such control over the workplace also means having greater control over the economy in general. In capitalism, the economy moves according to market logic, and it is like a gale force wind that we cannot know or predict. But when workers control the economy, they do not need to be at the mercy of the market. </p>

<p>For instance, if we all recognize that burning fossil fuels is causing a climate crisis, we can simply make a decision to produce less things that burn fossil fuels, and adjust our consumption habits accordingly. There&apos;s no market to say &ldquo;ah but there are profits to be had in producing gas-guzzling SUVs!&rdquo; We could simply agree that outside of specific needs like construction or transporting goods, we should produce vehicles that consume less fossil fuels and rebuild public transit systems to be more effective. </p>

<p>Amazing, right? Almost seems too good to be true. And look, these things never work out perfectly. If you&apos;ve ever tried to work in a group, you know how hard it can be. People who have worked in co-operatives usually say that yes, making decisions together is a skill that takes time to learn. But once we get into the habit of listening to each other in good faith and trying to find compromises that make sense, it&apos;s not as hard as it seems. And the benefits of owning your own labour and being well-compensated for it, well, those are pretty big. </p>

<p>There are an endless number of different socialist ideas and policies that we could explore, and for each one we would see that there are positives and negatives to them, ways they could work really well or quite poorly, depending on how thoughtfully these policies are put in place. And that, in many ways, will be the work of future generations. </p>

<p>Because&mdash;if we are being totally honest with ourselves and each other&mdash;it is pretty hard to imagine humanity avoiding catastrophe if capitalism is not, at the very least, adjusted in the near future. The climate crisis alone will be enough to create a total breakdown of our critical systems. Altering our course will require some pretty careful and creative thinking. So, rather than dismissing socialism, it might be time for us to start analyzing it much more carefully to see what we might want to adapt from it. </p>


     

    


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
