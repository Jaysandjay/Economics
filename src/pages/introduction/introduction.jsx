import { Link } from "react-router";
import data from "../../cardData";

// Helper: find prev/next lesson across all modules
function getLessonNav(currentPath) {
  const all = data.flatMap(m => Object.entries(m.links).map(([label, path]) => ({ label, path, moduleTitle: m.title })));
  const idx = all.findIndex(l => l.path === "/introduction/introduction");
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle,
  };
}

export default function Introduction() {
  const nav = getLessonNav("/introduction/introduction");
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      {/* Breadcrumb */}
      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Introduction</span>
      </div>

      {/* Progress bar */}
      <div className="lesson-progress">
        <div className="lesson-progress__fill" style={{ width: `${progress}%` }} />
      </div>

      <h2>Introduction</h2>

      <p>
        This course is about people, money, and markets. But, as you will learn, neither money nor markets are physical entities in the traditional sense; they both exist fundamentally in the minds of people. So, really, this course is actually just about people and the things we imagine into reality. But "People" wouldn't be a very catchy course title, would it?
      </p>

      <figure>
        <img
          src="/src/assets/modules/module1/image1.png"
          style={{ width: "300px", height: "auto" }}
          alt="A marketplace in Dacca in the 18th Century"
        />
        <figcaption>
          A marketplace in Dacca in the 18th Century.<br />
          <span style={{ fontSize: "11px" }}>
            Image by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:The_Chouk_(or_Marketplace)_and_Husseinee_Delaun.jpg">
              Sir Charles D'Oyly, 7th Baronet
            </a>, Public domain, via Wikimedia Commons
          </span>
        </figcaption>
      </figure>

      <p>
        So here we are. We've been dropped into a world filled with people. We are all of us using money constantly—getting it, giving it, losing it, stressing out about it—despite rarely actually touching any of the money that we use. We are surrounded at all times by an invisible place called the market, which seems to exist everywhere and nowhere.
      </p>

      <p>
        There is a lot we don't know about these things, despite their being fundamental to our lives. Both money and markets are products of the collective imagination of human societies. As a group, we decide to assign a certain object the properties of "money" and we exchange products and money in a fictitious place called "the market." And yet, while money and markets are abstract concepts that depend on our imagination, it is also true that once we decide to imagine them into being, they both have very real and dramatic impacts on our lives… maybe for better, maybe for worse.
      </p>

      <p>
        This course will seek to answer some of those questions and, more importantly, give you an opportunity to assess whether we have made good or bad decisions about them.
      </p>

      <h3>Raising Tough Questions</h3>

      <p>
        As we work our way through the basics of the economic system in which we live, this course will pose some tough questions that are not often asked. The goal will be not just to know some things about economics, but to better understand how and why the world around you looks the way it does.
      </p>

      <p>
        Let me put one thing on the table right from the start: I'm not here to help you make money! You won't learn any stock market tips or the path to financial stability.
      </p>

      <p>
        Instead of teaching you how to make money, I may actually teach you why it is so hard to make money. This course will give you some tools to understand how our economic system operates today, how it has operated in the past, and how it might operate in the future.
      </p>

      <p>
        To get us started and to give you a sense of the kinds of problems we are going to dive into, let's start with a little informal quiz; there are no marks on the line here, this is just for fun!
      </p>

      {/* Lesson nav */}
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
