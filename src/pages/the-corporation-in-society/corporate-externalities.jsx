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
    l => l.path === "/the-corporation-in-society/corporate-externalities"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function CorporateExternalities() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Corporate Externalities</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

<h2>Corporate Externalities</h2>

<p>I’m not going to repeat the laundry list of harm that corporations do in our society, since the film covered this quite effectively. As it explains, economists use the term &lsquo;externality&rsquo; to cover many of these destructive behaviours, premised on the idea that corporations are trying to &lsquo;externalize&rsquo; as many costs as possible. For instance, if an industrial process that creates carpets generates a lot of toxic waste, the corporation will try to avoid cleaning up the toxic waste, &lsquo;externalizing&rsquo; that cost to the public. </p>

<p>The film illustrates that, in the pursuit of profits, corporations will harm almost anything except themselves. They will harm: </p>
<ul>
<li>the <strong>physical environment</strong>, whether by <a href="https://www.cbc.ca/news/canada/british-columbia/mount-polley-mine-tailings-pond-breach-called-environmental-disaster-1.2727171">poisoning soil</a>and <a href="https://www.theguardian.com/environment/2022/sep/19/us-states-toxic-sewage-sludge-pfas-farmers">water</a>, spilling <a href="https://www.newscientist.com/article/2324039-deepwater-horizon-oil-spill-did-no-harm-to-bps-long-term-share-value/">oil and gas</a>, dumping plastics, cutting down <a href="https://gizmodo.com/logged-forests-emit-carbon-for-years-1850013649">forests</a>, <a href="https://www.theguardian.com/sustainable-business/2017/jul/10/100-fossil-fuel-companies-investors-responsible-71-global-emissions-cdp-study-climate-change">carbon emissions</a>, etc. </li>
<li>the <strong>social fabric</strong>, breaking down <a href="https://www.npr.org/2021/05/10/994065661/why-people-are-fleeing-honduras-for-the-u-s-all-thats-left-here-is-misery">communities</a> playing people <a href="https://journals.sagepub.com/doi/abs/10.1177/194277861500800202">against one another</a>, <a href="https://www.newyorker.com/news/news-desk/the-death-of-berta-caceres">murdering leaders</a>, <a href="https://upsidedownworld.org/archives/honduras/mining-companys-security-threatens-international-human-rights-observers-terrorizes-communities-in-honduras/">terrorizing</a>activists, <a href="https://upsidedownworld.org/archives/honduras/campesino-land-struggles-in-the-aguan-valley-honduras/">militarizing</a>territory, threatening or <a href="https://www.bloomberg.com/news/features/2021-06-15/airbnb-spends-millions-making-nightmares-at-live-anywhere-rentals-go-away">paying off</a>journalists and sources, etc.</li>
<li>their <strong>customers</strong>, through <a href="https://www.mercurynews.com/2022/09/14/tesla-deceiving-public-on-full-self-driving-and-dangerous-autopilot-lawsuit-claims/">harmful</a>, <a href="https://www.cbc.ca/news/canada/british-columbia/black-hair-class-action-lawsuit-loreal-1.6721662">dangerous</a> or <a href="https://www.tastingtable.com/1175133/how-the-usda-is-trying-to-thwart-organic-food-fraud/">falsely labelled</a>products, by <a href="https://thetyee.ca/Analysis/2021/06/14/Grocery-Giants-Discussed-Fixing-More-Than-Bread-Prices-Documents/">fixing prices</a>to keep them high, <a href="https://www.businessinsider.com/theranos-founder-ceo-elizabeth-holmes-life-story-bio-2018-4">lying</a>and <a href="https://www.marketwatch.com/story/a-framework-for-fraud-how-ftx-was-a-scam-from-the-very-beginning-11671029303">scamming</a> preying on <a href="https://www.americanprogress.org/article/how-predatory-debt-traps-threaten-vulnerable-families/">vulnerable people</a>, etc.</li>
<li>their <strong>competitors</strong>, by undercutting <a href="https://money.com/walmart-stores-closing-small-towns/">local vendors</a>, combative marketing, corporate <a href="https://electrek.co/2022/12/28/canoo-accuses-former-employees-of-corporate-espionage/">espionage</a> <a href="https://www.theguardian.com/business/2021/dec/23/activist-hedge-fund-furious-after-juvenile-attack-by-activist-investor">financial attacks</a>, etc.</li>
<li>their <strong>workers</strong>, with <a href="https://www.thespec.com/opinion/contributors/time-for-justice-for-migrant-workers/article_e7be41b9-95a3-5ebf-b17d-9d387fb9bbc1.html?">low wages</a> unsafe <a href="https://shepherdexpress.com/news/community-news/milwaukee-popeyes-workers-protest-dire-working-conditions/">working conditions</a> unfair <a href="https://www.rankandfile.ca/pandemic-diary-of-a-shoppers-drug-mart-worker/">work expectations</a>, <a href="https://time.com/6247678/openai-chatgpt-kenya-workers/">psychological alienation</a>, <a href="https://policyalternatives.ca/newsroom/news-releases/more-1-5-canadian-professionals-precarious-jobs-report">job insecurity</a> <a href="epi.org/publication/wage-theft-bigger-problem-forms-theft-workers/">wage theft</a>, <a href="https://www.rankandfile.ca/union-busting-napanee/">union busting</a>, etc.</li>
</ul>
<p>In short, corporations will do whatever it takes to generate profits. None of this behaviour is new and while most of the links above are for recent cases, the list stretching back would be nearly endless. Over the next few lessons, we are going to zero in on some of those aspects of corporate behaviour in more detail, but for now let&rsquo;s focus on trying to figure out what is happening inside the corporation that orients it in this way.</p>

<h2>Diagnosing the Corporation</h2>

<p>So, what is the root cause of the corporation&rsquo;s inherent drive to harm the society around it? Why do corporations prioritize profits?</p>

<p>Depending on what level of analysis we want to adopt, there are a few possible answers, and the film introduces us to many of these different perspectives. There is a fairly obvious explanation that comes up a few times in the film: the claim that people are just greedy. Greedy, selfish people who run big corporations want money, more money than anyone else, and they will do whatever it takes to get it.</p>

<p>But this is not very good social science. It might be true that sometimes people are greedy. It might even be true that the people who make decisions in big corporations are often greedy people. But ask yourself: “if I were in charge of this corporation, what would I do?”</p>

<p>You may not be greedy, in fact, you might be someone who cares a lot about other people. But you might also find that if you were running a corporation you would have little choice but to do the same things they currently do, because there is a system in place that shapes the behaviour of corporations. Rather than choosing to be harmful, perhaps the people who run corporations are compelled or structured into being harmful.</p> 

<p>Maybe if a corporation chose to be better, it would go out of business and get replaced by a corporation that was greedy!</p>



      <figure>
        <img
          src="/src/assets/modules/module7/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>The idea of corporate greed is not new. This cartoon from 1882 reflects public anger at the early corporate rail companies taking wealth for themselves while laying off the workers who built the railroads. The company is portrayed as an octopus, wrapping its tentacles around the wealth of America while unemployed workers watch helplessly.<br/><span>Photo by <a href="https://upload.wikimedia.org/wikipedia/commons/7/78/Corporate_greed_octopus.jpg">Unknown author</a>, Public domain, via Wikimedia Commons</span>
           </figcaption>
      </figure>

<p>So, it is clear that this greed is something that is hard-wired into the capitalist corporation, and thus we have to think of the problem as systemic, not individual. What matters is not so much the individual person in charge of the corporation, but the broader dynamics that shape the decisions that person can make. (By the way, we will study the problem of &lsquo;greed&rsquo; later in the course, and you may be surprised by what you discover! </p>

<p>The film seems to gesture in this direction, drawing our attention to the legal obligation of corporations to prioritize their profits over everything else. And this is an important point. Remember, when a corporation sells stock, it is offering people an opportunity to become part of the ownership group of that company. As part of the legal terms of that arrangement, the corporation has a fiduciary duty to its shareholders to prioritize profits.</p>

<p>Think of it this way: if I buy stock in a company, my goal is to profit from that investment. I am trusting that the company will make decisions that will help it generate those profits. I purchase stock on the understanding that this is the case&mdash;if a company had no intentions of making profits, it would have to tell me that upfront before I make my decision. </p>

<p>So, assuming a company does not say “we are a non-profit organization,” then I assume when I buy stock that the company will do its best to make profits. If it suddenly starts taking actions that undermine its profitability, these may affect the value of the stock I own. Corporations are thus legally bound to always take whatever reasonable actions they can to protect the value of their stock. </p>

<p>So corporate behaviour makes sense from that standpoint, right? But what if &lsquo;protecting the value of my stock&rsquo; means poisoning a river? What if it means firing 50 workers without compensation? What if it means refusing to pay for adequate safety gear for staff? What if it means lying to the government about how much the company earned in a year so as to pay less in taxes? What if it means pretending the company does not know that its product causes cancer in its customers? </p>


    
      <p>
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
