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
    l => l.path === "/labour-and-capital/how-do-unions-work"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function HowDoUnionsWork() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>How Do Unions Work?</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

<h2>How Do Unions Work?</h2>

  <p>Let&apos;s very quickly look at how unions operate. As we do this, I want to emphasize something that may sound a bit radical. A union can be <em>whatever</em> its members want to make it. It can do <em>whatever</em> its members want to do.</p>
  
  <p>There are rules, regulations and processes that have been put in place by governments to organize and manage labour relations. But these rules mostly exist to contain the ambitions of unions and ensure that there is relative predictability for companies even when they have a unionized workforce.</p> 
  
  <p>We will look quickly at those rules and how things normally operate. But&mdash;bear with me here&mdash;if every single person who works in an Amazon warehouse decided to stop working tomorrow, would they all be thrown in jail? They would need to build a few new jails to house the <a href="https://www.statista.com/statistics/1324557/quarterly-number-of-amazon-employees/">1.6 million</a> Amazon workers (I suppose they could just use the warehouses).</p> 
  
  <p>The point is this: we know that corporations will try to push, bend, change, or fully break the law if it works to their advantage. Workers could do the same thing if they had the power to do so, and being united with other workers is the only way to accumulate that power. Individually, we are vulnerable and will be punished for any perceived infraction of labour law. United, workers can change those very laws by withholding the thing capital needs most: our hard work.</p>
  
  <p>Now having said all that, there is a general process that unions normally follow. The details are slightly different from one country to another, but they typically <a href="https://www.ufcw.org/start-a-union/">follow the same pattern</a>. Workers in any workplace have the legal right to form a union if a certain percentage of the staff vote in favour of it (often the threshold is that 2/3 of the workforce need to agree to it.</p>
  
  <p>In this process, workers can choose to create a brand new, independent union or they can join an existing network of unions as a small, local chapter. So, for instance, if you work at a Subway restaurant, you could create a brand new &ldquo;Subway Sandwich Artists Union&rdquo; or you could work with an existing union like UFCW (United Food and Commercial Workers) to become a local chapter of that larger union.</p>
  


      <figure>
        <img
          src="/src/assets/modules/module8/image5.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Amazon workers have struggled for many years to be allowed to form unions. These workers in Staten Island, New York were the first to finally get past all the hurdles and interference that Amazon used to stop them. They became the first Amazon workers union in 2023.
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Amazon_warehouse_workers_outside_the_National_Labor_Relations_Board_03.jpg">Joe Piette</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>The advantage of joining a bigger network like UFCW is that they have a lot of resources and experience already, and they can help a group of workers navigate the complicated world of labour relations. UFCW would have organizers who can help mobilize votes, activists who know how to run a safe picket line, and lawyers who can help workers understand the legal ramifications of the choices they make. UFCW would also have money set aside to help pay for things like pamphlets explaining what the workers want, picket signs and gates, and even money to help people pay their bills during a strike (since workers will not get paid by the boss during a strike!) When you join a union, you agree to contribute a certain amount of your wages to the collective pot for precisely these things. But this is usually a very small amount (because the whole point is that you don&apos;t make enough money!) so a small independent union might struggle to have enough resources, compared to these larger networks.</p>
  
  <p>These larger unions tend to focus on particular types of workers (UFCW supports the food and grocery workers, CUPE usually represents public employees, CAW generally serves auto workers, etc.) and they can often mobilize members from across their entire organization to support the needs of one local. For instance, if you created a small UFCW chapter at your Subway and went on strike, UFCW might ask workers from across all its unions to show up in support at your picket line. This would help you feel confident that you can stay strong and outlast the Subway bosses until they give you a fair contract.</p>

  <p>There are definitely disadvantages to being part of those larger networks, too. Sometimes the independent union is the way to go, like the union <a href="https://www.amazonlaborunion.org/">Amazon workers</a> recently formed in New York. We will discuss this below, but for now, let&apos;s stay focused on the general process.</p> 
  
  <p>Either way, once workers have a union, they negotiate the terms of their employment as a collective group, rather than individually. The workers vote for people to represent them in a process called &ldquo;collective bargaining&rdquo; where they meet with the boss and decide what the contract will be, covering everything from wages and benefits to workplace safety, hours, responsibilities, disciplinary processes and so on. Once the two sides agree to a contract, the entire workforce votes on whether to accept the new contract.</p>
  
  <p>If it is satisfactory, then those become the rules for the duration of the contract (usually both sides will agree to a few years&apos; length of contract.) If the majority of workers do not accept the offer, then a union will be in a position to legally go on strike. A deadline will be set, and if the boss does not make a better offer by the time of that deadline, the union will call a strike and the workers will walk off the job together.</p>


      <figure>
        <img
          src="/src/assets/modules/module8/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This famous image is sometimes attributed to the Winnipeg General Strike of 1919, but wherever it was taken, it illustrates the disgust that working class people had for those fellow-workers who betrayed their solidarity. Scabbing, which meant working during a strike, was once considered among the worst things a person could do. That culture of class solidarity has weakened in recent decades and we are encouraged to think only of ourselves. But the general idea remains with us&mdash;you might come across the expression “bootlicker” referring to someone who sucks up to bosses, politicians and other powerful people. While it does not have the same precise definition that “scab” has, it certainly captures a similar kind of attitude. The reason scabs were treated with such derision and disgust should be obvious: fighting for your rights as a worker is difficult and often dangerous, and it only works when people hold the line together. Scabs undermine that solidarity and, as such, put working people at greater risk.
      <br/><span><a href="https://commons.wikimedia.org/wiki/File:Strike_sympathizers_(LOC).jpg">The Library of Congress</a>, No restrictions, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>While a strike is happening, workers might set up picket lines to block access to the workplace. These are usually used to raise public awareness of the situation and cause a disturbance in the functioning of the company&apos;s business. Picket lines are also meant to stop workers who might not want to be on strike from continuing to work despite the strike.</p>
  
    <p>Such people are called &ldquo;scabs,&rdquo; and that may sound like <a href="https://www.mentalfloss.com/article/12690/why-are-people-who-cross-picket-lines-called-scabs">a terrible thing</a> to call someone! When workers first started organizing unions and strikes, one of the biggest problems was that the company would simply hire new people to take over their jobs, or convince enough of the workers to betray their co-workers and go back to the job without a new contract. From the standpoint of the striking workers, this would undermine the power that they gained by walking off the job together. So, people who tried to break that solidarity were given a suitably unpleasant title.</p>
  
  <p>We will return to this problem below, but again, let&apos;s stick with the technical details for just another moment. While a strike is happening, of course, the bargaining teams from each side might meet to discuss what would make a more acceptable contract. If the bosses make an offer that is better, the union might agree to put it to a vote, and if the deal is accepted, the strike will end and the new contract will be put in place.</p>
  
  <p>When workers go back to work with a union-negotiated contract, they also have a process set up to make sure the boss follows this contract. If a worker thinks that the boss has broken the terms that were agreed upon, the worker can file a grievance, and it will go in front of a government-appointed arbitrator who will examine the contract and the details of what happened.</p> 
  
  <p>It&apos;s not a perfect system because it relies on the arbitrator being fair and understanding the situation properly, but this way of doing things still gives the worker a lot more legal power than they would have without a union. Without a union, your only option if the boss breaks the terms of your contract is that you can sue them. Hope you&apos;ve got deep pockets to pay a lawyer!</p>
  

  

    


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
