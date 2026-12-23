import {
  ArrowRight,
  BarChart3,
  Link2,
  ListChecks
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
    title: "Improve visibility during software discovery",
    description:
      "AttributeIQ accounts for 9.3% of product mentions across the four tracked brands. Its strongest platform is Google AI Mode at 15.1%, while Perplexity presents the largest competitive gap.",
    actions: [
      "Prioritise commercially relevant buyer questions where AttributeIQ is missing.",
      "Strengthen the existing software comparison and competitor alternatives pages.",
      "Monitor brand mentions and recommendations across each AI platform."
    ],
    objective:
      "Increase the likelihood of AttributeIQ being considered during buyers’ software research."
  },
  {
    icon: Link2,
    section: "Source Analysis",
    priority: "High priority",
    title: "Investigate the sources shaping buyer recommendations",
    description:
      "Factors.ai is the most frequently cited competitor domain, appearing as a source in 53 answers. HeySid is the most cited external source, appearing in 32. These findings provide a starting point for competitor content research and relevant editorial outreach.",
    actions: [
      "Review the individual competitor pages AI platforms cite most frequently.",
      "Investigate relevant third-party websites for potential editorial coverage.",
      "Use original research and credible product evidence to support outreach."
    ],
    objective:
      "Strengthen the information available about AttributeIQ across relevant external sources."
  },
  {
    icon: ListChecks,
    section: "AI Content Strategy",
    priority: "Immediate priority",
    title: "Get more out of existing commercial content",
    description:
      "AttributeIQ was not mentioned in any of the 12 answers to the broad B2B marketing attribution software question. The existing comparison provides a clear starting point, followed by other software discovery, affordability and product-specific content opportunities.",
    actions: [
      "Start with the B2B marketing attribution software and multi-touch attribution comparisons.",
      "Improve existing alternatives articles and pages covering integrations and core product capabilities.",
      "Create dedicated content where relevant buyer questions are not already addressed."
    ],
    objective:
      "Increase visibility among buyers actively researching and comparing attribution software."
  }
];

const metrics = [
  { label: "Answers analysed", value: "240", note: "Across four AI platforms" },
  { label: "Buyer questions", value: "20", note: "Three runs per question on each platform" },
  { label: "Overall share of AI voice", value: "9.3%", note: "49 of 527 tracked brand mentions" },
  { label: "B2B software discovery", value: "0 / 12", note: "AttributeIQ mentions in the broad category question" }
];

export default function AiExecutiveSummary({
  onNavigate
}: {
  onNavigate: (id: string) => void;
}) {
  return (
    <section id="executive-summary" className="tb-page-section tb-pad aiex-section">
      <div className="tb-container ka-container">

        <header className="aiex-heading">
          <h2>Audit Overview</h2>
          <p>
            This audit looks at how well AttributeIQ is reaching potential customers
            when they use AI platforms to research attribution software, compare
            vendors and evaluate their options.
          </p>
        </header>

        <div className="aiex-overview">
          <div>
            <h3>Platforms analysed</h3>
            <div className="aiex-tags">
              {["ChatGPT", "Gemini", "Perplexity", "Google AI Mode"].map(name => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
          <div>
            <h3>Key competitors tracked</h3>
            <div className="aiex-tags">
              {["Dreamdata", "HockeyStack", "Ruler Analytics"].map(name => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="aiex-context">
          AttributeIQ already appears in a number of AI-generated buyer recommendations,
          but its visibility is considerably lower than that of the tracked competitors.
          We would recommend starting with{" "}
          <strong>
            the existing software comparison pages where buyers are actively
            evaluating vendors and AttributeIQ is not being mentioned.
          </strong>{" "}
          The wider opportunity lies in improving commercially relevant content,
          filling genuine content gaps and securing relevant third-party coverage.
        </div>

        <div className="aiex-metrics">
          {metrics.map(metric => (
            <div key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <small>{metric.note}</small>
            </div>
          ))}
        </div>

        <div className="aiex-card aiex-share">
          <div className="aiex-card-heading">
            <div>
              <h3>Competitive Share of AI Voice</h3>
              <p>Share of 527 product mentions across the four tracked brands.</p>
            </div>
            <button type="button" onClick={() => onNavigate("ai-visibility")}>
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

          <p className="aiex-method">
            Competitive share is calculated from the 216 reviewed answers
            to unbranded questions, with each tracked brand counted once per answer.
          </p>

          <div className="aiex-insight">
            The most immediate opportunity is not simply increasing overall AI mentions.
            It is improving visibility for buyer questions where potential customers
            are still deciding which software providers to evaluate.
          </div>
        </div>

        <header className="aiex-heading aiex-findings-heading">
          <h2>Key Findings & Recommendations</h2>
          <p>Where AttributeIQ should focus its content and outreach efforts.</p>
        </header>

        {findings.map(item => {
          const Icon = item.icon;
          return (
            <article className="aiex-card aiex-finding" key={item.section}>
              <div className="aiex-finding-top">
                <span className="aiex-category">
                  <i><Icon size={19} /></i>
                  {item.section}
                </span>
                <span className="aiex-priority">{item.priority}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <h4>Recommended actions</h4>
              <ul>
                {item.actions.map(action => <li key={action}>{action}</li>)}
              </ul>

              <footer>
                <div>
                  <b>Commercial objective</b>
                  <p>{item.objective}</p>
                </div>
                <button type="button" onClick={() => onNavigate("ai-visibility")}>
                  View supporting audit <ArrowRight size={16} />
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
