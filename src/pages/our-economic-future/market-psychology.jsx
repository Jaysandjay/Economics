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
    l => l.path === "/our-economic-future/market-psychology"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function MarketPsychology() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Market Psychology</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Market Psychology</h2>

<p>One of the greatest impediments to changing the world is precisely the version of human nature that capitalism has brought about. Some people have argued that the way people behave in capitalist societies is actually very unnatural, at least compared to how humans have normally behaved throughout history. Whether it is natural or not, there are certainly aspects of market psychology that may be quite harmful.</p>

<p>Consider your life, the decisions you make from day to day, and the interactions that you have, and then consider the extent to which they are shaped by the market. When you buy a coffee, when you ride the bus, when you listen to the radio, even when you take this course…how much has the market shaped these experiences? Is the barista nice to you because they rely on tips to pay the rent? Is the bus driver driving too fast because the timetable isn&apos;t set properly? Are the ads on the radio telling you the truth?</p> 

<p>Would you be reading this lesson if you didn&apos;t need to do well on your exam to fulfill your degree requirements in order to get a diploma and hopefully a better job down the line?</p>

<p>It&apos;s okay; I get it. As much as I love teaching, the truth is that many of the economic imperatives around the experience alienate us from each other. Any genuine experience we might have as teacher-and-student is altered by the fact that you paid money to be here&mdash;you have an economic investment in getting good grades. And me? I am being paid to do this, and I am expected to fulfill my obligations as a worker.</p>

<p>There may be many ways this economic structure interferes with our teaching-learning process. For instance, if you were simply taking this course to learn interesting things, you would have no reason to try to trick me by submitting an essay you didn&apos;t write. Your grade wouldn&apos;t matter, in fact. If I were simply teaching this course for interests&apos; sake, I wouldn&apos;t be giving grades! So, I wouldn&apos;t get plagiarized essays, and I wouldn&apos;t have to interrogate anyone about them, submit zeroes and have people expelled, etc. None of that would cloud our experience if education wasn&apos;t a commodity and colleges weren&apos;t capitalist employers.</p>

<p>On that note, we&apos;ve talked a lot about our labour under capitalism, but I&apos;d like to add a psychological layer to this understanding. Most people spend most of our lives at work, but we almost never own the things we produce. The instant we produce them, they belong to someone else, who will sell them for a profit. We rarely know who ends up owning the things we make. We have very little say in how we work, even though it is the thing we do the most. Someone tells us what to do, when to do it, how to do it, where to do it, what to wear while we do it, what we are allowed to say about it, and so on.</p> 

<p>Do you think this is good for us, in the big picture?</p>

<p>But there&apos;s another important aspect of this: look around you right now. Look at the commodities that surround you. Can you name one person who produced a single thing in the room you are in right now? Anything?</p>


<figure>
  <img
    src="/src/assets/modules/module13/image8.png"
    style={{ width: "50%", height: "auto" }}
  />
  <figcaption>
    These workers at an Amazon warehouse in Minnesota may have been part of the process that brought you something you needed&mdash;a book, or a gift, or a food processor! But you don&apos;t know any of these people. Not knowing them makes it harder for you to care that they have lives, rich and full, with families and friends and hobbies just like you. But let&apos;s be honest: they are still just anonymous faces to you. You have too many worries in your own life to add more&mdash;you just can&apos;t care about everyone. And so, you will probably never follow up to see if these people formed a union, protected themselves, or earned better wages so that they could live better lives. I&apos;m not blaming you for this, but I am asking you to remember that this is how everyone else views <em>you</em> too. Your labour is just as devalued as these people&apos;s labour. If we want to build a better world, we might have to address this problem and find a way to value and care about one another&apos;s labour, for all our sakes.
    
    <br />
    <span>
      <a href="https://commons.wikimedia.org/wiki/File:East_African_worker_protest_against_Amazon_(46318888191).jpg">
        Fibonacci Blue from Minnesota, USA
      </a>,{" "}
      <a href="https://creativecommons.org/licenses/by/2.0">
        CC BY 2.0
      </a>, via Wikimedia Commons
    </span>
  </figcaption>
</figure>


<p>Probably not. We typically have no idea who made the things we use. We are used to this, so we don&apos;t think much of it. But not knowing who made our things may actually create a false perception that no one made them–that they just appeared in a store one day?  But what if you <em>did</em> know the person? If the person who made your laptop was your friend, would you want to know that they were paid fairly for making it?</p> 

<p>If you knew the person who made your favourite coffee mug, maybe sometimes when you took a sip you might think “huh, I&apos;m so glad Melisa made this mug; it&apos;s just the right size, and this dancing donkey on the side is so cute.” And then maybe if Melisa was fired from her job making mugs, you would think “this isn&apos;t fair” and you would help her get reinstated. Having a personal relationship with the people who produce our things might actually lead us to care more about the conditions under which our things are made.</p>

<p>Turn it around now and think about the fact that you are also one of these anonymous workers producing commodities that no one may ever know or credit you for. Let&apos;s say it&apos;s a portable speaker. Maybe you stacked it in the right spot in an Amazon warehouse or delivered it to someone&apos;s house in an Amazon truck, or wrote the code that got it sold on Amazon or made the advertisement that directed people to buy it on Amazon. But not one person who purchases the speaker will ever know your name, or the role you played in helping them listen to music at the beach.</p>  

<p>Karl Marx called this a form of “alienation,” meaning that we are made alien or foreign from the people around us and the things we produce with our own hands and minds. We are kept apart from each other, from possible bonds we might make to one another, and in the absence of those bonds we feel like isolated, powerless individuals instead of feeling like important members of a community.</p> 

<p>No wonder we have a hard time empathizing with one another&apos;s struggles. This seems like something we should try to fix.</p>

<h3>Buy Stuff</h3>

<p>Meanwhile, even as we are devalued for the work we do, we are almost constantly hammered by advertising, a lot of which is rooted in the inherent idea that something about your life is lacking (but there is a product that can fix it!) </p> 

  <figure>
        <img
          src="/src/assets/modules/module13/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption>Without going too deep into a social media rabbit-hole, it is worth at least acknowledging that a lot of our behaviour on social media is aimed at connecting with people. To the extent that many people spend a lot of their time on social media, it suggests that we want to be connected to others, but we find it difficult to do so without a few layers of separation&mdash;including literal, physical separation&mdash;from one another. And yet, at the same time, we witness in ourselves and others a kind of desperation for attention, approval, acknowledgment that our life has meaning and value. Social media doesn&apos;t cause our alienation from each other, but it certainly seems to reflect it.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Side_salad_at_Sainsbury%27s_Low_Hall,_Chingford,_London_1_angle_view.jpg">Acabashi</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>


<p>Is this a healthy message to be bombarded with so regularly? Do you think it contributes to making people feel inadequate and dissatisfied? Perhaps the desperation with which people share their lives on social media is in some way a reaction to being constantly told that their life isn&apos;t good enough. “No, it is!” we say as we post a picture of a salad we just made, “see, look at this salad I made, LOOK AT THIS SALAD!!!”</p>

<p>What about the fact that capitalism creates a situation where we are constantly being lied to? Advertisers, obviously, but also politicians, mainstream news, social media&mdash;we are so used to being lied to that we are often deeply cynical about everything we hear. This is probably not good for us, and it definitely harms our ability to stand together against the powerful capitalist class that keeps us struggling.</p> 

<p>In fact, all the deception that we are subject to&mdash;and the cynicism it creates in us&mdash;is one of the reasons that ridiculous and destructive conspiracy theories have growing power over people&apos;s imaginations. Conspiracy theories are not a substitute for clearheaded thinking about society. But they offer a simpler version of the problems we face; instead of needing to change a complex political and social system to make life better, the conspiracy theorists tell us we just need to get rid of this guy or that guy, this race, that gender, those people. Normally, these things would look silly to most people, but in a time when we all feel such deep distrust, they hold more power than they should.</p> 

<p>And no wonder&mdash;it sometimes feels like our entire social existence is framed by business transactions. Studies consistently show that grocery store clerks forced to smile and pretend to be happy are deeply psychologically damaged by the experience. Many workers in the retail and service industries express similar sentiments.</p> 

<p>What if we just had normal conversations with the cashiers at stores? Would the world fall apart? If I asked “how are you” to the cashier checking my oranges at Loblaws, and she said “actually I&apos;m kinda crappy,” I would say “oh dang, sorry to hear it, what&apos;s up” and maybe she would say “well my mom keeps calling me but like she knows I am at work, and I was supposed to have a break an hour ago, but the manager won&apos;t let me go, and my bf is driving me crazy lately like I just don&apos;t even know if we should be together anymore” and I would say “dang, that sucks, I guess moms are just like that, but you should totally demand your break, maybe you should try to get some of the other staff on board and do something about it” and so on.</p>

<p>And maybe that would be okay. It might even be healthier for us to have a normal conversation. Why do we need people to be nice to us at the grocery store anyway? When the interaction is fake, it feels pretty hollow, and sometimes we go through whole days where so many of our interactions are like that.</p>

<p>Put all of this together and there is a common thread: the basic, &lsquo;normal&rsquo; dynamics of a capitalist society have many different ways of blocking us from forming real bonds of solidarity with other working-class people. Each of us feels more atomized and isolated, as an individual without much power to impact the world, instead of feeling like one member of a proud community of working people who will stick up for one another so that we can all live a little better.</p>


    
    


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
