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
    l => l.path === "/alternatives-to-capitalism/socialism-and-capitalism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function SocialismAndCapitalism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Socialism and Capitalism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

   <h2>Socialism and Capitalism</h2>

  <p>Let&apos;s begin by establishing a few basics about what we mean when we talk about socialism, because there is always a lot of confusion about this. Socialism has been a subject of intense propaganda from the ruling classes of capitalism for as long as there has been capitalism&mdash;and this should come as no surprise; socialism poses a direct challenge to capitalism, so, naturally, those who want to protect capitalism will tell you that socialism is evil and scary. If socialists were in power, they would probably say that capitalism is evil and scary, too. </p>
  
  <p>This is because these two economic and ideological systems are in direct opposition to one another. In a certain sense, both a capitalist and a socialist are being honest when they say that the other is scary, because each spells the end of the other. They cannot really coexist! So, of course, each system finds the other to be a terrible threat, but it is for us as students of economics and society to determine which system would actually make our lives better. </p>
  
  <p>So, what is socialism? You&apos;ll find plenty of definitions out there, but many of them don&apos;t fully capture what socialism entails, in part because so many different groups of people have envisioned different kinds of socialism. But at the core of it is a simple idea: in socialism, we work together to prioritize the greater good, rather than the profits of powerful individuals. </p>
  
  <p>This statement is still pretty abstract, but it is important, because socialism has a philosophical component that informs its economic program. People are drawn to socialism when they look at the inequalities produced by capitalism and say &lsquo;it does not need to be this way, and it should not be this way.&rsquo; In that sense, socialism has a moral or ethical foundation that is very important; socialists believe that society should be basically fair, that people should live in relatively equal conditions, and that no one should live in pain, sickness, or misery simply because they don&apos;t have money. </p>
  
      <figure>
        <img
          src="/src/assets/modules/module11/image2.png"
          style={{ width: "30%", height: "auto" }}
        />
                <figcaption>Some of capitalism&apos;s cheerleaders even claim the massive inequalities created by the system are actively a good thing, because they will motivate poor people to work harder to try to become rich. The now-disgraced pundit Kevin O&apos;Leary reacted to the news that the richest 85 people had more wealth than half of humanity by claiming <a href="https://www.youtube.com/watch?v=vHXclTCx4BI">that it was &ldquo;fantastic&rdquo;</a> because it would motivate those 3.5 billion people to work harder so that they can become the rich 1%. From any objective measurement, this claim is nonsense; no matter how much grindset they might bring, fry cooks at McDonald&apos;s are not all becoming millionaires, because the wages mathematically just do not make it possible, no matter how motivated one might be. I suspect we would all choose to be millionaires if it was just a question of motivation. In fact, to the extent that some poor people are intensely motivated to climb out of poverty, the sad reality is that the quickest and more realistic way to do that is usually through theft and robbery, or by working in dangerous black markets like drugs or the sex trade. As it happens, Kevin O&apos;Leary is not a stranger to the law, though the charges were a bit more what you would expect of the rich: he and his wife Linda crashed their boat into another ship in Muskoka after a party in 2019 <a href="https://www.youtube.com/watch?v=e7JBY4SDmhc">leading to the deaths of two people</a>. Despite several suspicious elements of their story, Linda O&apos;Leary was found not guilty of careless operation of a vessel in 2021.
                <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Kevin_O%27Leary_2012.jpg">Randstad Canada</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>

        </figcaption>
      </figure>
      
  <p>Capitalism does not share these principles. Capitalism is a system that requires inequality; for profits to be made in capitalism, you have to exploit workers. And workers would not accept exploitation unless they are already in a weaker position. So, for capitalism to function, it absolutely <em>must</em> be an unequal society. </p>
  
  <p>From that material reality, capitalists then build an ideology that facilitates this, claiming that we all sink or swim on the basis of our own merit: &lsquo;if you are rich, you earned it, and if you are poor, it&apos;s your own fault.&rsquo; Thus, capitalism constructs its moral universe around accepting the idea of a vastly unequal world, with some people &lsquo;deserving&rsquo; to be much richer than others. </p>
  
  <p>None of this should come as a great surprise! It makes sense that the wealthy people sitting comfortably on a beach in the Cayman Islands tell themselves that inequality is good. But do poor people agree with them? </p>
  
  <p>That&apos;s where socialism comes in. You see, while some of us might be drawn to the &lsquo;rags to riches&rsquo; fantasy capitalism seems to offer us, many more working people recognize that the game is rigged, and we&apos;ve been born into a life sentence in the working class. And when that realization hits, the question becomes: what are we going to do about it? </p>
  
  <p>Maybe nothing. For many people, there doesn&apos;t appear to be anything we can do about it, and fair enough; things can seem pretty bleak, especially in the 2020s. But if we survey the entire world across the entire history of capitalism, what we find is that millions of people have answered that question by joining socialist movements and parties. And through those movements and parties, they have tried to build a different kind of economic system and a different kind of world. </p>
  
  <h3>An Overview of Socialism</h3>
  
  <p>Socialism begins from the idea that the most important aspects of human life should not be commodities that are privately owned. In particular, the land from which we find the food and resources that make human life possible, and the labour we do to turn those resources into useful things, edible things, practical things, beautiful things, and so on. </p>
  
  <p>Land and labour are bought and sold in capitalism and, as we have seen, this dynamic shapes so much of how the system operates. In a socialist system, things like land and resources would not be privately owned but would belong to all of us and would be administered collectively. By ensuring that everyone had their basic needs met, a socialist system would reduce the pressure each person feels to sell their labour to any capitalist that will exploit it. In fact, some socialists propose an entirely different way of organizing work, in which communities would collectively decide what work was needed and create fair ways of dividing up that labour. </p>
  
  <p>So, at its core, socialism is a simple idea. Instead of a society where land and labour are commodities to be sold on the market, socialism imagines a society where the most important resources could not be owned by one person or one company, but instead would belong to all of us. </p>
  
  <p>This does not mean that people in socialism aren't allowed to have their own toothbrush or their own bedroom. This is a common, and quite silly, exaggeration of socialist ideas. If you travelled to the Soviet Union in the 1970s, you would find people living in houses or apartment blocks, driving cars, showing off their best outfits or favourite records, and brushing their teeth with their very own toothbrush. </p>
  
 
      <figure>
        <img
          src="/src/assets/modules/module11/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Western propaganda about the Soviet Union remains so overwhelming that many people are still shocked to discover that there was colour, sun, and beach days in the socialist country! But yes, people were allowed to have fun. They were allowed to possess their own swimsuits. They were allowed to drive to the beach, perhaps this one not far from Moscow in 1975, and have a nice afternoon and drive back to their very own homes. These facts alone do not mean that the Soviet Union was a utopia&mdash;it certainly wasn&apos;t&mdash;but they remind us that we need to set aside so much ridiculous ideological baggage if we are going to assess socialism carefully and accurately.
          <br/><span> <a href="https://commons.wikimedia.org/wiki/File:1975_Beach_Hammond_Slides.jpg">Thomas Taylor Hammond (1920-1993)</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>But in a socialist society, you would not find people owning factories. Factories would be run by the workers themselves, and the profits would be shared. Farms would be run by the farmers, and the profits shared. All of the major productive industries would be run by the people who actually work in them. </p>
  
  <p>And on the flip side of this, everyone would be provided with their basic needs. Housing, education, food, medicine&mdash;whatever was deemed essential&mdash;would all be taken care of. People would still work, but instead of working for wages to help their owner make profits, they would work as a contribution to the wealth of everyone. </p>
  
  <p>Of course, the specific details are different in every case and will continue to be different every time a group of people decide to build an alternative to capitalism. You may be surprised to learn that people who generally support these ideas often disagree with each other about how best to do it! There is no single consensus on how socialism should look, and in some ways, that is a good thing: it means that there is a lot of room for us to still figure it out. </p>
  
  <p>You will notice that in this lesson I will use both the terms &lsquo;socialism&rsquo; and &lsquo;communism&rsquo;; I use them interchangeably here because for our purposes they effectively mean the same thing. But if you were to go deeper into the study of these alternatives you would find that there are many minor variations. People on the political left&mdash;which I will explain properly in a moment&mdash;may call themselves socialists, social-democrats, democratic socialists, communists, communitarians, syndicalists, anarchists, anarcho-communists, anarcho-syndicalists, and the list goes on! </p>
  
  <p>These groups of people all have different versions of what a better society would look like and how to get there. But they all agree that capitalism is causing a great deal of harm for working people and for the planet as a whole, and they seek to build an alternative that will improve things. </p>
  
  <p>So, whatever term we choose, a socialist type of society is one where the driving logic at the heart of the system is the public or social good (what can we do to make life better for all of us) as opposed to private wealth (what can I do to make life better for me.) Thus, it is a different economic system but, in many ways, it also approaches life from a different philosophical standpoint too. </p>
  

      

    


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