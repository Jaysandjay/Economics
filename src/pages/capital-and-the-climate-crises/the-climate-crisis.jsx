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
    l => l.path === "/capital-and-the-climate-crises/the-climate-crisis"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function TheClimateCrisis() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>The Climate Crisis</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

  <h2>The Climate Crisis</h2>

<p>On the first day of 2013, George Monbiot wrote an article about the <a href="https://www.monbiot.com/2012/12/31/annus-horribilis/">year 2012</a>. In that article, he described 2012 as the worst year on record in terms of the increasing overall temperature of the planet. One indicator in particular was worrying: the polar ice caps had melted more in 2012 than any year before. This was an emergency that had to be addressed, and Monbiot hoped that immediate action would be taken to turn things around. </p>

<p>The bad news? More than a decade passed, and the crisis continued to get worse, the planet continued to get hotter, and no action was taken that had any serious impact. In 2015, temperatures across the northern hemisphere were a full <a href="https://www.newscientist.com/article/2079775-northern-hemisphere-temperature-breaches-a-terrifying-milestone/">2 degrees warmer</a> than average. That number is significant because if the entire planet&apos;s average temperature permanently rises by 2 degrees, this will likely be the tipping point for <a href="https://www.vox.com/energy-and-environment/2018/1/19/16908402/global-warming-2-degrees-climate-change">full climate catastrophe</a>. If we hit that point, it will likely be too late to turn things around. </p>

<p>And yet, only superficial and ineffectual measures are being taken thus far to address the problem, and so it continues to get worse. The year 2020 was the <a href="https://phys.org/news/2021-01-earth-second-hottest-year.html">second hottest year</a> since such measurements were available. </p>

<p>So what? Let&apos;s enjoy some fun in the sun, right?! </p>

<p>I hope I don&apos;t need to tell you that the warming of the planet doesn&apos;t mean that everyone gets a few more days of summer and sunshine. It means that every ecological system on this planet changes. A seemingly minor change (&lsquo;only&rsquo; 2 degrees) dramatically transforms the conditions of established human life. Let&apos;s look at a few of these impacts. </p>

<p>The most obvious one is heatwaves, of course, and we had warning signs as far back as 1995, when a heat wave in Chicago killed <a href="https://www.nrdc.org/bio/gina-ramirez/chicago-1995-heat-wave-still-haunts-ej-communities">more than 700 people</a>, most of them working-class people in the South Side. It was what is now called a &lsquo; <a href="https://medium.com/the-infinite-universe/wet-bulb-temperature-is-the-scariest-part-of-climate-change-youve-never-heard-of-8d85bef1ca98">wet bulb</a>&rsquo; temperature event, a situation where the combination of high temperatures with high humidity makes it impossible for the human body to sweat. Unable to cool itself by sweating, the body goes into heat stroke. Heat stroke can kill a person within hours. </p>

<p>These &lsquo;wet bulb&rsquo; events tended to be pretty rare until the last few decades, but as global temperatures rise, these nightmare heatwaves are becoming more common. </p>



  <figure>
        <img
          src="/src/assets/modules/module10/image3.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This flood in Bangkok in 2011 had a profound impact not just on the city but on the entire network of global supply chains, raising questions about both the logic of these international production chains and how they will function in a world where such disruptions are constant.
      <br/><span> <a href="https://commons.wikimedia.org/wiki/File:%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B8%9E%E0%B8%A2%E0%B8%B2%E0%B8%9A%E0%B8%B2%E0%B8%A5%E0%B8%A0%E0%B8%B9%E0%B8%A1%E0%B8%B4%E0%B8%9E%E0%B8%A5%E0%B8%AD%E0%B8%94%E0%B8%B8%E0%B8%A5%E0%B8%A2%E0%B9%80%E0%B8%94%E0%B8%8A_%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%97%E0%B9%88%E0%B8%A7%E0%B8%A1%E0%B8%9B%E0%B8%B5_2554_-_panoramio_(5).jpg">obarber in thailand</a>, <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>



<p>Right now, these events hit hardest on the poorest people in the poorest countries. If you are wealthy and live in a comfortable, air-conditioned home in Virginia, a wet bulb heat wave will be manageable. If you are poor and live in a slum in Kolkota, such a heat wave could be <a href="https://www.downtoearth.org.in/news/climate-change/disaster-deaths-sinking-unprepared-kolkata-face-multiple-climate-risks-warns-ipcc-report-82004">deadly</a>. But even if you think you are lucky enough to always be able to afford air-conditioning, the rest of this lesson might give you reason to reconsider. Your AC lifestyle could be interrupted by a simple power-outage, and our power grids are increasingly vulnerable to climate disasters like floods and storms. </p>

<p>Let&apos;s look at this topic next. One of the most significant effects of a warmer global temperature is the disruption of our water systems. With polar ice melting, there is more water cycling through the system, and warmer temperatures means more evaporation of water into the air. All of this extra water in the air leads to greater and more erratic precipitation, and the fluctuating temperature of the air leads to stronger and less-predictable winds. </p>

<p>In short: we are getting more storms. Hurricanes, cyclones, tornados, tsunamis, and especially the floods they leave in their wake. Climate change has already ramped up the number and severity of these types of storms and this will continue. The amount of death and destruction that each individual storm causes will vary, but they will add up to a lot. </p>

<p>We could take just one impact of one storm. When Hurricane Sandy hit New York City, it damaged the Canarsie Tunnel, used by the subway system to connect Manhattan to Brooklyn. The storm hit in 2012, but repairs took <a href="https://en.wikipedia.org/wiki/14th_Street_Tunnel_shutdown">nearly a decade</a> and cost hundreds of millions of dollars. This is just one tiny fragment of the total cost of Hurricane Sandy (estimated at around $68 billion) and that is just one storm! Due to climate change, hurricanes and tropical storms are now <a href="https://www.wunderground.com/hurricane/articles/most-active-hurricane-seasons">more frequent</a> and at least three time <a href="https://www.edf.org/climate/how-climate-change-makes-hurricanes-more-destructive#:~:text=Stronger%20hurricanes%20are%20becoming%20more,Ocean%20has%20doubled%20since%201980.">more destructive</a> than before. </p>


  
      <figure>
        <img
          src="/src/assets/modules/module10/image4.png"
          style={{ width: "50%", height: "auto" }}
        />
    <figcaption>This image from the California wildfires in 2009 has a strange beauty to it, but the impacts of these fires is of great concern. Not only are the fires themselves dangerous to people, buildings, trees, utilities, and so on, but they also release so much carbon into the air that, in the 2020 fires alone, they <a href="https://www.scientificamerican.com/article/californias-2020-wildfires-negated-years-of-emission-cuts/">undid 16 years&apos; worth</a> of reduced greenhouse gas emissions in that state. So, a hotter planet leads to fires which create an even hotter planet. You can see the problem here.
    <br/><span ><a href="https://commons.wikimedia.org/wiki/File:Southern_California_Fires_(3869161421).jpg">Rennett Stowe from USA</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>

<p>And we haven&apos;t even scratched the surface of how these storms could set off cascading breakdowns. I mentioned power outages a moment ago. Our electrical grids are incredibly vulnerable to climate-related disasters. The now-regular heat waves and wildfires that ravage California and the west coast each year routinely lead to <a href="https://www.theguardian.com/us-news/2022/sep/06/california-heatwave-power-supply-deadly-wildfires">power blackouts</a> from an overstressed system. Loss of power during a heatwave means death for many people, but it also impacts anything that requires refrigeration&mdash;like food and medicines&mdash;and it can impact public services and information if servers go down. </p>

<p>There is also our transportation systems to think about. Much of the planet&apos;s highway and rail networks are built along coastal areas and connected to hub cities on coasts, making them vulnerable to storms and flooding. A major flood in the city of Bangkok in 2011 caused an immediate reduction in global production by 2.5%. That&apos;s one flood, in one city, affecting the entire global network of trade! </p>

<p>But let&apos;s not get so fixated on the economic impacts that we forget about the human impacts, because these could be our friends, our families, and even ourselves. The floods in <a href="https://www.worldbank.org/en/news/press-release/2022/10/28/pakistan-flood-damages-and-economic-losses-over-usd-30-billion-and-reconstruction-needs-over-usd-16-billion-new-assessme">Pakistan in 2022</a> affected 33 million people, of whom thousands died and millions were left in poverty. And the $30 billion in damage affected both the private wealth of capitalists but also the public infrastructure that people rely upon&mdash;from <a href="https://www.brookings.edu/blog/future-development/2023/02/10/pakistan-floods/">13,000 km of roads and 439 bridges</a> to schools, hospitals, and homes. </p>

<p>I don&apos;t want to exhaust you with endless doom and gloom scenarios. Scanning the various different ways the climate catastrophe will play out is absolutely overwhelming. Nuclear meltdowns due to extreme weather or storms (like <a href="https://blog.ucsusa.org/dlochbaum/reactor-core-cooling/#:~:text=Long%20after%20a%20reactor%20has,to%20carry%20away%20this%20heat.">Fukushimi in 2011</a>), sudden and unprecedented Arctic cold snaps in normally hot regions <a href="https://news.climate.columbia.edu/2021/03/16/unprecedented-texas-cold-snap/">like Texas</a>, droughts that <a href="https://www.foodingredientsfirst.com/news/our-food-system-is-in-trouble-europes-drought-scorches-food-security-amid-warnings-of-heatflation.html">decimate food crops</a>, the increase of <a href="https://www.forbes.com/sites/jeffmcmahon/2020/08/06/humans-may-not-adapt-well-to-climate-change-but-ragweed-sure-does/?sh=15e15f311370">allergens like ragweed</a> trapped by carbon dioxide, and the further spread of new and existing diseases&mdash;from <a href="https://earth.stanford.edu/news/how-does-climate-change-affect-disease">Dengue Fever to Zikavirus</a>&mdash;due to warmer conditions, to name just a few. </p>

<p>It would take an entire course to fully cover all of the impacts of climate change, many of which are summarized and explained on <a href="https://climate.nasa.gov/">NASA&apos;s website</a>, but even from our brief scan it should be clear to you that this is a phenomenally huge problem with so many layers and chains of cause-and-effect that will have catastrophic consequences if we don&apos;t find a way to manage it. </p>



    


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