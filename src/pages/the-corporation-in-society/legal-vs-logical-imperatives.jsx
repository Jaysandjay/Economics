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
    l => l.path === "/the-corporation-in-society/legal-vs-logical-imperatives"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function LegalVsLogicalImperatives() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Legal vs. Logical Imperatives</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Legal vs. Logical Imperatives</h2>

<p>The film seems to conclude that the primary reason corporations are the way they are is this legal obligation that they owe to their stockholders. It certainly is a compelling point. If Walmart can get sued by its shareholders for prioritizing the environment over its profits, this possibility will certainly make the company focus on profits.</p>

<p>But this begs a question about the companies that do not have shareholders. After all, not every company decides to sell stock on the markets. In a business owned by one person, that person has no legal obligations to shareholders; they are allowed to do whatever they want with the company. So, should we assume that they will place other concerns ahead of their profits? </p>

<p>This altruistic choice is not likely, and, in fact, there are not many examples of it that we can draw from. The reason is not because people are greedy&mdash;although some people certainly are&mdash;but it is because there is a logical imperative built into capitalism that compels all businesses to prioritize their profits. </p>

<p>What will happen if you don&rsquo;t prioritize your profits? You will go out of business, that&rsquo;s what.</p>


      <figure>
        <img
          src="/src/assets/modules/module7/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        	<figcaption>Above you can see an old-timey stock photography depiction of the business mentality from a 1920 book on how to “capitalize your everyday habits.” This artifact offers us a useful window into the corporate soul. On one hand, people abhor corporate greed (see the octopus cartoon on the previous page) but, at the same time, we all understand that capitalism continues to reward that greed. People who want to succeed in business are told they need to train themselves to be ruthless and competitive. Books like this are sold mostly to people at the bottom hoping to find a way to the top. But capitalism doesn&rsquo;t have much room at the top, and these books&mdash;like “Rich Dad, Poor Dad” or “Zero to One” today&mdash;simply serve to sell people false hope and a set of anti-social behaviours to emulate.
            <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Human_nature_in_business;_how_to_capitalize_your_everyday_habits_and_characteristics_(1920)_(14780239951).jpg">Internet Archive Book Images</a>, No restrictions, via Wikimedia Commons</span>
        </figcaption>
      </figure>

<p>And still, it remains true that for those people at the top, if they want to stay there and not end up being a worker on the shop floor, they need to make sure the business is always making profits, always growing, and always ready to overtake any rivals. We know this because we are always told to celebrate the competition that drives capitalism forward! Competition is supposedly what brings out the best in our economic system! One thing is certain: competition makes it very difficult for any company, big or small, to make any decision that will compromise its profits.</p>

<p>So, the legal obligation corporations owe to their shareholders might actually be redundant, given that all businesses in capitalism are existentially driven by their need to make profits. This existential need shapes every decision that a business makes. Businesses that successfully prioritize their profits grow, and some become big businesses. The rest fail and go bankrupt, with their owners usually ending up back in the working class with the rest of us.</p>

<p>So, if this profit motive is so deeply hardwired into the logic of the system, how do we imagine we would ever change it? Let us enter the labyrinth of so-called &lsquo;corporate social responsibility.&rsquo;</p>

<h2>Corporate Social Responsibility</h2>

<p>The film makes a pretty strong case that the most significant problems we are facing today&mdash;inequality, poverty, environmental catastrophe&mdash;are a result of corporate power. Corporate power, the filmmakers claim, stems from the laws/rules that govern the corporation; so the problem is bigger than greedy individuals, and rooted in the corporate form of business. If they are right, then we should have a relatively clear path ahead of us: we just need to fix the rules so that corporations can&rsquo;t exercise such overwhelming power.</p>

<p>But, as the last section suggested, the problem runs deeper than simply the legal apparatus of the publicly traded corporation. That said, we also can&rsquo;t simply allow those problems to continue; after all, it is we who are most likely to suffer from them. It is our jobs that don&rsquo;t pay us enough to cover the rising costs of rent and groceries. It is our families whose homes are damaged in the storms and floods caused by climate change. It is our communities that get stuck with dirty drinking water when corporations pollute the rivers.</p>

<p>So, who is going to force corporations to behave better in the world? How will they do it? Let&rsquo;s run through a list of possibilities to see how they stack up.</p>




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
