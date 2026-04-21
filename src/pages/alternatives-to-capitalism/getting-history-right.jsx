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
    l => l.path === "/alternatives-to-capitalism/getting-history-right"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function GettingHistoryRight() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Getting History Right</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

<h2>Getting History Right</h2>

  <p>History is a complicated field. Maybe it should be simple; historians tell us what happened and we discuss it. Simple, easy! And yet, it never works that way. People argue about what happened in the past and what it means for the present and future. And those arguments are difficult because none of us were there for most of human history. We experience, with our own senses, only a tiny fraction of what happens in the world. </p>
  
  <p>So, we rely on people trained to study what really happened and find the patterns so that we can understand it. It seems easy enough when the stakes aren&apos;t very high. &ldquo;How much grain was grown in 1954?&rdquo; It should be an easy task to find the approximate amount of grain and then tell people &ldquo;it was x amount of grain. &rdquo; Right? </p>
  
  <p>But what if the stakes are higher? What if the history we share will have a direct impact on what people think in the present? That&apos;s where it becomes more complicated. And I&apos;m talking about this because, unfortunately, our ability to properly assess socialism and capitalism is made so much more difficult by the deluge of distortion about the history of those systems. </p>
  
  <p>Let&apos;s get right to the heart of it. I&apos;m sure that in the back of your mind as this lesson has gone on, you&apos;ve thought about things you have heard about socialism and communism. You have probably been told that &ldquo;communism killed millions of people.&rdquo; Depending on your source, it might have been billions of people. In fact, there is probably someone out there who has claimed it was trillions of people! </p>
  
  <p>Without any background in history, you wouldn&apos;t have any reason to disbelieve that, so you may have gone your whole life thinking that communism was an ideology bent on killing people. It might have seemed strange to you that an economic system based on all people sharing wealth instead of a few people hoarding it would inevitably lead to mass murder. Sharing wealth is not an inherently violent idea&mdash;quite the opposite&mdash;so why would there be all this bloodshed? </p>
  


        <figure>
        <img
          src="/src/assets/modules/module11/image15.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>Anti-communist propaganda has a long history, especially in North America, where hysteria about the prospect of communist revolution was as high as anywhere. Propaganda is usually designed to stoke an emotional reaction&mdash;in this case, fear&mdash;and it usually tells us more about the person or society crafting the propaganda than it tells us about the subject. American anti-communist propaganda, and the arrests, persecution and purges of people from public life in North America for &ldquo;suspicion of communism&rdquo; show us how terrified the ruling class was at the prospect of people being interested in changing our economic system.
           <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Is_this_tomorrow.jpg">Catechetical Guild</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>And, well, you would have been right to follow that hunch. To put it bluntly, the claim that &ldquo;communism kills people&rdquo; is a ludicrous distortion. It is about as meaningful as saying the sun kills people. Yes, the sun plays a role in people dying sometimes. People get sunstroke, or skin cancer, or they die of heat exhaustion. But the sun also provides warmth from the cold and much of the energy that fuels life on this planet. The idea that the sun is a simply a &ldquo;killer&rdquo; and nothing else would be pretty silly. The sun is, in fact, capable of being many things, and what matters is how we relate to it. </p>
  
  <p>The same is true of socialism or communism. People have certainly died under socialist economic systems, just as they die under capitalist economic systems, but that fact in isolation is pretty meaningless. To really develop our understanding of these systems, we need to know how and why people live or die, what their lives look like, what they feel and believe about their societies, what actions are taken, what outcomes are intended, what outcomes happen by accident, and so on. </p>
  
  <p>So, as serious people trying to wrap our head around history and economics, the best approach is usually to start by establishing as many of the verifiable facts as possible, and then to draw conclusions from them. </p>
  
  <h3>Numbers and Facts</h3>
  
  <p>Yes, of course, people have died under socialist systems. Socialism has faced many different types of crises; there have been famines, there have been natural and human disasters, there have been wars, there have even been politically-motivated killings. To deny these facts would be foolish. </p>
  
  <p>But it would be equally foolish to imagine that the same isn&apos;t true&mdash;and actually far worse&mdash;under capitalism. If someone tried to seriously quantify the number of people who died as a direct result of capitalism, the number would be too overwhelming to even imagine. </p>
  
  <p>How many miners were worked to death in the first capitalist system, in early industrial Britain? How would we account for the millions of people killed in wars like the First World War (1914 &ndash; 1918) that were fought for the profits of the rich capitalist European empires? Or the incredible degree of murder that the capitalist powers doled out to the people who lived in their colonies? The capitalist Belgians killed <a href="https://www.thecollector.com/congolese-genocide-colonized-congo/">more than 10 million people</a> in the Congo in only a few decades at the start of the 1900s, and that is just one of dozens of African colonies that lived under capitalist colonial rule. </p>
  
  <p>What of the millions of people who have died of hunger and malnourishment in a capitalist world where they cannot afford food? In one famine alone in British-controlled capitalist India in the 1870s, some 8 million people died. This was only one of <a href="https://yourstory.com/2014/08/bengal-famine-genocide">several famines in that country</a> that could have been prevented if British authorities had allowed the movement of food to places where people were dying. But the British Empire enforced a capitalist market in food, so millions of people died, and grain was shipped to England where it would fetch a higher price. Britain did the same thing in Ireland in what gets called &lsquo; <a href="https://pdxscholar.library.pdx.edu/cgi/viewcontent.cgi?article=1236&context=younghistorians">the potato famine</a>.&rsquo; There were similar capitalist famines around the same time in Brazil, Egypt, and China. </p>
  


        <figure>
        <img
          src="/src/assets/modules/module11/image16.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>Even at the time, many people in England understood that the famine was partly caused by its own policies. The man who drew this cartoon was born in Ireland and perhaps this added to his sense of the injustice. The caption reads: &ldquo;She gave them some broth without any bread, then whipp&apos;d them all round and sent them to bed,&rdquo; referring to English policies that punished Irish people for their own poverty.
          <br/><span ><a href="https://commons.wikimedia.org/wiki/File:John_Leech%27s_cartoon_%27Justice_to_Ireland%27.jpg">John Leech (1817 – 1864)</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>We are only scratching the surface here. To tally up the capitalist death toll would be nearly impossible. All the cancers and birth defects from toxins in our environment. All the people <a href="https://www.npr.org/sections/health-shots/2023/04/27/1172320844/when-a-prison-sentence-becomes-a-death-sentence#:~:text=At%20least%206%2C182%20people%20died,Law%20Behind%20Bars%20Data%20Project.">who die in prison</a> after committing petty crimes because they are poor. All those who die even to this day in the United States because they cannot afford health insurance or expensive medicines. In fact, we could reasonably ask how many of the now millions of COVID deaths could be attributed to capitalist policies like expensive health care, forcing people to work while sick, or eliminating public safety measures? </p>
  
  <p>So, if we are truly committed to being logical, we really cannot dismiss socialism or communism on the basis of people having died, because infinitely more people have died under capitalist logic. </p>
  
  <p>But this isn&apos;t to deny that things have gone wrong in some of the efforts to build socialism. The Soviet Union experienced a terrible famine in the 1930s, and while this was partly due to weather conditions, it was also a direct result of Soviet policies of redirecting grain from the countryside to feed workers in the rapidly industrializing cities. So, this is an example where communism really did lead to people dying&mdash;several million people in mostly rural areas of Russia, Ukraine, and Kazakhstan. </p>
  
  <p>This catastrophe was compounded by a political crisis in the leadership of the Soviet Union wherein Josef Stalin became paranoid that people were trying to bring down the revolution from within and restore capitalism. Such people did exist, typically from the richest sections of the old society, but Stalin greatly exaggerated this problem, and removed hundreds of thousands of people from their positions to be <a href="https://www.jstor.org/stable/2166597">sent to labour camps</a>. Most of those people were not planning to betray the revolution at all, and their removal only undermined the socialist project that was being built, since many of those people had crucial skills and held important positions in building the architecture of a socialist state. </p>
  
  <p>So, there you have it&mdash;a clear example of a situation where socialism went wrong and undermined itself. And there are others. Dramatic cases like the Khmer Rouge in Cambodia who possessed a messianic and massively distorted version of communist ideology which led to unnecessary violence. In fact, the Khmer Rouge was, in the end, stopped by the much more legitimate and reasonable <a href="https://timesofindia.indiatimes.com/blogs/ChanakyaCode/vietnams-role-in-cambodia-1978-1989-elimination-of-khmer-rouge/">communist party in Vietnam</a>. So, in this case, it was communists who recognized a problem happening in a different communist organization and intervened. </p>
  
  <p>There are also plenty of decisions that socialists have made over the past century that we would look back on as mistakes or misjudgments, even if they didn&rsquo;t have the catastrophic impact of some of these other examples. I&apos;ve said many positive things about Cuba in this lesson, but queer people in Cuba would be quick to remind us that until the 1980s, it was very difficult for the <a href="https://coha.org/from-persecution-to-acceptance-history-of-lgbt-in-cuba/">LGBTQ community there</a>. Of course, that is also true of the capitalist world at that time, but that isn&apos;t really the point: anyone truly trying to find a more just society should take all examples of injustice seriously. </p>
  
  <p>That being said, many of the situations where we are told that communism is evil or that it &ldquo;killed people&rdquo; actually look very different under careful scrutiny. For instance&mdash;sticking with Cuba for a moment&mdash;many people in that country died in the 1990s because they were unable to access life-saving medicines. But it is patently incorrect to blame Cuba&apos;s communist government for this because the reality was that Cuban doctors were blocked from accessing those medicines <em>by the United States</em>, which held patents on several medicines and <a href="https://www.latimes.com/archives/la-xpm-1997-03-03-mn-34339-story.html">refused to sell</a> them to Cuba. (This is why Cuba invested so heavily in developing its own biotech industry, as per our above discussion of its own COVID vaccine.) </p>
  
  <p>Still, the trade embargo the US places on Cuba has caused enormous difficulty for Cubans&mdash;to the point where some even call it an <a href="https://www.reuters.com/world/americas/mexican-president-calls-us-embargo-cuba-genocidal-policy-2022-05-17/">act of genocide</a>&mdash;and in this context it does not make sense to say that communism was the cause of people dying. In fact, since the embargo is placed by a capitalist government trying to force Cuba to accept capitalism, you could make a pretty strong case that capitalism is more at fault here than communism. </p>
  
  <p>So, as you can see, trying to assess a &lsquo;body count&rsquo; to an ideology is a messy process and doesn&apos;t make for very good social science. Instead, it is better to assess the ideas of socialism and communism on their own merits, and see whether there are things we appreciate or dislike about it. From there you can look closer at some of the real-world attempts to build these alternative systems and try to figure out where they went right and wrong. Figuring this out might prove to be very important for the future of humanity! </p>
  
  

    

    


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