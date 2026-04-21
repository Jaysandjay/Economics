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
    l => l.path === "/the-corporation-in-society/the-corporation"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheCorporation() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>About</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>The Corporation</h2>

  <p>The corporation: it is the dominant institution of our time, and yet it appears largely out of our control even (especially?) when it is at its most harmful. What can we do about it? What <em>should</em>we do about it? These are the questions at the heart of this week’s lesson.</p>
  
  <p>As you probably know, there is a very popular idea called <a href="https://kenan.ethics.duke.edu/is-corporate-social-responsibility-a-scam/">corporate social responsibility</a> that now permeates the business world. It emerged in response to the widespread awareness that corporations were causing irreparable harm to the social and natural environment, and corporations today spend millions of dollars promoting themselves along these lines. But is corporate social responsibility real, or is it just a marketing scheme? Does it make a difference, or does it simply disguise and obfuscate the harm that corporations do?</p>
  
  <p>And suppose we examine the corporation and find that it is culpable for great harm caused to our society&mdash;who, then, should we hold accountable? Most of the world’s largest corporations have stock publicly traded on stock markets, meaning that the owners of the company are anyone presently holding stock in that company. Knowing what we know about the stock market, we can assume it will be a different set of people who own that company tomorrow. And the day after. If there are thousands of people around the world who own stock in a company, does that make them responsible for what that company does?</p>
  
  <p>If not, then who can we hold responsible for corporate behaviour? Surely we haven’t created our society’s most powerful institutions to be totally insulated from responsibility for their actions?</p>
  
  <h2>The Corporate Psychopath</h2>
  

      <figure>
        <img
          src="/src/assets/modules/module7/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>The film may feel a bit dated, as you watch it, since some of the cultural references, music choices, and even the corporations they choose as examples, will not be as familiar anymore. But I continue to use it because it captures the essence of corporate behaviour as well as any documentary I have seen since! So, try to set aside the anachronistic references and focus on the arguments that you hear in the film because they are every bit as relevant today as ever. <a href="https://upload.wikimedia.org/wikipedia/en/4/43/Movie_poster_the_corporation.jpg">Big Picture Media Corporation</a>, Used under Fair Use, via Wikimedia Commons
          
        </figcaption>
      </figure>
  <p>I asked you to watch the documentary <cite>The Corporation</cite>, which explains the history of this institution and how it came to be so powerful. Though it was made some two decades ago, it remains one of the best films of its kind, drawing from a variety of different perspectives to put together a coherent picture of the modern corporation. I also suggested taking a look at a kind of 'sequel' that the same people put together more recently, which the author <a href="https://humber.ca.panopto.com/Panopto/Pages/Viewer.aspx?id=95a2bdff-297f-4d7e-8aee-af18013e307c">Joel Bakan talked about</a>.</p>
  
  <p>The original documentary begins with the strange fact that corporations in the United States claim to be legal “persons” through a bizarre interpretation of the 14th amendment of the US constitution. Walmart is a person? Yep. Using the rights that are given to persons, corporations exert extraordinary power in our society and around the world. </p> 
  
  <p>The film, however, calls this bluff. “You claim to be a person? Fine. Then we will examine you as we would examine a real person.” In doing so, the filmmakers draw the conclusion that if the corporation were a real person, we would deem them a psychopath. That is, if a human person behaved the way that Goldcorp or Apple or Disney behaved, we would probably lock them up and make sure they couldn’t do any more damage to society. </p> 
  
  <p>But corporations cannot be thrown in jail. Instead, they are immortal institutions, given all the rights of persons but few of the responsibilities, and imbued with a singular purpose: to create profits. As the film makes clear, this is not a general trend or a preference, but a legal obligation. Corporations must prioritize profits over all other concerns, including human health, safety or security. When you put it that way, it’s no wonder these institutions are so harmful. </p>



    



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