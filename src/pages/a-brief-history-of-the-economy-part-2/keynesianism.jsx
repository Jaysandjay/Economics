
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
    l => l.path === "/a-brief-history-of-the-economy-part-2/keynesianism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function Keynesianism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Keynesianism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Keynesianism </h2>

      <p>
        The basic premise for this new approach to capitalism was provided by economist John Maynard Keynes, and the system is sometimes called Keynesianism in his name. It's not an easy word to spell or pronounce (KEEN-ZEE-AN-ISM) but it was the basis for the new Golden Age, which would last from about 1945 until the middle of the 1970s.
      </p>

      <p>
        Keynes saw the same problem we talked about last week. Capitalism repeatedly goes into crisis because the workers are exploited too heavily and can't afford to buy anything. So, he proposed that the government place heavier taxes on the rich and re-distribute that money back to working people through a range of different policies that would keep people in a position to spend money purchasing the products the capitalists wanted to sell.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module5/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            John Maynard Keynes, pictured here in 1933, actually died in 1946 before his ideas had fully been implemented. Many felt that his economic analysis was contradictory and confusing, and Keynes himself had begun to backtrack from his own positions by the end of his life. Nevertheless, the central ideas in his work became the foundation for the capitalist welfare state in the Golden Age.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Keynes_1933.jpg">
               See page for author, 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

    
      <p>
        From this basic starting point, the leaders of the core capitalist countries re-oriented their approach to managing the capitalist system. For the first time, they really did manage it. In the past, they had essentially let the free market do its thing, intervening only in disputes between capitalists and to police the poor and keep them in line and working. But now, the government would actually set rules and create a framework within which the market would be regulated.
      </p>
    
      <p>
        As I mentioned, the highest-earning companies were now to be taxed at a much higher rate. At its height, the wealthiest Americans paid nearly 90% of their earning back to the government in taxes! This new arrangement still left them with a lot of wealth, but it meant that the government had a huge pool of money to improve the conditions of life for the working classes.
      </p>
    
      <p>
        The government used this money to build better infrastructure and provide services for people that would free up their time and money: parks, playgrounds, hospitals, highways, schools, public transportation, post offices, welfare, food banks, fire departments, and so many other things that served the public. With the exception of the United States, most countries also created national health care systems so that all people could be provided with free medical care.
      </p>

       <figure>
        <img
          src="/src/assets/modules/module5/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>
            As you can see from this graph, US citizens during the Golden Age paid a considerable amount more in taxes, especially if they had higher incomes. The graph adjusts 1961 dollars for inflation so that you can see a true comparison. The highest brackets in 1961 paid more than 90% of their considerable earnings back to the government to pay for public services! Today, the highest bracket is less than 40%, meaning the rich keep more of their money and the government has less to spend on those services that we all use. Corporate taxes followed the same pattern: in the 1960s, corporations paid up to 50% taxes on their earnings; today the highest bracket is just 21%. Canadian tax codes have followed similar trends.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Courtesy of Humber College
          </span>
        </figcaption>
      </figure>

      <p>
        Meanwhile, all of the money the government spent on these things was recycled back into the system. Today, we will often hear people complain about “government spending” as though it is inherently bad. But whether it is good or bad probably depends on how the government is spending money! When the US government used tax money to build the interstate highway system, it meant that hundreds of thousands of working people got jobs to build it. Those jobs paid relatively well because part of the purpose was precisely to give people good jobs so that they would have enough money to buy things.
      </p>
    
      <p>
        Indeed, while we might be starting to feel sad for the capitalist businesses paying such heavy taxes to fund all of this, let's check in to see what this looked like for them. Yes, they paid a lot in taxes. But when the US government needed concrete and steel and tool and equipment to build the highways, it was capitalist businesses that suddenly had a customer. The government was taking money in taxes but pumping a lot of it back into the economy. Plus, all those workers with good jobs were now in a position to spend it on whatever they wanted. Maybe a new car to drive on these new highways.
      </p>
    
      <p>
        Speaking of which, all of this investment in public infrastructure served capitalism in other ways too. If you were a company that had to transport goods across the country, the new highway system might make it much easier and faster to get things from one place to another, which would save you money and make your process more efficient. So, this government spending was designed to benefit the system as a whole.
      </p>
    
      <p>
        And it did! Profits were strong for nearly 30 years, and at the same time, wages for workers went up and their lives were materially better.
      </p>


      <h2>Government Spending</h2>

      <p>
        Think of it this way. If you have ever played the board game Monopoly, you'll know that, if you play long enough, someone eventually owns all the property and takes everyone else's money and then the game is boring and pointless. But if you're the one winning, you want to keep the game going, right? So maybe you say to your friends, “hey why don't you take some of my money so we can keep playing? Here's a gift of $10,000, good luck!” Now you can keep playing because your friends have enough money to keep spending money every time they land on your property.
      </p>
    
      <p>
        Just as in the Monopoly game, the Keynesian welfare state was framed as a benevolent gift from the government, but these policies fundamentally served the purpose of saving money for working people so that they could turn around and spend that money buying things. If your health is good, and your kids are safe at school, and you're making good money at your job, then you can afford to buy a car, go on holidays, go to a restaurant, etc.
      </p>
    
       <figure>
        <img
          src="/src/assets/modules/module5/image6.png"
          style={{ width: "30%", height: "auto" }}
        />
        <img
          src="/src/assets/modules/module5/image7.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            There is a reason that Monopoly so perfectly recreates the dynamics of capitalism. It was created for precisely that purpose! The inventor of the game was a political activist named Elizabeth Magie, and she initially called it “The Landlord's Game” (click the picture of the game board above to view a larger version) and meant it to serve as a criticism of capitalism. In addition to the base game, she created an adaptation that included a progressive tax rate which balanced the game and made it impossible for one player to dominate. But capitalism itself intervened: Magie's game idea was stolen by a man named Charles Darrow, who sold the rights to the game to Parker Brothers, who then called it Monopoly and turned it into a celebration of the very dynamics Magie was critiquing. You can learn more about this story in this PBS documentary.

          <br />
          <span style={{ fontSize: "x-small" }}>
            Top photo
            <a href="https://commons.wikimedia.org/wiki/File:Lizzie_Magie_-_My_Betrothed,_and_Other_Poems.jpg">
               by Unknown photographer, 
            </a>
            Public domain, via Wikimedia Commons Bottom Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Landlords_Game_1906_image_courtesy_of_T_Forsyth_owner_of_the_registered_trademark_20151119.jpg">
                Thomas Forsyth: "Yes, you have permission to use the image. If allowed please put a credit / link to my website: LandlordsGame.Info", 
            </a>
            Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        It is also around this time that working people were legally allowed to form unions and go on strike to demand better wages. After centuries of letting bosses literally hire armed thugs to attack workers who complained, the government was now insisting that companies negotiate in good faith with their workers. We will talk more about this later in the course, but it was a major improvement for working people (and one that has almost totally evaporated by the 2020s).
      </p>

      <p>
        Again, allowing workers to unionize was not necessarily out of the goodness of their hearts; it was a way of protecting capitalism from itself. Because left to its own devices, capitalism would exploit workers until they had nothing left. But exploiting workers so much had harmed the system overall. This outcome is what Keynesianism was trying to address. On the surface, the welfare state helped average, working people to live better lives. More fundamentally, it was a way of preserving and protecting the system that enriched the capitalists.
      </p>
    
      <p>
        But the Golden Age couldn't last forever. It was designed to make life a little better for working people, and life was better for a large section of the working classes in capitalist countries. People spent the money they earned and the popularity (i.e., the 'threat') of socialism declined in those core capitalist countries.
      </p>

      <h2>Not All That Glitters is Gold</h2>
    
      <p>
        Of course, not everyone was included in this Golden Age. Sure, it was a good time for white workers, especially men, in Anglo-America and Western Europe. But ask African-Americans what they thought of the 1960s, and they will talk about segregation, violence, exploitation. Ask women in the US and Canada, and they will tell you that although they were finally allowed to have bank accounts of their own, they were not permitted to hold credit cards or qualify for business loans or mortgages in their names. Ask Indigenous people in Canada, and they will tell you about poverty, isolation, and residential schools. Ask the people whose countries were still colonized by Europe or dominated by America—people in Vietnam, Algeria or Guatemala—and they will tell you about the violence brought upon them by the colonial powers. So, it was not all singing and dancing and the good life for everyone. Capitalism still excluded a lot of people from its rewards.
      </p>

      <p>
        Nevertheless, the Golden Age seemed to suggest that capitalism could work for everyone, if governments exercised some thoughtful regulations. It was the first time in capitalism's history that life genuinely got better for some working people and a person could easily think, “well this is good; why don't we keep doing this and include more people in it?”
      </p>
    
      <p>
        Unfortunately, Keynesian capitalism had two problems. First, all those people who were excluded still hated it and wanted a better life. Much of the wealth that was shared during the Golden Age was wealth that was extracted from those workers who were not white and did not live in Anglo-America. These marginalized people were justifiably angry and fighting back—think of the Black Panther Party, radical feminism, the American Indian Movement, or the wars in Vietnam, Algeria and Guatemala. Capitalism had pushed its worst edges farther away from the centre, but it still needed to exploit someone. And those people were pushing back, as we will discuss later in the course.
      </p>
    
      

       <figure>
        <img
          src="/src/assets/modules/module5/image5.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            The Black Panther Party is usually remembered for its willingness to use arms in defence of black communities, but what is often forgotten is that it was an explicitly anti-capitalist party, which drew attention to the fact that black people were being legally and systematically excluded from the benefits of the Golden Age and heavily exploited to produce the wealth that white Americans were enjoying. Click the image above to view a larger version.
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://commons.wikimedia.org/wiki/File:Crowds_gathering_outside_New_York_Stock_Exchange.jpg">
              Associated Press,
            </a>
             Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        Its second problem was closer to home: after three decades of Keynesianism, the core logic of capitalism started to catch up. Think back to that Monopoly game, where you gave a bunch of money to your friends to keep the game going. Yes, it meant that for a time they could afford to bounce around the board and pay rent on your properties. But you didn't give them the properties! So, all that money you gave them, they will eventually pay back to you. And then what? Do you give them more money? Only for them to pay it back to you? How long does this cycle continue?
      </p>

      <p>
        Keynesianism was trying to address a fundamental problem in capitalism, and it couldn't quite solve it. It helped at first, but eventually, businesses still found that they couldn't make enough profits and needed to find a way to break free of the new arrangement and unleash their full exploitative potential. In the early 1980s, they got the people in government that they needed, and the welfare state was blown apart. Capitalism would once again be a lean, mean, exploiting machine.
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
