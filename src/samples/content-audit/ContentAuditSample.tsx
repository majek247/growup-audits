import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import ContentAudit from "../seo-audit/ContentAudit";
import ContentRoadmap from "./ContentRoadmap";

const sections = [
  {
    id: "content-audit",
    label: "Content Audit",
    description: "A review of how your existing content performs and where improvements could help you attract more qualified buyers.",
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
        title="Content Audit"
        description="A review of how your existing content performs and where improvements could help you attract more qualified buyers."
        sections={sections}
      >
        {(activeSection, navigateToSection) => {
          if (activeSection === "content-audit") return <ContentAudit />;
          if (activeSection === "roadmap") return <ContentRoadmap onNavigate={navigateToSection} />;
          return <ContentAudit />;
        }}
      </AuditLayout>
    </>
  );
}
