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
    l => l.path === "/a-brief-history-of-the-economy-part-1/war-and-depression"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function WarAndDepression() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>War and Depression</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>War and Depression </h2>

      <p>
        The First World War was one of the worst conflicts of the Twentieth Century. Working people were sent from the farms and factories to the front lines, where most of them died, lost limbs, lost their minds, or met otherwise terrible fates.
      </p>

      <p>
        For all our ‘remembrance,’ we often forget that the conflict was all about capitalism. Britain and France needed to keep control of their colonies in order to maintain the profitability of their businesses. Germany needed access to colonies or its businesses would stagnate. Neither side was ‘good’ or ‘bad.’ It could be argued, instead, that the rich on both sides were fighting over the right to exploit everyone else.
      </p>

      <p>
        For the working people who were sent to the war, it must have felt like a pointless, hellish experience, which is why so many tried to refuse.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image13.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            One Canadian soldier who survived the war painted its horrors in grim, dark impressions. To a backdrop of broken bodies and piles of corpses, Varley titled this painting For What? as a reminder that working class people had been sent into hell for nothing but the profits of the rich.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Frederick_Varley_-_For_What%3F.jpg">
               Frederick Varley, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        It is worth remembering, when we are encouraged to celebrate the heroism of soldiers in this war, that most of those soldiers didn't want to be there. In fact, a huge number of the soldiers were conscripted (forced by their government) to go to these horrific trenches and die for the benefit of the capitalists in their country.
      </p>

      <p>
        The war ended when front-line soldiers and working people in Germany and later in Russia refused to participate, and turned their anger against their own governments. Britain and France thus ‘won’ the war, and imposed harsh penalties on Germany, sending the German economy into a terrible tailspin (think back to that image of the worthless German currency). Ordinary Germans were punished and plunged into the greatest economic crisis of their lives, with millions of people unemployed and without hope. Some of you probably know that this was the terrible context from which the fascist Nazi party emerged and seized power in the 1930s.
      </p>

      <p>
        Meanwhile, back in the United States, the profits that had gotten back on track as a result of the Fordist shift started to stagnate in the 1900s and 1920s as working people again found themselves unable to purchase commodities. By the 1920s, it was clear that there was a problem, and many businesses and individuals turned to the realm of finance to try to get through the hard times, buying and selling stocks and bonds and various different paper claims to future wealth.
      </p>

      <p>
        As you can guess from our previous lessons, this reaction only multiplied the risks that already existed. Sure enough, in 1929, the whole thing collapsed like a house of cards.
      </p>

      <h2>Depression and War</h2>

      <p>
        The entire capitalist system, all over the world, fell into the Great Depression. It was the longest and deepest collapse in capitalism's history. Millions of people across the world suffered, as businesses went bankrupt and working people couldn't find work, and therefore couldn't afford to buy food.
      </p>

      <p>
        The Great Depression rocked most people's already-shaken faith in capitalism: it all seemed so irrational. There were perfectly functional factories, and plenty of people who needed work, but capitalism couldn't make it profitable for capitalists to open up those factories and hire those workers, so everyone just suffered. Despite promising a better life for everyone, capitalism had delivered the opposite.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module4/image14.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            This famous photo of a bread line in Louisville, Kentucky in 1937 captured the irony of American capitalism. While the mural in the background promises the “world's highest standard of living,” people unable to pay for food had to line up for meagre charity. Even this modest provision for the poor was uncommon in the 1930s; Louisville was in the midst of a flood and charity was offered where normally people would be left to starve.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:American_way_of_life.jpg">
               Margaret Bourke-White, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        The free market was punishing working people and bringing the world into terrible conflict; across the world, people looked to alternative ways to organize their economic lives. Socialist and communist movements gained millions of followers, and many were brought to power either by revolution or elections. In addition to Russia and Germany, workers in Hungary, Finland, Ireland, Iran, Mexico, Italy, Spain and dozens of other countries rose up in defiance of the war and poverty that capitalism had delivered.
      </p>

      <p>
        But the capitalist world did not take these challenges lightly. Even in the context of an economic meltdown, the governments of Britain, France, Canada and the US worked to undermine these socialist experiments, usually by military invasion. We will look more closely at the interactions between socialism and capitalism later in the course but, for now, it is enough to note that a growing majority of people in the world had lost faith in capitalism and only continued to engage with it because all other options were violently closed to them.
      </p>

      <p>
        Indeed, violence became capitalism's primary means of maintaining the system. Canadian workers demanding better wages and safety conditions were attacked by police in Winnipeg in 1919. American workers trying to form unions were hunted and killed by deputized police called Pinkertons. In Italy, the workers' strikes and protests were crushed by a new dictatorship that seized power and promised to “make the trains run on time.” This movement called itself fascism (named after the rods that Roman guards used to beat people in the streets), and the plan for making trains run on time was that any worker who complained would be thrown in jail or killed.
      </p>


      <figure>
        <img
          src="/src/assets/modules/module4/image15.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            The irrationality of capitalism is perfectly encapsulated by the harsh reality that thousands of Americans were starving during the Great Depression while crops rotted in the fields and cattle were culled. The reason why? It was unprofitable to sell them. As you imagine yourself as a hungry unemployed person at the time, read this description from Hanes and Hanes (2002): In California the hungry saw food being destroyed all around them. In 1932, in the Imperial Valley alone, 2.8 million watermelons, 1.4 million crates of cantaloupes, and 700,000 lugs of tomatoes were destroyed because they could not be sold. In Orange County, huge mounds of oranges were covered with thick oil to stop pilfering. The fruit rotted in full view of people who needed them.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo from North Dakota State University Archives
          </span>
        </figcaption>
      </figure>

      <p>
        This turbulent period of time in the 1920s and 30s culminated in the full rise of fascism in not just Italy but also Spain, Portugal, Finland, Bulgaria, Hungary, Japan, and most notably in Germany. Their goal was to curb any opposition to capitalism from common people and force them to work for whatever meagre pay the bosses offered. Fascism was almost always paired with obsessive and violent racism—Nazi Germany targeted Jewish people, fascist Japan targeted Chinese and Koreans. Although the governments of the west were initially quite sympathetic to fascism, they eventually recognized these new fascist powers as real capitalist competitors.
      </p>

      <p>
        The world was soon engulfed in another global war—this one even more destructive than the last, given the ‘improvements’ made to weapons technology. As in the First World War, the fight was largely over capitalism: would fascist Germany become the centre of the world capitalist system, or would the Anglo-American powers remain at the heart of the system?
      </p>

      <p>
        In the end, it was the Anglo-American powers that outlasted their rivals, though a lot of the actual fighting happened between Nazi Germany and the Soviet Union (26 million Soviet people died in their role in the anti-fascist alliance with the Allied powers). At the end of the war, the German and Japanese rival bloc had been defeated, and the Anglo powers were once again the undisputed kings of capitalism. But the Soviet Union had survived and, as I noted above, people around the world were again ready to re-evaluate the capitalist experiment and consider alternatives. We will look at this history in more detail in the second half of the course.
      </p>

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
