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
    l => l.path === "/adventures-in-capitalism/the-value-of-our-labour"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheValueOfOurLabour() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Value of our Labour</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>The Value of Our Labour</h2>
<p>So, as we wrap up this Module, I hope you can see why I didn&apos;t teach this course from the neoclassical perspective. Maybe if I had been born into inherited wealth and was gifted a piece of my father&apos;s fortune when I was 16 to start my first pharmaceutical company, I would like the way neoclassical economics seems to justify the luxurious life I would be leading. </p>
<p>But my parents grew up poor, and as someone who comes from the working class, I just wasn&apos;t prepared to subject you to a lot of junky theory that falls apart in the face of real economic evidence. Knowing that most of you probably have similar situations, I wouldn&apos;t want to insult you in that way. </p>


    
    <figure>
        <img
          src="/src/assets/modules/module12/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
          
        </figcaption>
      </figure>

<p>With that in mind, let&apos;s look back at that image I gave you earlier: the idyllic picture of capitalism that neoclassical economics dreams up. I asked you before if you could point to the flaws in each point. There are many, but let&apos;s highlight the most obvious ones. </p>
<p>&ldquo;Profit-seeking producer will make more&rdquo;&mdash;well, yes, that is a half-truth. There is an enormous amount of stuff produced by capitalism, way more than people can possibly use, which is why we have literal islands of trash floating in the ocean and an ecosystem on the brink of collapse. But it is also the case that we don&apos;t have enough of the things people need most, things like affordable housing, health care and public transit. So, more stuff we don&apos;t need, but not enough of what we do need. Not ideal. </p>
<p>&ldquo;Needs of society automatically met&rdquo;&mdash;I think this lesson has adequately addressed this! </p>
<p>&ldquo;Government does not get involved&rdquo;&mdash;if you think back to some of the lessons near the middle of this course we addressed the problems that arise when governments don&apos;t get involved. No regulations on capitalism leads the system repeatedly into crisis, since capitalists exploit workers to the point where they can&apos;t afford to buy their products. Lack of regulation is also why workers die on the job, why consumers get scammed by misleading or dangerous products, and why companies poison the planet we all depend on. We also know from Module 9 that governments do get very involved in capitalism when it comes to curbing workers&apos; resistance and crushing popular movements against capitalism. </p>
<p>&ldquo;Competition keeps quality high&rdquo;&mdash;does anyone in the 2020s believe that the quality of our products is high?! We eat junky food full of hormones, we wear <a href="https://time.com/6247732/shein-climate-change-labor-fashion/">fast fashion produced by Shein</a>, we drive cars designed to break down quickly, our phones and computers have a <a href="https://www.dailymail.co.uk/sciencetech/article-10922607/Does-Apple-NEED-slow-old-iPhones-Tech-experts-claim-throttling-does-preserve-battery-life.html">shorter and shorter lifespan</a>, even the production of our films and pop culture is getting objectively worse. Companies compete over profits, yes, but usually by improving the ways they exploit labour, not by improving our products. </p>
<p>&ldquo;Competition keeps prices low&rdquo;&mdash;this is an especially funny one as we all navigate the inflation of the early 2020s and the regularly rising cost of living across capitalist society. But let&apos;s call it a half-truth, because it is true that in capitalism some prices do come down. Clothing from Shein is very cheap; but that&apos;s because it is made using very poor-quality materials by people paid almost nothing to make it. To the extent that some prices come down, it is usually a trade-off for production processes that heinously exploit people and the environment. And, at the same time, while you can get a plastic watch for 50 cents, you still pay more than half your income just to get a roof over your head. </p>
<p>So, the &ldquo;competition and self-interest&rdquo; that guide the capitalist market do, indeed, shape our lives considerably. But not in the ways neoclassical economists suggest. </p>
<p>And honestly, we only scratched the surface of the neoclassicals&apos; shaky theory. We could have talked about the bizarre way that capitalism chooses to value different forms of labour; nurses go to work every day and save people&apos;s lives, but they earn less than Instagram influencers or professional athletes who throw a ball really well? </p>
<p>Don&apos;t get me wrong, I love sports and we all know why they get paid so much; pro sports generates so much profit for the owners, that they can afford to spend a lot on a handful of workers whose labour is totally unique. There was only one Kyle Lowry, so the head of Rogers Corp, who made billions of dollars from having him wear a Raptors jersey, didn&apos;t mind paying him a hefty wage, knowing he was still exploiting Kyle&apos;s labour for millions more than he was being paid. By contrast, nurses don&apos;t create exorbitant profits for the owners of their labour, and the labour they do isn&apos;t unique; many people, with the right training, can do it. </p>
<p>Thus, by the magical logic of capitalism, a snapshot of the relative annual incomes in that exciting Raptors 2018-19 season in Toronto would look like: </p>
  
 

    <figure>
        <img
          src="/src/assets/modules/module12/image19.png"
          style={{ width: "50%", height: "auto" }}
        />
      <figcaption><span>Courtesy Humber College</span>
          
        </figcaption>
      </figure>
 


      <figure>
        <img
          src="/src/assets/modules/module12/image20.png"
          style={{ width: "30%", height: "auto" }}
        />
      <figcaption>Kyle will always be a Raptor to me, and nothing I&apos;m saying here is meant to devalue the entertainment and joy he provided for Raptors fans. But if you had to explain to an advanced alien species that we&apos;ve set up an economic system where the most popular entertainers earn massively larger amounts of our collective wealth than the people who perform essential and necessary work for us all, don&apos;t you think that would sound strange?
        <br/><span><a href="https://commons.wikimedia.org/wiki/File:Kyle_Lowry_(26715268738).jpg">Keith Allison from Hanover, MD, USA</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>Again, at this point in the course, it shouldn&apos;t be any mystery why capitalism shakes out like this. The question we need to be asking, at this point, is <em>why</em> do we maintain a system that is so irrational? The person contributing the least to our society on that list is the person being paid the most, by sitting in his office &lsquo;owning&rsquo; the labour of Kyle Lowry. And while I love Kyle Lowry and that&apos;s why I chose him for this example, draining 3s is not five hundred times more valuable to me than a nurse making sure the right medications are in the bag when I&apos;ve got an IV drip after a car accident. </p>
<p>The criteria capitalism uses to determine our &lsquo;value&rsquo; are fundamentally flawed. Even the neoclassicals recognize this, which is why they have to create little loopholes and exceptions to their own rules, as you saw in this lesson. But we do not have to be constrained by the way capitalism devalues us. </p>
<p>What if we chose to evaluate labour differently? What if we said that all labour is equally valuable? What if any person making a contribution to society deserves to benefit from that society and from others&apos; contributions&mdash;Not just Kyle Lowry and a nurse but every working person around the world who is willing to make some contribution, based on whatever skills, capacities, and interests they have? Maybe <a href="https://en.wikipedia.org/wiki/Edward_S._Rogers_III">Ted Rogers III</a> would be willing to do some real work, in which case he could enjoy the same benefits as everyone else!  </p>
<p>It&apos;s just an idea, drawing from what we discussed in Module 11. But I raise it to remind you that as much as capitalism may seem like a straightjacket, it is actually quite fragile. I&apos;m sure you know the story of the emperor wearing no clothes; out of fear of his power, everyone pretends he is wearing beautiful new robes until finally someone points out the obvious fact that the emperor is naked. In that moment, the crowd realizes they do not need to maintain the emperor&apos;s delusion; they can be honest, admit that he is not wearing any clothes, and get on with finding a better emperor.  </p>
<p>The wealthy few who benefit from capitalism know that the emperor is naked, so they have their neoclassical economists out there describing the emperor&apos;s beautiful flowing green robes. But all you really need to do is live in this world to see that it doesn&apos;t add up. </p>
<p>Next week, we will wrap up the course by considering what conclusions we might draw from everything we have learned here. Where is this world going? What kind of world do we want to live in? What can we do to have an impact of all of this? </p>



    

    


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
