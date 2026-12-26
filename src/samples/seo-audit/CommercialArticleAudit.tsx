import { useId, useRef, useState } from "react";
import type { PriorityReviewPage } from "./PriorityReviewData";
import { ARTICLE_ASSESSMENTS, type DetailedAssessment } from "./CommercialArticleAssessmentDetails";
import "./CommercialArticleAudit.css";

type Props = {
  page: PriorityReviewPage;
  previous: () => void;
  next: () => void;
  canPrevious: boolean;
  canNext: boolean;
};

const themeKeys = ["search", "icp", "positioning", "conversion", "internal", "external"];
function CategoryAssessment({ data, title, articleUrl }: { data: DetailedAssessment; title: string; articleUrl: string }) {
  const commercialOpportunity =
    data.layout === "commercial-opportunity";

  return <div className={
    "gca-da-assessment" +
    (commercialOpportunity ? " gca-da-opportunity" : "")
  }>
    <div className="gca-da-finding">
      <span className="gca-da-finding-icon" aria-hidden="true">i</span>
      <div><strong>Key finding</strong><p>{data.summary}</p></div>
    </div>

    {commercialOpportunity && data.metrics && (
      <div className="gca-da-search-metrics"
           aria-label="Search performance">
        {data.metrics.map(metric => (
          <div className="gca-da-search-metric"
               key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>
    )}

    <div className="gca-da-grid">
      <div className="gca-da-evidence">
        <div className="gca-da-subhead">
          <h5>{commercialOpportunity
            ? "Detailed content assessment"
            : "Criteria & evidence"}</h5>
          {!commercialOpportunity && (
            <a href={articleUrl}
               target="_blank"
               rel="noreferrer">View article ↗</a>
          )}
        </div>
        <table className="gca-da-table" aria-label={title + " assessment"}>
          <thead>
            <tr>
              <th scope="col">{commercialOpportunity && articleUrl.endsWith("/blog/best-content-attribution-software") && data.criteria[0]?.criterion === "Product preview" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/top-revenue-attribution-platforms") && data.criteria[0]?.criterion === "Cost of getting started" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/best-b2b-marketing-attribution-software") && data.criteria[0]?.criterion === "CTA placement" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/affordable-caliber-mind-alternatives") && data.criteria[0]?.criterion === "Financial commitment" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/top-ruler-analytics-alternatives") && data.criteria[0]?.criterion === "Trial accessibility" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/best-pipeline-attribution-software") && data.criteria[0]?.criterion === "Financial commitment" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/best-content-marketing-roi-tools") && data.criteria[0]?.criterion === "Cost of getting started" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/top-buyer-intent-tracking-tools") && data.criteria[0]?.criterion === "What is included in the £149 plan?" ? "Likely buyer question" : (commercialOpportunity && articleUrl.endsWith("/blog/top-buyer-intent-tracking-tools") && data.criteria[0]?.criterion === "Financial commitment" ? "Conversion consideration" : (commercialOpportunity && articleUrl.endsWith("/blog/top-buyer-intent-tracking-tools") && data.criteria[0]?.criterion === "Existing technology stack" ? "Buyer qualification factor" : (commercialOpportunity ? (articleUrl.endsWith("/blog/top-cometly-alternatives") && data.criteria[0]?.criterion === "How can I see the marketing interactions behind individual deals?" ? "Likely buyer question" : articleUrl.endsWith("/blog/top-cometly-alternatives") && data.criteria[0]?.criterion === "Financial commitment" ? "Conversion barrier" : "Review area") : "Criteria"))))))))))}</th>
              <th scope="col">Assessment</th>
              <th scope="col">{commercialOpportunity
                ? "Commercial implications" : "Evidence"}</th>
            </tr>
          </thead>
          <tbody>{data.criteria.map(row => <tr key={row.criterion}>
            <th scope="row">{row.criterion}</th>
            <td>
              {commercialOpportunity ? (
                <span className={
                  "gca-da-opportunity-status " +
                  (row.status === "Well covered"
                    ? "is-positive"
                    : row.status === "Missing"
                      ? "is-missing"
                      : "is-improvement")
                }>
                  {row.status}
                </span>
              ) : (
                <span className={
                  "gca-da-status gca-da-" +
                  row.status.toLowerCase()
                }>
                  <span aria-hidden="true">{
                    row.status === "Yes" ? "✓" :
                    row.status === "Partial" ? "◐" :
                    row.status === "No" ? "×" : "?"
                  }</span>
                  {row.status === "Check" ? "Verify" : row.status}
                </span>
              )}
            </td>
            
            <td>
              {!commercialOpportunity && row.location && (
                <span className="gca-da-location">
                  {row.location}
                </span>
              )}
              <p>{row.evidence}</p>
            </td>
          </tr>)}</tbody>
        </table>
        {data.reference && <a className="gca-da-reference" href={data.reference.url} target="_blank" rel="noreferrer">{data.reference.label} ↗</a>}
        {!commercialOpportunity && (
          <p className="gca-da-caption">
            Evidence is paraphrased from the public article or
            supplied search data. Verify indicates a claim
            requiring confirmation.
          </p>
        )}
      </div>

      <aside className="gca-da-recommendations" aria-label="Prioritised actions">
        

        <section className="gca-da-card gca-da-actions">
          <h5>Prioritised actions</h5>
          <ol>
            {data.actions.map((action, index) => <li key={action.title}>
              <span className="gca-da-action-num">{String(index + 1).padStart(2, "0")}</span>
              <div><div className="gca-da-action-header"><strong>{action.title}</strong><span className={"gca-da-priority gca-da-" + action.priority.toLowerCase()}>{action.priority}</span></div>
              <p>{action.instruction}</p></div>
            </li>)}
          </ol>
        </section>
      </aside>
    </div>

    
    
  </div>;
}

function ArticleAssessment({page, previous, next, canPrevious, canNext}: Props) {
  const [active, setActive] = useState<number | null>(null);
  const [wide, setWide] = useState(false);
  const prefix = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const assessments = ARTICLE_ASSESSMENTS[page.path];
  const articleUrl = "https://attribute-iq.com" + page.path;
  const choose = (index: number) => {
    setActive(index);
    requestAnimationFrame(() => {
      const button = buttons.current[index];
      button?.focus({preventScroll: true});
      button?.scrollIntoView({block: "nearest", behavior: "smooth"});
    });
  };
  return (
    <section className={"gca-commercial gca-da" + (wide ? " gca-da-wide" : "")} aria-label="Commercial content assessment">
      <header className="gca-da-heading">
        <div><h4>Commercial Content Assessment</h4><p>Page-level findings, evidence and recommended changes.</p></div>
        <div className="gca-da-tools">
          <span className="gca-da-source">Public article &amp; Search Console data</span>
          <button type="button" className="gca-da-width-toggle" aria-pressed={wide} onClick={() => setWide(v => !v)}>{wide ? "Show pages" : "Expand review"} <span aria-hidden="true">{wide ? "↙" : "↗"}</span></button>
        </div>
      </header>
      {page.findings.map((finding, index) => {
        const key = themeKeys[index];
        const data = assessments?.[key];
        const opened = active === index;
        const buttonId = prefix + "-trigger-" + index;
        const panelId = prefix + "-panel-" + index;
        return <article className={"gca-da-category" + (opened ? " is-open" : "")} key={finding.id}>
          <button type="button" ref={el => { buttons.current[index] = el; }} className="gca-da-trigger" id={buttonId} aria-expanded={opened} aria-controls={panelId} onClick={() => setActive(opened ? null : index)}>
            <span className="gca-da-number">{String(index + 1).padStart(2,"0")}</span>
            <span className="gca-da-category-title">{finding.title}</span>
            
            <span className={"gca-da-priority gca-da-" + (data?.priority ?? finding.priority).toLowerCase()}>{data?.priority ?? finding.priority} priority</span>
            <span className="gca-da-chevron" aria-hidden="true">⌄</span>
          </button>
          {opened && <div className="gca-da-panel" id={panelId} role="region" aria-labelledby={buttonId}>
            {data ? <CategoryAssessment data={data} title={finding.title} articleUrl={articleUrl}/> : <div className="gca-da-assessment"><p>{finding.observation}</p><ul>{finding.changes.map(change => <li key={change}>{change}</li>)}</ul><p>Detailed evidence has not yet been validated for this article.</p></div>}
            <div className="gca-da-category-nav">
              <button type="button" disabled={index === 0} onClick={() => choose(index - 1)}>← {index > 0 ? page.findings[index - 1].title : "Previous category"}</button>
              <button type="button" disabled={index === page.findings.length - 1} onClick={() => choose(index + 1)}>{index < page.findings.length - 1 ? page.findings[index + 1].title : "Next category"} →</button>
            </div>
          </div>}
        </article>;
      })}
      <footer className="gca-da-footer">
  
       
        <nav aria-label="Review pages">
          <button type="button" disabled={!canPrevious} onClick={previous}>← Previous page</button>
          <button type="button" disabled={!canNext} onClick={next}>Next page →</button>
        </nav>
      </footer>
    </section>
  );
}

export default function CommercialArticleAudit(props: Props) {
  return <ArticleAssessment key={props.page.path} {...props}/>;
}
