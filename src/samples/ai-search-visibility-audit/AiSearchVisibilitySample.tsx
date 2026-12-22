import AuditLayout from "../../components/audit/AuditLayout";
import { Seo } from "../../components/Seo";
import AiVisibility from "../seo-audit/AiVisibility";

const sections = [
  {
    id: "ai-visibility",
    label: "AI Search Visibility",
    description:
      "How AttributeIQ appears in AI-generated buyer recommendations.",
  },
];

export default function AiSearchVisibilitySample() {
  return (
    <>
      <Seo
        title="Sample B2B SaaS AI Search Visibility Audit: AttributeIQ | GrowUp"
        description="Explore AttributeIQ's visibility across ChatGPT, Gemini, Perplexity and Google AI Mode, including competitive share of AI voice, buyer recommendations, cited sources and prioritised content opportunities."
        path="/samples/ai-search-visibility-audit"
        type="website"
      />

      <AuditLayout
        auditKind="ai"
        company="AttributeIQ"
        title="AI Search Visibility"
        description="How AttributeIQ appears in AI-generated buyer recommendations."
        sections={sections}
      >
        {() => <AiVisibility />}
      </AuditLayout>
    </>
  );
}
