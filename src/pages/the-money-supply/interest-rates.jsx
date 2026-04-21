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
    l => l.path === "/the-money-supply/interest-rates"
  );

  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
    current: idx,
    total: all.length,
    moduleTitle: all[idx]?.moduleTitle
  };
}

export default function InterestRates() {
  const nav = getLessonNav();
  const progress = Math.round(((nav.current + 1) / nav.total) * 100);

  return (
    <div className="lesson-page">

      <div className="lesson-meta">
        <Link to="/">Modules</Link>
        <span className="sep">›</span>
        <span>{nav.moduleTitle}</span>
        <span className="sep">›</span>
        <span>Interest Rates</span>
      </div>

      <div className="lesson-progress">
        <div
          className="lesson-progress__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2>Interest Rates</h2>

      <p>
        Money always comes at a price. Especially if you need it.
      </p>

      <p>
        The price of borrowing money is the interest rate. We talked about this a bit last week, and it is important to remember. The interest rate is the amount of money you have to pay for the privilege of borrowing money. It is a way for people with money to reward themselves for having money to spare. It effectively serves as a punishment upon those who need to borrow it. It is a big part of the reason wealthy people tend to stay wealthy and poor people tend to stay poor. The banks aren't here to help you; they are here to make a profit!
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image4.png"
          style={{ width: "20%", height: "auto" }}
        />
        <figcaption>
            Some people would argue that charging interest on a loan is always a predatory practice, since the person who has money is punishing the person who does not. But some lenders are more predatory than others. I'm talking about the ‘payday loans’ industry, where people who are desperate for immediate cash borrow money with an extremely high interest rate. Perhaps the rent is due tomorrow and you need $2000, but you only have $1500 in your bank account because the restaurant cancelled your shifts last week. So, you go to a payday loan company and borrow $500 so that you don't get evicted (kicked out) of your apartment. But the payday loan company knows you are desperate for that money, so they set an interest rate of 30%, and if you aren't able to pay back the $500 within a week, it becomes a debt of $650. And then the next week it becomes $845. And soon, every penny you make is going to the payday loan company. Most people would never borrow money with such a high interest rate, but these companies prey on people in desperation. If you are interested, you can learn more about this predatory industry in the episode “Payday” from the TV series Dirty Money
          <br />
          <span style={{ fontSize: "x-small" }}>
            Photo by
            <a href="https://www.shutterstock.com/image-photo/newmarket-ontario-canada-august-6-2018-1155543487">
              TippyTortue
            </a>
            via Shutterstock
          </span>
        </figcaption>
      </figure>

      <p>
        But for the central bank, interest rates have a secondary function: they are the primary mechanism used to regulate the amount of money in society.
      </p>

      <p>
        Think of it this way. If the central bank thinks there is too much money out there, then it will raise the interest rate. If the interest rate is high, commercial banks and businesses and people will be less likely to borrow money because it's more expensive
      </p>

      <p>
        On the other hand, if the central bank wants to get more money out there, it will lower the interest rate. If the interest rate goes down, businesses and people will be more likely to borrow because it is cheaper. (Which is what it did for about twenty years to keep capitalism afloat, until the 2020s. We will come back to this in a moment.)
      </p>

      <p>
        The interest rate set by the central bank sets the tone for the rest of the commercial banks, which create a basic interest rate, or prime rate, based on whatever the central bank has set. If the central bank's interest rate is 3%, CIBC will typically set its prime rate to around the same.
      </p>

      <p>
        Then, when CIBC lends you money, it will charge you ‘prime plus,’ meaning you will agree to pay the prime rate plus an extra fixed amount. Maybe they will say ‘prime plus 5%’ and so if the prime rate is 3% you will pay 8% interest. If CIBC changes its prime rate to 4%, you will now be paying 9% interest.
      </p>

      <p>
        In this way, the central bank sets the tone for what the interest rates will look like throughout the economy. Mortgages, cars and other big purchases will all follow the trend set by the central bank rate. Thus, the entire economy is shaped by the central bank's interest rate. If they want more money and more spending, they keep the interest rate low. If they want less money and less spending, they set it higher.
      </p>

      <p>
        You may recall in last week's lesson I noted that household debt is incredibly high in Canada. On average, most households are around $20,000 in debt. Occasionally, we will see newspaper articles chiding people for being irresponsible with their spending. Canada's Deputy Prime Minister even suggested in 2022 that if we are struggling with debt, we should cancel our Disney+ streaming subscriptions. But don't be fooled: we are in debt because the leaders of our economy wanted us to keep spending.
      </p>

      <p>
        Over the last two decades, the Bank of Canada kept its interest rate historically low. They did this to encourage people to borrow money and spend it, to keep the economy moving. Next week, I will explain why they felt they needed to do that, but for now, what is important is that it was a choice they made to allow people (and businesses) to go deep into debt in order to keep buying houses, cars, Netflix and Disney+ subscriptions, and so on. With so many people borrowing, a lot of money was created.
      </p>

      <figure>
        <img
          src="/src/assets/modules/module3/image5.png"
          style={{ width: "30%", height: "auto" }}
        />
        <figcaption>
            The Bank of Canada interest rate in a line graph from August 1998 to August 2022 reflects a central bank trying to keep interest rates low enough that people will keep spending, especially in the aftermath of potential crises like the 2001 tech bubble, the 2008 financial crash, and the 2020 onset of the COVID-19 pandemic. Nevertheless, by 2022, we see the interest rate being cranked back up, and it is even higher now than it was when this graph was produced.
          <br />
        </figcaption>
      </figure>

    
      <p>
        Suddenly, now, the winds have shifted, as you can see from the graph above. The biggest economics news story is inflation and the Bank of Canada is promising to curb inflation by raising the interest rates. And how! If you are in any debt, you will have noticed that it has gotten a lot more expensive lately. I know I have noticed it. As long as the interest rates are cranked up, it will be more and more difficult for people to pay off debts.
      </p>
    
      <p>
        In a moment, we will consider whether this interest bump is a smart move in the big picture, but we certainly know it will be a move that hurts a lot of average people in the short term. What makes ‘economic sense’ to some people might end up putting thousands of families out of their homes. It would be fair to ask whether there might be other ways to solve the problem. But what is the problem? Why do we have inflation, and how does that relate to interest rates?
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