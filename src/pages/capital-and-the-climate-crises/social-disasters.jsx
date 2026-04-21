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
    l => l.path === "/capital-and-the-climate-crises/social-disasters"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function SocialDisasters() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Social Disasters</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
<h2>Social Disasters</h2>

<p>Thinking about the climate crisis forces us to think in a way that many of us don&apos;t do very often. We have been conditioned by the capitalist world we live in to think of ourselves as individuals and to almost pathologically prioritize our individual needs, tastes, values, and so on. On the surface, there doesn&apos;t seem to be anything wrong with this&mdash;after all, we <em>are</em> each of us unique people with our own experiences and thoughts. </p>

<p>But viewing ourselves only as individuals often means forgetting the fact that we are members of a society. If you follow any team sports, you will know that the best teams have great individual players, but they excel because they learn how to work together as a team and prioritize what is best for the team instead of themselves. </p>

<p>At this point in the course, I want to open your mind to the idea of thinking about the social&mdash;maybe even prioritizing the social&mdash;to see if it helps us better understand the situation we are in and the ways we could improve it. </p>

<p>To illustrate the difference, I want to draw from a hypothetical scenario dramatized in the HBO adaptation of <cite><a href="https://www.youtube.com/watch?v=uLtkt8BonwM">The Last of Us</a></cite>. I&apos;m sure many of you have seen it, or played the game it was based on, but even if you haven&apos;t, the scenario is still quite simple. The series imagines a future where a fungal infection turns people into violent zombies, and most of humanity succumbs to this infection. A few survivors try to hold out, but it&apos;s not a good situation. </p>

<p>At a pivotal point in the show, the main characters are faced with a choice: one of them is immune to the infection and could hold the key to curing it for everyone, but she would likely die from the procedure. She is willing to sacrifice herself for the greater safety of others. The man who has been travelling with her, however, refuses to let her undergo the procedure, prioritizing her life over the lives of the many who might be saved later. </p>

<p>I know there are more details that contextualize these characters&apos; decisions in the actual show, but that&apos;s not what matters for us; what I want to draw from this story is the idea of prioritizing the individual over the social. The idea that one life&mdash;my life or the life of someone that I care about&mdash;is more important than other lives, even if there are more of them. </p>

<p>This is obviously a difficult philosophical problem, but it is a profoundly important one when it comes to how we organize society. And how we answer that problem has enormous impacts on all of us. </p>

<h3>The Social and the Individual</h3>

<p>Is my individual right to buy cheap clothing more important than other peoples&apos; right to be paid fairly for their work? Is my individual right to listen to loud music in a park more important than other peoples&apos; right to enjoy the park without hearing my loud music? Is my individual right to ignore public safety rules (like wearing a mask when I am sick or washing my hands while I cook in a restaurant) more important than other peoples&apos; right to be safe from disease? </p>

<p>Each question will have its own variables to consider, and some have higher stakes than others. I used the public safety example quite consciously because, clearly, we have just lived through that very problem. What we found in our society during a pandemic was that most people prioritize their individual rights over public safety, and our governments quickly followed that path. The consequence is that tens of millions of people got sick, millions died, and millions more live with permanent illness today. </p>

<p>It is interesting to note that not every society chose that path. A country like the United States&mdash;which prioritizes individual rights&mdash;saw more than <a href="https://www.worldometers.info/coronavirus/country/us/">a million people die and more than a hundred million get sick</a>. By contrast, China&mdash;which has a deeper history of prioritizing social rights over the individual&mdash;had just over five thousand deaths. The difference is staggering, and this doesn&apos;t even account for the fact that the US figures are an <a href="https://www.bu.edu/sph/news/articles/2023/covid-19-deaths-in-the-us-continue-to-be-undercounted-research-shows-despite-claims-of-overcounts/">estimated 36% too low</a> because full reporting on COVID was curtailed in 2021. (Such claims have also been made about China, with much less evidence, but even if we account for the higher estimates in China, as I have in the chart below, it isn&apos;t even remotely close.) </p>


       <figure>
        <img
          src="/src/assets/modules/module10/image8.png"
          style={{ width: "50%", height: "auto" }}
        />

      </figure>

<p>These are all capitalist countries, but as you can see, the hyper-individualistic culture of the United States produced an incredibly high mortality rate from COVID. All that individual freedom did not prevent more than a million individuals from dying of a deadly pathogen. </p>

<p>Meanwhile, the contrast to China is stark; its actual reported deaths are so low that they barely even register on the chart, and even the likely-overestimates reported by <a href="https://time.com/6247534/china-covid-death-toll-underreporting/"><cite>Time</cite> Magazine</a> are still a drop in the bucket compared to many other countries. Others landed somewhere in between (both Canada and the UK underreporting by about 20-30% according to the <a href="https://www.ctvnews.ca/health/coronavirus/canada-s-real-death-toll-from-covid-19-may-far-exceed-official-tally-report-1.5489595">Moriarty Lab</a> in Toronto and the <a href="https://www.theguardian.com/world/2021/jan/22/uk-official-covid-death-toll-undercounted-fatalities"><cite>Guardian</cite></a> in the UK). All of these figures are from early 2023, but it is worth remembering that they continue to grow as the <a href="https://www.wsj.com/articles/why-the-u-s-covid-19-death-toll-is-still-rising-93b2b12a">pandemic continues</a>. </p>



       <figure>
        <img
          src="/src/assets/modules/module10/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>You should remember Margaret Thatcher from our history of capitalism lessons. She was Prime Minister of Britain in the 1980s and was a key figure in the neoliberal destruction of the Keynesian welfare state, crushing the miner&apos;s strike, slashing the health care system and reducing taxes for the rich. Her philosophy was very clear when she said &ldquo;there is no such thing&rdquo; as society, only individuals. This may seem superficially true because, yes, society is made up of individuals. But what she means is that we should <em>prioritize</em> particular individual rights over social rights&mdash;that one person&apos;s freedom to do whatever they want is more important than many people&apos;s concerns about the harm it could cause. This emphasis on individual rights usually masks a certain hypocrisy; Thatcher wanted to protect business owners&apos; individual right to treat their workers however they want, but she did not protect striking worker&apos;s individual rights to go on strike, disrupt production, and so on. The emphasis on the individual almost always means protecting powerful individuals from the larger number of less-powerful people.
    <br/><span>Adapted from <a href="https://commons.wikimedia.org/wiki/File:Margaret_Thatcher_(1983).jpg">Rob Bogaerts</a>, CC0, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>So, the stakes of this debate between individual and social rights can be very high indeed. Protecting the individual &lsquo;right&rsquo; to not wear a mask might seem noble, but it means <em>not</em> protecting our social right to have physical spaces safe from Covid infection. Remember, when we are talking about &lsquo;the social&rsquo; we still mean people! Every person who died in the US or stayed alive in China was an individual. </p>

<p>At question here is whether individual rights are more important than the greater good. An obvious parallel question would be to ask whether car drivers should have the individual right to go whatever speed they want, or whether their rights should be curtailed for the greater safety of other individuals who also use the streets. </p>

<p>Here&apos;s an interesting concrete example of what I am describing. In a small town in Colorado, there is a little creek where families take their dogs and kids play in the water. The beloved spot was part of public life for decades, especially since this is a very dry region and water areas are very important. But this creek became the centre of a very public fight in 2022 when a woman from Denver <a href="https://www.buzzfeednews.com/article/stephaniemcneal/bear-creek-dispute-tiktok-controversy">purchased the property</a> adjacent to the creek. She claimed that the creek was part of her property and tried to block people from using it. The community claimed that it belonged to everyone and she had no right to block it off. So, what&apos;s our priority here, the individual rights of the property owner or the social rights of the community? </p>

<p>In a capitalist legal system, the property owner has all the power. Capitalism was built on the idea that owning the land gives you absolute control over it; think back to our discussion about European conquest of North America, and their insistence on creating a system of private ownership of land to replace the Indigenous systems of shared land use. They were building a system that gave the individual landowner all the rights. But is it <em>right</em> for individual landowners to have such power? Should an entire community in Colorado be cut off from accessing a popular natural site, simply because someone with enough money to buy the property wants exclusive use of it? </p>

<p>So, what seems a little abstract and philosophical, at first, actually has very real and immediate consequences. Thinking about the world in terms of competing social or individual logic will help you dig deeper into the problems we are addressing in this lesson. Because climate and environmental crises are clearly social problems&mdash;they affect many people&mdash;and the individualistic approach may well be making the whole situation worse. It also might be obscuring or masking the real causes of the problems.  </p>


 

    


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