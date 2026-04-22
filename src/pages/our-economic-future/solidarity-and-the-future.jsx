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
    l => l.path === "/our-economic-future/solidarity-and-the-future"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function SolidarityAndTheFuture() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Solidarity And The Future</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>Solidarity and the Future</h2>

  <p>The Athenian example is just one case where people have tried to set up a more legitimately democratic system than what we currently have. It doesn&apos;t mean we should try to reproduce exactly what happened in Athens. That was a long time ago and the circumstances are different. But we could learn from it and perhaps adapt some of its lessons to our current situation.</p>
  
  <p>And the central lesson that I take from that experience is that a different kind of society is possible. We see it in Ancient Athens. We see it in the Trobriand Islands. We see it in worker-controlled factories in Argentina or the former Yugoslavia. We see it in the free and universal health care system in Cuba. We see it in the efforts of workers at Amazon, Starbucks, or Apple to form unions and stand up for themselves and each other.</p>
  
  <p>These are all examples where people prioritized standing in solidarity with one another, understanding that it was the only way to a better situation for everyone. Standing up for one another is a lot harder than sitting at home complaining that the world is too “woke,” but it is also a thousand times more rewarding. Building real bonds of support with other people who share the same problems&mdash;how to pay the bills, how to find work that doesn&apos;t suck, how to live comfortably and be happy&mdash;can be a cure for the alienation and loneliness that many of us feel. And it is our ticket to a better world.</p>
  
  <p>I know this course has felt depressing at times, and yes, the problems we face are very serious. But all over the world&mdash;and right here in our own communities&mdash;people are fighting for something better.</p> 
  
  <p>The people of Bolivia saw their elected Indigenous President overthrown in a coup and replaced by fanatical right-wing capitalists who would happily sell its resources and exploit the people. The coup was arranged with Donald Trump and Justin Trudeau&apos;s support, and the cheerleading of Elon Musk. But Bolivians refused to accept it; they spent nearly a year fighting in the streets until they <a href="https://linestruggle.medium.com/bolivia-the-us-and-voting-out-fascism-bebf8f09783">took back their own government</a>. They did this by standing in solidarity with one another.</p> 
  
  <p>Closer to home, workers in Brampton in 2021 were told by the owner of a trucking company, “do whatever you want; you&apos;re not getting your wages.” But they stood together and formed the <a href="https://briarpatchmagazine.com/articles/view/naujawan-support-network-wage-theft-brampton">Naujawan Support Network</a>, a union-style organization rooted in the Punjabi community of Brampton (so close to Humber&apos;s North Campus!) that fights for young workers&apos; rights against exploitative bosses, predatory landlords, and racist immigration officers. These young workers have discovered that what once seemed like insurmountable odds&mdash;the power of a business or government official over one young Punjabi immigrant&mdash;are totally transformed when people stand united and fight together.</p> 
  



  
      <figure>
        <img
          src="/src/assets/modules/module13/image15.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>We have a choice in front of us every day: do we choose alienation and hope that we will win the lottery and become one of the extremely rare working people to get to become rich? Or do we choose solidarity and fight for a world where no one has to be poor?
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Philly_Supports_Alabama_Amazon_Workers_-_Picket_Line,_March_5,_2021-004.jpg">Joe Piette</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>Just like the people of Bolivia, the Naujawan Support Network is growing and winning, and proving that, yes, change is possible. Change just requires that we find solidarity with one another and build better institutions that are designed not for profit or exploitation but to create a better society for us all.</p>
  
  <p>Each of us is an agent of history. Capitalism wants us to feel like we are isolated individuals with no power beyond the ability to choose what products to consume. But we are more than that, and we have the capacity to organize ourselves into larger groups with common goals. Indeed, this kind of cooperation&mdash;so threatening to the logic of capitalism&mdash;is the only reason humanity evolved to the point that we have. It was cooperating to survive in nature that gradually made humans the dominant species on this planet, and it is only through cooperation that we will continue to evolve, protect that planet that sustains us, and build the possibility of better lives for all people.</p>
  
  <p>I hope this course has given you plenty to think about as you go on into the world and be an agent of history! Your actions do matter; they push the world in one direction or another. I hope you will respect the power that you have. You <em>will</em> inevitably make a difference in the world, and my request to you is that you be thoughtful about what that difference will be.</p> 
  
  <p>The essence of democracy and solidarity is to have faith in one another, to believe that we are capable of being reasonable, rational, and considerate, and that we will be those things when it is needed most. I have all the faith in the world that if you are thoughtful about how you choose to engage in the world, the decisions you make will ultimately be good ones for us all.</p>
  
  


    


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
