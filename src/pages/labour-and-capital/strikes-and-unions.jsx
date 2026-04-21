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
    l => l.path === "/labour-and-capital/strikes-and-unions"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function StrikesAndUnions() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Strikes and Unions</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

	<h2>You and Your Labour</h2>

	<p>Okay, so we have established that exploitation is part of the basic functioning of all capitalist operations and the capitalist is actually under a great deal of pressure to make sure that they exploit labour effectively enough that they come away with profits, and more profits than their competitors who are doing the same thing.</p>
	
	<p>But let&apos;s not get carried away here&mdash; whatever stress the capitalist is under is nothing compared the stress most workers face every day. The capitalist may be sitting in an office deciding how intensely to exploit workers in a McDonald&apos;s restaurant, but the workers are actually in that restaurant being exploited.</p> 
	
	<p>In economics, it is easy to get so caught in the big picture that we forget the small picture. But that&apos;s still a real person at McDonald&apos;s getting burned making french fries, being yelled at by irate customers about their hamburger order, cleaning puke and discarded needles in the bathroom, and all <a href="https://www.businessinsider.com/the-tumultuous-history-of-toys-r-us-photos-2020-8">for a wage</a> that often doesn&apos;t even cover a person&apos;s <a href="https://www.ontariolivingwage.ca/">basic living wage</a> I know, because many of my students in this course over the years have worked at McDonald&apos;s and told me their stories.</p> 


       <figure>
        <img
          src="/src/assets/modules/module8/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
        		<figcaption>This McDonald&apos;s in Japan looks busy but it&apos;s nothing compared to the one in my neighbourhood!
              <br/><span><a href="https://commons.wikimedia.org/wiki/File:Fast_Food_Service_Cashiers.jpg">Danny Choo</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>
	
	<p>The truth is the study of economics often treats working people as if we aren&apos;t human at all. We become &ldquo;labour cost,&rdquo; just another input, a cost that the busy capitalist needs to minimize. And so, they build the kitchens a bit smaller, and you get burned. Or they don&apos;t have enough staff on hand to manage unruly customers&apos; behaviour. Or they phone you on the day of your shift to say “don&apos;t come in, we don&apos;t need you today,” and you lose income you desperately needed.</p>
	
	<p>Because all you are to McDonald&apos;s is part of the process of production.</p> 
	
	<p>And yet, when McDonald&apos;s treats you that way, they are lying! They know you are more than that&mdash;in fact, they are counting on it. They know that you are strong enough to keep making fries even when your arms are covered in burns. They know you have the combination of sensitivity and strength needed to manage unruly customers and still keep the line moving quickly. They know you have the common sense and decency to dispose of those needles in the bathroom with caution and care. They know that you are creative and interesting and intelligent and that you will bring those skills into your job and use them to make McDonald&apos;s work as well as it can.</p>
	
	<p>McDonald&apos;s treats you as a &ldquo;labour cost,&rdquo; but relies on you to be fully human while you produce its profits. It is a very strange irony that cuts across many capitalist workplaces.</p> 
	
	<p>This is not unique to what we think of as &ldquo;entry-level&rdquo; jobs! Colleges and universities rely for most of their teaching on poorly-paid &ldquo;part-time&rdquo; faculty. Most &ldquo;part-time&rdquo; faculty have the same credentials, the same skills, and teach as much or even more than full-time faculty. But by labelling them &ldquo;part-time,&rdquo; the college or university can justify paying them much less and can lay them off any time it wishes, cutting the cost of their labour dramatically.</p> 
	
	<p>So, even people who have the skills and knowledge to be professors are treated like dehumanized &ldquo;labour cost,&rdquo; even though, as I&apos;m sure you know, when your professors go into the classroom they bring their personality, their creativity, their knowledge, their experience, and so much of what makes them human.</p> 
	
	<p>There is a logic to why the capitalist does this, and we&apos;ve covered that already. But from the standpoint of the worker, this doesn&apos;t seem like a good way to live. Working is the thing we will spend most of our lives doing. Shouldn&apos;t we be allowed to enjoy it? Or at least feel respected and appreciated while we do it? Or at the very least be compensated for our misery with enough wealth to live comfortably when we&apos;re not at work?</p>
	
	<p>These are questions that we all, as working people, need to figure out. I promised you that the second half of this course would ask some tougher questions, and we&apos;ve arrived at that point!</p> 
	
	<h3>Strikes and Unions</h3>
	
	<p>If you, like many of the working people in the last two centuries, think that the relationship between capital and labour needs an update, then this next section is for you. I mentioned to you in the last module that the words &ldquo;union&rdquo; and &ldquo;strike&rdquo; are almost always given a villain&apos;s treatment in the media and pop culture. And I said that this was interesting because unions and strikes are among the few ways that working people can actually assert themselves with real economic power.</p>
	
	<p>I mean, you can go on Twitter and complain about your boss as much as you like. Maybe the boss finds out and you get fired. Or maybe no one notices and nothing changes. But I doubt that it&apos;s going to secure you a raise.</p>
	


       <figure>
        <img
          src="/src/assets/modules/module8/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
        		<figcaption>Tesla is infamous for its self-driving cars that cause horrific crashes, as in the image above. In addition to the harm they do on our roads, Tesla also refuses to allow its workers to protect themselves. In 2023, more than thirty workers in Buffalo (just south of Niagara Falls) were fired from the Tesla production plant after submitting paperwork to form a union. Workers were trying to form a union for better pay and security, but also to prevent micromanagement that actually tracked workers&apos; keystrokes, causing many workers to resist using the bathroom for fear of reprisal. Tesla has a long anti-union history, and fired workers in California for trying to form a union <a href="https://www.theguardian.com/technology/2018/sep/10/tesla-workers-union-elon-musk">in 2017</a>.
            <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Mtn_view_tesla_scene_graphic_(28773524958).jpg">National Transportation Safety Board</a>, Public domain, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>
	
	<p>On the other hand, if you start talking to your colleagues about forming a union, I promise you, the boss will notice. Many large companies have <a href="https://lithub.com/a-brief-history-of-the-attempts-to-unionize-walmart/">entire departments</a> dedicated to blocking workers from forming unions or hire other companies to <a href="https://capitalandmain.com/inside-the-secretive-world-of-union-busting-heres-how-much-corporations-pay-to-bust-unions">bust the union</a>. Some go as far as to <a href="https://qz.com/2191767/are-starbucks-and-chipotle-union-busting-by-closing-stores">close stores entirely</a> if workers form a union. Individual workers involved in union drives are often targeted directly and <a href="https://www.nytimes.com/2020/04/28/business/coronavirus-unions-layoffs.html">many are fired</a> before they can get a union built, as happened to <a href="https://www.cbsnews.com/news/tesla-union-workers-fired/">Tesla workers</a> in 2023.</p>
	
	<p>Why is capital so afraid of unions? Because they are the vehicle through which workers can reclaim the humanity that is taken away from them when they are treated as &ldquo;labour cost&rdquo; rather than people worthy of dignity and respect. And, to be a bit more specific, they are the vehicle through which workers can get paid better.</p>
	
	<p>Remember, capitalists need to exploit your labour if they are going to make profits! It is crucial to their whole operation. Everything is thrown for a loop when you and your workmates begin to say “hang on, we get burned by your fryers and yelled at by your customers all for just $14 an hour? We can&apos;t even cover our rent with that. You&apos;re going to have to pay us more or we are all walking off the job.”</p>
	
	<p>Let&apos;s think back to what I said at the start about how owners need workers and workers need owners. The system is set up in this way, and normally it remains so. Owners of businesses will always need workers in order to realize their profits. As workers, we need to find some way to pay our bills so we have to get a job.</p> 
	
	<p>On our own, individually, it is pretty hard to get around that. You can complain to your manager that you&apos;re not being treated fairly and you deserve better, but chances are they will either ignore you or fire you for being so &lsquo;greedy&rsquo; and making trouble. They can do that because they know they can replace you.</p>
	
	<p>But what if you weren&apos;t so easy to replace? That&apos;s where a union comes in. While you are structurally weak as an individual worker, an organized group of all the workers in a given business have much more power. What if every worker at McDonald&apos;s said “nope, we are not working” and immediately stopped working?</p>
	
	<p>What is the manager going to do? Fire everyone? Sure, but they can&apos;t run McDonald&apos;s with no workers. They&apos;re going to have to rehire and retrain the entire staff. Think how many days that will take! If you&apos;re wondering how much profit McDonald&apos;s will lose every day it isn&apos;t running… <a href="https://growingsavings.com/how-much-does-mcdonalds-make-in-a-day/">it&apos;s a lot</a>.</p> 
	
	<p>So, at that point McDonald&apos;s has to choose between losing $57 million per day, or agreeing to what the workers are asking for in order to get them back on the job. <em>That</em>is why the capitalist class is so afraid of unions and wants us all to think that strikes are bad and unions are corrupt and we&apos;re better off without them. As you start to understand how the economy works, it begins to seem funny: wealthy businesses exploit us to make mega profits and then give us the free advice that unions are no good. It&apos;s like a heavily-armed gangster inviting you to a meeting and telling you that bullet-proof vests are terrible and you are safer without one.</p>
	

 

    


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
