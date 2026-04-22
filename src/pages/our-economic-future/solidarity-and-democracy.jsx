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
    l => l.path === "/our-economic-future/solidarity-and-democracy"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function SolidarityAndDemocracy() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Solidarity And Democracy</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>Solidarity and Democracy</h2>

<p>I&apos;ve given you a lot of reasons to worry about the future. Capitalism, left unchecked, seems to be driving us into a whole set of crises&mdash;global warming, growing inequality, social division and dysfunction&mdash;and it can be hard to see a way out of it.</p>

<p>And I don&apos;t have a simple answer for you! I know you were all convinced I was going to sign you up for the nearest revolutionary struggle, but the truth is, there is no simple blueprint for how to solve these problems. How do we unite together as workers to form a union? How do unions unite together to confront racism and sexism within their ranks? How do movements of people come together to fight for far-reaching transformation of society? How do we build revolutionary struggles that can win when the United States and Canada have military and police forces at the ready to overthrow any government that tries to do this?</p>

<p>These are tough questions. My role here was to push you to think critically about capitalism and consider the alternatives, and to ensure that your approach to economic problems is as wide-reaching as possible. But the answer to how we move forward is for all of us to figure out. I can&apos;t tell you what to do; I can only offer a few concluding ideas that might act as gestures towards ways we could think about the answer.</p>

<p>And this is where I come to the concepts of solidarity and democracy.</p>

<p>Solidarity is the act or practice of sticking up for each other. It is seeing someone struggling to better their conditions or improve society in some way and saying “you know what? You&apos;re right, and I will struggle beside you.” It is seeing workers on a picket line and joining them to say you appreciate the work they do, and you think they deserve to get paid fairly and treated with respect. It is seeing a co-worker get sexually harassed by a customer and saying, “this is not okay; this customer has to leave.”</p> 



<figure>
        <img
          src="/src/assets/modules/module13/image13.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption>Showing solidarity with other working people is so much more powerful than you may realize. In an economic system that tries so hard to deprive us of real meaning&mdash;turning us into mindless consumers of products&mdash;you would be amazed by how much meaning there is in standing beside someone in a time of need and saying, “I will fight with you.” This statement is especially true when that commitment is real&mdash;not an empty gesture, but a genuine promise to do whatever you can to help.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:CICS_Teachers_and_Staff_Picket_Outside_the_Offices_of_Charter_School_CEO_Elizabeth_Shaw_Chicago_2-11-19_5889_(46166830665).jpg">Charles Edward Miller from Chicago, United States</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>When we stand in solidarity with one another, we are inherently pushing back against the very logic of capitalism that tries to play us against each other and keep us divided.</p>

<p>Given what we know about human nature&mdash;that it is <em>not</em> inherently selfish, but can be very different depending on the situation&mdash;I wonder if the way to divert us away from capitalist dystopia is to rediscover solidarity. Solidarity is a lot like reciprocity, which we discussed earlier, and reciprocity was the basis for thousands and thousands of years of human flourishing.</p> 

<p>So that&apos;s solidarity. As for democracy, well, we hear a lot of blabbering about democracy, but when it comes time to actually do the democracy, what does it look like? If we are honest with each other, it often feels like a farce&mdash;a choice between a handful of people who are all more or less lying to us and where we know that the outcome isn&apos;t nearly as significant as they want us to think. Life will continue unchanged, whether the person in the White House wears red or blue, is black or white, man or woman, embarrassing or boring.</p>

<p>But democracy can be a lot more than just elections. Democracy is the very idea of a society where people make decisions for ourselves and each other. Where we, together, create the rules that we will all follow.</p>

<p>When you think of it that way, the logic of capitalism and that of democracy are almost diametrically opposed. Capitalism is a system based on ruthless competition where a handful of people control most of the wealth and, as a result, have most of the power. Democracy is the idea that all people basically have equal power, and cooperate to organize society. There is a big gap between those two ideas.</p>

<h3>The First Democracy</h3>

<p>In fact, real democracy can be much more interesting and revolutionary than the charade we experience every few years. One fascinating way to observe the power of democracy is to look at one of its early forms: ancient Athens. More than two thousand years ago in the city-state of Athens, average people built a movement and kicked out the ruling class, creating a totally new form of government. The term “democracy,” as you probably know, comes from the Greek words <em>demos</em> and <em>kratos</em> The simple translation for <em>demos</em> is people and for <em>kratos</em> is power so, as the old saying goes, power to the people.</p>

<p>Fine. But here&apos;s the neat part. In Athens, <em>demos</em> didn&apos;t mean people the way we mean it, like “everyone.” In Athens at that time, <em>demos</em> was the opposite word of <em>aristoi</em> which meant “the betters” or the ruling class. That&apos;s where we get the term <em>aristocracy</em> a government of the elite. <em>Demos</em> then, actually meant “the poor.” When the first democracy was created, it was not about giving everyone equal say; it was about ensuring that the poor were in charge.</p>

<p>What a different conception of democracy! With the extraordinary power that the rich have, because of their wealth, they can often dominate a system where everyone has supposedly equal power. The Athenians knew this, and created a government that was by the poor, for the poor. It was totally different from the process we know as democracy.</p>

<p>Some of the innovations of the Athenian system were remarkable. There was no President with special powers. Instead, the role of President was little more than to chair the meeting, and it was rotated to someone different every day. All citizens were allowed to not only attend the meetings in Congress, but also vote on any issue in front of the assembly. The official government positions were not elected by chosen at random, guaranteeing that whomever was in charge of the different functions of government would be from the <em>demos</em>. This meant that sometimes you might have people in those roles who didn&apos;t know much about their office, but they would always embody the interests of the poor.</p>



<figure>
        <img
          src="/src/assets/modules/module13/image14.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption>This painting depicts a scene from around 500 BCE (so that&apos;s about 2500 years ago) in which the speaker, Pericles, talks about the virtues of Athenian democracy and what will happen to the city if they lose it to the rich. It reminds us that struggling for a better world isn&apos;t new and it&apos;s not just about “cancel culture” and “wokeism,” but rather it has long been part of the human experience.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Discurso_funebre_pericles.PNG">Philipp Foltz</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>In these and many other ways, poor Athenians created for themselves a system where they had some direct control over the rules that governed them. After all, if everyone is going to follow the rules, then everyone should have a say in writing them.</p>

<p>Have you ever had any input or effect on any law? Is there a single rule, regulation, or by-law that you contributed to designing? Typically, in our society, the answer is no. Most people have almost no direct connection to any of the laws that we are expected to follow.</p> 

<p>The version of democracy that we use is called representative democracy, and it allows us to vote for a person who will supposedly go and make decisions on our behalf. But as this course has demonstrated, those people often do not&mdash;or cannot&mdash;actually represent the interests of most people, because they are totally beholden to the interests of a handful of extremely wealthy and powerful individuals and corporations. Athenian democracy wasn&apos;t perfect, but it found a way to limit the power of the rich, which is quite an accomplishment.</p>

<p>By the way, that accomplishment was not well-liked by the wealthy! It took years of struggle to establish the Athenian democracy; it was not a gift from the rich. And after the Athenian democracy was created, the rich took their money and left the city, plotting how to re-take it. A few hundred years later, they did indeed re-take the city by force, bringing an end to the first experiment with direct democracy.</p>

<p>But all of this raises some interesting questions for us. We imagine that our system of government is a democracy&mdash;and yet, none of us have any say in the laws we follow. Many of us don&apos;t bother voting because we don&apos;t feel like any of the politicians will ever represent our interests. And corporations continue to more or less run the show, creating a system that is responsive to their own needs, regardless of what the rest of us think.</p>


      

    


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