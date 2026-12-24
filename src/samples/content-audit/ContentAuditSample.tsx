import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import ContentAudit from "../seo-audit/ContentAudit";
import ContentExecutiveSummary from "./ContentExecutiveSummary";
import ContentRoadmap from "./ContentRoadmap";

const sections = [
  {
    id: "executive-summary",
    label: "Executive Summary",
    description: "Key findings and recommendations for improving AttributeIQ's existing content.",
  },
  {
    id: "content-audit",
    label: "Content Audit",
    description: "Page-level assessments, content consolidation opportunities and commercial search performance.",
  },
  {
    id: "roadmap",
    label: "90-Day Roadmap",
    description: "What to prioritise over the next 90 days and how to measure progress.",
  },
];

export default function ContentAuditSample() {
  return (
    <>
      <Seo
        title="Sample B2B SaaS Content Audit: AttributeIQ | GrowUp"
        description="Explore a sample B2B SaaS content audit covering page-level assessments, commercial content performance, consolidation opportunities and recommended improvements."
        path="/samples/content-audit"
        type="website"
      />

      <AuditLayout
        auditKind="content"
        company="AttributeIQ"
        title="Executive Summary"
        description="An assessment of AttributeIQ’s existing content, how well it serves potential buyers and where to focus over the next 90 days."
        sections={sections}
      >
        {(activeSection, navigateToSection) => {
          if (activeSection === "content-audit") return <ContentAudit />;
          if (activeSection === "roadmap") return <ContentRoadmap onNavigate={navigateToSection} />;
          return <ContentExecutiveSummary onNavigate={navigateToSection} />;
        }}
      </AuditLayout>
    </>
  );
}
