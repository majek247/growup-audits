
import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import ExecutiveSummary from "./ExecutiveSummary";
 import TechnicalAudit from "./TechnicalAudit";
import KeywordPriorities from "./KeywordPriorities";
import ContentAudit from "./ContentAudit";
import CompetitorAnalysis from "./CompetitorAnalysis";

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
    label: "SEO Hygiene",
    description: "On-page and indexing issues to address, with recommended fixes.",
  },
  {
    id: "keywords",
    label: "Quick-Win Keywords",
    description: "Commercial searches worth targeting and where to focus first.",
  },

{
  id: "content-audit",
  label: "Content Audit",
  description: "Which existing pages to keep, improve, consolidate or remove.",
},

  {
    id: "competitors",
    label: "SERP Analysis",
   description: "What competing pages do well and how to make yours more competitive.",
  },
  {
    id: "backlinks",
    label: "Backlink Analysis",
    description: "Links gained, links lost and opportunities to build authority.",
  },
  {
    id: "ai-visibility",
    label: "AI Search Visibility",
    description: "How AttributeIQ appears in AI-generated buyer recommendations.",
  },
  {
    id: "roadmap",
    label: "90-Day Roadmap",
    description: "What to implement, in what order and who should own it.",
  },
];

function renderSection(
  activeSection: string,
  navigateToSection: (id: string) => void
) {
if (activeSection === "executive-summary") {
  return (
    <ExecutiveSummary
      onNavigate={navigateToSection}
    />
  );
}

 if (activeSection === "technical-seo") {
  return <TechnicalAudit />;
}

if (activeSection === "keywords") {
  return <KeywordPriorities />;
}

if (activeSection === "content-audit") {
  return <ContentAudit />;
}

if (activeSection === "competitors") {
  return <CompetitorAnalysis />;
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
        title="Executive Summary"
        description="A comprehensive assessment of AttributeIQ’s search performance and where to focus investment over the next 90 days."
        sections={sections}
      >
       {(activeSection, navigateToSection) =>
  renderSection(activeSection, navigateToSection)
}
      </AuditLayout>
    </>
  );
}
