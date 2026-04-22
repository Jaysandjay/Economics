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
    l => l.path === "/our-economic-future/class-and-identity"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function ClassAndIdentity() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Class And Identity</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Class and Identity</h2>

  <p>In the Twenty-First Century, there is another way we have become divided from one another, and it is rooted in a re-imagining of our very identities. Instead of thinking of ourselves in terms of our shared experiences as working-class people, we are increasingly divided along other lines of our identity. As you will see, this too is a reflection of the individualism that capitalism imposes upon us, and it ultimately helps maintain the system. But perhaps not in the way you would expect.</p>
  
  <p>Identity has become an increasingly complex issue in modern culture; when it comes to questions of race, gender, sexuality and other aspects of our identity, everyone has an opinion. The so-called “culture wars” are an ever-present aspect of pop culture, and it can sometimes feel hard to keep up with where things are at. Are people being too sensitive? Are they not being sensitive enough?</p> 
  
  <p>As I like to do in this course, I&apos;m going to start by offering you a few economic facts and then we can try to draw conclusions from them.</p> 
  


        <figure>
        <img
          src="/src/assets/modules/module13/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Sometimes in our pop culture, things like racism and sexism are portrayed and discussed in ways that make them seem trivial or petty. It is easy for one person to take a real thing like sexism and then claim that anything they don&apos;t like is sexist. “Someone yelled at me when I parked my car today, it was sexism!” Maybe. Or maybe you parked your car blocking a bike lane and you deserved to get yelled at. Or, maybe you parked your car blocking a bike lane and it wasn&apos;t very good of you, but the person who yelled at you <em>was</em> motivated by an underlying sexist perception that “women can&apos;t drive.” It&apos;s hard to unpack these things, because oppressive dynamics like sexism and racism don&apos;t always map perfectly onto individual situations and often have multiple layers. When people misapply them in situations where they aren&apos;t real, it can lead other people to reject the whole concept of inequality, and get angry at the very idea that there might be racism or sexism anywhere around them. You may have even felt this yourself. Or maybe you have watched people argue about these types of situations and felt like the whole thing was just silly. That is actually what a lot of the “culture war” stuff is trying to do&mdash;the “culture warriors” take real things like racism and sexism and turn them into a meaningless game. Instead of getting real analysis, we are subjected to a revolving door of various YouTube celebrities, fighting over who is most oppressed; is it black people or white people or women or LGBTQ or straight people, etc etc. But oppression and inequality aren&apos;t games to be &lsquo;won;&rsquo; they are real phenomena that shape our economic realities and possibilities. Sometimes, when one person misuses the concept of sexism or racism, unserious trolls like Jordan Peterson will claim that this misuse disproves the existence of inequality. This assertion is obviously nonsense, an example of the &lsquo;strawman fallacy&rsquo; where you try to disprove a phenomena by attacking an intentionally silly version of it. No, even when someone misuses the concepts around inequality and oppression, it doesn&apos;t make those things stop existing. So, we are best served by taking a step back from the “culture wars” and focusing instead on the reality around us which is, I&apos;m sorry to say, a deeply unequal world along many different lines.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:StayWokeAmerica-_Only-Transparent.jpg">Harrisdmartin</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>Let&apos;s start with a few facts about gender. It is a material, economic fact that <a href="https://www.pewresearch.org/short-reads/2023/03/01/gender-pay-gap-facts/">men make more money than women</a> even when they are doing the very same jobs. This is true in almost every country, <a href="https://canadianwomen.org/the-facts/the-gender-pay-gap/">including Canada</a>, though the gap is not as wide in countries that have had <a href="https://hypeandhyper.com/how-much-less-do-women-earn-in-central-and-eastern-europe/">socialist governments pass laws</a> to address this. This doesn&apos;t mean that <em>every</em> man earns more than <em>every</em> woman, but it is the average when everyone is taken into account.</p>
  
  <p>There are several different reasons why this inequality happens. While pop culture might seem to have shifted in some ways, old patriarchal attitudes still run very deep in our society, and many women are simply considered less valuable by their male bosses. At a more general level, jobs that are traditionally filled by more women than men&mdash;nursing, for instance&mdash;tend to have lower pay scales than those professions dominated by men. Working class and especially non-white women are often socialized to be less assertive in demanding better pay, or are viewed more negatively when they do, which means they often get paid less.</p> 
  
  <p>It is also true that although most women work capitalist jobs for wages, women are still typically expected to do necessary, but unpaid, labour in the private sphere, like preparing meals, maintaining a home, and raising children.</p> 
  
  <p>Meanwhile, sexist behaviour in the workplace is common. If you didn&apos;t know this, ask the women in your life! Women in the service industry, for instance, suffer constant sexual attention and harassment, from customers, managers, and sometimes from fellow workers. At all levels of our society, women are subject to different forms of abuse and violence from men, certainly within the institutions of power, but even sometimes within the very organizations we create to try to struggle <em>against</em> exploitation. How could any woman feel comfortable joining a union and fighting for everyone&apos;s rights if she knew she would be belittled, ignored, harassed or abused?</p>
  
  <p>The smart capitalist&mdash;even one who is a woman&mdash;would consider all of this strategically useful. The worst thing for the capitalist is when workers unite against their exploitation, but everything I&apos;ve been describing suggests that we are divided. If one group of workers&mdash;men, in this case&mdash;have a series of advantages over another&mdash;women&mdash;and are unwilling to make things fair, then these workers will fight amongst themselves instead of against the capitalist.</p> 
  
  <p>Some capitalists might present a veneer of support for gender equity, and some might even believe in it. But whatever they believe, it is a fact that sexism works to the advantage of capitalist businesses. There is plenty more to say about gender in our society, but it is enough for now to note that if men and women worked together to improve everyone&apos;s conditions, most of us would be better off, and only a handful of very rich people would have it worse.</p> 
  
  <p>All of these same dynamics are present in other aspects of our identities, though they play out in different ways. Isn&apos;t it interesting how something that seems so personal is actually wrapped up in all the same economic dynamics we have talked about in this course?</p>
  
  <h3>The “Culture Wars”</h3>
  
  <p>So, let&apos;s take another economic fact. Race and racism have always been central to the way that capitalism operates&mdash;in fact, some scholars have argued that the <a href="https://news.berkeley.edu/2020/09/25/race-the-power-of-an-illusion-biological-or-social-determinants-of-race">modern concept of race itself was <em>created</em></a> during the early colonial capitalist era&mdash;and it remains deeply embedded in the economic reality of capitalist society.</p>
  



        <figure>
        <img
          src="/src/assets/modules/module13/image11.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>William Henry Jackson was a white settler in Canada born in 1861 who was educated at the University of Toronto, but early in his life he saw the harsh realities of capitalism (he was 12 years old during the crash of 1873) and his own family went bankrupt before he could finish his studies. He became a committed activist for the working class, joining efforts to fight for labour and union rights, and this brought him into the orbit of the Métis struggle against Canadian colonialism. The Métis were trying to maintain a non-capitalist system where all people would contribute and would share in the bounty they all produced. The Canadian government and media worked hard in that era to convince white settlers that the Métis and other Indigenous people were “savage” and “violent” and “uncivilized” by comparison to whites. But some, like Jackson, saw that this was nonsense. Jackson joined the Métis struggle and fought beside Louis Riel, even as the Canadian government sent hundreds of soldiers to massacre and destroy the Métis city of Batoche in 1885. This history reminds us that what the rich fear most of all is the possibility that they might not be able to manipulate us by playing us against each other&mdash;that we might grow beyond racism and sexism&mdash;and cooperate with one another to build a working class movement that can challenge their power.
      <br/><span ><a href="https://commons.wikimedia.org/wiki/File:HonoreJackson.jpg">See page for author</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
 
  <p>Just as gender is correlated to income, so is race; <a href="https://www.epi.org/unequalpower/publications/understanding-black-white-disparities-in-labor-market-outcomes/">white people tend to earn more than everyone else</a>, reflecting the broader trend in global wealth since the start of colonialism in the Sixteenth Century. (And yes, <a href="https://www.conferenceboard.ca/hcp/racial-gap-aspx/">that is true in Canada too</a>). Again, this doesn&apos;t mean that every white person is rich and everyone else is poor--race and capitalism are far more complicated than that–but it is the general trend. This racial hierarchy was <a href="https://monthlyreview.org/2018/04/01/the-apocalypse-of-settler-colonialism/">established in the early days of capitalism</a> and is extremely useful for the rich.</p>
  
  <p>Businesses have often actively stoked racism between groups of workers, playing people against one another to prevent them from focusing on the company that was exploiting them all. In fact, in settler societies like Canada and the US, racism had to be actively cultivated to stop workers from joining together in revolutionary movements.</p> 
  
  <p>In early US history, white workers were often held in a form of bondage called “indentured servitude,” which was not as horrible as slavery, but was still pretty rough. This practice was ended partly because US leaders worried about <a href="https://www.pbs.org/race/000_About/002_04-background-02-08.htm">white servants joining in revolt alongside enslaved black people</a>. Better to give white workers a slight advantage, they figured, so that workers will fight amongst themselves.</p>
  
  <p>Indeed, there were plenty of examples of multi-racial rebellions against the capitalist classes in North America&apos;s history, from Bacon&apos;s Rebellion (linked in the last paragraph) to white farmers and Métis people at Red River and Batoche to the coalitions of black and white people struggling against slavery in the US, like the <a href="https://en.wikipedia.org/wiki/John_Brown_(abolitionist)">famous rebel John Brown.</a></p>
  
  <p>These moments of interracial unity were terrifying to the ruling capitalists. They prefer to have workers fight amongst ourselves and, unfortunately, they are usually able to convince many of us to do that.</p> 
  
  <p>For instance, when rich politicians tell us that “illegal immigrants are stealing your job,” they convince us that the enemy is some poor, undocumented Mexican migrant desperate to feed their family. But if you actually lost your job and were replaced by an undocumented worker, you could just as easily blame the company that is taking advantage of a desperate person who will work cheaper than you will, and ultimately punishing you both.</p>
  
  <p>Capital does not want us to think that way. Racism has been a central element of popular culture in capitalism from the very beginning because a system so rooted in theft and exploitation needed to justify these things and found race to be an easy way to explain it.</p> 
  
  <p>Think of it this way: if the rich can convince us that Indigenous people are not “civilized” enough to manage their own land, they can justify <a href="https://www.amnesty.org/en/latest/news/2022/10/canada-pipeline-indigenous-territory-endangers-land-defenders/#:~:text=October%203%2C%202022-,Canada%3A%20Construction%20of%20pipeline%20on%20Indigenous%20territory%20endangers%20land%20defenders,)%2C%20said%20Amnesty%20International%20today.">taking that land and building a pipeline</a> through it. If they tell us that black and Hispanic people are less intelligent, they can justify <a href="https://www.reimaginerpe.org/node/841">refusing to promote those people</a> beyond poorly-paid manual or farm labour. If they tell us that Indian immigrants don&apos;t have “proper” medical training, they can justify <a href="https://newcanadianmedia.ca/research-shows-canada-has-overlooked-immigrant-doctors/">funneling skilled doctors and nurses into poorer-paying jobs</a> like driving a taxi or an Uber. These racial claims&mdash;like most generalization about race&mdash;are utterly absurd nonsense with no rational basis. But as long as they keep us divided, they serve a valuable purpose for the rich.</p>
  
  <p>So, anytime we witness or encounter racism in our lives, let us remember that&mdash;in addition to simply being mean and stupid&mdash;racism is a tool that keeps working people divided and weakened, unable to collectively stand up for ourselves and each other. We would be materially better off&mdash;we would all have more wealth and comfort&mdash;if we stood together against the ruling classes that use that racism to divide us.</p>
  
  <p>We could draw a similar analysis for almost every other point of identity, be it sexuality, ability, language, religion and so on. The more time working people spend our energy being mad about what clothing other working people wear, what language they speak, how they speak it, how they dress, who they love, how they have sex, and so on… the less energy and capacity we will have to successfully fight for better wages, secure jobs, and the basic comforts of life that we all want.</p>
  


        <figure>
        <img
          src="/src/assets/modules/module13/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Right-wing micro-celebrities like Ben Shapiro tend to have short careers that end in disgrace, and they are quickly forgotten after that. <a href="https://en.wikipedia.org/wiki/Alex_Jones">Alex Jones</a> was once the biggest name in his little world, and now he is irrelevant after losing $1.4 billion in a lawsuit to the victims of a shooting which he falsely claimed was a hoax. Silly nonsense, but it impacted many people until he was finally stopped. <a href="https://en.wikipedia.org/wiki/Andrew_Tate">Andrew Tate</a> is another figure who had a wide following until he was arrested for human sex trafficking and sexual assault. <a href="https://marcwestley-78397.medium.com/let-them-eat-steak-how-meat-turned-jordan-peterson-into-a-vegetable-67e89eb790c3">Jordan Peterson</a> was very influential until he developed a drug addiction, nearly died from eating only meat for several weeks, and then started <a href="https://www.indy100.com/celebrities/jordan-peterson-batman-suit-twitter">dressing like a Batman villain</a> and tweeting in bad poetic verse. It was easy to get tricked by these guys at the start, but on reflection they usually look ridiculous. Keep this in mind when the next one comes along, and the next, and the next. They will tell you to be mad at everyone except the people who actually control your life: your boss, your landlord, the bank that owns your credit card.
    <br/><span><a href="https://commons.wikimedia.org/wiki/File:Conservative_Political_Action_Conference_2018_Ben_Shapiro_(39798514014).jpg">Gage Skidmore from Peoria, AZ, United States of America</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0">CC BY-SA 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>It&apos;s a tricky time we live in. There are a million charlatans and con artists who develop a large following online by saying things that misdirect us. Maybe they talk about how hard it is to be a man now because of the “feminist agenda.” Or that the “woke virus” has made white people the most victimized people. Or that our civilization is under threat from trans people reading stories to kids.</p>
  
  <p>This nonsense does not line up with social and economic facts. It is designed to stoke the division between us so that we will not fight for a better world together but, instead, fight amongst ourselves for the scraps that are left over after the rich have had their fill. For all the rebellious posturing of an Andrew Tate or Ben Shapiro, these guys want you to support the status quo. They want you to pretend everything is fine; your wages are fine, capitalism is fine, the climate is fine, sexism and racism are fake, don&apos;t protest, don&apos;t strike, just buy stuff and be mad at anyone who says there is a problem.</p>
  
  <p>To be a true rebel is to recognize what is real and fight for what is right. The climate is not fine. Your wages probably aren&apos;t enough, and your opportunities to improve them are limited. Your income and ability to live comfortably will be shaped by your gender, your race, and other markers of your identity that may put you at a structural disadvantage.</p>
  
  <p>These inequalities are real, and they are part of the broader system that exploits almost all of us at varying levels. When we pretend these inequalities don&apos;t exist, we deny a reality that serves the advantage of the capitalist class.</p> 
  
  <p>So, the average capitalist (as many of these online influencers are) would love for us to maintain the unequal system and fight amongst ourselves. Or to say things like “I will not have a victim mentality; I will overcome all obstacles.” Capitalists love it when you tell yourself you can survive as an individual and succeed through hard work and “hustle,” because this doesn&apos;t threaten their interests at all. On the other hand, what truly threatens their interests is when we in the working class recognize that we will all be stronger if we rebel against the status quo they so desperately protect and stand up for one another in solidarity.</p>
  
  <p>And that is where I would like to leave you&mdash;on the concept of solidarity.</p>
  
  


    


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