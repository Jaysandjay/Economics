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
    l => l.path === "/capital-and-the-climate-crises/social-murder"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function SocialMurder() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Social Murder</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>Social Murder</h2>

  <p>So, let&apos;s flip the script for a moment. </p>
  
  <p>Okay, we live in an era that is obsessed with the individual. Each of us a precious snowflake, the main character of the movie, deserving everything we want regardless of the impact on anyone else, and no one else is going to interfere with our individual rights. Fine. </p>
  
  <p>But what happens when <em>bad</em> things happen to these precious individuals? Is it just bad luck? A result of poor individual choices? An act of the gods or fate? </p>
  
  <p>Actually, the individual problems in our lives are often a result of <em>social</em> problems, the very same social problems we want to ignore when we focus on our individual choices and desires. Let me explain. </p>
  
  <p>Disaster strikes. An earthquake hits a poor country and wreaks devastation, killing thousands of people, destroying homes, pulverizing water systems and sanitation lines and power grids. An already struggling people find themselves completely overwhelmed. &ldquo;What a tragedy,&rdquo; we say. &ldquo;This was an act of god, a terrible twist of fate that has punished these poor people. What a shame. Our thoughts and prayers are with the victims.&rdquo; And, just to show that we really care, we donate $20 to a charity that offers to help rebuild. </p>
  
  <p>But it&apos;s not that simple. Tragedy, twist of fate, act of god… these all make it sound like it was all just bad luck. But let&apos;s think about it more critically. The above example was based on the real experience of Haiti in 2010. Earthquakes can&apos;t be prevented, of course, as they are naturally occurring phenomena. But buildings and infrastructure <em>can</em> be built to withstand earthquakes. However, Haitian buildings and infrastructure were <em>not</em> built to withstand earthquakes, because <a href="https://www.theguardian.com/world/2010/jan/13/haiti-earthquake-aftermath-poverty-floods">the country is very poor</a>&mdash;so poor that millions of people live in shantytown dwellings, little more than a few sheets of tin, on the outskirts of impoverished cities. </p>
  
  <p>If Haiti and Haitian people weren&apos;t so poor, the earthquake would not have been so devastating. But as a capitalist civilization&mdash;for reasons that we have discussed at length&mdash;we do not provide adequate levels of wealth to all people. We prioritize the individual rights of those with money to use it however they like, and we do not force them to share it in any serious capacity. </p>
  
  <p>And so, <em>other</em> individuals who happened to be born poor in Haiti suffered the consequences. If we had prioritized the social&mdash;the greater good&mdash;we might have insisted that all buildings constructed in an earthquake zone should be made to withstand these inevitable events. But that would have trumped the individual rights of people like Galen Weston or Elon Musk, since we would have had to tax their wealth in order to do this. </p>
  
  <p>This is but one example. We could apply the same kind of critical thinking to many other situations, and we don&apos;t have to go as far as Haiti to find them. At Lubicon Lake, in Alberta, <a href="https://www.cbc.ca/news/canada/calgary/cree-band-supporters-protest-outside-pipeline-company-meeting-1.760237">Indigenous people protested</a> when pipelines were built through their territory against their wishes. The Cree people who lived there insisted that the pipeline was dangerous and unsustainable, and that the individual rights of the oil and gas companies should not trump the greater good of protecting their community from a toxic spill. The pipeline went ahead and, sure enough, <a href="https://www.thestar.com/news/insight/2011/05/09/alberta_oil_spill_cleanup_cant_come_soon_enough.html">it burst in 2011</a> wreaking havoc with the local natural ecological systems and creating major problems for Lubicon Lake and beyond. </p>
  
  <p>Or we could talk about the terrible spill in <a href="https://theprovince.com/opinion/nikki-skuce-and-christine-mclean-b-c-yet-to-follow-mount-polley-recommendation-toward-zero-failures">Mount Polley</a>, British Colombia in 2014. A tailings pond (a structure built to contain the toxic sludge created by industrial processes) was overfilled, and it burst, sending the sludge right into the pristine waterways of northern British Colombia, contaminating huge swaths of water and land mostly populated by Indigenous people. Imperial Metals had been warned that this pond would breach earlier in the year, but they ignored the warning, preferring not to spend the money it would cost to upgrade the tailings pond. The company prioritized its individual desire for profit over the greater good of us all, and the mine <a href="https://thetyee.ca/News/2022/08/03/BC-Mount-Polley-Pumping-Waste-Quesnel-Lake/">re-opened in 2022</a> without having solved the problems that caused the disaster in the first place. </p>
  
  <p>More recently&mdash;and not far from Toronto&mdash;there was a horrific train derailment in <a href="https://www.theatlantic.com/science/archive/2023/03/how-deregulation-enabled-train-disasters-like-east-palestine/673502/">East Palestine, Ohio</a>. More than 100,000 gallons of a cancer-causing vinyl was thrown into the water and soil; fires were intentionally burned to try to prevent a full-fledged explosion, but the fumes were so toxic that thousands of people had to be relocated. But with nowhere else to go, and having not been provided with enough money to cover a move, most people moved back to a place that is now highly toxic. People affected by the disaster are <a href="https://grist.org/accountability/in-east-palenstine-a-nightmare-that-never-ends/">furious</a>, but no one seems interested. In fact, the entire province of Ohio and big cities like Cleveland may be drinking <a href="https://www.clevescene.com/news/how-east-palestine-rail-disaster-could-impact-ohios-soil-drinking-water-41593044">poisonous water</a> for years. </p>
  


    <figure>
        <img
          src="/src/assets/modules/module10/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
      <figcaption>An eerily similar derailment took place just north of the border in Canada, about a decade earlier. Again, the rail industry had been deregulated&mdash;safety and environmental rules eliminated to boost profits for the owners&mdash;and it led to an explosion at a town called Lac-Mégantic in Quebec. Forty-seven people were killed, some burnt alive in the fireball so hot that their shirts melted into their skin. Safety regulations might have cut into the Montreal, Maine and Atlantic Railway company&apos;s profits, but they would have also prevented 47 gruesome deaths that ought to belong only in horror movies.
        <br/><span><a href="https://commons.wikimedia.org/wiki/File:Lac_megantic_burning.jpg">Sûreté du Québec</a>, <a href="https://creativecommons.org/licenses/by-sa/1.0">CC BY-SA 1.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>The disaster was caused by a railroad industry that was committing a whole range of unsafe practices in order to save money. In fact, railroad workers voted to go on strike only a few months before the disaster, specifically demanding that safety measures be improved. Joe Biden&apos;s government intervened to <a href="https://www.leftvoice.org/the-ohio-train-derailment-is-on-bidens-hands/">block the railroad workers</a> from going on strike (making the strike illegal), which protected the companies from having to make the trains safer. The result was this disaster. </p>
  
  <p>In all of these cases, what we see are corporations pursuing their individual rights at tremendous cost to the public. Prioritizing the social does not mean we do not care about individual people. Individual people suffered in East Palestine, Mount Polley, Lubicon Lake, and any other such case we look at. </p>
  
  <p>More than a century ago, <a href="https://marxistsociology.org/2022/09/why-a-19th-century-concept-of-social-murder-is-very-much-relevant-today/">Friedrich Engels</a> coined the term &ldquo;social murder,&rdquo; as a way of describing situations where people died who would have lived, not because one person killed them, but because a society created the conditions for them to die. Engels would have been talking perhaps about workers dying from black lung after working in coal mines, but we could apply his idea in modern times to the millions of people who died of lung cancer from smoking cigarettes while the tobacco industry lied and claimed that there were no health risks from smoking. </p>
  
  <p>If you think back to the documentary <cite>The Corporation</cite>, you might recall their discussion of a book called <cite>The Ecology of Commerce</cite>. In that book, the author describes social murder in this way: </p>
  
  <blockquote>When McDonnell Douglas deceives government regulators about the safety of an aircraft and people die, what shall we call it? When Proctor & Gamble dumps chemicals in a Florida waterway that kill wildlife and send poisons up the food chain to be eaten by people, how shall we name it? When Dow Corning does not inform breast implant recipients of evidence it held back for 18 years detailing potentially damaging effects of the materials involved, has a crime been committed? </blockquote>
  
  <p>When we think about our society <em>as a society</em>, and not just a collection of individuals, we begin to recognize that, every day, we allow a great deal of harm to be done to us. To us all, as a society. It may not be immediately noticeable&mdash;like chemicals leaching slowly into a river system or <a href="https://www.sciencenews.org/article/microplastics-human-bodies-health-risks#:~:text=What's%20more%2C%20a%20study%20of,lobes%2C%20researchers%20in%20England%20reported.">microplastics</a> gradually accumulating in our bodies&mdash;but it begins with an informed decision by some business or businesses, it involves government agencies looking the other way, and it ends with people being hurt and killed. </p>
  
  <p>Social murder, dramatic as it may sound, is actually an apt description. </p>
  

      

    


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
