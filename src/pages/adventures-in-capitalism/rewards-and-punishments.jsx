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
    l => l.path === "/adventures-in-capitalism/rewards-and-punishments"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function RewardsAndPunishments() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Rewards & Punishments</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

   
  <h2>Rewards and Punishments</h2>
  <p>It&apos;s funny how easily we can take the core assumption of neoclassical economics and, if we are armed with facts, we find so many flaws in that assumption. I want to look at it another way. Again, Friedman claims that the market rewards those who produce what society needs. So, to him, those who are wealthy <em>deserve</em> to be wealthy because of what they produce for society. </p>
  <p>Already, there is a caveat here, because we know that the owners of capitalist companies don&apos;t do the actual work to produce those things for society. They purchase the labour power of other people, and those other people produce the things that society needs, and then the owners of the labour claim to own the things produced by that labour, and then charge the rest of us money for them. </p>
  
      <figure>
        <img
          src="/src/assets/modules/module12/image17.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>How easily neoclassical economists wave away the rights of working people&mdash;like these workers in Shenzhen&mdash;by making them simply the &lsquo;instruments&rsquo; of the owners of capital. Thus, some 85% of humanity don&apos;t count in these economists&apos; category of people, they&mdash;we&mdash;are simply tools in the hands of the capitalist. In addition to being offensive to most of us in this world, it is also incredibly bad social science because people are, like it or not, still people.
          <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Electronics_factory_in_Shenzhen.jpg">Steve Jurvetson from Menlo Park, USA</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  <p>Friedman knew this was an obvious loophole, so he closed it by adding that wealth should accrue &ldquo;to each according to what he and the instruments he owns produces.&rdquo; So, the &lsquo;instruments he owns&rsquo; includes all the workers who work for the company. Sweet deal. Unless you are one of the &lsquo;instruments,&rsquo; which includes the vast majority of humanity, waved away quickly as irrelevant by neoclassical economics. </p>
  <p>So, it&apos;s not quite as simple as Friedman makes it sound. But okay, let&apos;s just roll with the idea for a moment: you deserve to be wealthy if the instruments/workers you own produce what society needs. </p>
  <p>But hang on. I&apos;m sorry to get so stuck on the &lsquo;instruments&rsquo; here, but if we accept Freidman&apos;s argument that the rich <em>deserve</em> to be rich, then we have to also accept its reversal, which is that those people who are poor <em>deserve</em> to be poor because they do not produce what society needs. </p>
  <p>Again, the poor typically do the actual work of producing the things we all use. Poor people grow the food, poor people maintain the water systems, poor people make the sneakers, poor people manufacture the iPhones. Do they deserve to be poor because someone else owns their labour? </p>
  <p>Even setting aside the logical contradictions here, on a more human level, how do we feel about the idea that poor people deserve their poverty? Statistically, most of us in this class are in the working class. Most of us have jobs, maybe more than one. We probably work pretty hard. Maybe harder than is reasonable. Maybe our parents work too, maybe they work on weekends and at night, or they do double-shifts, or they ride buses to get across the city from one job to another job and then home. Is it our fault that we are not rich? Do we deserve to be poor? </p>
  <p>The core assumption of neoclassical economics suggests that the market is fair and that everyone is getting pretty much what they deserve. If that is the case, then a huge percentage of the population of this planet must be pretty awful, since there are extreme levels of poverty around the world. </p>


      
      <figure>
        <img
          src="/src/assets/modules/module12/image18.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>We are told over and over that rich people work hard and earn their money while poor people are just too lazy to achieve the same things. This is a fundamental distortion of the reality many of us live every day. Working people around the world work extremely hard, usually under very difficult circumstances. In fact, I would challenge a neoclassical economist to go to any factory floor, fruit-picking field, fast-food restaurant, or call centre, look a working person in the eye, and say &lsquo;you are poor because you don&apos;t work hard enough.&rsquo; We all know this isn&apos;t true.
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:A_common_man%27s_hard_work_in_industry_-_Workers_in_Pakistan.jpg">Ahsan Shahbaz 19</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  <p>Milton Friedman and his cronies do have an answer to this. They claim that capitalism provides everyone with &ldquo;equality of opportunity,&rdquo; meaning that everyone has the same opportunity to become wealthy by working hard and providing what society needs. So, therefore yes, if you are poor, Milton Friedman thinks it is your own fault. </p>
  <p>&ldquo;Equality of opportunity,&rdquo; they tell us. We all have the same starting point, they insist. It&apos;s fair for everyone, they assure us. In fact, Friedman makes his point about &ldquo;equality of opportunity&rdquo; specifically to argue <em>against</em> any kind of government redistribution of wealth, which he calls &ldquo;equality of outcome.&rdquo; He does not want the government to &ldquo;artificially&rdquo; level the playing field; he wants the government to sit back and let the market play out. </p>
  <p>We know what happens when we let the market just play out. Those who already have wealth use it to generate more wealth. Those who own nothing but their ability to work, sell that ability to work to one of the wealthy people. The wealthy people then get to claim that you are just an &lsquo;instrument&rsquo; and after paying you a wage that barely covers your rent, they profit from the things you produce, getting even more wealth. </p>
  <p>But Friedman wants us to believe that it&apos;s all just a matter of will and hard work. Every poor person could be rich if they could just stop being lazy. Are you lazy? Are your parents lazy? Is that why we aren&apos;t rich? One more hour driving the Uber, is that what separates you from Elon Musk, who was born rich? Stock those shelves at the Amazon warehouse a bit faster, and Jeff Bezos will notice and promote you, is that it? Do we believe that? </p>
  <p>As someone who studies economic statistics, I don&apos;t believe that. Milton Friedman is asking us to believe that someone born into a wealthy family and goes to a nice school and gets a college education and learns how to fit comfortably into professional situations etc., has the same opportunities for success as a poor kid born in Brampton or Scarborough whose parents are always at work to pay the rent and where the schools are underfunded and there are no scholarships to help them pay for college. </p>
  <p>These two people really have the same opportunities? </p>
  <p>Only if we ignore the massively unequal starting point into which people are born. Here are some economic facts that neoclassical economics loves to ignore. They need to ignore the deep roots of racism, sexism, homophobia and other forms of discrimination that have <a href="https://www.americanprogress.org/article/racism-sexism-combine-shortchange-working-black-women/">direct and measurable reflections</a> in hiring practices, in promotions, and in pay scales. These systemic inequities have been <a href="https://www.bu.edu/eci/2003/11/15/feminist-economics-today/">measured</a> and <a href="https://www.socialistalternative.org/2022/12/19/the-enduring-relevance-of-how-capitalism-underdeveloped-black-america/">verified</a> many times; facts are facts, even if they hurt neoclassical economists&apos; feelings. </p>
  <p>Perhaps most importantly, our analysis in Modules 8 and 9 showed us that inequality and exploitation are not just side effects of capitalism, but rather they are <em>essential</em> parts of how the system works. Capitalism cannot function without inequality. Adam Smith knew this in the 1700s. Milton Friedman, ignoring Adam Smith, wanted to pretend that something deep-rooted in the system was actually the fault of individuals living in that system. </p>
  <p>This is a remarkable contradiction, intellectually, and many people would also say that it is very questionable ethically. Most poor people would love to have the opportunity to switch places with the rich, and would work very hard to do so if it were a real possibility. But in the slums of Port-au-Prince or Tegucigalpa or Delhi, that possibility is extremely slim, and everyone knows it. </p>
  <p>Adding &ldquo;it&apos;s your own fault&rdquo; on top of a situation that clearly isn&apos;t our own fault seems like an unnecessary cruelty. But defenders of capitalism must do this, because&mdash;as we have discussed&mdash;they are always aware that we might one day recognize the inherent injustice of this arrangement. So, they try to convince us that we are to blame for our poverty, and not the rich who profit from using us as their &lsquo;instruments.&rsquo; </p>
  
  

    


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