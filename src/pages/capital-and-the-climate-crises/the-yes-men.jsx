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
    l => l.path === "/capital-and-the-climate-crises/the-yes-men"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheYesMen() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Yes Men</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>The Yes Men</h2>

  <p>If the climate crisis carries the potential for full civilizational collapse, then it would seem urgent that we figure out why it keeps getting worse and stop it. The problem is that the very operating logic at the heart of our society seems to be working against us. </p>
  
  <p>We began this module talking about the way capitalism encourages businesses to simply keep doing whatever is profitable, even if that means making climate change worse. The video clips you are about to watch are going to illustrate what I mean by that, though it will be a lot more fun to watch than you might expect. </p>
  
  <p>So, before you read on, I want you to watch a section from the film <cite><a href="https://humberital-my.sharepoint.com/:v:/g/personal/n01012872_humber_ca/EeEISQE-11FArs2w--UH-SwBrHe9r-V1niDQ1_1ygCmdPQ?e=c6Dy1M">The Yes Men Fix The World</a></cite>. The rest of the film is also very good, and it&apos;s all <a href="https://www.youtube.com/watch?v=GG1XeixJqcI">available online</a>, but in the scenes you&apos;re watching, you will see two corporate pranksters pull off a hoax on the company Dow Chemicals. Dow bought Union Carbide, which had operated a chemical pesticide plant in Bhopal, India. That plant exploded in 1984, in a deadly disaster that killed some 2000 people immediately and affected up to 200,000 people with various illnesses over many years. Union Carbide manipulated its books to avoid a payout, and most of the victims were never compensated nor was the site properly cleaned up. </p>
  
  <p>The Yes Men pranksters tried to demonstrate the inhumanity of the company&apos;s response to this preventable tragedy at Bhopal by posing as company reps and offering to actually make amends. As you will see, they successfully exposed the company&apos;s shameful failure to compensate the victims of their explosion. For a brief moment, the world believed that the company was going to make a major payout to the victims: people in Bhopal cried tears of joy, and journalists at the BBC were amazed to be able to break good news for a change. </p>
  
  <p>And the capitalist market immediately punished the company, sending its stock into freefall. </p>
  
  <p>Have you watched the clips yet? If not, go watch them now. You&apos;ll be glad you did. </p>
  
  <h3>&lsquo;The Market Gives Dow a Spanking&rsquo;</h3>
  
  <p>In one short little vignette, we certainly learn something fascinating about how the capitalist market works. It may not be a total surprise to you, by this point in the course, but it is still remarkable to see it play out in the real world. </p>
  
  <p>So, when the capitalist market <em>thought</em> that Dow Chemical was going to take responsibility for its own mess and compensate people for the harm they had caused, the market &ldquo;gave Dow a spanking&rdquo; and sent the stock into freefall. Why? Because investors want profits, not good behaviour. The prospect of Dow doing the right thing by people it had hurt was going to cut into profits, so Dow was punished. </p>
  
  <p>So, why would a company like Dow ever actually do the right thing? It would make no sense for them. Beyond a little advertising and greenwashing to appear as though they care about the world in a superficial way, Dow (and every other company) are powerfully discouraged from taking any real steps that would be good for society if they are not profitable. Even when people are suffering from their own negligence. </p>
  


     <figure>
        <img
          src="/src/assets/modules/module10/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
      <figcaption>This memorial to the disaster in Bhopal is a reminder that the tragedy is still ongoing. When the Yes Men exposed the company&apos;s negligence it was 20 years after the disaster and nothing had been done to clean up the mess that was still making people sick. It is now 40 years later, the site is <a href="https://www.theguardian.com/cities/2019/dec/08/bhopals-tragedy-has-not-stopped-the-urban-disaster-still-claiming-lives-35-years-on">still toxic</a>, and the victims still have not been properly compensated.
      <br/>
      <span>

      <a href="https://commons.wikimedia.org/wiki/File:Bhopal-Union_Carbide_1.jpg">Luca Frediani uploaded by Simone.lippi</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>Meanwhile, on the flip side, a corporation that does enormous harm to people and the environment gets rewarded with profits! In the <a href="https://humberital-my.sharepoint.com/:b:/g/personal/n01012872_humber_ca/EUDCZTpcYFJCvzhVd4nugSEBPPjPwdQJb2w-q9Iu7aVnDQ?e=U5CseT">supplementary document</a> I gave you about the Canadian mining company Goldcorp, you&apos;ll note some pretty horrific details: </p>
  
  <ul>
  <li><strong>San Martin Mine, Honduras.</strong> The gold mine uses up most of the region&apos;s water, leaving communities with nothing but poisoned runoff that is brown, red, green, and sometimes orange. I&apos;ve been there and seen the effects on people; they develop terrible skin diseases, they lose their hair, many get cancer, and their babies are born with deformities.</li>
  <li><strong>Imperial Project, United States.</strong> This mine in California uses cyanide leaching to get at the ore. Cyanide is the deadly poison that is often used in murder mysteries (one drop in a drink kills a person.) Tons of it gets pumped into the ground, right on top of sacred Indigenous Quechen burial sites. Can you imagine if someone built a mine and dumped poison on your grandparents&apos; graves?</li>
  <li><strong>Alumbrera Mine, Argentina.</strong> Regular bursting of the company&apos;s pipelines has left toxic minerals scattered throughout the mine region. Again, major health catastrophes are the result.</li>
  <li><strong>Red Lake, Canada.</strong> When workers at the mine formed a union to protect themselves, Goldcorp used a variety of underhanded tactics to bust up the union, claiming that the workers&apos; &ldquo;standard of living was too high.&rdquo; The next year, a worker was killed at the crusher facility, but there was no longer a union to hold company accountable.</li>
  <li><strong>Marlin Mine, Guatemala.</strong> Indigenous communities opposed the mine as it was bringing them no benefits and many harms. Locals voted overwhelmingly against allowing the mine to be built. But, Goldcorp had friends in the Guatemalan government, so the police cracked down on the protestors. Two people were killed, and community leaders were charged with a litany of crimes and tied up in court, even while Goldcorp tried to bribe the municipality with a &ldquo;gift&rdquo; of $150,000 to grant them access to the land.</li>
  </ul>
  
  <p>For all of this harmful behaviour, Goldcorp was rewarded: in 2007, profits were around $460,000,000, but by 2011 they had grown to $5,400,000,000. The total value of the company that year was over $30,000,000,000. The company would <a href="https://www.mining.com/case-closed-newmont-goldcorp-becomes-worlds-no-1-gold-miner/">eventually merge</a> with another mining giant, making them the largest gold mining company in the world with a combined value upwards of $50 billion. </p>
  
  <p>All of this exploitation of people and the environment is a profitable business, and there cannot possibly be any incentive for Goldcorp to change its ways. If you were an executive of Goldcorp, why would you change? Poisoning land, disrespecting communities, breaking laws, and having people killed who oppose these injustices create handsome profits. </p>
  
  <p>So, Dow seems to do the right thing and gets punished. Goldcorp does great harm and gets rewarded. And this all works as a microcosm of what we are facing with climate change. A million different Bhopal disasters and San Martin mines, all playing out at the same time around the world with devastating consequences, all preventable if companies were motivated to be more careful. But every company is Dow Chemical and Goldcorp, understanding that to do the right thing would be punished by the market, so they have no real choice but to just keep driving us deeper into the climate crisis. </p>
  
  <p>In the last module, we talked about the long history of people trying to break away from capitalism. You can see why people might want to make that choice. It has a core logic that seems to be driving us headlong into disaster. </p>
  
  <p>Imagine if aliens were to land and we had to explain to them that &ldquo;yes, we are destroying the planet&apos;s ability to sustain human life, and yes, that means the human species might not survive another century, and yes, we know how we could prevent it but no, we are not going to change anything because, well, Amazon&apos;s gotta make profits and no, I don&apos;t get to enjoy those profits because I have three jobs and a leg of chicken costs $40...!&rdquo; </p>
  
  <p>I suspect the aliens would be confused. Maybe we should be too. </p>  
  
     

    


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
