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
    l => l.path === "/adventures-in-capitalism/studying-economics"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function StudyingEconomics() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Studying Economics</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

 <h2>Studying Economics</h2>
  <p>Over the last few lessons, we have taken a very different kind of look at the capitalist economic system that governs our lives. We have seen how the logic of the system is driving us deeper into both economic and environmental catastrophe, and we have looked at the ways people have been forced&mdash;often against their will&mdash;to participate in capitalism when they would have preferred to try something different. Last week, we addressed that &lsquo;something different&rsquo;: socialism, the primary alternative to capitalism, and the ideological challenge it fears the most. </p>
  <p>Having done all of that, we are left with a pretty bleak picture of the capitalism that actually exists in the world, and it might be valuable at this stage to give capitalism a chance to &lsquo;respond.&rsquo; How do capitalists and their supporters justify the system when it seems to have such obvious and visible drawbacks? </p>
  <p>Ironically, perhaps, this is where the field of economics comes in. </p>
  <p>You might have already noticed that this economics course has been a little different from what you might usually expect. We haven&apos;t even run any supply-and-demand curves! </p>
    

         <figure>
        <img
          src="/src/assets/modules/module12/image1.png"
          style={{ width: "50%", height: "auto" }}
        />
        <figcaption>This is not a very interesting flowchart and I don&apos;t expect you to remember every detail here (you can click the image to view a larger version). But this is a visual map of the alternative (&ldquo;heterodox&rdquo;) schools of economic thought. As you can see, there is a very wide range of different theorists here, and some names you might recognize from earlier in this course, like Karl Marx, Adam Smith, and John Maynard Keynes. I&apos;ve given you a chance to learn from these theorists because most economics departments only teach one school of thought, neoclassical economics, and as you can see from this chart, that means most economics students miss out on a lot of different and potentially valuable ways of understanding the world around us.
          <br/><span><a href="https://commons.wikimedia.org/wiki/File:Heterodox3.png">Lord Keynes</a>, CC0, via Wikimedia Commons</span>
          
        </figcaption>
      </figure>
  <p>Here&apos;s the thing. In every field of study, there are different perspectives. This is true of the natural sciences, and it is especially true in the social sciences. For example, in the field of psychology, there are people who believe that human experience is shaped by the brain and our cognitive functions, while others think that behaviour itself is what determines the way we think, and still others believe that people are motivated primarily by deeply rooted associations from our childhood. Students who study psychology learn about the different perspectives and have the opportunity to decide for themselves what they think. </p>
  <p>Economics has different perspectives too, but you would never know it if you attended most economics departments, because they usually treat one perspective as &lsquo;the truth.&rsquo; The other perspectives are largely dismissed and often never even taught. </p>
  <p>Seems odd, doesn&apos;t it? And yet, that primary perspective, called neoclassical economics, is generally taught as though it were the one, pure &lsquo;science&rsquo; of economics. For a long time, this limited perspective has been very frustrating for students, who would enter economics programs hoping to make some sense of the chaotic economic reality they live in, and instead be given only one version of events (one that, as you will see, is very high on capitalism). As far back as 2014, <a href="http://www.isipe.net/open-letter/">an open letter</a> supported by 65 associations of economics students in 30 countries demanded that universities and colleges teach alternatives to the neoclassical school, which had consistently failed to explain the way the system works. </p>
  <p>So, following the spirit of that student petition, this course has drawn from a wide range of alternative approaches to try to give you a broader and richer sense of how our system works. For instance, when we learned about the Keynesian model that was adopted by governments in the post-WWII era, I drew from the Keynesian school of economic thought, because I figured you would want to learn what the Keynesians were actually trying to accomplish. I&apos;ve also drawn from Monetary Theory, Participatory Economics, Marxism, Institutionalism and even Classical Economics (that&apos;s Adam Smith!) </p>


       <figure>
        <img
          src="/src/assets/modules/module12/image2.png"
          style={{ width: "50%", height: "auto" }}
        />
                <figcaption>Here is a more visually appealing version of that flowchart. This mural at the University of Málaga in Spain depicts several economists from different time periods and perspectives, sitting around a café. If you look closely, you might recognize Adam Smith, Karl Marx and John Maynard Keynes, who were in the flowchart, but the mural also features the socialist Rosa Luxemburg, the post-Keynesian Joan Robinson and John Stuart Mill. Notably absent are the disciples of the neoclassical school.
                  <br/><span><a href="https://commons.wikimedia.org/wiki/File:Si_las_paredes_hablaran%E2%80%A6_de_Econom%C3%ADa_(Id%C3%ADgoras,_2022)_10.jpg">Daniel Capilla</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</span>

        </figcaption>
      </figure>
  
  <p>So, you&apos;ve been introduced to a wide range of different perspectives in this course, rather than just hearing the mainstream theory over and over. Taken together, these different perspectives are sometimes called &ldquo;heterodox theory&rdquo; because they are all quite different from each other, but what they share is that they are not the mainstream, neoclassical, theory of economics. But this week, I&apos;m going to present to you some of what that mainstream theory argues about capitalism so that you can hold it up to the light and see how it looks. </p>
  <p>I chose to put it near the end of the course because I wanted you to be armed with some solid information first. A lot of mainstream economics is razzle-dazzle stuff that sounds fine on the surface, but now that you know a fair bit about what&apos;s actually going on in the world, you will be able to assess how well these ideas hold up. Let&apos;s take a look. </p>
  

   

    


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
