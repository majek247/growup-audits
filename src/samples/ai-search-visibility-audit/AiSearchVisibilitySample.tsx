import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import AiVisibility from "../seo-audit/AiVisibility";

import AiExecutiveSummary from "./AiExecutiveSummary";
import AiSearchRoadmap from "./AiSearchRoadmap";

const sections = [
  {
    id: "executive-summary",
    label: "Executive Summary",
    description:
      "Key findings and recommendations for improving AttributeIQ’s visibility across AI search.",
  },
  {
    id: "ai-visibility",
    label: "AI Search Visibility",
    description:
      "How AttributeIQ appears in AI-generated buyer recommendations.",
  },
  {
    id: "roadmap",
    label: "90-Day Roadmap",
    description:
      "What to prioritise over the next 90 days to strengthen AI search visibility.",
  },
];

export default function AiSearchVisibilitySample() {
  return (
    <>
      <Seo
        title="B2B SaaS GEO & AI Search Audit Example | GrowUp"
        description="Explore a real B2B SaaS AI search visibility audit covering brand mentions, competitive share of AI voice, cited sources and content recommendations."
        path="/samples/ai-search-visibility-audit"
        type="website"
      />

      <AuditLayout
        auditKind="ai"
        company="AttributeIQ"
        title="Executive Summary"
        description="A comprehensive assessment of AttributeIQ’s AI search visibility and where to focus over the next 90 days."
        sections={sections}
      >
        {(activeSection, navigateToSection) => {
          if (activeSection === "ai-visibility") {
            return <AiVisibility />;
          }

          if (activeSection === "roadmap") {
            return <AiSearchRoadmap onNavigate={navigateToSection} />;
          }

          return <AiExecutiveSummary onNavigate={navigateToSection} />;
        }}
      </AuditLayout>
    </>
  );
}
