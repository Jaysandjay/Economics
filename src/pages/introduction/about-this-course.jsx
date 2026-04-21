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
    l => l.path === "/introduction/about-this-course"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function AboutThisCourse() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>About This Course</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>About This Course</h2>

      <p>
        This is a course that is designed to provoke critical questions about the way our economic system works. It is not going to teach you how to make money or play the financial markets. After all, most people can't afford to play the financial markets anyway. In fact, most people living in Canada today are in debt—sometimes a lot of debt‐ and playing the market for fun just isn't an option when you don't have any money to play with.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module1/image5.png"
          style={{ width: "100%", height: "auto" }}
        />
        <figcaption>
          As this infographic illustrates, most people owe more money in debt than they actually possess, and this doesn't even include mortgages. We will look at this more closely in the coming weeks.{" "}
          <br />
          <span style={{ fontSize: "x-small" }}>
            Data from{" "}
            <a href="https://assets.equifax.com/assets/canada/english/q2_2022_consumer_credit_trends_report_en.pdf">
              Equifax
            </a>
            
          </span>
        </figcaption>
      </figure>

      <p>
        But we will talk in this course about why so many people are in debt. Spoiler: it's not because people are irresponsible; it is simply a reflection of the current economic context we live in.
      </p>
      
      <p>
        Indeed, this course is not about teaching you how to run a business, but rather it is about asking you to think about how business fits into the rest of the world. As such, we are going to ask hard questions about whether our economic system makes sense. We are going to examine who wins and who loses. We are going to ask whether it is fair. We are going to reject superficial explanations of how the world works and, instead, dig a bit deeper to find out what is really going on. This type of critical investigation is especially important in the 2020s, given that we have begun the descent into a global capitalist crisis (as we shall learn in the coming weeks).
      </p>

      <p>
        Rather, critical thinkers apply the same standards to all the information they receive. Being critical means assessing everything carefully, developing your capacity to recognize good information from bad information, and building your ability to get to the facts, the evidence, the logic, to decide for yourself what you think is going on and how you think things should be. This is what many of the authors of our course material do, it's what I do, and if you keep that attitude in mind, you will probably learn a lot from this course (and you will have a much better understanding of how the world around you works.)
      </p>

      <p>
        But it is a skill that takes practice, and I'm here to help, so reach out any time you need any guidance!
      </p>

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