import {
  ArrowRight,
  MousePointerClick,
  Settings,
  Search,
  BarChart3,
  Link2
} from "lucide-react";

import "./ExecutiveGrowthSummary.css";

type Props = {
  onNavigate: (id: string) => void;
};

const metrics = [
  {
    label: "Untapped search demand",
    value: "284",
    title: "Commercial queries with zero clicks",
    description: "Average positions 1–10, despite existing search visibility.",
    section: "keywords",
  },
  {
    label: "Competitive AI visibility",
    value: "9.3%",
    title: "Overall share of AI voice",
    description: "Compared with Dreamdata, HockeyStack and Ruler Analytics.",
    section: "ai-visibility",
  },
  {
    label: "Organic search opportunity",
    value: "13,515",
    title: "Impressions with zero clicks",
    description: "For the search query “Cometly alternatives”.",
    section: "keywords",
  },
  {
    label: "AI recommendation gap",
    value: "0 / 12",
    title: "Mentions for B2B attribution software",
    description: "AttributeIQ was absent from every tested answer to the broad category question.",
    section: "ai-visibility",
  },
];

const findings = [
  {
    title: "Conversion Rate Optimisation",
    section: "competitors",
    icon: MousePointerClick,
    finding: "Improve the journey from product discovery to signup, particularly across pricing, homepage and feature pages.",
    action: "Reduce signup friction, clarify product capabilities and strengthen trial calls to action.",
    timing: "Days 1–30",
  },
  {
    title: "SEO Hygiene",
    section: "technical-seo",
    icon: Settings,
    finding: "Investigate indexing exclusions and resolve verified technical issues affecting commercially important pages.",
    action: "Prioritise indexability, broken pages and technical issues that could limit organic discovery.",
    timing: "Days 1–30",
  },
  {
    title: "Quick-Win Keywords",
    section: "keywords",
    icon: Search,
    finding: "Capture more clicks from existing rankings before committing resources to new content.",
    action: "Prioritise commercial searches with meaningful impressions and limited clicks.",
    timing: "Days 31–60",
  },
  {
    title: "AI Search Visibility",
    section: "ai-visibility",
    icon: BarChart3,
    finding: "Strengthen existing content around buyer questions where AttributeIQ is rarely mentioned or recommended.",
    action: "Improve commercial comparison pages and investigate frequently cited competitor content.",
    timing: "Days 31–60",
  },
  {
    title: "Backlink Analysis",
    section: "backlinks",
    icon: Link2,
    finding: "Investigate relevant publishers, technology partners and frequently cited external pages.",
    action: "Qualify relevant websites for editorial coverage, backlink opportunities and digital PR.",
    timing: "Days 61–90",
  },
];

const phases = [
  {
    days: "Days 1–30",
    title: "Fix the foundations",
    description: "Conversion improvements and indexing fixes.",
  },
  {
    days: "Days 31–60",
    title: "Capture existing demand",
    description: "Content optimisation and quick-win keywords.",
  },
  {
    days: "Days 61–90",
    title: "Expand visibility",
    description: "New content, digital PR and AI search.",
  },
];

export default function ExecutiveSummary({
  onNavigate
}: Props) {
  return (
    <section
      id="executive-summary"
      className="tb-page-section tb-pad ges-section"
    >
      <div className="tb-container ka-container ges-container">

        

        <div className="ges-context">
          <p>
            AttributeIQ already has visibility across commercially
            relevant searches, but this is not consistently
            translating into clicks or AI product recommendations.
            The immediate priority is to{" "}
            <strong>
              improve conversion performance, resolve indexing
              barriers and strengthen existing commercial content
            </strong>{" "}
            before expanding into new topics and investing in
            further authority building.
          </p>
        </div>

        <div className="ges-metrics">
          {metrics.map((metric) => (
            <button
              key={metric.label}
              type="button"
              className="ges-metric"
              onClick={() => onNavigate(metric.section)}
            >
              <span className="ges-metric-label">
                {metric.label}
                <ArrowRight size={16} />
              </span>

              <strong className="ges-metric-value">
                {metric.value}
              </strong>

              <span className="ges-metric-title">
                {metric.title}
              </span>

              <span className="ges-metric-description">
                {metric.description}
              </span>
            </button>
          ))}
        </div>

        <section className="ges-findings">
          <header className="ges-panel-heading">
            <h3>What the Audit Reveals</h3>
            <p>
              The most commercially significant findings and
              recommended actions across the audit.
            </p>
          </header>

          <div className="ges-finding-list">
            {findings.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.section}
                  className="ges-finding"
                >
                  <div className="ges-finding-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="ges-finding-content">
                    <h4>{item.title}</h4>

                    <p className="ges-finding-summary">
                      {item.finding}
                    </p>

                    <p className="ges-finding-action">
                      <strong>Recommended action:</strong>{" "}
                      {item.action}
                    </p>

                    <button
                      type="button"
                      className="ges-text-button"
                      onClick={() => onNavigate(item.section)}
                    >
                      View findings
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <span className="ges-timing">
                    {item.timing}
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="ges-roadmap">
          <header className="ges-roadmap-heading">
            <div>
              <h3>Recommended 90-Day Focus</h3>
              <p>
                Improve existing performance before expanding
                content coverage and external visibility.
              </p>
            </div>

            <button
              type="button"
              className="ges-roadmap-link"
              onClick={() => onNavigate("roadmap")}
            >
              Explore the roadmap
              <ArrowRight size={16} />
            </button>
          </header>

          <div className="ges-phases">
            {phases.map((phase, index) => (
              <button
                key={phase.days}
                type="button"
                className={
                  "ges-phase" +
                  (index === 0 ? " ges-phase-primary" : "")
                }
                onClick={() => onNavigate("roadmap")}
              >
                <span className="ges-phase-days">
                  {phase.days}
                  <ArrowRight size={15} />
                </span>

                <strong>{phase.title}</strong>
                <p>{phase.description}</p>
              </button>
            ))}
          </div>
        </section>

        <div className="ges-evidence-note">
          Headline figures reflect the reviewed Search Console
          export and captured AI responses. Technical findings
          and proposed backlink opportunities require validation
          before implementation.
        </div>

      </div>
    </section>
  );
}
