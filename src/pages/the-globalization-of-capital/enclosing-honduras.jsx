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
    l => l.path === "/the-globalization-of-capital/enclosing-honduras"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function EnclosingHonduras() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Enclosing Honduras</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
 <h2>Enclosing Honduras</h2>

  <p>The globalization of capitalism has been a consistently violent process; the very same dynamics that I described in feudal England&mdash;reproduced a century later by Canadian police&mdash;continue to be the hallmark of contemporary globalization.</p> 
  
  <p>Take five minutes and watch this <a href="https://www.youtube.com/watch?v=Oe9pdsZM2MM">short news clip</a> from Honduras in 2011.</p>
  
  <p ><iframe width="90%" height="350" src="https://www.youtube.com/embed/Oe9pdsZM2MM" title="YouTube video: Honduran Police Burn Community to the Ground" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></p>
  
  <p>What you see are Honduran <em>campesinos</em>&mdash;farming families&mdash;trying to find a piece of land where they can live independently and self-sufficiently. They don&apos;t want to go hungry, and they don&apos;t want to have to work for paltry wages in a sock factory or on an African palm plantation. So, they set up on a piece of land that was not being used by the man who claimed to own the land (who happens to be one of Honduras&apos;s richest people), and they built a little farming community.</p> 
  
  <p>In response, the Honduran government sent the police to burn down their new village, destroy their homes and crops, and evict them from the place.</p>
  
  <p>The very same issues were at play here as were in rural England. A capitalist claimed ownership of the land, and people had no way to support themselves besides accepting difficult, degrading, and exploitative wage labour. So, these people decided to take back their land and support themselves. Nearly a hundred families had a better life and sustained themselves on the land with independence and dignity.</p>
  
  <p>But a rich capitalist lost a few hectares of property he claimed and so, the Honduran government stepped in to punish poor people for thinking they could undermine the capitalist system. An example had to be set. As per Adam Smith, the rich had to be defended from the poor.</p>
  
  <p>As the news clip explains, Honduras had a government a few years earlier that seemed like it might be more willing to support the people. This possibility made the capitalists nervous, and so in 2009 they kidnapped the President and flew him out of the country, using the military to take over control of the government. Honduran people were outraged, and millions of people protested for years against this injustice, demanding that they be allowed to choose whatever government they want.</p>
  
  <p>The new dictatorship in Honduras attacked and killed people who opposed it, and it passed new laws that were even more favourable for businesses and gave working people even fewer rights. And it did all of this with the support of Canada and the United States, whose governments <a href="https://www.straight.com/article-422311/vancouver/tyler-shipley-stephen-harper-strengthens-canadas-ties-violent-regime-honduras">supported this dictatorship</a> in Honduras, because it created better conditions for their own businesses too. In 2011, the same year those <em>campesinos</em> had their village burned down, the Canadian government signed a <a href="https://coha.org/canadas-controversial-engagement-in-honduras/">free trade agreement</a> with Honduras, ensuring that Canadian companies would continue to have the full support of the Honduran government in exploiting Honduran people and resources.</p>
  
  <p>I&apos;ve spent a lot of time in Honduras, and I wrote a book about everything that was happening there. It was an eye-opening experience for me to watch the Canadian government&mdash;which always talks big about human rights&mdash;allow people to suffer for the benefit of their businesses.</p> 
  
 

  <figure>
        <img
          src="/src/assets/modules/module9/image8.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This graffiti in Honduras says &ldquo;Justice for Berta,&rdquo; referring to the murder of the most famous activist in the country in 2016. Berta Cáceres was one of thousands who faced violence, arrest, detention, and intimidation from military and police for daring to question the dynamics of capitalism in Honduras. I met Berta several times and was always struck by her courage and her sharp mind&mdash;she knew precisely how the system worked, who it worked for, and who it harmed, and she was committed to protecting her people and their land even if it <a href="https://www.winnipegfreepress.com/opinion/analysis/2016/03/06/blood-flows-where-canadian-capital-goes">cost her life</a>.
    <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Graffiti_de_Berta_Caceres.jpg">Luis Alfredo Romero</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>Canadian mining companies, sweatshop owners, and tourism chains all saw their <a href="https://briarpatchmagazine.com/articles/view/the-honduran-election-crisis">profits go up</a> as Honduran people had no choice but to accept the discipline of the new dictatorship. They even murdered Honduras&apos;s most famous activist, an Indigenous woman named Berta Cáceres, who was <a href="https://www.goldmanprize.org/recipient/berta-caceres/">internationally recognized</a> for her work protecting the environment from hydroelectric companies that wanted to build dams on Indigenous land.</p> 
  
  <p>This is the globalization of capitalism. It is the political and economic project to impose and intensify capitalist social relations to all corners of the globe. It takes the capitalist class dynamic and applies it to the entire world. Within every capitalist country there are owners of capital exploiting workers, and there are capitalists based in rich countries that are powerful enough to exploit workers in poorer countries.</p>  
  
  <p>What began in rural England has now been pushed into almost every part of the world. Privatization of land, resources, or public services is a key component of the globalization agenda. Meanwhile, free trade agreements force weaker governments to adopt rules facilitating private ownership of key industries and services, from health care to water provision to energy and, of course, agriculture.</p> 
  
  <p>I said that the heart of this lesson was a simple question: if capitalism is so great, why must it be forced upon people? We&apos;ve seen how it was forced on English peasants. We&apos;ve looked at how it was forced upon Indigenous people in what is now Canada. We&apos;ve seen the way a group of Hondurans tried to live independent of the capitalist system in that country and had their village burned down.</p>
  
  <p>These are only three cases, but when you start to look for them, you find this dynamic running through the entire history of capitalism. You could name a country at random, any country you want, and if we were to trace the history of that place and find where capitalism starts, we would almost inevitably find resistance and violence.</p>
  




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
