import { ArrowRight, Target, Layers, BarChart3 } from "lucide-react";
import "./ContentStandalone.css";

const metrics = [
  { label: "Commercial URL Records", value: "129", note: "Search performance and content decisions" },
  { label: "Pages Reviewed", value: "6", note: "45 detailed page-section review items" },
  { label: "Content Consolidation", value: "9", note: "Supporting pages in one buying-guide cluster" },
];

const findings = [
  {
    icon: Target, section: "Page-Level Audit", priority: "Immediate priority",
    title: "Improve the pages buyers use to evaluate AttributeIQ",
    description: "The homepage, pricing page and key product pages need to make it easier for buyers to understand how AttributeIQ works, which integrations they need and what they can expect from a trial. The audit identifies specific changes to positioning, product evidence and the path to signup.",
    actions: [
      "Clarify GA4 and HubSpot requirements on the homepage and explain the first useful report a new user can produce.",
      "Make the distinction between page attribution and CRM-connected revenue attribution clearer on the pricing page.",
      "Apply the section-by-section recommendations for multi-touch attribution, buyer intent tracking, Journey Explorer and board reporting, checking product claims before publishing."
    ],
    objective: "Help qualified buyers evaluate the product and choose the appropriate subscription before starting a trial."
  },
  {
    icon: BarChart3, section: "Commercial Content", priority: "High priority",
    title: "Improve existing software comparisons and alternatives articles",
    description: "The existing inventory contains articles for buyers comparing attribution software, including Cometly and Ruler Analytics alternatives, pipeline attribution software and content marketing ROI tools. These are opportunities to improve the information buyers need before choosing a platform, without commissioning another article on the same subject.",
    actions: [
      "Use Search Console query-to-page data to prioritise articles receiving impressions but few clicks, starting with the Cometly alternatives and pipeline attribution software guides.",
      "Verify pricing, integrations and feature claims in the B2B marketing attribution and content attribution comparisons.",
      "Add product examples and contextual links to relevant feature and pricing pages, then monitor organic clicks and qualified trial signups."
    ],
    objective: "Convert more of the existing visibility for commercial software searches into relevant website visits and product evaluations."
  },
  {
    icon: Layers, section: "Content Clusters & Consolidation", priority: "High priority",
    title: "Build a more useful multi-touch attribution buying guide",
    description: "The content audit groups nine supporting articles around the existing multi-touch attribution software buying guide. Some address distinct questions, such as vendor evaluation and data requirements; others cover similar pricing, business case or procurement topics that warrant closer review.",
    actions: [
      "Develop the buying guide around evaluation criteria, data requirements, implementation costs and the business case for attribution software.",
      "Retain and interlink distinct resources such as RFP questions, data requirements and buy-versus-build guidance.",
      "Compare business case, upgrade, security approval and pricing articles using query overlap, backlinks and conversion evidence before approving any consolidation."
    ],
    objective: "Give prospective buyers a clearer route through the research process while preserving useful content and existing search visibility."
  }
];

export default function ContentExecutiveSummary({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section id="executive-summary" className="tb-page-section tb-pad ces-section">
      <div className="tb-container ka-container">
        <header className="ces-heading">
          <h2>Audit Overview</h2>
          <p>This audit examines <strong>how well AttributeIQ's existing content serves buyers researching and comparing attribution software</strong>, where commercially important pages could perform better and which overlapping articles are worth reviewing together.</p>
        </header>
        <div className="ces-scope">
          <div>
            <h3>Research &amp; Data Sources</h3>
            <div className="ces-tags"><span>Google Search Console</span><span>Page-level content reviews</span><span>Content inventory</span><span>Content cluster analysis</span></div>
          </div>
          <div>
            <h3>Performance Comparison</h3>
            <p>Last six months vs previous six months</p>
            <small>Search performance is assessed alongside page purpose, product evidence and conversion opportunities.</small>
          </div>
        </div>
        <div className="ces-metrics">
          {metrics.map(metric => <div key={metric.label}>
            <span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.note}</small>
          </div>)}
        </div>
        <header className="ces-heading ces-findings-heading">
          <h2>Key Findings &amp; Recommendations</h2>
          <p>Where AttributeIQ should focus its content and optimisation efforts over the next 90 days.</p>
        </header>
        {findings.map(item => {
          const Icon = item.icon;
          return <article className="ces-card" key={item.section}>
            <div className="ces-card-top"><div className="ces-category"><span className="ces-icon"><Icon size={19}/></span>{item.section}</div><span className="ces-priority">{item.priority}</span></div>
            <h3>{item.title}</h3>
            <p className="ces-description">{item.description}</p>
            <div className="ces-card-body">
              <div className="ces-actions"><h4>Recommended actions</h4><ul>{item.actions.map(action => <li key={action}>{action}</li>)}</ul></div>
              <div className="ces-objective"><h4>Commercial objective</h4><p>{item.objective}</p><button type="button" onClick={() => onNavigate("content-audit")}>View supporting audit <ArrowRight size={15}/></button></div>
            </div>
          </article>;
        })}
        <div className="ces-next">
          <div><h3>90-Day Content Roadmap</h3><p>See which pages to prioritise, what to implement and how to measure progress.</p></div>
          <button type="button" onClick={() => onNavigate("roadmap")}>Explore the roadmap <ArrowRight size={17}/></button>
        </div>
      </div>
    </section>
  );
}
