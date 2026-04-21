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
    l => l.path === "/the-globalization-of-capital/the-enclosures"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheEnclosures() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Enclosures</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>The Enclosures</h2>

	<p>If you think back to Module 4, we discussed the original process by which English peasants (small independent farmers, also called <em>campesinos</em> or <em>kisaans</em>) lost their land to the newly emerging capitalist class. This process is usually called the &ldquo; <a href="https://www.thelandmagazine.org.uk/articles/short-history-enclosure-britain">enclosures</a>&rdquo; because as these wealthy merchants claimed private ownership over peasant land, they put fences around it, enclosing it for their own use. Before this time, English land had been used with more fluidity&mdash;there were vast shared areas for grazing animals, forests used by everyone to hunt and fish and gather resources, and often cooperation and collective caretaking of the land in general.</p>
	
	<p>Now, the new capitalists put up fences and enclosed &apos;their&apos; private property&mdash;an idea that was considered absurd at the time. Remember that in feudal Europe (as in most feudal societies around the world) the land was considered to belong to everyone as a gift of their god. Peasants were not happy about having their lands claimed by these rich men, and they were frustrated by the lack of action taken by the Crown, which was supposed to be there to protect god&apos;s land.</p>
	
	<p>As you may recall, the English aristocracy was too busy squabbling amongst itself over who was the true king or queen to deal with this problem. The peasants were on their own, against a growing class of wealthy merchants which was stealing their lands with weapons and armour. The process is described in great detail in <a href="https://www.thelandmagazine.org.uk/articles/short-history-enclosure-britain">this excellent article on enclosure</a>, which also talks about the part we skipped in Module 4: the peasant rebellions.</p>
	
	<p>Yes, in Module 4 we were so fixated on what the capitalists were up to that we sort of skipped past the peasants&apos; experience. But let&apos;s settle in with them now for a moment. Suppose you&apos;re a farmer, you live in a small community with other people who have been there for generations, and you all work the land together. You pay your taxes every year (a certain amount of your harvest) to whichever member of the aristocracy is in charge these days. It doesn&apos;t really matter to you. The taxes are annoying, but you pay them so that the nobles will protect your lands if raiders try to attack.</p>
	

  <figure>
        <img
          src="/src/assets/modules/module9/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
		<figcaption> This section is about the historical situation of English peasants, but I mentioned that the Punjabi term is 
      <em>kisaans</em> because in 2020 we witnessed an <a href="https://springmag.ca/farmer-resistance-against-capitalism-in-india">incredible uprising</a> of 
      <em>kisaans</em> in Punjab and Haryana against the Modi government in India. It was one of the largest strikes in human history, mobilizing millions of people, and the issues at the heart of it were precisely the ones I am describing in this module. Most people in these provinces have been able to resist the full adoption of capitalis&mdash;they continue to work the land and sustain themselves from it. But the laws that Modi was preparing would have eroded the basis for <em>kisaan</em> life in Punjab and made it easier for large capitalist agriculture companies to take away their land, which is why you saw so many <a href="https://c.files.bbci.co.uk/28AF/production/_104551401_gettyimages-1066332712.jpg">communist party flags</a> at the rallies. We&apos;ll come back to that aspect of it later, but as you read this module, remember that even these historical dynamics are still very much part of the present!
      <br/><span>Photo by <a href="https://pt.m.wikipedia.org/wiki/Ficheiro:Farmers%27_Protest_at_Singhu_Border_9_January_2021_-_3.jpg">Ajay Pal Singh</a>, published under a CC-BY-SA 4.0 license, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
	
	
	<p>Otherwise, life goes on, you work hard, you eat the food you grow, and so on. But then these capitalists start seizing the land, bit by bit, putting up their fences. You get pushed from one place to another to another. As they claim more and more land, there is less and less room for you and the other peasants who&apos;ve been kicked out. There&apos;s no help coming from the nobles you paid taxes to&mdash;in fact, some of them have become capitalists themselves&mdash;and without access to the land you do not have food to feed your family.</p>
	
	<p>Now you face a choice. The capitalists want you to come back and work on &ldquo;their&rdquo; land for a wage. It is insulting&mdash;this land shouldn&apos;t &rdquo;belong&rdquo; to them, and if you grow the food it should be yours to use as you wish. But they are armed and dangerous, and your family is starving. Once you accept wage labour for the capitalist, you are stuck. Your family&apos;s survival depends on the goodwill of the capitalist. You had better be nice and work hard to make the capitalist rich, otherwise you will be fired and your family won&apos;t eat.</p>
	
	<p>That is one option. I&apos;m sure you can see the pros and cons of that choice. Yes, you might be able to stay alive and feed your family, but now you are dependent on the rich man with a sword. Your children will be dependent on another such rich man, and their children will be too. Your family will need to perpetually bend the knee before these rich &ldquo;owners&rdquo; of the land to secure their survival.</p> 
	
	<p>There is something that can feel shameful and undignified about this way of life. Generations later, many of us still feel this shame, which is why we try so hard to get out from under the boots of capital. Many of you, reading this right now, are in college programs that you hope will give you the opportunity to do that! Over many years of teaching this course, I have met so many students who say they want to run their own business, be their own boss, set their own schedule, and make their own contribution to this world. There is dignity and pride in the idea that you don&apos;t have to beg someone else to let you work for them.</p>
	
	<p>Many of those original English peasants (and people all over the world, as you&apos;ll see in a moment) felt the same way. Rather than submit themselves to the domination of the people who had just stolen their lands, they organized rebellions against the new system.</p> 
	
	<p>These rebellions took many different forms. Some people&mdash;who called themselves <a href="https://libcom.org/article/who-were-luddites">Luddites</a>&mdash;smashed the early forms of agricultural and industrial machinery that the capitalists made their workers use.</p>
	
	<p>Others became bandits and thieves, organizing together to steal from the rich whatever they needed and share it up among themselves. You probably know some version of the story of Robin Hood; this was the most famous and popular tale among dispossessed peasants of the English countryside because it represented their rebellion against the new capitalist class. Robin Hood and his crew stole from the rich and defied the local sheriff in order to redistribute wealth back to the normal folk who were hiding in the forest, trying to survive.</p> 
	
	<p>Still others formed militant brigades, even trying to get their hands on rudimentary weaponry wherever possible, in an effort to overthrow this new system before it could get established. These were some of the first anti-capitalist rebels, and they fought hard to protect their independence from capital. Groups like the <a href="https://libcom.org/article/1642-1652-diggers-and-levellers">Diggers and the Levellers</a> reclaimed pieces of land for common people to cultivate, and events like <a href="https://en.wikipedia.org/wiki/Kett%27s_Rebellion">Kett&apos;s Rebellion</a> or the Midland Revolt featured full armed rebellions against the English state.</p> 
	

  <figure>
        <img
          src="/src/assets/modules/module9/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
		<figcaption>In 1776, Adam Smith wrote, “Landlords&apos; right has its origin in robbery. The landlords, like all other men, love to reap where they never sowed, and demand a rent even for the natural produce of the earth.” Later in the course we will talk a little bit about the field of economics itself and we will come back to Adam Smith. In some ways he was one of the very first economists of the capitalist system, and he believed it was going to be a good system. But unlike many modern economists, Smith wasn&apos;t just a grifter peddling empty myths and platitudes. He was making a serious effort to scientifically study this emerging system, and he was doing so when its final form hadn&apos;t even come into being yet. So, although he had high hopes for capitalism, he was honest about the harm it would inflict, and the parasitical behaviours of many people within the system. In fact, Karl Marx, another famous scholar of capitalism, drew heavily from Adam Smith&apos;s work. And to read the quote above about landlords, you can see why! Marx was writing a century later so he had the benefit of a lot more evidence to work with and, in the end, he came to different conclusions from Smith. But they agreed on a lot of the basic workings of the system&mdash;and the behaviour and origin of landlords&mdash;and they reflect an era when analysis of capitalism was treated as a serious and consequential pursuit. Most economists today, unfortunately, lack the rigor and seriousness of these early scholars.
      <br/><span>Courtesy of Tyler Shipley.</span>
          
        </figcaption>
      </figure>
	
	
	<p>Remember: after 1688, when the capitalists defeated the crown in war, the English government was controlled by the capitalists. From that point forward, all of the laws that were enforced would maintain the new capitalist system. Which is why, in Robin Hood&apos;s story, the chief villain was the Sheriff of Nottingham.</p>
	
	<p>All human societies have mechanisms in place to maintain a kind of normal functioning. These mechanisms can be very open and flexible&mdash;like social codes that all people understand and follow&mdash;or they might be more restrictive&mdash;like religious systems that use fear of gods to inhibit unwanted behaviours. Capitalism has the police.</p>
	
	<p>That claim might sound dramatic, but it is a historical reality that even Adam Smith, one of the early theorists of capitalism, understood. Smith wrote:</p>
	
	<blockquote>Civil government, so far as it is instituted for the security of property, is in reality instituted for the defense of the rich against the poor, or of those who have some property against those who have none at all.</blockquote>
	
	<p>We will return to this quote a few more times in the course because it is incredibly prescient. Smith was writing in 1776, right at the very beginning of capitalism, but already he recognized something important. Capitalism was going to create vast inequality&mdash;rich and poor in a way never seen before. The poor would not be happy, and capitalism would not be able to rely on deep-rooted social codes of behaviour to keep people in line because it had torn people off the land and away from their communities. Those old social codes were broken. The world was being re-organized in a totally different way.</p> 
	
	<p>Nor could capitalism count on religions to maintain the new system, because capitalism was breaking the power of the church too. The church had been a central part of the feudal ruling class, but capitalism is a system that rewards wealth, not godliness. The church had told peasants that being humble and poor was good, and that their god&apos;s plan was for everyone to work the land except the nobles who had been chosen by that god to protect the land. But the nobles had failed, the land had fallen into the hands of the capitalists, and the peasants were dispossessed. The capitalists had not been chosen by any god, but here they were enriching themselves at the expense of others. It seemed to many peasants that their god had forsaken them.</p>
	
	<p>Without these older forms of social control available to them, the capitalists had to resort to a different option to hold the system in place: brute force. As Adam Smith noted, the poor were likely to be very unhappy about the new arrangement, and they had vastly greater numbers than the rich (which is part of why they would be so upset!) So, they were going to need a large, permanent, repressive force capable of stopping rebellions and terrorizing any who might join them.</p>
	
	<p>What they created was the basis of modern policing. As you will see, this control mechanism would become central to the operation of capitalism all over the world.</p>
	
	<p>The idea of a permanent, professionalized police force emerged gradually in the Sixteenth and Seventeenth centuries, and it had its roots in the emerging colonial capitalist system that needed to solve a simple problem: there were just too many poor <a href="https://www.newyorker.com/magazine/2020/07/20/the-invention-of-the-police">and enslaved</a> people who weren&apos;t happy about it.</p> 


  
      <figure>
        <img
          src="/src/assets/modules/module9/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
		<figcaption>By the early 1800s, full modern police systems were in place in England to manage the class conflict that had emerged, but they had antecedents in the police forces that empires like the British had imposed upon colonized people, like the one established in Ireland in the mid-1700s or the British/Canadian Northwest Mounted Police (NWMP). The latter is depicted in this painting by Charles Marion Russell, and the scene is of the police breaking up a Niitsitapi religious and economic ceremony. As you work through this lesson, take note of the role of policing in maintaining capitalism: from the NWMP to Honduran police arresting <em>campesinos</em> trying to work the land, to the G20 lockdown noted above, the police are the agents of governments&apos; internal violence whenever they need it, making them a crucial component of class struggle on behalf of the capitalist class.
    <br/><span><a href="https://commons.wikimedia.org/wiki/File:Single-Handed,_Charles_Marion_Russell_1912.jpg">Charles Marion Russell</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
	
	<p>The English capitalists responded with violence to each new peasant rebellion and even when they weren&apos;t dealing with full scale rebellions, the new capitalist order was creating other problems. Not everyone joined an armed rebellion, but many still tried to avoid wage labour. Rather than breaking their backs for someone else&apos;s profits, people tried to survive in the few parts of the country not yet privately owned, like the forests. When that didn&apos;t work, they would walk from town to town asking for charity. Charity was often granted because that was how the world used to be. But as more and more people were kicked off their land, it meant there were more and more beggars. And the capitalists wanted workers to exploit.</p>
	
	<p>So, the government passed the Poor Laws, which punished the act of begging for money with brutal beatings and floggings. When beatings didn&apos;t work, beggars would be executed. &ldquo;Sturdy vagabonds&rdquo; would be whipped until blood streamed from their bodies. For the second arrest they will be whipped again and half their ear sliced off. For a third offence they would be executed. This didn&apos;t satisfy the ruling classes, so in 1597 the law was made even crueler: a person would be flogged and branded in the ear for a first offence, and executed for a second. The &ldquo;offence&rdquo; here, remember, was asking for charity.</p>
	
	<p>The best way to understand this history is to view it as class struggle. A new capitalist class was emerging and trying to establish its wealth and power. For this to work, they had to claim the land and coerce people to come and work for them as wage labourers. Rebellions had to be crushed, charity had to be eliminated, and poverty needed to be a death sentence, so that people would have absolutely no choice but to submit to the new system.</p>
	
	<p>So, at the very genesis of capitalism in England, what we find is a system being violently imposed upon the majority by a powerful minority who would use the system to get rich and powerful. That&apos;s not how capitalism is usually framed, but England wasn&apos;t the exception; it was the model upon which much of the modern world was built.</p>
	
	


    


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