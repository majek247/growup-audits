import { useState, useRef } from "react";
import { ArrowRight, Calculator, X } from "lucide-react";
import "./ExecutiveSummaryV2.css";

type Props = {
  onNavigate?: (id: string) => void;
};

const metrics = [
  {
    label: "Total SEO investment",
    value: "£18,000",
  },
  {
    label: "Organic trial signups",
    value: "120",
  },
  {
    label: "Cost per signup",
    value: "£150",
  },
  {
    label: "New paying customers",
    value: "30",
  },
  {
    label: "Customer acquisition cost",
    value: "£600",
  },
  {
    label: "New annual recurring revenue",
    value: "£55,440",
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
    id: "technical-seo",
    section: "Technical SEO",
    title: "Remove barriers to organic visibility.",
    description:
      "Validate indexing, metadata and heading issues affecting commercially important pages before implementing site-wide technical changes.",
    priority: "High",
  },
  {
    id: "keywords",
    section: "Keyword Priorities",
    title: "Capture more clicks from existing rankings.",
    description:
      "284 screened commercial queries have average positions within 1–10 but generated no clicks over the last six months.",
    priority: "High",
  },
  {
    id: "content-audit",
    section: "Content Audit",
    title: "Improve existing content before creating more.",
    description:
      "15 priority pages account for 85,658 impressions and just 38 clicks, representing approximately 75% of impressions in the Pages export.",
    priority: "High",
  },
  {
    id: "competitors",
    section: "SERP Analysis",
    title: "Strengthen commercial comparison pages.",
    description:
      "Use the research across 20 priority searches to improve existing alternatives, comparison and software evaluation pages.",
    priority: "High",
  },
  {
    id: "backlinks",
    section: "Backlink Analysis",
    title: "Build authority through relevant websites.",
    description:
      "Investigate 10 shortlisted acquisition opportunities across technology partners, software directories and industry publications.",
    priority: "Medium",
  },
  {
    id: "ai-visibility",
    section: "AI Search Visibility",
    title: "Improve visibility in AI buyer recommendations.",
    description:
      "Evaluate how AttributeIQ appears across four AI search platforms and address gaps in product information and supporting evidence.",
    priority: "Medium",
  },
];

const budget = [
  {
    activity: "Informational content",
    current: "£10,800",
    proposed: "£5,400",
    change: "−50%",
    direction: "decrease",
  },
  {
    activity: "Commercial content",
    current: "£3,600",
    proposed: "£7,200",
    change: "+100%",
    direction: "increase",
  },
  {
    activity: "Technical SEO and CRO",
    current: "£3,600",
    proposed: "£5,400",
    change: "+50%",
    direction: "increase",
  },
];


const forecastPresets = [
  {
    name: "Conservative",
    traffic: 5,
    conversion: 10,
  },
  {
    name: "Base case",
    traffic: 15,
    conversion: 20,
  },
  {
    name: "Upside",
    traffic: 25,
    conversion: 35,
  },
];

const forecastBaseline = {
  investment: 18000,
  sessions: 54000,
  demos: 90,
  qualifiedDemos: 36,
  pipeline: 144000,
  contractValue: 24000,
};

const forecastDefaults = {
  traffic: 15,
  conversion: 20,
  qualification: 40,
  opportunity: 100 / 3,
  dealValue: 12000,
  winRate: 100 / 6,
};

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);

function ContributionChart({
  percentage,
  title,
  total,
  contribution,
}: {
  percentage: number;
  title: string;
  total: string;
  contribution: string;
}) {
  return (
    <div className="es2-contribution">
      <div
        className="es2-donut"
        role="img"
        aria-label={`${percentage}% contributed by organic search`}
        style={{
          background: `conic-gradient(
            #167273 0% ${percentage}%,
            #e1eae7 ${percentage}% 100%
          )`,
        }}
      >
        <div className="es2-donut-centre">
          <strong>{percentage}%</strong>
          <span>SEO contribution</span>
        </div>
      </div>

      <h3>{title}</h3>

      <strong className="es2-contribution-total">
        {total}
      </strong>

      <p>{contribution} sourced by SEO</p>
    </div>
  );
}

export default function ExecutiveSummary({
  onNavigate,
}: Props) {
  const [forecast, setForecast] = useState({
    ...forecastDefaults,
  });

  const [scenario, setScenario] = useState("Base case");

const forecastDialog = useRef<HTMLDialogElement>(null);

function openForecast() {
  forecastDialog.current?.showModal();
}

function closeForecast() {
  forecastDialog.current?.close();
}

  function updateForecast(
    key: keyof typeof forecastDefaults,
    value: number
  ) {
    setForecast((previous) => ({
      ...previous,
      [key]: value,
    }));

    setScenario("Custom");
  }

  function selectScenario(
    preset: (typeof forecastPresets)[number]
  ) {
    setScenario(preset.name);

    setForecast({
      ...forecastDefaults,
      traffic: preset.traffic,
      conversion: preset.conversion,
    });
  }

  const projectedSessions =
    forecastBaseline.sessions *
    (1 + forecast.traffic / 100);

  const currentDemoRate =
    forecastBaseline.demos /
    forecastBaseline.sessions;

  const projectedDemos =
    projectedSessions *
    currentDemoRate *
    (1 + forecast.conversion / 100);

  const projectedQualifiedDemos =
    projectedDemos *
    (forecast.qualification / 100);

  const projectedOpportunities =
    projectedQualifiedDemos *
    (forecast.opportunity / 100);

  const projectedPipeline =
    projectedOpportunities * forecast.dealValue;

  const projectedContractValue =
    projectedPipeline * (forecast.winRate / 100);

  const projectedCostPerDemo =
    forecastBaseline.investment /
    projectedQualifiedDemos;

  const additionalPipeline =
    projectedPipeline - forecastBaseline.pipeline;

  const pipelineGrowth =
    (additionalPipeline / forecastBaseline.pipeline) *
    100;

  const pipelinePerPound =
    projectedPipeline / forecastBaseline.investment;

  return (
    <section
      id="executive-summary"
      className="tb-page-section es2-section"
    >
      <div className="tb-container es2-container">

        {/* EXECUTIVE ASSESSMENT */}

        <div className="es2-summary">
      <p>
  Over the last six months, AttributeIQ’s £18,000 SEO
  investment generated 120 trial signups and 30 paying
  customers, contributing{" "}
  <strong>£55,440 in new annual recurring revenue.</strong>{" "}
  The next priority is reducing customer acquisition
  costs by capturing more commercial search demand
  and improving the conversion performance of
  existing pages.
</p>
<small>
  Illustrative acquisition and subscription figures ·
  Actual Search Console observations
</small>
        </div>

        {/* COMMERCIAL PERFORMANCE */}

        <div className="es2-block">
          <div className="es2-heading">
            <h2>SEO commercial performance</h2>
            <p>
              Last 90 days · Analytics
              and expenditure data
            </p>
          </div>

          <div className="es2-metrics">
            {metrics.map((metric) => (
              <div
                className="es2-metric"
                key={metric.label}
              >
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* SEO CONTRIBUTION */}

        <div className="es2-block">
          <div className="es2-heading">
            <h2>SEO’s contribution to the business</h2>
            <p>
              Share of total marketing-sourced pipeline
              and closed-won contract value.
            </p>
          </div>

          <div className="es2-contributions">
      <ContributionChart
  percentage={48}
  title="Total trial signups"
  total="250"
  contribution="120"
/>

<ContributionChart
  percentage={46.2}
  title="Total new ARR"
  total="£120,000"
  contribution="£55,440"
/>
          </div>

          <div className="es2-legend">
            <span>
              <i className="es2-legend-organic" />
              Organic search
            </span>

            <span>
              <i className="es2-legend-other" />
              Other marketing channels
            </span>
          </div>
        </div>

        {/* TRAFFIC AND DEMO CONTRIBUTION */}

        <div className="es2-block">
          <div className="es2-heading">
            <h2>
              Where current investment is delivering results
            </h2>

            <p>
              Organic traffic and qualified demo
              contribution by page type.
            </p>
          </div>

          <div className="es2-legend es2-bar-legend">
            <span>
              <i className="es2-legend-traffic" />
              Share of organic traffic
            </span>

            <span>
              <i className="es2-legend-organic" />
              Share of qualified demos
            </span>
          </div>

          <div className="es2-performance">
            {pagePerformance.map((page) => (
              <div
                className="es2-performance-row"
                key={page.label}
              >
                <h3>{page.label}</h3>

                <div className="es2-bar-row">
                  <div
                    className="es2-bar-track"
                    role="img"
                    aria-label={`${page.traffic}% of organic traffic`}
                  >
                    <div
                      className="es2-bar es2-bar-traffic"
                      style={{
                        width: `${page.traffic}%`,
                      }}
                    />
                  </div>

                  <strong>{page.traffic}%</strong>
                </div>

                <div className="es2-bar-row">
                  <div
                    className="es2-bar-track"
                    role="img"
                    aria-label={`${page.demos}% of qualified demos`}
                  >
                    <div
                      className="es2-bar es2-bar-demos"
                      style={{
                        width: `${page.demos}%`,
                      }}
                    />
                  </div>

                  <strong>{page.demos}%</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="es2-insight">
            <p>
              Product, solution, comparison and integration
              pages generate{" "}
              <strong>83% of qualified demos from just 28%
              of organic traffic.</strong>{" "}
              This is where additional content investment
              should be concentrated.
            </p>
          </div>
        </div>

        {/* KEY FINDINGS */}

        <div className="es2-block">
          <div className="es2-heading">
            <h2>Key findings and recommendations</h2>

            <p>
              The most important opportunities identified
              across the audit.
            </p>
          </div>

          <div className="es2-findings">
            {findings.map((finding) => (
              <article
                className="es2-finding"
                key={finding.id}
              >
                <div className="es2-finding-top">
                  <span className="es2-finding-category">
                    {finding.section}
                  </span>

                  <span
                    className={`es2-priority ${
                      finding.priority === "High"
                        ? "es2-high"
                        : "es2-medium"
                    }`}
                  >
                    {finding.priority} priority
                  </span>
                </div>

                <h3>{finding.title}</h3>

                <p>{finding.description}</p>

                {onNavigate && (
                  <button
                    type="button"
                    className="es2-view"
                    onClick={() =>
                      onNavigate(finding.id)
                    }
                  >
                    View findings
                    <ArrowRight size={15} />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* BUDGET ALLOCATION */}

        <div className="es2-block">
          <div className="es2-heading">
            <h2>Recommended SEO investment</h2>

            <p>
              Maintain the existing quarterly budget of
              £18,000, but adjust where it is spent to
              better reflect commercial opportunities.
            </p>
          </div>

          <div
            className="es2-table-scroll"
            tabIndex={0}
            aria-label="Recommended SEO budget allocation"
          >
            <table className="es2-table">
              <thead>
                <tr>
                  <th scope="col">Activity</th>
                  <th scope="col">Current</th>
                  <th scope="col">Proposed</th>
                  <th scope="col">Change</th>
                </tr>
              </thead>

              <tbody>
                {budget.map((item) => (
                  <tr key={item.activity}>
                    <td>{item.activity}</td>
                    <td>{item.current}</td>

                    <td>
                      <strong>{item.proposed}</strong>
                    </td>

                    <td>
                      <span
                        className={`es2-${item.direction}`}
                      >
                        {item.change}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr>
                  <td>Total investment</td>
                  <td>£18,000</td>
                  <td>£18,000</td>
                  <td>0%</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="es2-budget-recommendation">
            <div>
              <span>Recommended budget reallocation</span>
              <strong>£5,400</strong>
            </div>

      <p>
  Move existing expenditure towards higher-value
  commercial content, technical improvements and
  conversion optimisation without increasing the
  quarterly SEO budget.
</p>
</div>

<button
  type="button"
  className="es2-forecast-launch"
  onClick={openForecast}
  aria-haspopup="dialog"
>
  <span className="es2-launch-icon">
    <Calculator size={24} />
  </span>

  <span className="es2-launch-copy">
    <strong>Model your SEO pipeline</strong>

    <small>
      Explore potential commercial outcomes without
      increasing your SEO budget.
    </small>
  </span>

  <span className="es2-launch-action">
    Open forecast
    <ArrowRight size={16} />
  </span>
</button>

</div>






 {/* SEO PIPELINE FORECAST POPUP */}

<dialog
  ref={forecastDialog}
  className="es2-forecast-modal"
  aria-labelledby="forecast-modal-title"
>
  <div className="es2-modal-inner es2-forecast">

    <div className="es2-modal-top">
      <button
        type="button"
        className="es2-modal-close"
        onClick={closeForecast}
        aria-label="Close SEO pipeline forecast"
      >
        <X size={22} />
      </button>
    </div>

  <div className="es2-heading">
    <h2 id="forecast-modal-title">
  SEO pipeline forecast
</h2>

    <p>
      Explore the potential commercial impact of
      implementing the audit recommendations over
      the next 90 days.
    </p>
  </div>

  <div className="es2-insight">
    <p>
      Model how improvements in organic traffic,
      demo conversion and sales qualification could
      affect AttributeIQ’s pipeline without increasing
      the existing quarterly SEO investment of{" "}
      <strong>£18,000.</strong>
    </p>
  </div>

  {/* SCENARIO PRESETS */}

  <div className="es2-forecast-presets">
    {forecastPresets.map((preset) => (
      <button
        key={preset.name}
        type="button"
        aria-pressed={scenario === preset.name}
        className={
          scenario === preset.name ? "is-active" : ""
        }
        onClick={() => selectScenario(preset)}
      >
        <strong>{preset.name}</strong>

        <small>
          +{preset.traffic}% traffic ·{" "}
          +{preset.conversion}% conversion
        </small>
      </button>
    ))}
  </div>

  {/* CALCULATOR WORKSPACE */}

  <div className="es2-forecast-workspace">

    <div className="es2-forecast-inputs">

      <div className="es2-forecast-head">
        <h3>Forecast assumptions</h3>

        <button
          type="button"
          onClick={() =>
            selectScenario(forecastPresets[1])
          }
        >
          Reset
        </button>
      </div>

      <div className="es2-fixed-budget">
        <span>Quarterly SEO investment</span>
        <strong>£18,000</strong>
      </div>

      {[
        {
          key: "traffic" as const,
          label: "Organic traffic growth",
          min: 0,
          max: 50,
          step: 5,
          display: `+${forecast.traffic}%`,
          note: "Baseline: 54,000 organic sessions",
        },
        {
          key: "conversion" as const,
          label: "Visitor-to-demo conversion improvement",
          min: 0,
          max: 100,
          step: 5,
          display: `+${forecast.conversion}%`,
          note: "Relative increase from the existing conversion rate",
        },
        {
          key: "qualification" as const,
          label: "Demo qualification rate",
          min: 10,
          max: 80,
          step: 5,
          display: `${forecast.qualification}%`,
          note: "Share of demo requests that qualify",
        },
        {
          key: "opportunity" as const,
          label: "Qualified demo-to-opportunity rate",
          min: 10,
          max: 70,
          step: 0.1,
          display: `${forecast.opportunity.toFixed(1)}%`,
          note: "Share of qualified demos creating sales opportunities",
        },
        {
          key: "dealValue" as const,
          label: "Average annual contract value",
          min: 3000,
          max: 50000,
          step: 1000,
          display: formatMoney(forecast.dealValue),
          note: "Average contract value of a sales opportunity",
        },
        {
          key: "winRate" as const,
          label: "Sales opportunity win rate",
          min: 5,
          max: 50,
          step: 0.1,
          display: `${forecast.winRate.toFixed(1)}%`,
          note: "Share of pipeline expected to close",
        },
      ].map((control) => (
        <label
          className="es2-forecast-control"
          key={control.key}
        >
          <div className="es2-control-heading">
            <span>{control.label}</span>
            <strong>{control.display}</strong>
          </div>

          <input
            type="range"
            min={control.min}
            max={control.max}
            step={control.step}
            value={forecast[control.key]}
            onChange={(event) =>
              updateForecast(
                control.key,
                Number(event.target.value)
              )
            }
          />

          <small>{control.note}</small>
        </label>
      ))}

    </div>

    {/* PROJECTED RESULTS */}

    <div className="es2-forecast-results">

      <div className="es2-projected-pipeline">

        <span>
          Projected SEO-sourced pipeline
        </span>

        <strong>
          {formatMoney(projectedPipeline)}
        </strong>

        <small>
          {pipelineGrowth >= 0 ? "+" : ""}
          {pipelineGrowth.toFixed(1)}% vs current
          performance
        </small>

      </div>

      <div className="es2-forecast-metrics">

        <div>
          <span>Qualified demos</span>
          <strong>
            {projectedQualifiedDemos.toFixed(1)}
          </strong>
          <small>Current: 36</small>
        </div>

        <div>
          <span>Cost per qualified demo</span>
          <strong>
            {formatMoney(projectedCostPerDemo)}
          </strong>
          <small>Current: £500</small>
        </div>

        <div>
          <span>Expected closed-won ACV</span>
          <strong>
            {formatMoney(projectedContractValue)}
          </strong>
          <small>Current: £24,000</small>
        </div>

        <div>
          <span>Pipeline per £1 invested</span>
          <strong>
            £{pipelinePerPound.toFixed(2)}
          </strong>
          <small>Current: £8.00</small>
        </div>

      </div>

      <div className="es2-forecast-bars">

        <h3>Current vs projected pipeline</h3>

        {[
          {
            label: "Current pipeline",
            value: forecastBaseline.pipeline,
            colour: "#a8c9c4",
          },
          {
            label: "Projected pipeline",
            value: projectedPipeline,
            colour: "#167273",
          },
        ].map((item) => (
          <div
            className="es2-forecast-bar"
            key={item.label}
          >
            <div>
              <span>{item.label}</span>

              <strong>
                {formatMoney(item.value)}
              </strong>
            </div>

            <div className="es2-forecast-track">
              <i
                style={{
                  width: `${
                    (item.value /
                      Math.max(
                        projectedPipeline,
                        forecastBaseline.pipeline
                      )) *
                    100
                  }%`,
                  background: item.colour,
                }}
              />
            </div>
          </div>
        ))}

      </div>

    </div>

  </div>

  {/* COMMERCIAL COMPARISON TABLE */}

  <div className="es2-table-scroll">

    <table className="es2-table">

      <thead>
        <tr>
          <th scope="col">Commercial metric</th>
          <th scope="col">Current</th>
          <th scope="col">Projected</th>
        </tr>
      </thead>

      <tbody>
        {[
          [
            "SEO investment",
            "£18,000",
            "£18,000",
          ],
          [
            "Organic sessions",
            "54,000",
            Math.round(
              projectedSessions
            ).toLocaleString("en-GB"),
          ],
          [
            "Qualified demos",
            "36",
            projectedQualifiedDemos.toFixed(1),
          ],
          [
            "Sales opportunities",
            "12",
            projectedOpportunities.toFixed(1),
          ],
          [
            "Cost per qualified demo",
            "£500",
            formatMoney(projectedCostPerDemo),
          ],
          [
            "SEO-sourced pipeline",
            "£144,000",
            formatMoney(projectedPipeline),
          ],
          [
            "Expected closed-won ACV",
            "£24,000",
            formatMoney(projectedContractValue),
          ],
          [
            "Pipeline per £1 invested",
            "£8.00",
            `£${pipelinePerPound.toFixed(2)}`,
          ],
        ].map(([label, baseline, projected]) => (
          <tr key={label}>
            <td>{label}</td>
            <td>{baseline}</td>
            <td>
              <strong>{projected}</strong>
            </td>
          </tr>
        ))}
      </tbody>

    </table>

  </div>

  {/* ADDITIONAL PIPELINE */}

  <div className="es2-budget-recommendation">

    <div>
      <span>Projected pipeline change</span>

      <strong>
        {additionalPipeline >= 0 ? "+" : ""}
        {formatMoney(additionalPipeline)}
      </strong>
    </div>

    <p>
      Potential change in SEO-sourced pipeline based
      on your selected assumptions, with no increase
      in quarterly SEO expenditure.
    </p>

  </div>

<p className="es2-forecast-note">
  Illustrative scenario modelling, not a guaranteed
  forecast. Closed-won contract value represents
  expected eventual conversion of the modelled
  pipeline. Actual revenue timing depends on the
  sales cycle.
</p>

</div>
</dialog>


      </div>
    </section>
  );
}