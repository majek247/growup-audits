
const metrics = [
  { label: "Total content pages reviewed", value: 120 },
  { label: "Keep", value: 25 },
  { label: "Update", value: 42 },
  { label: "Consolidate", value: 18 },
  { label: "Reposition", value: 22 },
  { label: "Investigate removal", value: 13 },
];

const recommendations = [
  {
    action: "Keep",
    pages: 25,
    recommendation:
      "Retain relevant content serving identifiable buyer needs or contributing to commercial outcomes.",
    priority: "Low",
  },
  {
    action: "Update",
    pages: 42,
    recommendation:
      "Refresh outdated statistics, product information, screenshots and search-intent coverage.",
    priority: "Medium",
  },
  {
    action: "Consolidate",
    pages: 18,
    recommendation:
      "Review overlapping articles and consolidate them where multiple pages serve substantially the same search intent.",
    priority: "Medium",
  },
  {
    action: "Reposition",
    pages: 22,
    recommendation:
      "Improve commercially relevant content that currently attracts the wrong audience or provides insufficient product context.",
    priority: "High",
  },
  {
    action: "Investigate removal",
    pages: 13,
    recommendation:
      "Evaluate outdated or low-value pages before deciding whether to retain, redirect, remove or exclude them.",
    priority: "Low",
  },
];

export default function ContentPerformance() {
  return (
    <div className="ga-content-performance ga-report-panel">

      <div className="ga-panel-heading">

        <span className="ga-kicker">
          ILLUSTRATIVE CONTENT AUDIT
        </span>

        <h3>
          Existing Content Performance Assessment
        </h3>

        <p>
          Recommended actions across the
          existing content library.
        </p>

      </div>

      <div className="ga-metric-grid">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="ga-metric-card"
          >
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>

      <div className="ga-content-chart">

        <div className="ga-content-chart-bar">
          {[
            { value: 25, colour: "#167273" },
            { value: 42, colour: "#68AAA2" },
            { value: 18, colour: "#D7B46C" },
            { value: 22, colour: "#527C83" },
            { value: 13, colour: "#B7C6C2" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                width: `${(item.value / 120) * 100}%`,
                background: item.colour,
              }}
            />
          ))}
        </div>

        <div className="ga-content-legend">
          {recommendations.map((item, index) => (
            <span key={item.action}>
              <i
                style={{
                  background: [
                    "#167273",
                    "#68AAA2",
                    "#D7B46C",
                    "#527C83",
                    "#B7C6C2",
                  ][index],
                }}
              />

              {item.action} ·{" "}
              {((item.pages / 120) * 100).toFixed(1)}%
            </span>
          ))}
        </div>

      </div>

      <div className="ga-report-block">

        <h3>Recommended Content Actions</h3>

        <div className="ga-table-wrap">

          <table className="ga-content-table">

            <thead>
              <tr>
                <th scope="col">Action</th>
                <th scope="col">Pages</th>
                <th scope="col">Recommendation</th>
                <th scope="col">Priority</th>
              </tr>
            </thead>

            <tbody>
              {recommendations.map((item) => (
                <tr key={item.action}>
                  <td>
                    <strong>{item.action}</strong>
                  </td>

                  <td>{item.pages}</td>

                  <td>{item.recommendation}</td>

                  <td>
                    <span
                      className={`ga-content-priority ${item.priority.toLowerCase()}`}
                    >
                      {item.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>

      <p className="ga-data-note">
        Illustrative content assessment. The page counts
        and actions do not represent a verified audit of
        AttributeIQ’s website.
      </p>

    </div>
  );
}
