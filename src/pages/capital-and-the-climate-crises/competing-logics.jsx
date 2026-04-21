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
    l => l.path === "/capital-and-the-climate-crises/competing-logics"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CompetingLogics() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Competing Logics</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

	<h2>Competing Logics</h2>

<p>At this stage in the course, I think we all understand that, in capitalism, there is a structural necessity on the part of capitalists to maximize their profits in order to remain capitalists and not slip into the working class. This is a basic and foundational dynamic of the system; when you <em>have</em> capital, you exploit labour to make <em>more</em> capital. If you fail to make more capital, and your business goes bankrupt, then you have nothing to sell but your capacity to work; you become a worker. </p>

<p>It is no secret that it is more fun to have capital than not. Oh, lifestyle magazines may tell us that the life of a capitalist is terribly stressful and they work so hard that they can&apos;t enjoy their wealth, and that may be true some of the time. But I&apos;d rather be the one with all the power and money telling people what to do than the person being told to scrub the bathrooms better. In fact, I suspect many of you are taking this course because you know that it feels better to run a business than to work for one, and you are hoping that your diploma will get you closer to that goal. </p>

<p>So here we all are: most of us stuck in the working class trying to scramble our way out of it, and a lucky few positioned in the capitalist class and determined to stay there by whatever means. The key to their doing that is to make profits, so they employ the rest of us however they can to maximize the profit they take away. And so the cycle goes. </p>

<p>There isn&apos;t really a question of will or intent or morals here. The capitalist <em>needs</em> to make profits to remain a capitalist. That person is structured into making the &lsquo;choice&apos; to prioritize profits. Any capitalist who makes a different &lsquo;choice&apos; is weeded out. When we are talking about a big corporation, it goes a step further, because the corporation actually embeds that structural dynamic into its DNA as a legal obligation. The corporation <em>legally must</em> prioritize profits over all other concerns. </p>

<p>Fine. But just as there are structural dynamics for how capitalism works, there are also some basic laws in the natural world. </p>


  
      <figure>
        <img
          src="/src/assets/modules/module10/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Most of the food we eat still has to be grown somewhere, and the increasing temperature of the planet leads to droughts that can destroy crops and damage fertile land. Seems like something we should pay attention to!
      <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Drought_in_Khartum.jpg">Виктор Пинчук</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>


<p>This planet is made up of millions of systems of cause-and-effect, where one thing happens and causes the next, which causes the next, and the next, and so on. The natural world cannot have compassion or patience or understanding about the things we do to it. It simply reacts, which causes new reactions, which leads to new reactions. </p>

<p>For instance, if we pump the air full of carbon, that carbon traps more heat and warms up the overall temperature of the Earth, and a whole series of consequences come with that. We can&apos;t negotiate with nature. We can&apos;t sit down with nature and say, &ldquo;listen, we know we messed up by pumping all that carbon into the air, but here&apos;s the thing, we really needed to make profits! It&apos;s not that we didn&apos;t care, we care! It was a mistake. Give us another chance, please?&rdquo; </p>

<p>That might work on your professor when you plagiarize an essay (it won&apos;t!), but it will not work with nature, because nature does not care about you the way your professor does. The natural world simply reacts regardless of humanity&apos;s feelings or intentions. Maybe your professor should take a lesson from nature when it comes to dealing with plagiarism. </p>

<p>So, the natural world simply reacts and, as a result, we find ourselves facing ecological crises the likes of which we have never seen. </p>

<p>It appears there is a direct conflict between the logic of capital and the logic of nature, and we will have to figure out how to resolve that. If we do not, nature will react and change and humans will be left behind. It will be a harrowing process for everyone who lives through it, but nature will just keep going. You really have to respect Earth&apos;s resilience&mdash;it will be fine either way. </p>

<p>It is us, feeble human animals, who require very specific conditions for our bodies to live. We need certain foods, certain temperatures, consistent shelter, medicine to manage diseases we are familiar with, etc. Even minor changes to these things&mdash;a collapse of our food system, a nuclear meltdown, the emergence of a deadly new disease&mdash;could mean a catastrophic decline in our ability to survive as a species. </p>

<p>It all sounds very intense and, again, dystopian. But we need to be rational about this reality. </p>

<p>Corporate CEOs and capitalist newspapers and influencers love to celebrate the &lsquo;natural selection&rsquo; of the free market, the &lsquo;survival of the fittest&rsquo; mentality that drives business innovation and so on. For all of their bravado and mythologizing of the cut-throat, dragon&apos;s den, dog-eat-dog business world, &lsquo;natural selection&rsquo; is the very real process by which some species can persist through crisis (like <a href="https://www.sciencedaily.com/releases/2018/02/180208180359.htm">cockroaches</a>) and some cannot (like dinosaurs and woolly mammoths.) Even the slickest suit on Wall Street can be selected out of existence by flooded cities, dying crops, burning forests and toxic fumes if we fail to manage the climate crises we face. </p>

<p>Let&apos;s face up to this reality and see if we can identify the economic factors at its center, so that we might salvage some hope for how we might avoid such disastrous outcomes. </p>


    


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