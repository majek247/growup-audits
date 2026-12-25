import ContextQA from "./clients/contextqa/ContextQA";

import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SeoAudit from "./samples/seo-audit/SeoAudit";
import ContentAuditSample from "./samples/content-audit/ContentAuditSample";
import AiSearchVisibilitySample from "./samples/ai-search-visibility-audit/AiSearchVisibilitySample";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { Seo } from "./components/Seo";
import Home from "./pages/Home";
import ThanksBen from "./samples/thanksben/ThanksBen";
import AuditPlaceholder from "./pages/AuditPlaceholder";

const auditTypes = [
  {
    slug: "seo-audit",
    title: "SEO Audit",
  },
  {
    slug: "content-audit",
    title: "Content Audit",
  },
  {
    slug: "ai-search-visibility-audit",
    title: "AI Search Visibility Audit",
  },
  {
    slug: "technical-seo-audit",
    title: "Technical SEO Audit",
  },
  {
    slug: "conversion-audit",
    title: "Conversion Audit",
  },
];

function ScrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  const isSamplePage =
    pathname === "/samples" ||
    pathname.startsWith("/samples/");

  const isClientPage =
    pathname === "/clients" ||
    pathname.startsWith("/clients/");

  const isWorkspace = isSamplePage || isClientPage;

  return (
    <>
      <ScrollTop />

      {!isWorkspace && pathname !== "/" && <Nav />}

      <Routes>
        <Route path="/clients/contextqa" element={<ContextQA />} />
        {/* EXISTING HOMEPAGE */}
        <Route
          path="/"
          element={
            <>
              <Seo
                title="B2B SaaS SEO Audit Examples & Sample Reports | GrowUp"
                description="Explore real B2B SaaS SEO audit examples, AI search visibility audits and content audit reports, with supporting research and 90-day roadmaps."
                path="/"
                type="website"
              />
              <Home />
            </>
          }
        />

        {/* SAMPLE AUDIT LIBRARY */}
        <Route
          path="/samples"
          element={
            <AuditPlaceholder
              title="GrowUp Audit Library"
              description="Explore our sample SEO, content, AI search visibility, technical SEO and conversion audits."
            />
          }
        />

        {/* EXISTING BEN DESIGN REFERENCE */}
        <Route
          path="/samples/thanksben"
          element={
            <>
              <Seo
                title="ThanksBen SEO Strategy & 90-Day Roadmap | GrowUp"
                description="Explore a tailored B2B SaaS SEO strategy for ThanksBen, covering commercial search opportunities, competitor research, AI visibility and 90-day priorities."
                path="/samples/thanksben"
                type="website"
              />
              <ThanksBen />
            </>
          }
        />

   {/* PUBLIC SAMPLE AUDITS */}
{auditTypes.map((audit) => (
  <Route
    key={`sample-${audit.slug}`}
    path={`/samples/${audit.slug}`}
    element={
      audit.slug === "seo-audit" ? (
        <SeoAudit />
      ) : audit.slug === "content-audit" ? (
        <ContentAuditSample />
      ) : audit.slug === "ai-search-visibility-audit" ? (
        <AiSearchVisibilitySample />
      ) : (
        <AuditPlaceholder
          title={`Sample ${audit.title}`}
        />
      )
    }
  />
))}

        {/* CLIENT ACCESS PLACEHOLDER */}
        <Route
          path="/clients"
          element={
            <AuditPlaceholder
              title="Client Access"
              description="Client authentication is not yet configured."
            />
          }
        />

        {/* CLIENT WORKSPACE */}
        <Route
          path="/clients/:companyName"
          element={
            <AuditPlaceholder
              title="Client Workspace"
              description="Client authentication is not yet configured."
            />
          }
        />

        {/* CLIENT AUDIT ROUTES */}
        {auditTypes.map((audit) => (
          <Route
            key={`client-${audit.slug}`}
            path={`/clients/:companyName/${audit.slug}`}
            element={
              <AuditPlaceholder
                title={audit.title}
                description="Private report access will be available once authentication is configured."
              />
            }
          />
        ))}

        {/* 404 */}
        <Route
          path="*"
          element={
            <AuditPlaceholder
              title="Page Not Found"
              description="The requested page does not exist."
            />
          }
        />
      </Routes>

      {!isWorkspace && pathname !== "/" && <Footer />}
    </>
  );
}
