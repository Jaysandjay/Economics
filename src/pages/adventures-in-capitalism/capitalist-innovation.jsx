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
    l => l.path === "/adventures-in-capitalism/capitalist-innovation"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CapitalistInnovation() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Capitalist Innovation</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>Capitalist Innovation</h2>

  <p>The last section illustrated one of the problems with neoclassical economists&apos; claim that the market will reward those who produce what society needs. Since &lsquo;need&rsquo; in this case is measured by purchasing, we get a distorted view of society&apos;s &lsquo;needs&rsquo; based on what gets purchased. So, it seems like private jets are needed because wealthy people spend money on them, but in fact, in many places what is needed is food. And only a psychopath would truly suggest that rich people&apos;s access to private jets is more important than poor people&apos;s access to food. </p>
  
  <p>But there&apos;s still more to say about this claim, and I want to again let the neoclassical school speak for itself a bit here. Part of what Friedman means when he says &ldquo;the market will reward those who produce what society needs&rdquo; is that capitalism will lead to innovation. I&apos;m sure you have heard this argument many times. </p>
  <p>The argument usually goes like this: capitalist firms are in competition for profits. So, they will try to do anything they can to get an edge over their rivals. One way to get an edge is to produce something new, a better product that will satisfy the customers&apos; needs. Consumers will flock to the new product, since it is better, and that company will be rewarded for their innovation. </p>


      
      <figure>
        <img
          src="/src/assets/modules/module12/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Ironically, perhaps, few economists have ever enjoyed as much influence over governments that Milton Friedman, who so insisted upon diminishing the power of governments to manage capitalism. He is pictured here, on the far-right, meeting with US President Richard Nixon in the 1960s. Nixon, and every single president since that time, adhered closely to Friedman&apos;s economic prescriptions.
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:Nixon_Contact_Sheet_WHPO-6503_(cropped).jpg">Byron Schumaker</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>Sound familiar? On the surface, this does seem logical, and the claim is repeated so often that it starts to just seem like it must be true. Milton Friedman, our primary representative of the neoclassical school, regularly drew out this argument, insisting that the only way to encourage innovation in society is to give corporations the freedom to do whatever they want, free from government intervention. As he put it, we must &ldquo;limit the scope and power of government&rdquo; so that the corporations can be free to shower us with new technologies, unencumbered by the government bureaucracy, regulations, and taxation that would disincentivize those innovations. </p>
  <p>Again, this seems to make sense, on the surface. But let&apos;s take a closer look at the logic being employed here and the history of actual innovations in capitalism. </p>
  <p>Let&apos;s start with the &lsquo;problems&rsquo; of government regulation. Defenders of the rights of corporations will always decry the terrible regulations that force them to take various costly measures for the greater good of society. 'What a waste of my money!&apos; they moan, as they pay to install safer electronic pneumatic brakes on their rail cars carrying toxic, flammable chemicals. </p>
  <p>Well, actually, the rail industry in the United States lobbied against that regulation, claiming that &ldquo;the expected costs of ECP brakes are significantly higher than the expected benefit&rdquo; and so the Obama government got rid of that regulation, and train derailments like the disaster at East Palestine, Ohio in 2023 was just one of <a href="https://www.usatoday.com/story/news/nation/2023/03/31/train-derailments-us-follow-years-cost-cutting-railroads/11479655002/">thousands of train derailments</a> that now happen across the United States and Canada every year. </p>
  <p>Regulations, then, are usually put in place for a reason. Trying to avoid or get rid of regulations usually just means making things more dangerous or exploitative. We were given a remarkable window into this reality in the summer of 2023 when the company OceanGate sent a submersible down to the sunk Titanic after the <a href="https://www.tiktok.com/@9news/video/7248874345383120130">CEO bragged</a> about being a &ldquo;true innovator&rdquo; who ignored safety regulations. Though experts warned that his cost-cutting measures made it dangerous, he operated the submersible anyway, and he and <a href="https://www.currentaffairs.org/2023/06/the-perils-of-innovator-mindset">everyone in the submersible died</a> when it imploded in the precise way the regulations were designed to prevent. </p>

      
      <figure>
        <img
          src="/src/assets/modules/module12/image13.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>There were a lot of rules out there that didn&apos;t make engineering sense to me,&rdquo; <a href="https://www.youtube.com/watch?v=2Cx7Nvj1J4M">boasted Stockton Rush III</a> to an interviewer before his submersible imploded in the ocean. &ldquo;At some point, safety just is pure waste. I mean, if you just want to be safe, don&apos;t get out of bed, don&apos;t get in your car, don&apos;t do anything.&rdquo; Of course, getting out of bed is not as dangerous as diving to the bottom of the ocean in a submersible that is poorly designed. &ldquo;I think I can do this just as safely by breaking the rules,&rdquo; said Rush, who was woefully wrong about this, as many experts told him before he launched the expedition. Stockton Rush III was born into an exceptionally rich family, and he spent his whole life very rich. Two of his ancestors signed the Declaration of Independence, meaning they have been in the American elite for at least 250 years, and their wealth was directly related to their <a href="https://www.morven.org/the-stocktons-as-enslavers">ownership of African people</a> as slaves. Milton Friedman would have said that Stockton Rush III deserved his wealth, despite it being inherited from a family that got rich by enslaving other people, and despite his using it to needlessly get people killed in an unsafe submersible.
        <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Stockton_Rush.png">OceanGate</a>, <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>Ignoring the regulations did not lead to innovation here; it led to needless death. In this case, the CEO himself was among the victims of his hubris, but normally it is working people who had no part in the decision who suffer the worst consequences. Not only that, it was public money that was spent on the rescue efforts when the submersible disappeared&mdash;money that could have been used for our crumbling public services like health care and transit. </p>
  <p>It is worth noting, as well, that the OceanGate submersible didn&apos;t actually &lsquo;innovate&rsquo; anything. Submersibles already existed, they had already gone to the Titanic many times, and they were typically designed much better than this one. The only innovation here was that it was <a href="https://www.theguardian.com/world/2023/jun/21/titanic-submersible-documents-reveal-multiple-concerns-raised-over-safety-of-vessel">made more cheaply</a>. And this is what you&apos;ll notice as we look at innovation under capitalism. It usually comes down to money. </p>
  <p>This is no surprise&mdash;we already know that the argument is that capitalism leads to innovation because those innovations will make money. Neoclassical economics accepts and celebrates the profit motive, claiming it will bring us better products and a better world. </p>
  <p>But bear with me here. I would like to take a moment to scan some of the truly groundbreaking technologies of our era, so that we can take stock of capitalism&apos;s contribution to them. </p>
  <p>How about space travel. Travelling in space! That&apos;s pretty remarkable. Thousands of years of human life we dreamed of what it might be like to go to space. Now we can. You know what was not involved in any way? Corporations trying to maximize profits. Space travel was developed by many years of government-sponsored research undertaken for a wide range of reasons. In fact, as you already know, it was the non-capitalist Soviet Union that first sent people into space! </p>
  <p>Okay, let&apos;s try something a bit different. Microwave ovens. Would I have survived my 20s without a microwave? It&apos;s anyone&apos;s guess. I joke, but this technology actually radically changed the experience of women (who were and are still overwhelmingly made responsible for domestic labour). Do you want to know which company innovated the technology behind microwaves? None of them. University researchers in labs, funded by the government, were the ones who discovered how microwaves worked and could be used for cooking, communication and even cancer treatments. </p>
  <p>Pick up your phone and a lot of the apps you are using will immediately geo-locate where you are, right? You can see your position on a map, or a dating app can tell you who is nearby, or a birdcall-identifying app can determine what bird it&apos;s hearing in part by where you are. The technology behind this was not created by Apple or any other phone company! GPS&mdash;global positioning systems&mdash;was a product of government-sponsored research, mostly for science and military purposes. Today, the innovation is applied to our lives in many ways, but it was not a gift from capitalist firms trying to compete for customers. </p>
  <p>Still not convinced? Then I present you with the internet. Yes, <em>the</em> internet. Those apps I mentioned? They&apos;re real nice, but most of them are useless without the internet, and they would never have been created if there wasn&apos;t an internet there in the first place. Here you are, right now, using the internet to read this. In a given day, you probably spend several hours, work and leisure, connected to the internet in one way or another. It was an innovation that truly did transform our experience of life. </p>
  <p>You know the punchline already: the internet was not invented by capitalism but by government-sponsored research. Once the internet was there, yes, there were all manner of ways we could use it and capitalism has tapped into that in a major way. But the truly groundbreaking innovation here is the internet itself, not the Instagram app. The Instagram app is a downstream technology that takes a real innovation (the internet) and finds a way to profit from it. </p>
  <p>You can still like Instagram; I like it. But let&apos;s not mistake the real innovation for the toy that came later. The app is to the internet as the in-flight movie is to the airplane. What transformed human life was the ability to safely travel great distances in the sky (another innovation of government-sponsored research). When one of the airlines came up with the idea of tucking a foldout tray into the armrest of the airplane seats? Neat. Helpful. But not a radical innovation. </p>
  <h3>Research and Development</h3>
  <p>With all of that in mind, let&apos;s think back to Friedman&apos;s insistence that we should &ldquo;limit the power and scope of government.&rdquo; While the late CEO of OceanGate loved this idea, it does start to look a bit foolish, given how many of the transformative innovations of our time come from government-sponsored research. And let me explain how this works, because you might be picturing the Prime Minister sitting down with cabinet to decide what we are going to research this year and it&apos;s not quite like that. </p>
  <p>Most academics do research in addition to our teaching, and this costs money. So, the government sets aside a large fund, and academics across the country submit proposals to that fund. Other academics administer the fund and decide who will get grants for which projects. Established experts assess other established experts. We generally all mutter and complain to each other about whose project got funded and whose didn&apos;t, because people are people, life is life, we all like to grumble sometimes. I know I grumble when I don&apos;t get funding! But I&apos;m also very happy when I do, and it has helped me do important research that has gone into books and articles that I have written that have helped other people expand their knowledge. </p>

      
      <figure>
        <img
          src="/src/assets/modules/module12/image14.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Pictured here: your professor painstakingly researching the science of economics! Ok, maybe it looks a little different in the social sciences. But you get the idea.
          <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Researchers_in_laboratory.jpg">Rhoda Baer (Photographer)</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>So that is the process, and government funding is very important for scholars and scientists, because ideally it allows us to take our research in whatever direction we want. We lay out our plans and if other academics think they are interesting or valuable, they give us the funding to try it out. We have room to explore, to expand, to <em>innovate</em>. We might start out looking at one thing but then a new aspect comes up and we have the flexibility to say &ldquo;wow, there is something new here, so I need to follow it up!&rdquo; </p>
  <p>Now let&apos;s look at the alternative form of research, the kind that is funded by corporations and the private sector. There is certainly a lot of research that is done on behalf of capital. Corporations will hire scientists and researchers to work for them on various projects. But that research is, for obvious reasons, limited by the company in question, which only offers funding to research that will help it make profits. </p>
  <p>When you think about it, this is obvious. From the standpoint of the company, profits are the priority, so any money put into research and development would have to be assured to have a profitable outcome that would make it worthwhile. Right? Why would Apple spend money on research if that research wasn&apos;t going to earn it <em>more</em> money? </p>
  <p>This is why most corporations regularly produce technologies that are minor adaptations of existing technologies, but almost never produce technologies that are truly revolutionary. For the owners of Apple, a new iPhone is a safe investment: pay someone to make the screen more responsive, or to have the phone interface with your entertainment system, or to check the pulse of your cat when you&apos;re not home (actually, that sounds fun). These would be simple technologies with short timelines that will realize quick profits. </p>
  <p>But suppose you are an executive at Apple, and I come to you with this proposal: give me 15 billion dollars over 30 years, and I might be able to come up with a teleportation device. </p>
  <p>Yeah, that&apos;s right, a teleportation device. An end to commuting. Travel anywhere in seconds. Can you imagine? This would totally and completely change our experience of the world. But it is a totally unprecedented technology so there is no way I could guarantee that I could make it work. It would take a long time and a lot of testing to make it safe. I have all the theory mapped out, and I think it could work but I couldn&apos;t possibly know without many, many years of open-ended research to try to make it happen. So, what do you say, Apple executive? Have we got a deal? </p>


  <p>If you offered me the grant, you won&apos;t last long at Apple. Any clearheaded corporate executive would laugh this proposal out the door, because it is a massive risk to hedge the entire company&apos;s economic well-being on a technology that might not even come through. And capitalism doesn&apos;t wait: Apple needs profits now or it can&apos;t continue its operations. How could a company sink that much capital into a research project with such a long timeline? It needs that capital to make and sell new iPhones. </p>
  <p>So, when we assess the prospects for large-scale innovation in the private sector, we have to be realistic. Corporations will give us a new Xbox, but they are unlikely to provide us with self-sustaining energy generators. </p>
  
  <p>Too bad, because self-sustaining energy generators could make such a difference for our energy needs! No more wars over oil, destructive pipelines, and climate catastrophe. As we discussed in our lesson on climate change, these kinds of technological adaptations are going to be crucial if we are to survive as a species. </p>
  
  <p>But we can&apos;t wait for capitalism to provide the technologies that would undermine its own profits. Why would that even make sense? For all of Milton Friedman&apos;s assurances that capitalism will give us the technologies that we need, both logic and evidence tell a different story. </p>
  
    

    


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
