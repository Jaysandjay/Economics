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
    l => l.path === "/labour-and-capital/the-challenge-ahead"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}
  export default function TheChallengeAhead() {

  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Challenge Ahead</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>The Challenges Ahead</h2>

  <p>I don&apos;t mean to suggest that organizing unions and strikes is easy. It&apos;s hard to get everyone in one workplace to agree on anything, especially something that could have such an impact.</p> 
  
  <p>When workers try to form a union, management will always place enormous pressure to try to stop them, including threatening to fire workers involved in the union drive. Similarly, when workers go on strike, there are so many pressures they face. How will they pay their bills while they are on strike? What if the company just replaces them with “scabs” who do the work they used to do? What if some workers want to stay on strike and some want to go back? How will everyone be able to stick together? I can tell you from my own experience that these situations can be very intense, and you will see the very best and worst of your co-workers as you struggle together to figure these things out.</p>
  
  <p>Ultimately, it all comes down to one fundamental issue. The economic power working people can generate relies upon their being <em>united in solidarity</em> with one another; one worker alone is weak, but thousands of workers acting together have an enormous impact.</p> 
  
  <p>Unfortunately, looking around in the 2020s, it is clear that we are often deeply divided. We fight amongst ourselves over silly things. We argue over what jobs are &apos;real,&apos; who deserves more, who is lazy and who has &apos;grindset,&apos; and we compete over who loves their job and their boss the most. We let ourselves get manipulated into fighting about every aspect of our identity <em>except</em> <a href="https://kfor.com/news/paramedics-response-to-burger-flippers-making-15hr-goes-viral/">our shared experience as workers</a>&mdash;something I will return to later in this lesson.</p>
  


   <figure>
        <img
          src="/src/assets/modules/module8/image15.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This image of a worker on an oil rig in 1938 conjures up the stereotypical feeling of the &apos;working class.&apos; But the working class, as you now know, is filled with men and women of all races doing all types of work. Different jobs might exploit different skill sets or parts of our personality, but any person whose labour is generating wealth for someone else is a worker. When you get home tired after doing something difficult for several hours and commuting across the city to get there, and you barely have the energy to make dinner or do your reading for your economics course… you are a worker, just like the man in this photo!
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Title-_Life_-_Oil_(8553952439).jpg">Robert Yarnall Richie</a>, No restrictions, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

 
  <p>We are spread out across the world, across our cities, even sometimes within our own workplace. Some jobs are structured to have us disconnected from our co-workers and isolated in our work. It is hard to build links of solidarity when you spend most of your time alienated from other workers.</p> 
  
  <p>Even if you do talk to your co-workers regularly, you might not feel comfortable talking about your working conditions. Can you trust that everyone feels the same way? If you complain about your manager, will people agree with you, or will someone tell the manager what you said? If Amazon is telling everyone to <a href="https://www.youtube.com/watch?v=AQeGBHxIyHw&ab_channel=WholeWorker">snitch on co-workers</a> when they talk about unions, can you trust your co-workers to keep their mouths shut if you bring it up? Some workplaces even try to forbid discussing pay with colleagues, although this is a protected right for some.</p> 
  
  <p>We&apos;ve discussed the problem of scabs&mdash;workers who cross their own picket line&mdash;and there are <a href="https://www.rankandfile.ca/what-are-we-going-to-do-about-scabbing/">many versions</a> of this phenomena, where workers side with their bosses against co-workers. These workers generally believe that the safest path for them is to be a good worker and earn the boss&apos;s goodwill. Statistically speaking, this strategy does not usually work out the way the scabbing worker expects but, in some cases, knocking down your co-workers to get a leg up might someday land you a low-level management role. </p> 
  
  <p>But while they don&apos;t help themselves much, scabs are very useful for the capitalist class. They remove the leverage workers gain by walking off the job, making it much easier for bosses to continue &apos;business as usual,&apos; and that is why striking workers will try to block scabs from entering the workplace. The smart capitalist will use scabs to drive a wedge between workers, and they will <a href="https://nypost.com/2022/07/27/starbucks-barista-blasts-whining-coworkers-its-your-job/">amplify scabs&apos; voices</a> to make it seem like the angry workers are being &apos;unreasonable&apos; and the scabs are the &apos;reasonable&apos; ones. It&apos;s interesting how this fundamental aspect of modern economics comes down to a kind of psychological warfare!</p>
  
  <p>Not knowing whether you can trust your co-workers plays to the advantage of the capitalist, so from their perspective, they will often try to foster that distrust. Sometimes it is very obvious; maybe a manager is instructed to play favourites and get employees competing against each other for bonuses. Other times it can be quite subtle; the company will seem like it wants everyone to get along until the workers threaten to go on strike, and then suddenly the company is sending everyone emails suggesting that union leaders are lying to their members and that a strike will be harmful for everyone.</p>
  
  <p>The smart capitalist knows that if the workers are united and feel confident in standing up against injustice, this will ultimately be bad for the company&apos;s profits. So, the smart capitalist will find ways of undermining that solidarity, bribing some workers with minor rewards for loyalty and punishing others for their insubordination.</p> 
    
  <p>This statement is true not just of individual capitalists but of the class of capitalists as a whole. This is why so much media is designed to stoke the divisions between us. Whenever Starbucks workers are organizing to form unions, I see news articles and twitter threads about how baristas are not &ldquo;real workers.&rdquo; The suggestion is that &ldquo;real workers.&rdquo; are manual labourers in factories or oil rigs, and someone making coffee has nothing in common with those &ldquo;real workers.&rdquo;</p> 
  
  <p>But as this lesson has suggested, everyone who is paid a wage in exchange for their exploited labour is a worker, regardless of what type of labour they do. Capitalism itself does not see a difference! Amazon employs workers doing everything from organizing warehouse shelves to designing special effects on Prime-exclusive TV shows. But the profits that come out at the end are all the same. Money is money, exploitation is exploitation. Workers in garment factories, on construction sites, in call centers, gas stations, retail shops, or IT departments, they all share the fundamental dynamics of being in the working class.</p> 
  
  <p>Of course, some working-class jobs pay better than others. This is another way that we find ourselves divided, and it can be hard to overcome. Maybe you know someone at your workplace who was a co-worker, but got promoted to a low-level supervisor position. Suddenly they are acting like they are the CEO, bossing you around and acting like there is nothing more important than the needs of the company. This situation can be very frustrating, and it drives a wedge between people who, fundamentally, have more in common with each other than the people at the top.</p> 
  
  <p>But, again, the smart capitalist knows that paying one person a little bit more than the person beside them will undermine solidarity and pit those people against one another, instead of having them work together to improve the situation for both of them.</p>
  
  

     
    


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