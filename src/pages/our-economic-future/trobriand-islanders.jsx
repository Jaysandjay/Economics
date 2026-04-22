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
    l => l.path === "/our-economic-future/trobriand-islanders"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TrobriandIslanders() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Trobriand Islanders</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>The Trobriand Islanders</h2>


    <figure>
        <img
          src="/src/assets/modules/module13/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This is a picture of Malinowski making music with four people whose names are not recorded. Anthropology at that time was a field of study that was often deeply racist; the people who studied anthropology were primarily white men, and they would examine what they considered “primitive cultures”. Malinowski was no different; he believed himself to be studying people who were like children, which is part of why we don&apos;t even have a record of the names of the people in this photo. It is important to remember this when we use his work, and this is true of a lot of studies from that era, but we can still look at the information Malinowski gained and understand it from the perspective of today. Where Malinowski saw something backwards in the Trobriand Islands, we might today see something that could give us hope for a better future.
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Wmalinowski_trobriand_isles_1918.jpg">Uncredited, likely Billy Hancock, a pearl trader resident of the Trobriand Islands, who died before 1929 [1].</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  
  <p>The Trobriand Islands are a series of closely connected islands in the South Pacific, which are today part of Papua New Guinea, just north of Australia. While European conquerors had invaded most of the world and wrenched it into capitalism, the Trobriand Islands remained off the European radar and, thus, people were not dragged into colonial capitalism.</p>
  
  <p>So, when Polish anthropologist Bronislaw Malinowski travelled there&mdash;right around the time that the European powers were mired in the First World War&mdash;he encountered a society that was organized in a completely different way from the capitalism he knew. He witnessed an entire civilization of people whose economy was based on sharing and cooperation and whose needs were perfectly well met by that system.</p> 

  <p>Indeed, though the Trobriand economy wasn&apos;t exactly socialist, it was a lot closer to that than capitalism. People on the Trobriand Islands worked together without any expectation of a monetary reward and personal gain was not a significant motivation for what people did. Selfishness, of the sort we are so accustomed to, was almost entirely absent from the islands. Instead, the principles of reciprocity and redistribution were at the heart of the economic and social system.</p>
  
  <p>Capitalists would be so confused. They tell us that the only way to motivate someone to work is to threaten them with starvation from lack of income. And yet, here were people working because they felt it was important to make a contribution&mdash;the principle of reciprocity&mdash;knowing that everyone benefits from a healthy and functional society.</p>
  
  <p>Capitalism has tried to eliminate the principle of reciprocity from most aspects of our lives, but it survives in a few small little corners of our consciousness. For some people, the family is a space where the principle of reciprocity still holds strong. I don&apos;t call my mom on the weekend because I need to secure my inheritance or try to coax her into buying a copy of my book; I call her because she is my mom. By the accident of birth, I owe her an obligation. The same is true of my brothers and sister and other members of my family. We look out for one another. Just because. We expect nothing in return, except that they will look out for us (and even when they don&apos;t, we say, “well, they&apos;re family” and we look out for them anyway.)</p>
  


    <figure>
        <img
          src="/src/assets/modules/module13/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>If the family example doesn&apos;t land for you, we could consider a rec league sports team. It&apos;s the middle of the night in an old arena in Winnipeg (actually this photo is from Waterloo, but stick with me here) and literally no one is watching in the stands, so why am I dropping down to block a shot, potentially hurting myself to prevent an opponent from getting a clear shot at the net? Because I have a bond of reciprocity with my teammates. We have agreed that we want to win the game and to do so we all have to contribute without expectation of a particular monetary reward or personal gain. We all gain the good feeling of working together to accomplish a goal. Alas, if it was my team, we probably didn&apos;t accomplish that goal, but winning isn&apos;t everything.
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Waterloo_(18).JPG">Jfvoll</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
    </figcaption>
    
      </figure>

 
  <p>Of course, not everyone has that positive experience of a family, but for those who do, the loving family is a small microcosm of the idea that was built into most human societies prior to capitalism.</p> 
  
  <p>That is not to suggest that there aren&apos;t any rewards in a system of reciprocity. When people in the Trobriand Islands contributed to the betterment of society, they earned prestige and a good reputation. When you call your mother, you remain connected and bonded to the person who cared for you when you were most vulnerable. When I block a shot for my team, I earn the praise of my teammates. When I bake cookies for my friends, I get to bask in their appreciation. So, reciprocity is often its own reward; it provides something positive for you, but it is not monetary or individualistic.</p>
  
  <p>This understanding leads us to the second principle that governed the Trobriand Islands: redistribution. Wealth in this society was shared in a complex system that ensured that everyone had as much as they needed and few people had significantly more than the rest. Wealth was produced collectively (whether by farming, fishing, hunting, mining, manufacturing, or any other form of labour) and then distributed throughout society. No one owned the land or its products, and no one owned anyone else&apos;s labour. Everyone worked to produce wealth, which was then shared.</p>
  
  <p>“That would never work!” cries the capitalist, maybe pointing to a supply-and-demand curve and a neoclassical economic textbook. “It says right here that to increase production we need to have capitalists in competition with one another and workers disciplined by a natural rate of unemployment to fear economic catastrophe and starvation if they don&apos;t work hard enough!”</p>
  
  <p>And yet, without those capitalist cruelties, the Trobriand system worked very well for thousands of years. Thousands! Not just the few hundred that we&apos;ve had with capitalism.</p>
  
  <p>By the way, if you&apos;re picturing a small village and thinking “okay, but surely it can&apos;t scale up to a larger society,” think again! This was a complex system, which required a very complicated network of economic interactions (a gifting and trading system) across four large islands and more than a dozen smaller ones, with multiple forms of currency that circulated through a system <a href="https://hraf.yale.edu/teach-ehraf/reciprocity-exchange-the-kula-ring/">sometimes called the Kula Ring</a>, which encompassed the entire regional archipelago.</p> 


    <figure>
        <img
          src="/src/assets/modules/module13/image7.png"
          style={{ width: "30%", height: "auto" }}
        />
    <figcaption>This map gives you some sense of the complexity of building an integrated economic system here, and keep in mind this is only one part of the larger Kula Ring system. We are always told that sharing economies could never work on a large scale, but to make that claim one has to ignore much of human history.
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Trobriand-Lusancay_map_250_txu-oclc-6552576-sc56-1.jpg">Army Map Service (LU), Corps of Engineers, U.S. Army</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  
  <p>And what is most important here is not to hyper-focus on this one civilization, but to recognize that the Trobriand Islands were not an exception&mdash;they were the norm. Societies based on different versions of this model have been the most common form of political economy in human history. It was societies just like this that provided the basis for almost all the accumulated knowledge that our species has ever produced, including many of the technologies we talked about in the last module.</p> 
  
  <p>Could we immediately just switch to this economic system tomorrow? No, of course not. Such a transition would take time, careful planning, and a complete change of mentality among the members of the society. If you took a person who had lived in capitalism their whole life and brought them to a society like this, they would probably try to find some way of cheating those people or profiting from their labour. That is, they would apply capitalist logic to their new situation.</p>
  
  <p>So, when we think about transitioning to a new kind of economy, we shouldn&apos;t imagine that one person could just take over the world and impose this new economic system and suddenly everything would change. We would need to take time to develop a new system and re-train ourselves and each other to operate under a different kind of economic logic.</p>
  
  <p>But we can take lessons from this longstanding practice. There may be elements of that economic system that could be applied to new systems that we could create. One obvious point here is to note that the Trobriand model is much closer to socialism than it is to capitalism, and that alone might be a clue to what we need to be thinking about.</p>
  
  <p>More importantly, we must take note of the fact that human nature looked so different in those societies. Any claim that human nature is selfish is empirically false. Therefore, we do not need to be hampered by this assumption when we imagine new ways we could organize society. We can take heart in the fact that people are perfectly capable of being systematically unselfish.</p> 
  
  <p>This point is made by Noam Chomsky in the documentary <cite>The Corporation</cite>, which you watched earlier this year, when he says, “any person under the right circumstances can be a gas chamber attendant or a saint.” That is encouraging, I think! It means that if we create systems that encourage behaviour that helps society, people will for the most part behave in ways that help society. A better society is good for all of us.</p>
  
  <p>So, there is hope to be found&mdash;a better world truly is possible. But how do we get from this abstract ideal to an actual change in the society we live in?</p>
  
    
    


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