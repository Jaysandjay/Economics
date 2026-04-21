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
    l => l.path === "/the-globalization-of-capital/genocide-for-capital"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function GenocideForCapital() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Genocide for Capital</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>Genocide for Capital</h2>

  <p>Let&apos;s consider the way capitalism was brought to the place we now call Canada. As you know, the people who lived here prior to European settlement did not use a capitalist economic system. Indigenous nations employed a range of different political systems, but none of them involved private ownership of land or exploitation of other people&apos;s labour.</p> 
  
  <p>But the goal of European colonizers was precisely to establish a capitalist system here, replicating the situation in Europe, in order to expand the scale of profits those capitalists could make. If you think back to the way English capitalists had simply stolen peasant land to call it their own &ldquo;private property,&rdquo; this is essentially what the settlers now did in North America. Like those English peasants, Indigenous people were not interested in uprooting their lives to be made dependent on a few rich English men.</p> 


  <figure>
        <img
          src="/src/assets/modules/module9/image6.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>In Eastern Canada, Ontario and Quebec, most of the land was simply taken by force. But the set of treaties that Canada signed with Indigenous nations in the West would seem, on the surface, to be a more fair process of negotiation. After all, both sides signed off in these agreements, right? The reality was that Canada engaged in a process of starving out the Indigenous nations, depriving them of access to key resources and refusing to provide food aid until they signed the treaties. These treaties were always signed under the threat of British/Canadian military action, which was used to horrible effect in <a href="https://www.metismuseum.ca/media/document.php/149078.THE REIGN OF TERROR revised.pdf">1869</a> and <a href="https://www.metismuseum.ca/resource.php/12590">1885</a>. Then, once the treaties were signed, Canada regularly ignored or changed its own obligations in them&mdash;most notably, Canada behaved as though the treaties gave them exclusive rights to all the land, which was never the understanding during the negotiation process. For this reason, Chief Mistahimaskwa (Big Bear) of the Plains Cree (pictured above) refused to sign, calling the treaty “a rope around our necks.” Instead, he joined other Indigenous nations in resisting Canadian conquest, for which he was captured by the NWMP and imprisoned for committing &apos;treason&apos; against the Queen of England.
    <br/><span >Photo by <a href="https://commons.wikimedia.org/wiki/File:Bigbear-blanket.jpg">O.B. Buell</a>, Public domain, via Wikimedia Commons</span>
  
        </figcaption>
      </figure>
  
  <p>And so, the British authorities here, who would gradually begin calling themselves &ldquo;Canadian,&rdquo; embarked on a process that was explicitly genocidal, insofar as it openly called for the &ldquo;<a href="https://publications.gc.ca/site/archivee-archived.html?url=https://publications.gc.ca/collections/collection_2015/trc/IR4-7-2015-eng.pdf">extinction</a>,&rdquo; &ldquo;<a href="https://www.economist.com/the-americas/2018/01/04/on-canadian-maps-indigenous-names-are-replacing-european-ones">extirpation</a>,&rdquo; and &ldquo;<a href="https://www.omfrc.org/wp-content/uploads/2016/06/specialedition8.pdf">destruction</a>&rdquo; of Indigenous people and sought &ldquo;<a href="https://www.ictinc.ca/blog/the-final-solution-which-government-used-the-term-first">a final solution</a>&rdquo; until &ldquo;there was <a href="https://www.facinghistory.org/en-ca/resource-library/until-there-not-single-indian-canada">not a single</a>&rdquo; Indigenous person in Canada.</p> 
  
  <p>Notably, the Canadian authorities didn&apos;t necessarily want to directly murder every Indigenous person, though they certainly reserved that as an option. But their primary goal was to destroy what it meant to <em>be</em> Indigenous. This is why the notorious Residential School system was, in the words echoed by figures including Prime Minister John A. Macdonald, &ldquo;designed to kill the Indian [sic] in the child.&rdquo; The child might survive the experience of the school but when they left they would have no connection to their Indigenous roots and would be assimilated into the new capitalist culture.</p>
  
  <p>As such, Canadian policy towards Indigenous nations always had two primary goals: first, they needed to get the land itself, which they did through war, theft and by signing treaties. Then, they needed to create a capitalist working class to exploit on that land. But Indigenous people posed a problem, because they <em>didn&apos;t need jobs </em>.</p>
  
  <p>Oh, Indigenous people worked. All human societies have to work! How else would they have food to eat or clothing to wear or shelter from bad weather? Indigenous people worked, but they worked for themselves and their communities. Each person contributed in different ways to the work that needed to be done, and everyone shared in the enjoyment of what was produced by that work.</p>
  
  <p>Now in each society it was done differently, and there just isn&apos;t space here to explore them all (though we will come back to some of this later in the course). These were not utopian societies; they had problems and conflicts like all human civilizations. But they operated as communities, solved their problems collectively, and no one was left to starve because they didn&apos;t earn enough money.</p>
  
  <p>Let&apos;s take a look at just one example from the Indigenous nations of the west coast, including the Haida and Coast Salish nations.</p>
  
  <h3>Banning the Potlatch</h3>
  
  <p>Have you ever heard of the potlatch? Maybe not. But you&apos;ve maybe been to a potluck dinner. Friends get together and everyone brings something to the table and shares it, so that everyone gets to enjoy a delicious feast. It&apos;s lots of fun, and not too much work for anyone. The word &ldquo;potluck&rdquo; is actually derived from the potlatch, which was a massive version of a potluck dinner, and was the centerpiece of the Pacific coast Indigenous nations&apos; economic systems.</p>
  
  <p>The potlatch was a gift-giving ceremony, wherein a group of different communities would send representatives, whose canoes were full of as much extra food and other goods that they could afford to spare. At the potlatch, communities that had enough to give brought as much as they could, and those that had bad seasons came to the potlatch empty-handed, and benefited from the generosity of their neighbours.</p>
  
  <p>These were not just quaint acts of kindness, but rather the potlatch was a well-developed economic system of re-distribution, which served to benefit all. Communities that gave to the potlatch built up good reputations for their generosity, and when it was their time of need, other communities would remember that generosity and give generously to them.</p>
  
  <p>Nearly every human culture has some version of these gift-giving ceremonies, usually imbued with religious and spiritual significance. Some, like Christmas, have been watered down from their original economic significance; where Christmas gifts today tend to be small tokens, the gifts given at the potlatch were meant to sustain communities over the longer term. The potlatch was a central component of economic systems that lasted for many centuries and brought great prosperity to people.</p>
  


  
      <figure>
        <img
          src="/src/assets/modules/module9/image7.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>The potlatch was a central part of Pacific coast cultures, but it is important to remember that it had economic significance. In the photograph above, you can see that the spiritual regalia was remarkable and imbued with symbolism, but the sketch reminds us that it was primarily about sharing wealth, ensuring that no one would go hungry and that communities were joined by mutual support. Capitalist culture had to destroy the very fabric of these support systems because, as this lesson illustrates, capitalism depends upon precisely our being unsupported and desperate.
      <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:Edward_S._Curtis,_Kwakwaka%27wakw_potlatch,_British_Columbia.jpg">Edward S. Curtis</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  
  <p>So, Canada made the potlatch illegal.</p>
  
  <p>Yes, Canada banned this Indigenous equivalent of Christmas, alongside every other Indigenous ceremony that included &ldquo;the giving away or paying or giving back money, good, or articles of any sort,&rdquo; in a legal code called the <a href="https://indigenousfoundations.arts.ubc.ca/the_indian_act/#potlatch">Indian Act</a> (so named due to Europeans&apos; incorrect belief that when they landed in the Western hemisphere they were in India.) Many have noted the racist nature of Canadian laws governing Indigenous people, but it is important to recognize that this ban on ceremonies was more than just racism; this was capitalist economics.</p>
  
  <p>Indigenous people did not <em>need</em> capitalists to exploit their labour. They already worked, for and with one another, in their own communities. If they had a bad year, the potlatch (or the Sun Dance or the Rain Dance, or another redistributive ceremony) would get them through it. They had systems in place they could depend upon. There was no reason an Indigenous person would choose to abandon their prosperous and self-sufficient home to go work for some racist capitalist to get foreign money, as long as they had everything they needed at home. Canada had to actively take away what Indigenous people had&mdash;to take away their home&mdash;in order to create their need for the capitalist system.</p>
  
  <p>And that is why Canada drove the buffalo herds south to the United States to be slaughtered, and tried to decimate key resources that Indigenous people depended on. That is why Canada refused to provide food aid until Indigenous people signed away their lands. That is why Canada refused to let Indigenous people choose viable agricultural land for reserves, insisted that the reserves be spread far apart from one another, and ultimately banned Indigenous economic practices entirely. All of this is <a href="https://www.youtube.com/watch?v=c2IUCd4yX6E&ab_channel=McKillopUnited">described by scholar James Daschuk</a>.</p> 
  
  <p>And then, to ensure the longterm success of this cultural destruction, Canada sent its police to kidnap Indigenous children and force them into <a href="https://www.theguardian.com/world/ng-interactive/2021/sep/06/canada-residential-schools-indigenous-children-cultural-genocide-map">residential schools</a> where they would be broken from their cultures, beaten and abused and forced to assimilate into white, capitalist society, or die and be buried in unmarked graves.</p>
  
  <p>This is heavy stuff. Genocide doesn&apos;t make for light reading. But we are here to excavate the process through which capitalism became a global system. And this, I&apos;m sorry to say, is the kind of thing we have to look at in order to do that. Capitalism would not exist in this place but for the decision by British capitalists to conquer the land, kill those who would resist, and destroy the civilizations that refused to be part of it.</p>
  
  <p>Bad news: the story doesn&apos;t get any lighter from here. I&apos;ve chosen this example because we are today living on the very land on which those things happened. But if we were to look at how capitalism came to the <a href="https://jacobin.com/2019/04/indigenous-organizing-standing-rock-nick-estes">United States</a>, or <a href="https://www.manchesterhive.com/display/9781526163455/9781526163455.00030.xml">Australia</a>, or <a href="https://www.blackhistorymonth.org.uk/article/section/african-history/the-colonisation-of-kenya/">Kenya</a>, or <a href="https://www.iias.asia/the-review/remembering-indochina-war">Vietnam</a>, we would see many similarities. I will spare you most of the details, but we will drop in on a few more recent historical moments to bear witness to the violent process in which capitalism was imposed.</p>
  
  <p>Keep this question in mind: if capitalism is such a great economic system, why did it have to be forced on people?</p> 
  


    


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
