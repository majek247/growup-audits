import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import ContentAudit from "../seo-audit/ContentAudit";

const sections = [
  {
    id: "content-audit",
    label: "Content Audit",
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
        description="An assessment of AttributeIQ’s existing content, where it falls short and what to improve to attract more qualified visitors and signups."
        sections={sections}
      >
        {() => <ContentAudit />}
      </AuditLayout>
    </>
  );
}
