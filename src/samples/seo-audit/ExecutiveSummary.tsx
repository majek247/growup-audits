
const metrics = [
  {
    label: "Total SEO expenditure",
    value: "£18,000",
  },
  {
    label: "Organic sessions",
    value: "54,000",
  },
  {
    label: "Qualified demo requests",
    value: "36",
  },
  {
    label: "Cost per qualified demo",
    value: "£500",
  },
  {
    label: "SEO-sourced pipeline",
    value: "£144,000",
  },
  {
    label: "Closed-won annual contract value",
    value: "£24,000",
  },
];

const pagePerformance = [
  {
    label: "Informational content",
    traffic: 72,
    demos: 17,
  },
  {
    label: "Product and solution pages",
    traffic: 20,
    demos: 50,
  },
  {
    label: "Comparison and integration pages",
    traffic: 8,
    demos: 33,
  },
];

const findings = [
  {
    number: "01",
    title: "Content expenditure",
    description:
      "£10,800 was allocated to informational content over the quarter. Informational pages generated 72% of organic traffic but only six qualified demos.",
  },
  {
    number: "02",
    title: "Commercial page coverage",
    description:
      "Product, solution, comparison and integration pages generated 83% of qualified demos from just 28% of organic traffic.",
  },
  {
    number: "03",
    title: "Competitor opportunities",
    description:
      "Three direct competitors rank in the top 10 for 24 commercially relevant keywords for which the company has no dedicated landing page.",
  },
];

const budgets = [
  ["Informational content", "£10,800", "£5,400"],
  ["Commercial pages", "£3,600", "£7,200"],
  ["Technical SEO and CRO", "£3,600", "£5,400"],
  ["Total", "£18,000", "£18,000"],
];

export default function ExecutiveSummary() {
  return (
    <section
      id="executive-summary"
      className="tb-page-section tb-pad ga-executive-summary"
    >
      <div className="tb-container">
        <header className="tb-section-intro">
          <div className="tb-eyebrow">
            <span>01</span>
            EXECUTIVE SUMMARY
          </div>

          <h2>
            Understand what your SEO investment
            is delivering.
          </h2>

          <p>
            A commercial assessment of organic search
            performance, current expenditure and where
            the business should focus its SEO budget
            over the next 90 days.
          </p>
        </header>

        <div className="ga-report-panel">
          <div className="ga-panel-heading">
            <span className="ga-kicker">
              ILLUSTRATIVE SEO AUDIT FINDINGS
            </span>

            <h3>Organic Search: Commercial Performance</h3>

            <p>Executive summary · Last 90 days</p>
          </div>

          <div className="ga-metric-grid">
            {metrics.map((metric) => (
              <div className="ga-metric-card" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>

          <div className="ga-report-block">
            <h3>
              Where organic traffic and qualified
              demos come from
            </h3>

            <div className="ga-chart-legend">
              <span>
                <i className="ga-traffic-color" />
                Share of traffic
              </span>

              <span>
                <i className="ga-demos-color" />
                Share of qualified demos
              </span>
            </div>

            {pagePerformance.map((page) => (
              <div className="ga-chart-row" key={page.label}>
                <strong>{page.label}</strong>

                <div className="ga-chart-line">
                  <div className="ga-chart-track">
                    <div
                      className="ga-traffic-color"
                      style={{ width: `${page.traffic}%` }}
                    />
                  </div>

                  <span>{page.traffic}%</span>
                </div>

                <div className="ga-chart-line">
                  <div className="ga-chart-track">
                    <div
                      className="ga-demos-color"
                      style={{ width: `${page.demos}%` }}
                    />
                  </div>

                  <span>{page.demos}%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="ga-report-block">
            <h3>Key commercial findings</h3>

            <div className="ga-findings-grid">
              {findings.map((finding) => (
                <article
                  className="ga-finding-card"
                  key={finding.number}
                >
                  <span>{finding.number}</span>
                  <h4>{finding.title}</h4>
                  <p>{finding.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="ga-report-block">
            <h3>
              Recommended budget allocation:
              next quarter
            </h3>

            <div className="ga-table-wrap">
              <table className="ga-budget-table">
                <thead>
                  <tr>
                    <th scope="col">Activity</th>
                    <th scope="col">Current</th>
                    <th scope="col">Proposed</th>
                  </tr>
                </thead>

                <tbody>
                  {budgets.map(([activity, current, proposed]) => (
                    <tr key={activity}>
                      <td>{activity}</td>
                      <td>{current}</td>
                      <td>{proposed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="ga-recommendation">
            <div>
              <span>RECOMMENDED BUDGET REALLOCATION</span>
              <strong>£5,400</strong>
            </div>

            <p>
              Reallocate £5,400 from informational content
              towards commercial landing pages and
              conversion improvements without increasing
              the quarterly SEO budget.
            </p>
          </div>

          <p className="ga-data-note">
            Illustrative audit data for demonstration
            purposes. These figures do not represent
            AttributeIQ's actual commercial performance.
          </p>
        </div>
      </div>
    </section>
  );
}
