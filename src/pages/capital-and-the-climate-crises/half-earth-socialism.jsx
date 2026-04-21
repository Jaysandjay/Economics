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
    l => l.path === "/capital-and-the-climate-crises/half-earth-socialism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function HalfEarthSocialism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Half Earth Socialism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Half Earth Socialism</h2>

<p>Ultimately, it seems that the more we lose sight of our collective rights as a society, the better it is for the most powerful individuals. For those lucky few who have the money and resources to make their individual desires come true, individualism is great. But for everyone else, a focus on the greater good would probably make our lives better. </p>

<p>We get frightened by the idea of our individual rights being restricted&mdash;it sounds like the government telling us what to say and what to wear&mdash;but not all individual rights are the same. My life would absolutely not be scarier if all millionaires were individually forced to pay more taxes to fund a national program to subsidize housing. In fact, my life would be better, because all the people around me would have a home. My students would live comfortably and not be so worried about money all the time, and they would have more time to focus on their classes instead of working multiple jobs to pay the rent. </p>

<p>Please! Curtail my individual right to be a millionaire, if it means all my students can afford to live comfortably! </p>

<p>Of course, all of this is more complicated when we get into the details, but it is the general idea of individual versus social rights that I wanted to highlight here. Because this perspective really changes the way we view the problems we face. Capitalism encourages us to focus on ourselves as individuals and to think about every problem in that way. </p>

<p>But each of these mini-cases we looked at is an example of the larger problem that is climate change. This climate crisis is a social problem&mdash;it will affect us all&mdash;and it will require curtailing some of the most powerful peoples&apos; individual rights if we are going to save ourselves from it. Combatting climate change may even mean restricting some of our own individual rights. </p>

<p>Will we be willing to make some sacrifices if the time comes? If the survival of humanity depends on you only eating fruits and vegetables that are in season, will you accept this? Or will you demand that all fruits and vegetables be available to you at all times? </p>



     <figure>
        <img
          src="/src/assets/modules/module10/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>We haven&apos;t spent much time in this course considering the real possibility of a better future for humanity. This is natural in the 2020s, when things look so bleak and it seems the only people preaching a better world are scheming politicians and lying advertisers. In fact, these empty promises that things will get better probably make us even more cynical about the future. But every problem <em>has</em> a solution; it&apos;s just a matter of accurately assessing the problems and coming up with the right solutions. With that in mind, I&apos;d like to you to try out this simple video game called <a href="https://play.half.earth/"><cite>Half-Earth Socialism</cite></a>, which puts you in charge of a world trying to solve climate change. The name comes from an old idea that perhaps humanity should only use about half of the planet, leaving the other half alone. You can play through the game very quickly and you&apos;ll find it challenging at first, but after a few tries you&apos;ll start to figure out how it works and it can be quite addictive. What you&apos;ll notice is that to actually solve some of our climate problems is very complicated! Each policy you choose will have consequences and you&apos;ll also have to keep different groups of society happy, otherwise they will overthrow your government! Good luck.
    <br/><span><a href="https://www.shutterstock.com/image-illustration/3d-rendering-eco-city-ecofriendly-green-2197310867">Motion Squad</a>, via Shutterstock</span>
          
        </figcaption>
      </figure>

  <p>What if our survival depends on changing our cities to rely on public transit instead of cars? Or using a limited amount of water in our home every day? Or paying substantially more for our clothing and learning to mend our shirts so they last longer? Or accepting that we might just have to use commodities produced nearby instead of having items shipped around the world at the click of a button. </p>

<p>What if our survival depends on forcing the largest corporations to change the way <em>they</em> behave? What steps are we willing to take to stop companies like <a href="https://www.theecoexperts.co.uk/blog/most-polluting-companies">Peabody Energy and Chevron</a> from destroying the world we depend on? How hard would we be willing to push to downsize the world&apos;s largest single polluter, <a href="https://www.motherjones.com/environment/2022/10/pentagon-climate-change-neta-crawford-book/#:~:text=Although%20the%20Pentagon%20has%20been,fuel%20user%20in%20the%20world.">the US military</a>? Would we risk coming to individual harm ourselves to prevent these powerful entities from harming everyone we know and everyone yet to be born? </p>

<p>One final question. What if making all these changes actually made life better? There&apos;s no question that some of these steps would entail sacrifices to the lifestyles some of us are accustomed to. And I have tried to be honest with you about the violence that can come to anyone trying to change the way capitalism operates, so we cannot dismiss that reality either. But what if&mdash;after we successfully made these changes&mdash;life on earth was better? </p>

<p>What if we discovered that living more sustainably allowed us to work less? Gave us more comfortable places to live and relax, with a bit less concrete and a bit more greenspace? What if living more practically also meant rebuilding some of the social bonds that we have lost, generating closer communities and healthier lives? </p>

<p>The actual, existing geography of modern capitalism can be terribly bleak, especially if you scan the entire world. Dirty slums and unsafe housing. Grey factories and strip mines. Suburban plazas that look identical in every city. Decrepit and ineffective public transit. Traffic gridlock. The same six fast food chains over and over. </p>

<p>Let&apos;s at least consider the possibility that making some substantial changes to save the planet from disaster could actually leave us in a much better place than we started. After all, you don&apos;t need to look hard in the 2020s to see that a lot of things need fixing. </p>

<p>And with that in mind, our next module is going to raise a question which you have probably considered already. If not capitalism, then what? What is the alternative? Is there any alternative? What would it mean to prioritize the social instead of the individual? </p>

<p>Yes, we will address the elephant in every single room in the capitalist world: the spectre of socialism and the possibility that there are other ways to run an economic and political system that won&apos;t drive us to extinction. </p>



   

    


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