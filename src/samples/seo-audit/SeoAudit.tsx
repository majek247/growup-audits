
import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import ExecutiveSummary from "./ExecutiveSummary";
 import TechnicalAudit from "./TechnicalAudit";
import KeywordPriorities from "./KeywordPriorities";
import ContentPerformance from "./ContentPerformance";
import ContentOpportunities from "./ContentOpportunities";

import BacklinkAudit from "./BacklinkAudit";
import AiVisibility from "./AiVisibility";
import Roadmap from "./Roadmap";

const sections = [
  {
    id: "executive-summary",
    label: "Executive Summary",
  },
  {
    id: "technical-seo",
    label: "Technical SEO",
    description:
      "Identify technical issues that could prevent your most commercially important pages from being discovered, indexed and found in search.",
  },
  {
    id: "keywords",
    label: "Keyword Priorities",
    description:
      "Identify which searches are worth targeting, which pages should target them and where to focus your SEO resources first.",
  },
  {
    id: "content",
    label: "Content Opportunities",
    description:
      "Understand which existing pages to retain, update, consolidate or reposition before investing in more content.",
  },
  {
    id: "competitors",
    label: "Competitor Analysis",
    description:
      "Explore who you’re competing against across priority commercial searches and what your content needs to do differently.",
  },
  {
    id: "backlinks",
    label: "Backlink Analysis",
    description:
      "Identify relevant websites linking to your competitors and opportunities to strengthen your own search authority.",
  },
  {
    id: "ai-visibility",
    label: "AI Search Visibility",
    description:
      "Understand how your brand appears across AI search platforms, which competitors are recommended and where visibility could be improved.",
  },
  {
    id: "roadmap",
    label: "90-Day Roadmap",
    description:
      "Turn the audit findings into a prioritised implementation plan, with clear deliverables, responsibilities and measures of success.",
  },
];

function renderSection(activeSection: string) {
  if (activeSection === "executive-summary") {
    return <ExecutiveSummary />;
  }

 if (activeSection === "technical-seo") {
  return <TechnicalAudit />;
}

if (activeSection === "keywords") {
  return <KeywordPriorities />;
}

if (activeSection === "content") {
  return <ContentPerformance />;
}

if (activeSection === "competitors") {
  return <ContentOpportunities />;
}

if (activeSection === "backlinks") {
  return <BacklinkAudit />;
}

if (activeSection === "ai-visibility") {
  return <AiVisibility />;
}

if (activeSection === "roadmap") {
  return <Roadmap />;
}

  const index = sections.findIndex(
    (section) => section.id === activeSection
  );

  const section = sections[index];

  if (!section) return null;

  return (
    <section
      id={section.id}
      className="tb-page-section tb-pad ga-pending-section"
    >
      <div className="tb-container">
        <header className="tb-section-intro">
          <div className="tb-eyebrow">
            <span>
              {String(index + 1).padStart(2, "0")}
            </span>

            {section.label.toUpperCase()}
          </div>

          <h2>{section.label}</h2>

          <p>This section is being prepared.</p>
        </header>
      </div>
    </section>
  );
}

export default function SeoAudit() {
  return (
    <>
      <Seo
        title="Sample B2B SaaS SEO Audit: AttributeIQ | GrowUp"
        description="Explore a sample B2B SaaS SEO audit covering commercial performance, technical SEO, keyword research, content opportunities, competitor analysis, backlinks, AI search visibility and a prioritised 90-day roadmap."
        path="/samples/seo-audit"
        type="website"
      />

      <AuditLayout
        company="AttributeIQ"
        title="Where organic search can contribute more to your pipeline."
        description="An assessment of commercial search performance, technical health and growth opportunities, with a prioritised plan for the next 90 days."
        sections={sections}
      >
        {(activeSection) => renderSection(activeSection)}
      </AuditLayout>
    </>
  );
}
