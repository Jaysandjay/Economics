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
    l => l.path === "/alternatives-to-capitalism/accomplishments-of-socialism"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function AccomplishmentsOfSocialism() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Accomplishments of Socialism</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
<h2>Accomplishments of Socialism</h2>

  <p>Since the leaders of capitalism have worked so hard to convince us that socialism is bad, it is worth reflecting on what socialism has accomplished to see whether we might be missing an important part of the story. After all, whenever socialist ideas start to sound good, we are told &ldquo;oh sure they might sound good in theory, but in practice they always fail.&rdquo; But again, leaning into my training in history, it is my responsibility to tell you that this is not the whole truth! </p>
  
  <p>Going all the way back to when socialist revolutions first started taking place&mdash;in the early 1900s&mdash;most people in the places where these revolutions took place were very poor. So, in almost every case, the benefits of socialism were quite straightforward; a lot of poor people became <em>less</em> poor. They had more wealth, more stability, more security. Their basic needs were met, their lives and work were less miserable, and they had greater control over their lives. That&apos;s what drew these people to socialism in the first place. </p>
  
  <p>This was true of the Soviet Union. Though we always hear about the bad things that happened in the Soviet Union, we are often led to forget the accomplishments of that country. It was socialists in the Soviet Union who first travelled in space, first created satellites to orbit the earth, <a href="https://mattioli1885journals.com/index.php/MedHistor/article/download/9572/9754/72319">first transplanted hearts</a> and lungs between people. Socialists in the Ukrainian Soviet Republic even <a href="https://www.upns.org/article/85-first-postal-zip-code">invented postal codes</a>! </p>
  
  <p>While we typically think of the Soviet Union as grey, dull, and boring, the <a href="https://theculturetrip.com/europe/russia/articles/how-the-soviet-union-inspired-russian-avante-garde/">avant-garde art movement</a> reached dizzying heights in the Soviet Union. Many of its leaders&mdash;painters, filmmakers, and artists&mdash;were among those who transformed the art world in ways that would later be taken up in the West. One interesting vestige of that spirit is these <a href="https://www.sovietbusstops.com/">uniquely artistic bus stops</a> that still exist all across the former Soviet Union, but which are disappearing now in the era of capitalism where they don&apos;t have any profitable purpose. </p>
  
 
       <figure>
        <img
          src="/src/assets/modules/module11/image12.png"
          style={{ width: "50%", height: "auto" }}
        />
           <figcaption>This famous collage was one of the many notable products of the Soviet avant-garde movement, in which artists tried new things that pushed the boundaries of what was considered &lsquo;art&rsquo; at the time. This piece was called &ldquo;Beat The Whites With the Red Wedge&rdquo; referring to the &ldquo;White Army&rdquo; which was the soldiers loyal to the old monarchy who wants to restore the power of the Tsar. The &ldquo;Red Wedge&rdquo; represented the new workers&apos; state, which workers would use to defeat the old aristocratic rulers and build a new society. The artwork of the era reflects an incredible sense of freedom and hope for a better future&mdash;something which may be hard to relate to for us living in the 2020s.
            <br/><span><a href="https://commons.wikimedia.org/wiki/File:Klinom_Krasnym_Bej_Belych.JPG">El Lissitzky</a>, Public domain, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>
  
  <p>Of everything that the Soviet Union accomplished in its time, there is probably nothing more significant than the defeat of Nazi Germany. Many people in the West believe it was the Americans and Canadians that defeated the Nazis. But the reality that all serious military historians acknowledge is that it was the Soviet Union that militarily <a href="https://www.jpost.com/international/who-defeated-the-nazis-628056">played the key role</a> in defeating Nazi Germany. The Soviets fought the Nazis alone for nearly four years (1941 &ndash; 44) until the West finally launched its own offensive in 1944. At a cost of 26 million lives, the Soviet Union crushed the Nazi military machine; perhaps we should remember on Remembrance Day that it was primarily socialists who saved the world from fascism. </p>
  
  <p>Another often forgotten fact about socialism is that, with its emphasis on creating more equal economic relations between people, it places a huge value on gender equality. This is why the socialist countries of Eastern Europe were advocates of women&apos;s empowerment. Women actually made up the majority in fields like medicine, science, technology and law&mdash;fields that were typically dominated by men in the capitalist West. (In many of those former-socialist countries, women still do well in those fields given the well-established patterns set during the socialist era.) Since they were no longer economically dependent on men, women were free to create the kinds of lives they wanted, and this liberation led to more fulfilling lives and <a href="https://www.nytimes.com/2017/08/12/opinion/why-women-had-better-sex-under-socialism.html">even more fulfilling sex</a>! </p>
  
  <p>And just like socialism placed high value on gender equality, it also placed a high value on racial equality. In the United States, the very few white Americans who joined the freedom movements for black people were almost always socialists. And many of the gains that black people made during the civil rights era were led by black socialists like Martin Luther King Jr. (yes, he was a socialist!), Malcolm X, Angela Davis, Huey Newton, or Assata Shakur (Tupac&apos;s mother!) The Black Panther Party were not terrorists, but socialists, who provided free breakfasts for children in poor communities. </p>
  
  <p>You may have heard some of these names&mdash;certainly you will have heard of Martin Luther King Jr. But our memory of him is often manipulated to erase the part where he was <a href="https://inthesetimes.com/article/martin-luther-king-jr-day-socialism-capitalism">an advocate of socialism</a> and a critic of US anti-communist wars like the one in Vietnam. </p>
  
  <p>This makes sense: the logic of capitalism is that everyone is an individual, out for themselves, sink or swim, good luck. Capitalism finds profits in places where there are people who are particularly vulnerable and disadvantaged, because in their desperation they can be more heavily exploited. </p>


        <figure>
        <img
          src="/src/assets/modules/module11/image13.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>Paul Robeson was an incredible talent as an artist but also a staunch advocate of the rights of working and oppressed people around the world. He intuitively recognized that the struggle for freedom for black people in the United States was linked to struggles for justice all over the world and his life story is remarkable and well-worth learning. This photo was taken in the Soviet Union, during a trip to Moscow in 1959, in which not only did Robeson meet with the Ukrainian leader of the Soviet Union, Nikita Khrushchev, but he also spent time with ordinary people to get a better understanding of life in the workers&apos; state.
          <br/><span ><a href="https://www.tsemrinpoche.com/tsem-tulku-rinpoche/inspiration-worthy-words/paul-robeson-the-beacon-of-hope-for-the-oppressed.html">Author Unknown</a>, Published under the Educational Exception, via Tsem Rinpoche</span>
          
          
        </figcaption>
      </figure>
 
  <p>But socialism seeks to end these unfair dynamics. And so, socialist countries around the world have usually been explicitly opposed to racism, since they consider racism to be a ruling class ideology designed to divide and conquer the working classes. This picture of American civil rights activist Paul Robeson <a href="https://espressostalinist.com/2011/09/17/i-am-at-home-paul-robeson-at-reception-in-soviet-union/">being embraced in the Soviet Union</a> is interesting, given that at that exact moment in the United States, he would not have been allowed to use the same bathrooms, the same restaurants, or even the same seats on the bus as white Americans. </p>
    
  <p>In fact, even asking for those rights in the United States could have gotten him lynched. This remarkable interactive map shows how common such <a href="https://plaintalkhistory.com/monroeandflorencework/explore/">heinous acts of racial violence</a> were in the United States. </p>
  
  <p>We know from an earlier lesson that capitalism motivated European settlers to commit genocide against Indigenous people, explicitly trying to eliminate their social systems to be replaced by capitalism. By contrast, socialism has typically supported the rights of Indigenous people, for all the same reasons it supports other people marginalized under capitalism. The <a href="https://nacla.org/news/2022/12/21/spark-hope-ongoing-lessons-zapatista-revolution-25-years">Zapatista movement in Mexico</a>, for instance, was led by Maya people and forced the Mexican government to respect Indigenous rights to their land, which is always under threat in capitalist countries. </p>
  
  <p>As you can see, socialism has always been about pushing back against the most materially and socially oppressive forces in society. So the 1949 revolution in China <a href="https://www.prisoncensorship.info/article/book-review-fanshen/">ended the oppression</a> of the Chinese landlords who had exploited and oppressed Chinese peasants for centuries. The revolution in Cuba ended the real and <a href="https://hoodcommunist.org/2021/02/11/cuba-and-black-resistance/">virtual slavery of Cuban workers</a> and created a process where Cubans could take charge of their own political system, which they used to create one of the best health care and education systems in the world. </p>
  
  <p>Even today, despite a strangling economic embargo by the United States, Cuba was still able to innovate <em>its own</em> Covid vaccine and distribute it to the population for free, making it one of the most successful countries at managing the pandemic. Even Harvard University had to tip its cap to Cuba&apos;s success and called it <a href="https://www.hsph.harvard.edu/news/hsph-in-the-news/cubas-covid-19-vaccine-success-could-serve-as-global-model-report/">a &ldquo;global model</a>.&rdquo; Cuba has developed cures for some forms of cancer, including a treatment for lung cancer which Americans often try to access. Yes, consider the irony of Americans risking <a href="https://www.usatoday.com/story/news/world/2018/01/09/cuba-has-lung-cancer-vaccine-many-u-s-patients-cant-get-without-breaking-law/1019093001/">breaking their own country&apos;s laws</a> to access health care in Cuba. </p>
  
 

    <figure>
        <img
          src="/src/assets/modules/module11/image14.png"
          style={{ width: "30%", height: "auto" }}
        />
    <figcaption>You can choose almost any country in Africa, Asia or Latin America, and you will inevitably find that the most important struggles of the modern era were at least partly driven by the political left. The logo for South Africa&apos;s ANC party clearly shows its socialist character (both the gear and the fist are common symbols of socialist and anti-colonial struggle). To the disappointment of many South Africans, once the ANC was in power, it backed away from its socialist roots and became a more standard capitalist party.
      <br/><span ><a href="https://en.wikipedia.org/wiki/File:African_National_Congress_logo.svg">African National Congress</a>, Published under Fair Use, via Wikimedia Commons</span>

          
        </figcaption>
      </figure>

  <p>Some of you might remember the <a href="https://en.wikipedia.org/wiki/Apartheid">Apartheid system</a> in South Africa. This was an official system of racial segregation in which a small, white ruling class controlled almost the entire country, leaving very little for the majority black population in the country. The movement that led the struggle against Apartheid was called the ANC (African National Congress) and they were socialists, as was their leader, <a href="https://www.sahistory.org.za/article/mandela-and-south-african-communist-party">Nelson Mandela</a>. But the racist system they fought against had the strong support of the capitalist powers like the United States and Britain; you may remember Margaret Thatcher&apos;s anti-worker legacy in the UK, but you may not have known that she applied it to the <a href="https://www.thelondoneconomic.com/news/newly-revealed-documents-show-margaret-thatchers-support-for-apartheid-south-africa-214340/">rest of the world</a> too. </p>
  
  <p>It was only thanks to the socialist ANC and its supporters that Apartheid ended. Among those supporters was&mdash;here they are again&mdash;the socialist Cuban government! It intervened to protect the countries of Namibia and Mozambique when Apartheid South Africa tried to invade them. Many historians agree that without <a href="https://www.democracynow.org/2013/12/11/the_secret_history_of_how_cuba">Cuban intervention</a>, Apartheid South Africa would have survived and might still exist today. </p>
  
  <p>In fact, most of the countries in Africa today <em>exist only</em> because socialists in those countries fought and died to create them. Remember: Europe had conquered Africa and did not want to give it up. Well into the 1950s, 60s, and 70s, if you lived in a place like Mozambique, Angola, Kenya, Zimbabwe, Congo, Ghana, you were under the control of European powers who ruled in ways that were exploitative and racist. It is only thanks to socialists that when you look on a map today you see those countries. </p>
  
  <p>When you look at most places <em>before</em> a socialist government took control, you usually see poverty. What you typically see after is a reduction of that poverty, even under relatively mild socialist governments. We could use the example of Brazil under the first Lula government. Lula was not a radical socialist, but even his moderate socialism led his government to create the <em>bolsa familia</em>, which <a href="https://www.centreforpublicimpact.org/case-study/bolsa-familia-in-brazil">pulled millions of people</a> out of hunger and extreme poverty. </p>
  
  <p>And in case this all seems boring and economic, keep in mind that socialism has also produced some of the world&apos;s greatest artists, filmmakers, and musicians. Many were socialists or lived in socialist countries. Directors like Pasolini and Eisenstein, artists like Pablo Picasso, poets like Pablo Neruda, writers like Ernest Hemingway, musicians like Victor Jara. Rapper and filmmaker Boots Riley is a socialist, and his recent film <cite><a href="https://www.youtube.com/watch?v=XthLQZWIshQ">Sorry to Bother You</a></cite> is an explicitly socialist film. </p>
  
  <p>This is just a snapshot of what socialism has been able to accomplish even under the difficult circumstances it has always faced and the ceaseless attempts by capitalist countries to isolate and destroy it and to restore capitalist exploitation and profits. </p>
  

    

    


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
