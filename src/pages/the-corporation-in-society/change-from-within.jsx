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
    l => l.path === "/the-corporation-in-society/change-from-within"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function ChangeFromWithin() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Change From Within</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>Change From Within</h2>

<p>Maybe we are looking in the wrong place. Maybe the changes we need to see in the corporate world need to come from within the corporation itself? Who else could possibly be better positioned to change the corporation than its owners and managers?</p>

<p>The owners of large corporations are a widely disbursed network of shareholders. Can&rsquo;t they influence their own corporation? Shareholders can attend meetings and voice their concerns, once a year perhaps. Maybe if we could reach them, tell them what is happening in their own business, they would take responsibility for what is done to create their own profits?</p>

<p>Hmmm. Let&rsquo;s think this through. The hope here is to appeal to people who invested in a company in order to make profits, in order to convince them to stop making profits? Seems like that might be tricky.</p>

<p>Most people who invest in a company don&rsquo;t do it to make the world a better place. They invest because they want more money. People who are investing through the bank or in some kind of RRSP (a retirement fund that tries to grow its wealth on the stock market) usually don&rsquo;t know or care what corporations they are invested in. They simply want to turn a bit of money into a bit more money.</p> 

<p>Even if they know and care, most investors only own a tiny percentage of stock. 
Theoretically, they could go to a shareholders meeting. They would have had to find out where and when and probably buy a plane ticket to Toronto, or Vancouver, or New York to voice their concerns. And even then, only maybe, the company might decide to give them some time at the microphone. And, their vote would count for a tiny fraction (depending on how much stock they own) of the decision.</p>
 
<p>It just doesn&rsquo;t seem worth it, does it?</p>



      <figure>
        <img
          src="/src/assets/modules/module7/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>Here&rsquo;s a look at a Walmart shareholders meeting in Arkansas in 2010. Anyone who owned Walmart stock could attend the meeting and vote on decisions that were brought to it. Does this meeting really present an opening to force Walmart to treat its employees better or ensure that its suppliers do not use child labour?
            <br/>
            <span>
            Photo by <a href="https://commons.wikimedia.org/wiki/File:Crowd_shot_Walmart_Shareholders%27_Meeting_2010.jpg">Walmart</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>

        </figcaption>
      </figure>


<p>Obviously, the only way this approach would work would be if the shareholders got organized. But can they? Is it easy to connect with other shareholders of a company? Do people even know which stocks they own? This is no easy task. There usually isn&rsquo;t an easily accessible list of shareholders, with email addresses, made available to every shareholder.</p>

<p>Besides, in most companies, a small number of people control a majority of the stock, so decisions are effectively made by those people anyway. For instance, to stick with the Walmart example, if every single shareholder who wasn&rsquo;t a member of the Walton family voted as a block to stop the company from <a href="https://news.wfsu.org/wfsu-local-news/2010-05-07/walmart-sued-for-collecting-life-insurance-on-employees">profiting from the deaths</a> of its employees, it would not make any difference. More than 50% of the stock is <a href="https://www.investopedia.com/articles/insights/060416/top-4-walmart-shareholders-wmt.asp">controlled by the Walton family</a>. So, the direction the company takes is entirely controlled by what the Walton family decides.</p>

<p>Okay, so shareholder activism starts to seem like an unlikely prospect. But what about the CEO? As you saw in the film, CEOs are ultimately just people and there are lots of different types of people.</p> 

<p>By the way, CEO stands for Chief Executive Officer, and not every company has a CEO specifically. Some companies might have a CFO (Chief Financial Officer) at the top, or a President. There are always changing corporate trends, but the title doesn&rsquo;t really matter. What we are talking about is the top-ranking manager, the person hired by ownership to be the final authority within the company. There is no rule that companies have to have a single, top manager, but the corporate world loves hierarchy, so you can usually find one person at the top of the ladder.</p> 

<p>Sometimes this person will be an owner of the corporation, but often they are not. Rather, they run the corporation on behalf of the owners. They typically have the most direct control over the day-to-day operations of the company, certainly more than the owner (who, as we just discussed, are often a widely dispersed network of people).</p> 

<p>So, if we could just get to the CEO and explain why their actions are harmful, then it is just a matter of convincing that one person. CEOs are people, they are changeable, they have morals. Maybe this is the avenue to creating better corporations that are less harmful?</p>

<p>But again, let&rsquo;s think this through. Consider everything a person has to go through to get to the position of being the CEO of a major corporation. Across many years of working their way up the company hierarchy, is it very likely that they have never once even considered the potential harm the company commits? That they would be totally naïve to what their own company is doing? That we would arrive and say “look at what you mining operations are doing to this community in Guatemala,” and they would be blown away, hearing about it for the very first time? </p>

<p>It seems unlikely to me. These top managers are paid to know every aspect of the company and maximize its profitability. There is probably not much they haven&rsquo;t already considered. Plus, most people learn about the idea of Corporate Social Responsibility in introductory business school programs (I&rsquo;m sure some of you have already!) </p>




      <figure>
        <img
          src="/src/assets/modules/module7/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>We could consider Walmart&rsquo;s CEO Doug McMillon, seen here giving a briefing in 2020 at the White House (in case you doubt the power of the modern corporation!) He has been described as one of the <a href="https://www.businessinsider.com/walmart-ceo-doug-mcmillons-social-media-2019-6">most &lsquo;woke&rsquo; CEOs</a>, and yet his public performance of ethical principles (so-called 'wokeness') does not translate into real policy changes. Walmart is still Walmart.
          <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:White_House_Coronavirus_Update_Briefing_(49829958492).jpg">The White House from Washington, DC</a>, Public domain, via Wikimedia Commons</span>

        </figcaption>
      </figure>


<p>So, it seems much more likely to me that most people who are running major corporations have, indeed, thought about these things, and they have already accepted that profits are going to be the priority. Perhaps that is part of why CEOs are statistically <a href="https://www.forbes.com/sites/stephaniesarkis/2019/10/27/senior-executives-are-more-likely-to-be-psychopaths/?sh=3fbe968247c4">far more likely</a> to be psychopaths than average people. I just can&rsquo;t picture the owners of Walmart hiring a CEO who promises to reduce profits and make Walmart a more ethical company!</p>

<p>Of course, they might promise to make Walmart <em>appear</em>to be more ethical. Most big companies have a Corporation Social Responsibility mandate that they love to splash all over their websites and promotional materials. They want us to <em>think</em>that they are taking great steps to manage their impact on the world. Walmart CEO Doug McMillon works very hard to cultivate an image of social responsibility; Walmart stopped selling e-cigarettes ostensibly for ethical reasons, though most indicators point to a decline in that market anyway.</p>

<p>But, as one of the interviews in the film pointed out, companies pose as being ethical because they know that this small investment in a PR strategy marketing themselves as socially responsible will help them make more profits in the big picture. The actual steps they take to save the world are usually extremely minor and ineffectual. The &lsquo;woke&rsquo; CEO might post pictures on social media of himself shaking hands with staff in the stores, but Walmart&rsquo;s profits <a href="https://www.macrotrends.net/stocks/charts/WMT/walmart/gross-profit#:~:text=Walmart%20gross%20profit%20for%20the%20twelve%20months%20ending%20October%2031,a%207.33%25%20increase%20from%202020.">continue to go up</a> because its keeps its labour costs low, and it does that by taking advantage of <a href="https://www.vox.com/the-goods/2018/10/10/17953106/walmart-prison-note-china-factory">sweatshop and prison labour</a>.</p>

<p>Before we give up on this topic, let&rsquo;s consider one other possibility. Let&rsquo;s accept that the CEO is hired to make profits and had already accepted this as the core logic of the operation. But somewhere along the way, they have a life-changing experience&mdash;maybe they read an incredible book (like the guy in the film who was running a carpet company), or they see something in their travels that wakes them up to the harm their company is committing. People are changeable, and no matter how inhuman a corporation may act, it is still run by real people.</p>

<p>The problem with this scenario is that activist CEOs are not likely to last very long in their position. So even if we do find CEOs who want to change the way the corporation behaves, how will they remain the CEO if they undermine profits? There&rsquo;s not much job security for CEOs who lose money. A CEO who suddenly decides to stop polluting the rivers and pay his workers a fair wage will likely lose their job very quickly.</p> 

<p>The corporation is not designed to have its basic operating principles changed from the inside. Therefore, corporate leadership seems an unlikely place to search for the solution to its destructive behaviour.</p>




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
