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
    l => l.path === "/adventures-in-capitalism/the-future-and-the-past"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheFutureAndThePast() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Future and the Past</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
  <h2>The Future</h2>

  <p>One valuable way to think about innovation under capitalism is to think in concrete, material terms about why capitalists innovate. What is the motivation for innovation under capitalism? </p>
  
  <p>We know that it all boils down to profits for the capitalist firm, and not out of &lsquo;greed&rsquo; as much as pure necessity. Even the nice capitalist has to make profits if he or she wants to remain a capitalist. So, when a capitalist decides to invest some of what would be their profits into innovation, what will they invest in? </p>
  
  <p>If you look at the innovations that do have their origins in corporate investment, you notice a pattern: they are mostly technologies that made workers more productive. Think back to the Fordist era and the creation of factories with conveyor belts and machines that &lsquo;allowed&rsquo; workers to stand in one place and produce more car parts in the same amount of time. There have been real advances in machine technologies like these; in the 1980s and 90s it was robots introduced to auto factories, and increasingly we will see AI-style machinery in the workplace. </p>
  
  <p>It&apos;s interesting because in the first half of the Twentieth Century,  people often felt excited about the future. People imagined a future with flying cars and individual jet packs and a whole range of machines and robots that would make our lives easier. </p>
  

  
  <p>And this is what I want to highlight: people believed that new technologies would free us from having to do boring, repetitive, menial, or heavy labour. With machines doing most of the work, we would all be able to enjoy a huge amount of free time! We would be relieved of drudgery and free to explore art, science, music, sex, sports, and whatever other hobbies or pursuits caught our interest. </p>
  
  <p>We were right to think this: so much of the technology that has been developed in the last century should make our lives easier. And yet, we work as much as we ever have. Robots didn&apos;t free us up to pursue our interests, they freed us up to do other menial or difficult tasks. Capitalists took advantage of each new technology to squeeze more labour out of its workers and cut costs, and the result was that the dream of a more leisurely future disappeared. I doubt any of you reading this right now believe that in 40 years we will all be relaxing while AI does the work. We know the capitalist world too well to believe that. </p>
  
  <p>So, instead of simply making life better, new technologies were mobilized to generate greater profits for the rich, at the expense of the poor. The advent of electrical lighting transformed life in cities, but what spurred it forward more than anything was factory-owners&apos; desire to keep the factories running through the night. The creation of laundry machines relieved women of having to wash clothing by hand, but that time would increasingly be filled by more time spent at waged jobs as families became less and less able to survive on a single-income. </p>
  
  <p>So, when innovation has happened under capitalism, it has usually been motivated and applied to the task of making exploitation of working people more effective. In this context, it is interesting to think back to some of the earliest anti-capitalists, the Luddites in England, who saw industrial machines as crucial to capitalist exploitation, and committed acts of sabotage against those machines. Looking back, they may have had a point. </p>
  
  <h3>The Past</h3>
  
  <p>There&apos;s one other important window into the question of capitalist innovation. We have seen the kinds of innovations capitalism typically generates: either machinery that makes our work more productive (i.e., profitable) or slight adaptations of existing products like the latest smartphone or gaming platform. It&apos;s not that these things are all bad. I like my PlayStation. </p>
  
  <p>But given the huge challenges we face as a species in the coming decades, I want to know whether capitalism is equipped to provide us with the kinds of technologies we will need in order to survive, and that doesn&apos;t appear to be the case. But maybe it is unfair to blame capitalism&mdash;maybe all technologies are slight adaptations, and these truly groundbreaking technological advances don&apos;t really happen. </p>
  
  <p>Nah, they used to happen. Not every day, mind you! But humanity has accomplished incredible things by innovating; it is arguably what gave us such a luxurious position vis-à-vis the other forms of life on this planet. Don&apos;t believe me? Consider the following.  </p>
  <p>Agriculture. For real. Just pause for a second and think about agriculture. </p>
  <p>We take it for granted now, but tens of thousands of years ago, humans couldn&apos;t really form permanent structures and civilizations because we had to follow the food. But at some point people realized that they could plant seeds in the ground and that they would grow into edible crops in several months. This practice completely transformed what it meant to be human. </p>
 

       <figure>
        <img
          src="/src/assets/modules/module12/image15.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Agriculture emerged gradually in several different places&mdash;in what is now Egypt, Syria, Mexico, China and elsewhere&mdash;around 10,000 years ago. That makes it about 9,700 years older than capitalism!
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:C%2BB-Agriculture-Fig3.PNG">no idea - see source</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>With agriculture, people could build permanent settlements, which allowed for the flourishing of education, culture, engineering and so on. We literally wouldn&apos;t be here if humans hadn&apos;t developed agriculture. And I probably don&apos;t need to tell you that agriculture was not a product of capitalist competition. Quite the opposite! It was facilitated by cooperation, motivated by a desire to create a more stable life for all members of a society. </p>
  <p>And by the way, agriculture had both positive and negative consequences for humanity, as many technologies do. Yes, it allowed for permanent settlements and great stability, but this also meant that wealth could be accumulated more easily and power could concentrate in some peoples&apos; hands over others. So, I&apos;m not here to pretend that every technology is always good in every way. </p>
  <p>But what is important here is that other types of human societies were structured in ways that could allow for technological advances that completely changed the game. And we clearly need that right now! </p>
  <p>By the way, agriculture is only one of many completely revolutionary advances humans developed before anyone knew about &ldquo;supply and demand&rdquo; and &ldquo;profit margins.&rdquo; Let&apos;s look at a few more: </p>
  <p>Irrigation: bringing water from the seas to inland areas so that you could grow crops in different places. </p>
  <p>Navigation: making maps of the seas and the stars so that people could travel over great distances and know where they were going, opening up relationships between peoples that would otherwise have never known of one another. </p>
  <p>Writing! Can you imagine what a difference the technology of writing made? You could record history. You could send messages over great distances and through time. Language is one of the most complicated things humans do, and capturing it in a semi-permanent form is incredible. Writing was not invented so that one business could get an edge over its competitors. It was developed out of the desire for human social expression. </p>
  <p>How about music or art or architecture? Tens of thousands of years of human expression, attempts to make sense of our place in the world and the reason for our existence, enriching what it means to be alive, based on some pretty incredible technologies. Think about music&mdash;it is the intentional manipulation of soundwaves using carefully designed tools such that the frequencies produced can have an emotional impact on those who receive them. </p>
  <p>Sounds like science fiction! But this is the majesty of the human condition. We can put our minds to something so complex and be moved by one another&apos;s use of these signals. Katy Perry and Nickelback notwithstanding, music and art is a tremendous example of what can be created by people working together for no other reason than the enrichment of our lives. </p>
  <p>All of this suggests that Milton Friedman&apos;s claim about capitalist innovation is&mdash;at best&mdash;short-sighted. Businesses will innovate, sure, but only in narrowly-defined ways that serve immediate and usually profitable functions. These innovations may not always be what is best for us, as people, even if they are good for the profits of some corporation. </p>
  

     

    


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