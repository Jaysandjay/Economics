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
    l => l.path === "/our-economic-future/human-nature"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function HumanNature() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Human Nature</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
 <h2>Human Nature</h2>

<p>Yes, we have all heard it, and I&apos;m sure it has crossed your own mind. It is one of the most powerful and demobilizing claims ever made about humanity: that we are all selfish by nature and cannot overcome this fatal flaw, thus, no attempt to build a better society will ever succeed. By extension, people who make this argument will say that capitalism is the best option for us, since it harnesses our natural selfishness and makes it productive.</p>

<p>This claim is one of the most basic justifications for capitalism, and it is repeated so often that we tend to just accept it as the truth. After all, if you look around, you certainly see evidence that it is true. People do act selfishly, all the time, in the capitalist society we live in.</p>

<p>But that does not prove anything about “human nature;” it only shows us how people act in a system that incentivizes and arguably necessitates selfish calculation. Yes, people are selfish in capitalism, but what choice do we have? The options are to be selfish or to suffer. We are in competition with one another for everything: for jobs, for housing, for resources, for wealth. Faced with those circumstances, most of us adopt a certain amount of selfishness, and we then assume that this behaviour is somehow inherent to the human condition.</p>

<p>But any scientist will tell you that this is a terribly incomplete sample size. If we are trying to ascertain what “human nature” looks like, then we need to try to get a fuller sampling of how humans have been at different times and in different places and circumstances. Then, we might be better equipped to find out what traits are consistent.</p>

<p>And that&apos;s why I have hope. Because the simple, obvious, observable fact is that humans have behaved in completely different&mdash;and unselfish&mdash;ways across most of our existence. Selfishness is certainly part of the range of possibilities within our nature, but it is only <em>one</em> possibility, and one that has appeared less often than its opposites.</p>



<figure>
        <img
          src="/src/assets/modules/module13/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption>This late nineteenth-century painting called <cite>Sharing Fish</cite> depicts a group of mostly-elderly women dividing up the day&apos;s catch of fish. Careful study of human history finds that for almost the entirety of our existence as a species, we have relied on various forms of sharing and redistribution of wealth to maintain healthy societies. Even when there have been wealthier classes that enjoyed luxury compared to the masses, the masses still typically shared amongst themselves. Capitalism has been one of the few times in human history when we have been taught to turn against one another.
  <br/><span> Photo by <a href="https://commons.wikimedia.org/wiki/File:ThomasCooperGotch_Sharing_Fish.jpg">Thomas Cooper Gotch</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>What we learn by studying other times and places is that people in different societies behave in totally different ways. Human nature, in fact, is entirely shaped by the structures of the society in which those humans live.</p> 

<p>So, yes, in capitalism, human nature tends to be selfish, because it is selfishness that gets rewarded. But in societies that were organized around cooperation and the sharing of wealth, the behaviours that were rewarded tended to be generosity, hard work, or selflessness. People were motivated not by their own ambition but by the greater good. This might sound ridiculous and fantastical to you, but had you lived in the Trobriand Islands in the 1800s, for instance, “human nature” would have appeared to be generous and communal.</p>

<p>I will return to the Trobriand Islands in a moment, but I want to just flag one thing here: given the range of possibilities that we can see by studying human societies across time, we fundamentally cannot claim to know what “human nature” is. No scientist or social scientist has been able to prove anything significant about “human nature,” except that it is totally changeable, and depends entirely on the society in which people live. So, whenever someone makes an argument based on “human nature” this should immediately arouse your suspicion, because whatever is coming next is probably wrong or unprovable.</p> 

<p>And this is of enormous significance to our study of capitalism and the crises of our time. If the claim that “humans are selfish” is not true, then it eliminates that basic justification for capitalism, and opens up the possibility&mdash;perhaps even the certainty&mdash;that when we establish a different political economic system, we will see a different kind of human nature.</p>

<p>Let me show you what I mean with a simple example before we look closer at the case study I gave you about the Trobriand Islands. I want to take you with me to two different bus stations and assess my reactions to each.</p> 


<figure>
        <img
          src="/src/assets/modules/module13/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
	<figcaption>This bus stop in Costa Rica seems pretty orderly. Sometimes people seem to instinctively gravitate to forming a line based on when we arrived. Maybe one person tries to skip ahead and everyone else gets mad and tells them to wait. But if multiple people start trying to cut the line, that sense of &lsquo;we are in a society&apos; can disappear and it can become every person for themselves.
    <br/><span><a href="https://commons.wikimedia.org/wiki/File:Bus_queue_in_San_Jos%C3%A9._Costa_Rica.jpg">O&#039;Dea</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>Now I imagine myself to be a reasonable, mild-mannered, considerate person. But on my trip to work, whenever I would get to the bus stops at Kipling Station&mdash;where there was no lineup, just a crush of people all pushing towards the doors at the same time&mdash;something would change in me! I would become an animal! A beast who would push and shove my way into a seat on the bus because everyone else was doing it and, if I didn&apos;t push and shove, I would be punished by either not getting on the bus or being stuck standing up the whole ride. I&apos;m either late for class or sweaty and uncomfortable when I arrive. So, elbows up!</p>

<p>On the other hand, when I used to wait for the bus at Downsview Station to get to York University (before the subway was extended) there was a lineup&mdash;a simple, organized process that was fair for everyone and made sense. So, I just lined up like everyone else, and I trusted that we will all just board when our turn came. No savagery, no pushing and shoving, just a lineup. My blood pressure remained normal and whether I ended up sitting or standing on the bus, I felt like it was a fair and reasonable process.</p> 

<p>What you see in this little example is that my behaviour&mdash;indeed my whole mindset&mdash;was totally shaped by the social structure that surrounded me. Even within capitalism, a small shift like an organized bus lineup or a chaotic push for the bus was enough to bring out completely different versions of me. My own &lsquo;human nature&rsquo; apparently contains a wide range of possibility.</p> 

<p>This is what happens, in a much deeper and more profound way, under capitalism, feudalism, or any other economic system. So now, I want to briefly talk about what Bronislaw Malinowski found when he travelled to the Trobriand Islands to study the economic system there in the early 1900s.</p>

      

    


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
