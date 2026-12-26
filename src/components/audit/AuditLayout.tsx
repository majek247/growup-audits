
import { useState, type ReactNode } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import "../../samples/thanksben/ThanksBen.css";
import "./AuditLayout.css";
import contentAuditCover from "../../samples/seo-audit/content-audit-cover.webp";

type AuditSection = {
  id: string;
  label: string;
  description?: string;
};

type AuditLayoutProps = {
  auditKind?: "seo" | "content" | "ai";
  company: string;
  title: string;
  description: string;
  sections: AuditSection[];
  children: (
  activeSection: string,
  navigateToSection: (id: string) => void
) => ReactNode;
};

export default function AuditLayout({
  auditKind = "seo",
  company,
  title,
  description,
  sections,
  children,
}: AuditLayoutProps) {

  const auditLabel =
    auditKind === "ai"
      ? "AI Search Visibility Audit"
      : auditKind === "content"
        ? "Comprehensive content audit"
        : "Comprehensive SEO audit";

  const auditEyebrow = auditLabel.toUpperCase();

  const auditShortLabel =
    auditKind === "ai"
      ? "AI search visibility audit"
      : auditKind === "content"
        ? "content audit"
        : "SEO audit";




 const [active, setActive] = useState(
  sections[0]?.id ?? ""
);

const [menu, setMenu] = useState(false);

const activeIndex = sections.findIndex(
  (section) => section.id === active
);

const activeDetails = sections[activeIndex];

function go(id: string) {
  if (auditKind === "seo" && id === "content-audit") {
    window.location.assign("/samples/content-audit");
    return;
  }

  setActive(id);
  setMenu(false);

  window.scrollTo({
    top: 0,
    behavior: "instant",
  });
}

  return (
    <div className="tb-root ga-audit">
      <a className="tb-skip" href="#audit-main">
        Skip to audit
      </a>

      <aside
        id="audit-sidebar"
        className={`tb-sidebar ${menu ? "tb-sidebar-open" : ""}`}
      >
        <div className="tb-brand">
          <a href="/" aria-label="GrowUp homepage">
            <img
              src="/images/growupblacklogotransparent.png"
              alt="GrowUp"
              className="tb-sidebar-logo"
            />
          </a>
        </div>

        <div className="tb-side-label">
          SAMPLE AUDIT
        </div>

        <div className="tb-side-client">
          <span className="tb-side-client-name">
            {company}
          </span>

          <small>{auditLabel}</small>
        </div>

        <div className="tb-side-label tb-side-label-nav">
          THE AUDIT
        </div>

        <nav aria-label="Audit sections">
          {sections.map((section, i) => (
            <button
              key={section.id}
              type="button"
              onClick={() => go(section.id)}
              className={active === section.id ? "is-active" : ""}
              aria-current={active === section.id ? "location" : undefined}
            >
              <span>
                {String(i + 1).padStart(2, "0")}
              </span>

              {section.label}
            </button>
          ))}
        </nav>

        <div className="tb-side-bottom">
          <div className="tb-side-line" />

          <span>PREPARED BY GROWUP</span>

          <p>
            SEO focused on qualified demand,
            pipeline and revenue.
          </p>

          <a href="https://www.seo-growup.com/get-in-touch">
            Discuss this audit
            <ArrowRight size={15} />
          </a>
        </div>
      </aside>

      <div className="tb-shell">
        <div className="ga-mobile-nav">
          <strong>{company} · {auditShortLabel}</strong>

          <button
            type="button"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="audit-sidebar"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

     <main id="audit-main" tabIndex={-1}>
  {active === sections[0].id && (auditKind !== "ai" || active === "executive-summary") && (
    <section
      id="overview"
      className="tb-editorial-hero tb-page-section"
    >

            <div className="tb-container">
              <div className="tb-editorial-brandline">
                <span>GrowUp</span>
                <span aria-hidden="true">/</span>
                <span>Audit for {company}</span>
              </div>

              <div className="tb-editorial-grid">
                <div className="tb-editorial-copy">
                  <p className="tb-editorial-eyebrow">
                    {auditEyebrow}
                  </p>

                  <h1 className="tb-editorial-title">
                    {title}
                  </h1>

                  <p className="tb-editorial-description">
                    {description}
                  </p>

                  <div className="tb-editorial-actions">
                    <button
                      type="button"
                      className="tb-editorial-primary"
onClick={() => {
  if (auditKind === "content" && active === "content-audit") {
    document
      .getElementById("content-audit-start")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    return;
  }

  if (auditKind === "ai") {
    go("ai-visibility");
    return;
  }

  if (auditKind === "content" && active === "executive-summary" &&
      sections.some(section => section.id === "content-audit")) {
    go("content-audit");
    return;
  }

  document
    .getElementById(sections[0]?.id ?? "overview")
    ?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
}}
                    >
                      Explore the audit
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </div>

                
{company === "AttributeIQ" ? (
  <div className="ga-cover-wrap">
    <img
      src={
        auditKind === "content"
          ? contentAuditCover
          : auditKind === "ai"
            ? "/images/ai-search-audit-cover.png"
            : "/images/aiqauditlogo.png"
      }
      alt={
        auditKind === "content"
          ? "GrowUp Content Audit prepared for AttributeIQ"
          : auditKind === "ai"
            ? "GrowUp AI search audit prepared for AttributeIQ"
            : "GrowUp SEO audit prepared for AttributeIQ"
      }
      style={{
        width: "100%",
        maxWidth: "340px",
        height: "auto",
        display: "block",
        margin: "0 auto"
      }}
    />
  </div>
) : (
  <div className="ga-cover-wrap">
                  <div className="ga-report-cover">
                    <img
                      src="/images/growupblacklogotransparent.png"
                      alt="GrowUp"
                    />

                    <div className="ga-cover-line" />

                    <span>{auditEyebrow}</span>

                    <h2>
                      {auditKind === "content"
                        ? "Your content audit."
                        : "Your next 90 days."}
                    </h2>

                    <small>PREPARED FOR</small>

                    <strong>{company}</strong>

                    <div className="ga-cover-bottom">
                      <small>Illustrative sample report</small>
                      <small>seo-growup.com</small>
                    </div>
                  </div>
                </div>
                )}
              </div>
            </div>
          </section>
)}

{(activeIndex > 0 || (auditKind === "ai" && active !== "executive-summary")) && activeDetails && (
  <section className={"ga-compact-hero" + (auditKind === "content" && active === "content-audit" ? " ga-content-cover-hero" : "")}>
    <div className="tb-container">
      <div className="ga-compact-brandline">
        <strong>GrowUp</strong>
        <span aria-hidden="true">/</span>
        <span>Audit for {company}</span>
      </div>

      <div className="ga-compact-eyebrow">
        {String(activeIndex + 1).padStart(2, "0")}
        <span aria-hidden="true"> / </span>
        {auditEyebrow}
      </div>

      <h1>{activeDetails.label}</h1>

     {activeDetails.description && (
       <p>{activeDetails.description}</p>
     )}

     {auditKind === "content" && active === "content-audit" && (
       <div className="ga-content-hero-cover">
         <img
           src={contentAuditCover}
           alt="GrowUp Content Audit prepared for AttributeIQ"
           width={1248}
           height={1248}
         />
       </div>
     )}

      
    </div>
  </section>
)}

{auditKind === "content" && active === "content-audit" && (
  <div id="content-audit-start" aria-hidden="true" />
)}

{children(active, go)}

          <footer className="tb-footer">
            <div className="tb-container">
              <div>
                <img
                  src="/images/growupblacklogotransparent.png"
                  alt="GrowUp"
                  className="tb-footer-logo"
                />

                <p>
                  SEO focused on qualified demand,
                  pipeline and revenue.
                </p>
              </div>

              <a href="https://www.seo-growup.com/get-in-touch">
                Discuss your {auditShortLabel}
                <ArrowRight size={17} />
              </a>

              <small>
                © {new Date().getFullYear()} GrowUp
              </small>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
