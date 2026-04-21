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
    l => l.path === "/alternatives-to-capitalism/left-and-right"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function LeftAndRight() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Left and Right</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
 <h2>Left and Right</h2>

  <p>And here is where I want to re-introduce you to the political spectrum. I say &ldquo;re-introduce&rdquo; because I know all of you have probably encountered it at some point. Perhaps you have heard of &ldquo;left wing&rdquo; and &ldquo;right wing, &rdquo; but you may not have really, fully understood what it meant. There is also an endless spiral of weird and inaccurate versions of the political spectrum that you can find online, so it is important to get some clarity about this. </p>
  
  <p>The left-right spectrum is a way of mapping our affinity to or acceptance of capitalism. The further you go to the right, the more you like capitalism, and the more forcefully you want to maintain its hierarchies. The further you go to the left, the less you like capitalism and the more you want to see it overturned and replaced by some form of socialism. </p>
  
  <p>Here is how the spectrum is most commonly presented: </p>
  
 

          <figure>
        <img
          src="/src/assets/modules/module11/image4.png"
          style={{ width: "80%", height: "auto" }}
        />
        <figcaption>
          
        </figcaption>
      </figure>
  
  <p>This political &ldquo;map&rdquo; is visually satisfying, since everything seems to be spaced out evenly, and people who consider themselves liberals will love the convenient placement of liberalism in the middle, because it seems to suggest some kind of mature, moderate blending different ideas. </p>
  
  <p>This portrayal is, however, inaccurate. If we were to look at what these ideas are actually about, and how they are put into practice, we would have to recognize that liberalism is a very pro-capitalist ideology that only dips very tentatively and superficially into the anti-capitalist ideas of the left. So, a more accurate and detailed spectrum might look like this: </p>
  


          <figure>
        <img
          src="/src/assets/modules/module11/image5.png"
          style={{ width: "80%", height: "auto" }}
        />
        <figcaption>
          
        </figcaption>
      </figure>
  
  <p>You will often see this spectrum presented with various political parties placed at particular locations to indicate where they stand. This is a useful way of visualizing the ideologies of different parties or politicians, but we do have to be careful with this, because parties will often be positioned inaccurately. Or they will try to frame themselves as being further to the left or further to the right, depending on who they are appealing to. And, of course, political parties change and so they are always moving around on this spectrum. </p>
  
  <p>So, mapping political parties is always a very inexact science, meant only to convey a general sense. But if we were to place the political parties in Canada onto the spectrum in an honest way that reflects their current political platforms, it would look something like this: </p>


          <figure>
        <img
          src="/src/assets/modules/module11/image6.png"
          style={{ width: "80%", height: "auto" }}
        />
        <figcaption>
          
        </figcaption>
      </figure>
  
  <p>Of course, what will jump out to you is that the Liberal Party of Canada (much like the Democratic Party in the US) is not at the centre of the spectrum, it is very much a capitalist party. Of course, by comparison, the Conservative Party of Canada (like the Republic Party in the US) is even further to the right, even more pro-capitalism. The NDP, which began almost a century ago as a truly left-wing party, has gradually moved further and further to the right, and by the 2020s it had denounced socialism and become a full-fledged pro-capitalist party, albeit one that seeks to soften the edges of capitalism a little bit more than the Liberals. </p>
  
  <p>The other parties on the spectrum are smaller and less significant, but two of them are similar to the Liberal Party but with a few specific interests (the Bloc Quebecois fights for sovereignty for a capitalist Quebec, and the Green Party seeks a more ecologically-friendly form of capitalism, if that is possible.) The remaining two parties are the Communist Party of Canada, which was once a vibrant and popular party of the left but is today a small, fringe group, and the so-called People&apos;s Party of Canada, which is essentially a fascist party that would seek to defend the values of the capitalist ruling class with violence. </p>
  
  <p>Now, again, while these general descriptions of the parties are accurate, the plotting of their exact position on the spectrum is very imprecise. Another professor might position them slightly differently, and maybe there would be an interesting debate about why and what policies make it so, but ultimately it doesn&apos;t really matter where exactly they sit on the spectrum. The spectrum is made-up! It&apos;s just a way for us to try to visualize ideas and how ideas relate to one another. </p>
  
  <p>What matters most here is to understand that there are two poles of thought&mdash;one that is very much defending the current capitalist status quo, and one that wants to get rid of it and change the system to something more fair&mdash;and most of the politics that happens in our society is built around that conflict. And yet, it seems like almost all of the political parties we get to choose from are bunched up on the right. </p>
  
  <h3>Left on the Spectrum</h3>
  
  <p>So, we already have a pretty good sense of right-wing politics, but the spectrum I have given you seems to suggest that there is not much of a true &lsquo;centre.&rsquo; This is because it is difficult&mdash;some would say impossible&mdash;to truly blend the ideas of capitalism and socialism. </p>
  
  <p>But if we really wanted to find a political party that was near the centre, we might look at the government of Mexico under President Lopez Oprador or perhaps the government of China under Xi Jinping. These are both examples where the basic system in place is capitalist, but each of these governments partially intervenes in the capitalist economy to manage some of the sharpest edges, and protect the system from itself, which brings it at least somewhat closer to socialism. </p>
  
  <p>In fact, this description might remind you of our discussion of Keynesianism, the dominant form of capitalism in North America from the 1940s-1970s. During the Keynesian era, when governments built the welfare state and taxed corporations more heavily, they would have been closer to the centre of the spectrum. They maintained a capitalist system, but they used elements of socialism to manage the economy and create a bit more breathing room for working class people. If I were placing the political parties at that time, they would have been a bit closer to the centre than they are today. </p>

 
          <figure>
        <img
          src="/src/assets/modules/module11/image7.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>It is important to be thoughtful about how we interpret and use the political spectrum. For instance, if we imagine that whatever a country&apos;s government does reflects what the people in that country think, well, we would be very confused. For instance, if we were to look at Brazil in the last two decades, we would see that Brazil&apos;s government was slightly left of centre, under President Lula da Silva but then it swung to the far-right! And then, in the 2022 elections, it returned to the left of centre! This doesn&apos;t mean that all Brazilian people completely changed their mind twice! There are a lot of people in Brazil who support the left, and a fair number who support the right, and this remained true even when the other side was in power. The outcomes of elections can be complicated, and in Brazil, it was particularly complicated because the left-of-centre leader Lula da Silva was thrown in jail by an ally of the right-wing leader Bolsonaro, making it impossible for him to run in the election that Bolsonaro won. That court case was eventually overturned and Lula was released from prison, after which he promptly won the next election.
          <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Bras%C3%ADlia_-_Posse_de_Luiz_In%C3%A1cio_Lula_da_Silva_2023_(245).jpg">Sintegrity</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>So, if that is the centre, then what is the left? Well, in the 2020s, there aren&apos;t a lot of governments that really qualify as being left of centre. The government of Cuba is certainly a socialist government&mdash;it makes most forms of capitalist exploitation illegal and provides people with relatively equal access to their basic needs, from food to housing to health care and education, etc. Across the last 40 years, the Cuban government has sometimes shifted a bit more to the centre, creating small pockets of capitalism, but it has usually moved back to the left, in part because the majority of Cubans demand this. </p>
  
  <p>When we map out the left and right we don&apos;t need to be limited to governments. Any political organization can be placed on the spectrum, which would give us a wider mix of left and right. So, while there are not many left-wing governments, there are organizations like the popular <a href="https://philippinerevolution.nu/">New People&apos;s Army</a> in Philippines, which has been struggling against the Philippine government for decades to build a communist revolution there. So, they would be on the far-left of our spectrum. </p>
  
  <p>It may surprise you how many of the political issues that swirl around us are rooted in this simple left-right spectrum&mdash;the debate over what we should do about capitalism. Of course, it is not always framed in such simple terms. There are a lot of things that bubble to the surface of politics that may not seem to have anything to do with this debate. </p>
  
  <p>But at its core, most of modern politics boils down to a few simple ideas. Do people deserve genuine equality? Should we work towards a safer and more fair world for everyone? Should we make decisions for the greater good? If you think so, then you lean to the left. </p>
  
  <p>On the other hand, should we prioritize those who have wealth and power? Should we create a world that favours the immediate needs of capital over the broader needs of the community? Should we maintain the inequality and hierarchies that currently exist? If this is what you feel, then you lean to the right. </p>
  
  <p>That is the philosophical and economic debate at the heart of nearly every issue. And that&apos;s why the left-right spectrum will remain a very useful marker of political values as long as capitalism exists. </p>
  
  <p>Now, of course, your views can change. Just because you feel a certain way now, doesn&apos;t mean you can&apos;t change your mind later. But it is important to know why we believe the things we believe. That&apos;s what makes us thoughtful, critical people: our ability to understand our own perspectives, where they come from, and why we hold them. That&apos;s what allows us to make informed decisions in the world and it is how we can be open to the possibility of changing our views based on new information. </p>
  
  

    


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