import {
  ArrowRight,
  BarChart3,
  Link2
} from "lucide-react";

import "./AiExecutiveSummary.css";

const brands = [
  { name: "Dreamdata", share: 35.5 },
  { name: "HockeyStack", share: 29.2 },
  { name: "Ruler Analytics", share: 26.0 },
  { name: "AttributeIQ", share: 9.3 }
];

const findings = [
  {
    icon: BarChart3,
    section: "Competitive AI Visibility",
    priority: "High priority",
    title: "Get AttributeIQ in front of more potential buyers",
    description:
      "AttributeIQ currently receives less than one in ten mentions across the four tracked brands. Google AI Mode is where the brand has gained the most traction, while there is significant room for improvement across other platforms, particularly Perplexity.",
    actions: [
      "Focus initially on the B2B marketing attribution and multi-touch attribution software questions, where AttributeIQ was absent from all 12 responses to each question.",
      "Update existing software comparison articles with clearer pricing information, feature comparisons, integration requirements and practical use cases.",
      "Repeat the same 20 buyer questions monthly across all four AI platforms, comparing changes in AttributeIQ's mentions and competitive share of AI voice."
    ],
    objective:
      "Secure a greater share of visibility among potential customers researching attribution software."
  },
  {
    icon: Link2,
    section: "Source Analysis",
    priority: "High priority",
    title: "Use citation data to guide content and outreach",
    description:
      "Factors.ai and HeySid are among the most prominent sources referenced by AI platforms, appearing in 53 and 32 answers respectively. Understanding which pages are being cited and what information they provide gives us a practical starting point for content improvements and targeted outreach.",
    actions: [
      "Review the most frequently cited Factors.ai articles to identify topics, comparison criteria and product information missing from AttributeIQ's content.",
      "Identify relevant HeySid articles and other third-party software guides where AttributeIQ could be considered for inclusion.",
      "Approach relevant publishers with verified product information, customer examples and original attribution research."
    ],
    objective:
      "Build a stronger third-party presence that supports both AI search visibility and wider customer acquisition."
  }
];

const metrics = [
  {
    label: "Answers Analysed",
    value: "240",
    note: "Across four AI platforms",
    tooltip:
      "The total number of AI-generated responses reviewed across ChatGPT, Gemini, Perplexity and Google AI Mode."
  },
  {
    label: "Buyer Questions",
    value: "20",
    note: "Three runs per question on each platform",
    tooltip:
      "The questions used to assess visibility across different stages of software research and evaluation. Each question was tested three times on each platform."
  },
  {
    label: "Overall Share of AI Voice",
    value: "9.3%",
    note: "49 of 527 tracked brand mentions",
    tooltip:
      "AttributeIQ’s share of all mentions received by the four tracked brands across the 216 responses to unbranded buyer questions."
  }
];

export default function AiExecutiveSummary({
  onNavigate
}: {
  onNavigate: (id: string) => void;
}) {
  return (
    <section id="executive-summary" className="tb-page-section tb-pad aiex-section" data-ai-summary="true">
      <div className="tb-container ka-container">

        <header className="aiex-heading">
          <h2>Audit Overview</h2>
          
     <p>
        This audit explores <strong>where AttributeIQ is appearing in AI-generated responses, which competitors are receiving greater visibility</strong> and <strong>what can be done to improve its presence</strong> across commercially relevant buyer questions.
          </p>
        </header>

        <div className="aiex-overview">
          <div>
            <h3>Platforms analysed</h3>
<div className="aiex-platform-grid">
    <span className="aiex-platform-item">
      <img
        src="https://img.logo.dev/chatgpt.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
        alt=""
        width={24}
        height={24}
      />
      ChatGPT
    </span>

    <span className="aiex-platform-item">
      <img
        src="https://img.logo.dev/gemini.google.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
        alt=""
        width={24}
        height={24}
      />
      Gemini
    </span>

    <span className="aiex-platform-item">
      <img
        src="https://img.logo.dev/perplexity.ai?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
        alt=""
        width={24}
        height={24}
      />
      Perplexity
    </span>

    <span className="aiex-platform-item">
      <img
        src="https://img.logo.dev/google.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
        alt=""
        width={24}
        height={24}
      />
      Google AI Mode
    </span>
</div>
          </div>
          <div>
            <h3>Key competitors tracked</h3>

<div className="aiex-competitor-logos">
  <span>
    <img
      src="https://img.logo.dev/dreamdata.io?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
      alt=""
      width={24}
      height={24}
    />
    Dreamdata
  </span>

  <span>
    <img
      src="https://img.logo.dev/hockeystack.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
      alt=""
      width={24}
      height={24}
    />
    HockeyStack
  </span>

  <span>
    <img
      src="https://img.logo.dev/ruleranalytics.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
      alt=""
      width={24}
      height={24}
    />
    Ruler Analytics
  </span>
</div>

<p className="aiex-competitor-caption">
  Primary competitors analysed in the audit.
</p>

          </div>
        </div>


        <div className="aiex-metrics">
          {metrics.map(metric => (
            <div key={metric.label}>
              <span className="aiex-metric-title">
  {metric.label}

  <span className="aiex-metric-info">
    <button
      type="button"
      className="aiex-metric-info-button"
      aria-label={"About " + metric.label}
      aria-describedby={
        "aiex-metric-" + metric.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      }
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 7.5h.01" />
      </svg>
    </button>

    <span
      className="aiex-metric-tooltip"
      role="tooltip"
      id={
        "aiex-metric-" + metric.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      }
    >
      {metric.tooltip}
    </span>
  </span>
</span>
              <strong>{metric.value}</strong>
              <small>{metric.note}</small>
            </div>
          ))}
        </div>

        <div className="aiex-card aiex-share">
          <div className="aiex-card-heading">
            <div>
              <h3>
Competitive Share of AI Voice

<span className="aiex-share-info">

  <button
    type="button"
    className="aiex-share-info-button"
    aria-label="How Share of AI Voice is calculated"
    aria-describedby="aiex-share-methodology"
  >
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.5h.01" />
    </svg>
  </button>

  <span
    className="aiex-share-tooltip"
    role="tooltip"
    id="aiex-share-methodology"
  >

    <strong className="aiex-share-tooltip-title">
      How Share of AI Voice is calculated
    </strong>

    <span className="aiex-share-tooltip-copy">
      Share of AI Voice is the percentage of total tracked brand mentions
      that a particular brand accounts for. Each brand is counted once
      per answer, regardless of how many times it is mentioned.
    </span>

    <span className="aiex-share-table-label">
      Simple example
    </span>

    <span
      className="aiex-share-example-table"
      role="table"
      aria-label="Example of counting brand mentions"
    >

      <span className="aiex-share-table-row aiex-share-table-header" role="row">
        <span role="columnheader">Answer</span>
        <span role="columnheader">Brands mentioned</span>
        <span role="columnheader">Count</span>
      </span>

      <span className="aiex-share-table-row" role="row">
        <span role="cell">1</span>
        <span role="cell">Dreamdata, AttributeIQ, Dreamdata</span>
        <span role="cell">2</span>
      </span>

      <span className="aiex-share-table-row" role="row">
        <span role="cell">2</span>
        <span role="cell">Dreamdata, HockeyStack, Ruler Analytics</span>
        <span role="cell">3</span>
      </span>

      <span className="aiex-share-table-total" role="row">
        <span role="cell" aria-colspan={2}>Total from two answers</span>
        <strong role="cell">5</strong>
      </span>

    </span>

    <span className="aiex-share-actual-results">

      <span className="aiex-share-result-row">
        <span>AttributeIQ mentions</span>
        <strong>1</strong>
      </span>

      <span className="aiex-share-result-row">
        <span>Total tracked brand mentions</span>
        <strong>5</strong>
      </span>

    </span>

    <span className="aiex-share-example">

      <span className="aiex-share-formula">

        <span className="aiex-share-fraction">
          <span>1</span>
          <span>5</span>
        </span>

        <span>× 100 = <strong>20%</strong></span>

      </span>

      <span className="aiex-share-calculation-caption">
        AttributeIQ's Share of AI Voice in this example
      </span>

    </span>

  </span>

</span>
</h3>
              <p>We've reviewed 216 answers to unbranded buyer questions, recording 527 mentions across the four tracked brands. AttributeIQ accounted for 49 of those mentions, representing 9.3% of the total.</p>
            </div>
            <button data-aiex-platform-link="true" type="button" onClick={() => onNavigate("ai-visibility")}>
              Explore platform results <ArrowRight size={16} />
            </button>
          </div>

          {brands.map(brand => (
            <div className="aiex-bar-row" key={brand.name}>
              <strong>{brand.name}</strong>
              <div className="aiex-track">
                <div
                  className={brand.name === "AttributeIQ" ? "aiex-own-bar" : ""}
                  style={{ width: `${brand.share}%` }}
                />
              </div>
              <b>{brand.share.toFixed(1)}%</b>
            </div>
          ))}
        </div>

        <header className="aiex-heading aiex-findings-heading">
          <h2>Key Findings & Recommendations</h2>
          <p>Where AttributeIQ should focus its content and outreach efforts.</p>
        </header>

        {findings.map(item => {
  const Icon = item.icon;

  return (
    <article
      key={item.section}
      className="aiex-premium-finding"
    >

      <header className="aiex-premium-top">

        <div className="aiex-premium-category">
          <span className="aiex-premium-icon">
            <Icon size={19} />
          </span>

          <span>{item.section}</span>
        </div>

        <span className={
          "aiex-premium-priority" +
          (item.priority === "Immediate priority" ? " is-immediate" : "")
        }>
          {item.priority}
        </span>

      </header>

      <div className="aiex-premium-body">

        <div className="aiex-premium-narrative">
          <h3>
  {item.section === "Competitive AI Visibility" ? (
    <>
      Get AttributeIQ in front of more
      <br />
      potential buyers
    </>
  ) : item.section === "Source Analysis" ? (
    <>
      Use citation data to guide
      <br />
      content and outreach
    </>
  ) : (
    item.title
  )}
</h3>
          <p>{item.description}</p>
        </div>

        <div className="aiex-premium-actions">

          <h4>Recommended actions</h4>

          <ul>
            {item.actions.map(action => (
              <li key={action}>

                <span className="aiex-premium-action-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>

                <span>{action}</span>

              </li>
            ))}
          </ul>

        </div>

      </div>

      <footer className="aiex-premium-objective">

        <div>
          <strong>Commercial objective</strong>
          <p>{item.objective}</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("ai-visibility")}
        >
          View supporting audit
          <ArrowRight size={17} />
        </button>

      </footer>

    </article>
  );
})}

        <div className="aiex-next">
          <div>
            <h3>Implementation priorities</h3>
            <p>
              Explore the 90-day plan, including recommended initiatives,
              suggested owners and how to measure progress.
            </p>
          </div>
          <button type="button" onClick={() => onNavigate("roadmap")}>
            View 90-Day Roadmap <ArrowRight size={17} />
          </button>
        </div>

      </div>
    </section>
  );
}
