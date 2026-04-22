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
    l => l.path === "/adventures-in-capitalism/the-elon-con"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheElonCon() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Elon Con</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
  <h2>The Elon Con</h2>
<p>We can&apos;t really talk about capitalism and innovation without taking stock of the most notorious rich guy of the 2020s: Elon Musk. Musk would not be significant enough to warrant mention in any discussion of innovation if not for his briefly-successful marketing campaign to frame himself as some kind of genius. This marketing partly worked in the 2010s because he had <a href="https://i.redd.it/user-numberonecatwinner-shares-his-experiences-with-elon-v0-hd8tugbf632a1.png?s=df204fa98cf79d2e7b58d35c7f46f493c8151fbe">handlers at the companies</a> where he worked who kept him mostly out of the spotlight, but once he emerged in full control of his public image, he promptly made a fool of himself by massively overpaying for the ownership of Twitter and <a href="https://www.vanityfair.com/news/2023/05/elon-musk-twitter-valuation">driving the platform into disaster</a>. </p>

<p>But there are still people who believe Musk was an innovator, and so a quick cataloguing of his failures serves as a useful window into modern capitalism. Tesla is, of course, his most successful venture. Elon Musk purchased the company, which was named after a real nineteenth-century innovator, Nikola Tesla, and produces electric cars. Electric cars are not a new technology; they were invented in Nikola Tesla&apos;s era, in fact, but the oil and gas industry <a href="https://en.wikipedia.org/wiki/Who_Killed_the_Electric_Car%3F#:~:text=Who%20Killed%20the%20Electric%20Car%3F%20is%20a%202006%20American%20documentary,EV1%20of%20the%20mid%2D1990s.">lobbied to have electric cars sidelined</a> in favour of gas-fueled vehicles. </p>

<p>So, Musk played no role whatsoever in the technology itself, here, but still, on the surface it would appear he contributed something positive by helping to spur a transition to electric vehicles. But, not content to simply create cars with less carbon footprint, he insisted on outfitting his Teslas with a needlessly dangerous &ldquo;self-driving&rdquo; function that has routinely caused horrific crashes, leading to hundreds of deaths and regular recalls of the cars. </p>

<p>The net effect here is that Elon Musk used his inherited wealth (from his father&apos;s emerald mine in Apartheid South Africa) to purchase a company that produced an already-existing technology and then promptly made it worse. And keep in mind, this is his most successful venture. </p>

<p>Given his investment in the car industry, it shouldn&apos;t be a shock that he simultaneously and successfully <a href="https://qz.com/1165724/elon-musks-comments-about-public-transit-hurts-everyone#:~:text=Recently%2C%20Elon%20Musk%20shared%20his,serial%20killer%2C%20OK%2C%20great.">lobbied against</a> the much more efficient and equitable solution to carbon-emitting cars: public transit. Better public transit makes a much bigger dent in our carbon emissions than electric cars, and it would also mitigate urban congestion. </p>

<p>But Elon can&apos;t make money from it, so instead he floats silly alternatives that almost seem intentionally unserious. This excellent five minute video <a href="https://www.nytimes.com/2022/10/13/opinion/elon-musk-boring-loop.html">illustrates the absurdity</a> of Elon Musk&apos;s &ldquo;Hyperloop&rdquo; and &ldquo;Boring Loop&rdquo; projects&mdash;dangerous, inefficient, costly to build, and totally incapable of solving the problem of car congestion&mdash;while pointing out that the obvious solution to his terrible designs is to build more and better trains. </p>
<p>He is also trying to build rockets to take rich people to Mars, but <a href="https://www.theguardian.com/science/2023/apr/27/debris-blast-from-spacex-rocket-explosion-faces-environmental-scrutiny">they keep blowing up</a>, causing a lot of needless pollution and emissions. We already invented rockets, as you know, and we&apos;ve already sent rovers much further than Mars. So, Elon isn&apos;t doing anything new but&mdash;like the OceanGate submersible disaster&mdash;he is recreating an existing technology badly. His real interest in space, of course, is in <a href="https://www.bloomberg.com/news/articles/2020-09-17/elon-musk-s-starlink-wants-to-beam-broadband-internet-from-40-000-satellites#xj4y7vzkg">filling it up with satellites</a> to try to wedge into the wireless communication industry. No invention here, just more junk in space to try to pad his wallet. </p>


    
      <figure>
        <img
          src="/src/assets/modules/module12/image16.png"
          style={{ width: "50%", height: "auto" }}
        />
      <figcaption>Perhaps my favourite of Musk&apos;s failures was the 2019 rollout of the &ldquo;Cybertruck&rdquo; which was supposed to be a nearly indestructible vehicle. This was already a stupid idea; cars have been redesigned over the last 40 years to be less indestructible so that when they crash into each other and other things, all vehicles crumple and thus better protect the people inside. Musk was unveiling a less safe vehicle, but he had designed it so poorly that when they staged a demonstration of a person throwing a brick at the window (which was supposed to bounce off the Cybertruck) it actually smashed the window. He couldn&apos;t even get a bad idea done right!
        <br/><span><a href="https://commons.wikimedia.org/wiki/File:Tesla_Cybertruck_damaged_window.jpg">u/Kruzat</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>Speaking of submersibles, he tried to grab headlines in 2018 when twelve children were trapped in a flooded cave in Thailand by claiming online that he could build a submarine that would easily rescue the children. His plans were <a href="https://www.popularmechanics.com/technology/a22150734/elon-musks-mad-mini-submarine-didnt-help-thai-cave-rescue/">ridiculed by actual divers</a> who ultimately saved the children, which was embarrassing for Elon, who had a public meltdown and <a href="https://www.cnn.com/2019/12/03/media/elon-musk-testifies/index.html">falsely accused</a> one of the successful divers of being a pedophile. </p>
<p>He also played a role in creating one of the least secure money transfer systems we have ever developed, PayPal, whose <a href="https://www.bleepingcomputer.com/news/security/paypal-says-1-6-million-customer-details-stolen-in-breach-at-canadian-subsidiary/">data breach in 2016</a> remains one of the industry&apos;s largest, (there was <a href="https://www.bleepingcomputer.com/news/security/paypal-accounts-breached-in-large-scale-credential-stuffing-attack/">another breach</a> in 2022, though to be fair, Musk sold the company before these breaches took place). </p>
<p>We discussed the ways that billionaires and corporations often launder their reputations through philanthropic donations, but Musk is an exception there too in that his charity&mdash;Musk Foundation&mdash;gives away only a fraction of the money it receives. In 2021, for instance, the foundation possessed $9.4 billion and <a href="https://www.bloomberg.com/news/articles/2022-12-12/elon-musk-s-5-7-billion-mystery-gift-went-to-his-own-charity?leadSource=uverify%20wall">donated just 0.02%</a> of that to charity, meaning that his charitable foundation is likely just a way to avoid paying taxes on his income. </p>
<p>The list of Elon&apos;s failures goes on and on. His only success has been making himself very rich by conning people into thinking he is much smarter than he is. This manifests mostly by tricking people into buying soon-to-be-worthless crypto assets, as we discussed in Module 6. And in weaseling people out of their money. One has to admit that he did a good job for many years, but pretending to be clever is not a technology and has not advanced the human race in any way at all. Time will tell whether he will remain wealthy, now that his image has suffered from his disastrous handling of Twitter, but that&apos;s not what matters for us. </p>
<p>What matters is that Elon Musk is the centerpiece of what modern capitalism offers us in terms of innovation. Born into inherited wealth from a system of racist exploitation, he has become a washed-up con artist who has invented nothing of any value whatsoever and behaves like a sulky teenager when he is proven wrong. And while I&apos;ve highlighted Musk as a central example, we could easily point to any of the other billionaire &lsquo;innovators&rsquo; with less-dramatic but equally unimpressive records. </p>
<p>Mark Zuckerberg, for instance, unveiled what was supposed to be the future of modern life&mdash;a virtual reality realm called <a href="https://www.thenation.com/article/culture/metaverse-zuckerberg-pr-hype/">the Metaverse</a>&mdash;in 2021, and market insiders valued it at over $13 trillion. The hype train was so hot, students that year sincerely asked me if it was a good idea to buy property in the Metaverse. I said no, just as I discourage buying crypto, NFTs, and other financial junk. And the Metaverse quickly became a laughingstock for its terrible graphics and the absolute pointlessness of it. Zuckerberg shut it down in 2023. At the time, there was an average of 38 daily users to its primary site. </p>
<p>Milton Friedman, if this is the best you&apos;ve got, I don&apos;t think capitalism is going to give us the innovations we need. </p>

    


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