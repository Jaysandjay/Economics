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
    l => l.path === "/the-globalization-of-capital/our-anti-capitalist-roots"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function OurAntiCapitalistRoots() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Our Anti-Capitalist Roots</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>


  <h2>Our Anti-Capitalist Roots</h2>

  <p>If we were in a classroom together, we could go around the room and trace the places our parents and grandparents and great-grandparents lived, and we could find the moment that each of our families was dragged into capitalism. In almost every case, if we could go back and talk to those family members, we would see them struggling against this change.</p> 
  
  <p>It may seem hard to believe that most of us have anti-capitalist roots&mdash;isn&apos;t that sort of thing just for radical anarchists? No, in fact, it was the most common response to the imposition of capitalism. History tells us incredible stories when we make time to listen!</p>
  
  <p>Let&apos;s consider the big picture. Most people were brought under the capitalist system by the Euro-American colonial powers in the 1700s and 1800s. In the Western Hemisphere that meant the genocide of Indigenous Nations&mdash;the staggering loss of up to 70 million people&mdash;to have their systems replaced by capitalism. In sub-Saharan Africa, people were first subjected to the slave trade and then had their lands directly invaded by the European powers, who imposed an extremely violent and unequal brand of capitalism.</p> 
  
  <p>South Asia had capitalism imposed mostly by the British Empire, and received some of its first lessons in capitalism when British authorities let millions of Indian people <a href="https://www.bbc.com/news/world-asia-india-36339524">starve during famines</a> in the late 1800s because food fetched a better price in England. This was only one of several famines the British oversaw during their colonial rule of India. Capitalism came to the former Islamic Empire in the Middle East and North Africa through British and French colonialism, and it was those same European powers that imposed the system on the peoples of Southeast Asia and Oceania.</p> 
  
  <p>When you read it all in a row like this, it starts to blur together a bit, so let&apos;s zero in on a few cases. How did capitalism come to Congo? It was imposed by the King of Belgium, when his soldiers claimed the territory. In fact, a Canadian named William Stairs killed thousands of Congolese people&mdash;and their leader Msiri&mdash;on behalf of the Belgian-English Compagnie du Katanga. <a href="https://rabble.ca/anti-racism/canadian-who-helped-conquer-congo/">Stairs bragged</a> about cutting off heads, and butchering and enslaving people, in order to assert the company&apos;s authority.</p> 
  


  
      <figure>
        <img
          src="/src/assets/modules/module9/image9.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>Patrice Lumumba is still considered one of the most important African intellectuals of the Twentieth Century. He grew up in a society completely dominated by the Belgian military and capitalist classes, worked in a brewery, and spent time in jail for petty crime. But he was inspired by the struggle for freedom in nearby Ghana, led by the pan-Africanist Kwame Nkrumah, and he attended a meeting in Accra where African leaders across the continent discussed the need to get rid of the European conquerors, reclaim their rights, and build a new kind of society. Lumumba became one of the most articulate and powerful voices for that vision, and his ability to speak clearly and plainly about the oppressive system frightened the capitalist elite. You can understand why when you <a href="https://www.youtube.com/watch?v=Xh9c62PRwqo">listen to Lumumba</a> speak.
    <br/><span>Photo by <a href="https://commons.wikimedia.org/wiki/File:PatriceLumumba1960.jpg">Harry Pot (ANEFO)</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  
  <p>Decades later, Congolese people had to fight for their freedom from Belgian rule, and when they finally gained control of their own country, they elected <a href="https://internationalviewpoint.org/spip.php?article6378">Patrice Lumumba</a> who promised to transform the economic system away from capitalism. <a href="https://www.socialistalternative.org/2013/07/24/congo-history-capitalist-looting/">Belgian capitalists</a> provided support for an uprising against Prime Minister Lumumba, who was captured and assassinated. It was a <a href="https://www.counterpunch.org/2016/07/14/toppling-lumumba-canadas-dark-role-in-the-congo/">Canadian peacekeeper</a> who facilitated Lumumba&apos;s capture and power was transferred to the capitalist dictator Joseph Mobutu, who ruled for three decades.</p>
  
  <p>Congolese people had expressed their choice very clearly: they did not want capitalism. But capitalism was forced upon them by violence.</p>
  
  <p>Let&apos;s try somewhere else. How did capitalism find its way to Philippines? These islands which came to be named after a Spanish monarch each had thousands of years of history, with independent political and economic systems. But Spanish soldiers conquered the islands, destroyed the older systems, and established a form of slave labour to extract wealth from the islands for centuries.</p>
  
  <p>It didn&apos;t become a fully capitalist economy until the United States invaded and imposed its own dictatorship over the country in 1898. American businesses plundered the Philippines <a href="https://jacobin.com/2021/08/philippines-filipinos-us-empire-military-bases-colonialism-christopher-capozzola-bound-by-war-review">for decades</a>, converting it to a more completely capitalist system, until the rising capitalist Japanese empire seized the islands in 1941.</p> 
  
  <p>Facing this rapid succession of foreign capitalist dictatorships, Filipino workers and peasants joined the Communist Party in large numbers and sought to liberate themselves from this revolving door of domination. In response, the US ended its direct control of the country and sponsored local dictatorships&mdash;most notably the Ferdinand Marcos regime and the recent Roderigo Duterte government&mdash;to terrorize anyone who opposed capitalism.</p> 
  
  <p>It may surprise you to learn that despite Duterte launching full-fledged military campaigns against the Communist Party, <a href="https://thediplomat.com/2021/02/an-end-in-sight-for-the-philippines-maoist-insurgency/">it has survived</a> and remains large and active to this day. Huge numbers of Filipino people support it, despite campaigns calling them &ldquo;terrorists,”&ldquo;thugs” and &ldquo;drug dealers.” This is an important reminder that people are still seeking alternatives to capitalism. We will revisit this idea in Module 11 when we look at these alternatives in detail.</p>
  
  <p>For now, the point is to note that capitalism has become a global system not simply because it was natural or popular or efficient. Capitalism became a global system because its leaders and profiteers made sure that people around the world would be forced to accept it.</p> 
  
  <p>We can even look at countries in the centres of capitalism to find the same dynamics. In the Middle Ages, some of the most robust merchant cities were in Northern Italy, so you might expect this to be a place where people loved the ideas of capitalism. But the wealthy merchants in cities like Venice and Milan were a minority in Italy; most people were peasant farmers like the rest of Europe. As the Italian rich began converting the system towards capitalism in the late 1800s, peasant life got harder and harder, especially in the south of the country. The hardship was so bad that many people fled their homelands to try their luck in North America, which is why most of the Italians in Canada and the US come from southern provinces like Calabria, Campania and Sicily.</p>

  
      <figure>
        <img
          src="/src/assets/modules/module9/image10.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption> Postwar Italy was alive with political energy, as you might sense from this image of Milan in 1948. After the dark era of fascism, people wanted to live again and rebuild their communities. Italian films of the era&mdash;it was a <a href="https://www.criterion.com/shop/collection/6-italian-neorealism">golden age</a> of Italian cinema&mdash;spoke of the injustices of capitalism and the desire for a better life. US intervention ensured that no such change would take place.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Italian_political_campaign_1948.png">Atlante illustrato di storia</a>, Public domain, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

  
 
  <p>Those Italians who remained became increasingly convinced that capitalism was a bad deal. They formed militant organizations to defend themselves&mdash;some of which would unfortunately become the infamous criminal syndicates like the Mafia and Camorra&mdash;and when that didn&apos;t work they created trade unions and communist parties. You&apos;ll remember from Module 4 that, in the years following the First World War, much of Europe was ready to abandon capitalism entirely. In Italy, the ruling class was so scared of the workers&apos; uprisings of 1919-1920 that they embraced the new fascist movement of Benito Mussolini, who promised to crush the workers&apos; rebellion.</p> 
  
  <p>Thousands of people were killed by Mussolini&apos;s fascist police. After the Second World War, when fascism had finally been defeated, a majority of Italians were&mdash;again&mdash;ready to move on from the system that had brought so much pain and misery. In the elections of 1946, the popular parties were the socialists and communists, which together held 38% of the vote. So, the two parties joined together and ran in the 1948 elections knowing that they would win easily.</p> 

  <p>But the United States ran a <a href="https://en.wikipedia.org/wiki/CIA_activities_in_Italy">misinformation campaign</a> to hijack the elections, threatening to withdraw all postwar reconstruction aid if Italians voted against capitalism. Italians were intimidated, told that their children would be kidnapped and sent to concentration camps or that their families in America would never see them again. In the end, the CIA succeeded in bullying Italian voters into “choosing” capitalism.</p>
  
  <p>It would take an entire course to cover every specific case, but what we see repeatedly in history is that whenever people have resisted capitalism or tried to adopt a different economic system, the leaders of the capitalist world have done everything in their power to crush this resistance. It didn&apos;t always work&mdash;as we will discuss below&mdash;but nearly every time, on every continent, they tried:</p>
  <ul>
  <li>Europe: most famously, when Russians overthrew their monarchy in 1917 and created the first communist state, Western countries <a href="https://www.youtube.com/watch?v=1OUv3dXD0T4&ab_channel=Warographics">invaded</a> and tried to restore the Tsar. Within a few years, <a href="https://www.marxist.com/the-german-revolution-of-1918.htm">German</a>, <a href="https://jacobin.com/2017/02/red-vienna-austria-housing-urban-planning">Austrian</a>, <a href="https://www.marxist.com/hungarian-soviet-republic-1919.htm">Hungarian</a>, <a href="https://jacobin.com/2017/05/finland-revolution-russian-empire-tsarism-independence-general-strike">Finnish</a>, <a href="https://www.socialist.net/100-years-on-james-connolly-and-the-1916-easter-rising.htm">Irish</a> and other workers across Europe tried to do the same, but found themselves facing military rifles. After Spanish people voted for a transition away from capitalism in 1936, a fascist military general <a href="https://encyclopedia.ushmm.org/content/en/article/spanish-civil-war">attacked the democratic government</a>. Greeks were <a href="https://www.theguardian.com/world/2014/nov/30/athens-1944-britains-dirty-secret">attacked in 1944</a> by Winston Churchill&apos;s forces&mdash;and <a href="https://www.thenation.com/article/archive/how-greece-exposed-europes-potemkin-democracy/">later the US</a>&mdash;for daring to support communism. NATO&apos;s <a href="routledge.com/NATOs-Secret-Armies-Operation-GLADIO-and-Terrorism-in-Western-Europe/Ganser/p/book/9780714685007">Operation Gladio</a> was a low-intensity war against all groups critical of capitalism in Europe during the Cold War</li>  
  <li>Latin America: Guatemala&apos;s left-liberal government was <a href="https://visualizingtheamericas.utm.utoronto.ca/key-moments/1954-coup/">overthrown by the CIA</a> in 1954. The West coordinated and collaborated in similar actions to maintain capitalism against popular demands in <a href="https://williamblum.org/chapters/killing-hope/ecuador">Ecuador</a> (1963), <a href="https://www.youtube.com/watch?v=LXP4SRq_c8U&ab_channel=TalesoftheAmericanEmpire">Brazil</a> (1964), <a href="https://www.liberationnews.org/10-07-10-documents-prove-us-government-html/">Bolivia</a> (1971), <a href="https://www.democracynow.org/2013/9/10/the_pinochet_file_how_us_politicians_banks_corporations_aided_chilean_coup_dictatorship">Chile</a> (1973), <a href="https://nsarchive.gwu.edu/briefing-book/southern-cone/2021-03-23/argentinas-military-coup-what-us-knew">Argentina</a> (1976), <a href="https://libcom.org/article/contra-war-nicaragua-noam-chomsky">Nicaragua</a> (1979), <a href="https://www.leftvoice.org/annals-of-american-imperialism-the-u-s-invasion-of-grenada/">Grenada</a>(1984), <a href="https://theintercept.com/empire-politician/biden-panama-manuel-noriega/">Panama</a>(1989), <a href="https://www.iar-gwu.org/blog/iar-web/a-brutal-history">Haiti</a>(1990 and 2004) and <a href="https://www.geopoliticalmonitor.com/us-interventions-in-latin-american-021/">many, many other cases</a>.</li>
  <li>Africa: one of Africa&apos;s most prominent intellectuals, <a href="https://www.youtube.com/watch?v=2qazB9d-csg&ab_channel=blackninefilms">Kwame Nkrumah</a>, was the first freely-elected President of Ghana, but his goal was to help the poor and that meant reforming the capitalist economy. He was overthrown with CIA money and forces <a href="https://canadiandimension.com/articles/view/canada-and-the-overthrow-of-kwame-nkrumah">trained by Canada</a> in 1966. We would find different versions of the same story in <a href="https://democracyinafrica.org/mali_coup/">Mali</a> (1968), <a href="https://www.thecollector.com/south-african-border-war-vietnam/">Angola</a> (1978), <a href="https://theconversation.com/now-theres-a-chance-of-justice-for-thomas-sankara-its-useful-to-review-what-got-him-killed-159749">Burkina Faso</a> (1987), or in regional crises in Southern Africa, the Great Lakes region, and Northeastern Africa in the 1980s and 90s.</li>
  <li>Asia: long before he was the mastermind of the 9/11 attacks, Osama Bin Laden was part of a <a href="https://publicintegrity.org/accountability/osama-bin-laden-how-the-u-s-helped-midwife-a-terrorist/">CIA-funded operation</a> to restore capitalist rule in Afghanistan in the 1980s. Ironically, the West also helped <a href="https://foreignpolicy.com/2013/08/26/exclusive-cia-files-prove-america-helped-saddam-as-he-gassed-iran/">Saddam Hussein</a> take power in Iraq, knowing he would block Iraqi peoples&apos; desire for economic change. Add them to the list of times the capitalist world allied itself with violent forces to maintain profitable conditions, as it did in <a href="https://www.npr.org/2019/01/31/690363402/how-the-cia-overthrew-irans-democracy-in-four-days">Iran</a> (1953), <a href="https://www.theatlantic.com/international/archive/2017/10/the-indonesia-documents-and-the-us-agenda/543534/">Indonesia</a> (1965), and countless other interventions from the <a href="https://cotca.org/case-studies/the-malayan-emergency-1948-1960/">Malaya Emergency</a> to the Vietnam War.</li>
  </ul>
  <p>Amazingly, we haven&apos;t even scratched the surface here, and if all of this comes as a surprise to you, you might want to check out <a href="https://www.bloomsbury.com/ca/killing-hope-9781350348196/">William Blum&apos;s work</a> on the history of the CIA. When we talk about this stuff again later in the course I will also note that it continues to this day&mdash;only a few years ago in 2019, the West helped overthrow the elected socialist government of Bolivia, and Elon Musk bragged on twitter that &ldquo;we will <a href="https://peoplesdispatch.org/2020/07/28/we-will-coup-whoever-we-want-elon-musk-and-the-overthrow-of-democracy-in-bolivia/">coup whoever we want</a>.&rdquo; Musk had been upset that the previous Bolivian government wasn&apos;t providing him with cheap lithium.</p>
  
  <p>Here is what sticks for me: it seems entirely reasonable that people should be able to choose the kind of economic system they use. After all, it has a huge impact on our lives. If capitalism is such a great system, then surely we would choose it. So why has it so consistently been forced upon us? Why has the choice been taken away anytime people were ready to choose something else?</p>
  

    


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
