import type { PriorityReviewPage } from "./PriorityReviewData";
import "./CommercialArticleAudit.css";

type Props = {
  page: PriorityReviewPage;
  previous: () => void;
  next: () => void;
  canPrevious: boolean;
  canNext: boolean;
};

export default function CommercialArticleAudit({page, previous, next, canPrevious, canNext}: Props) {
  return (
    <section className="gca-commercial" aria-label="Commercial content assessment">
      <header className="gca-commercial-heading">
        <div>
          <h4>Commercial Content Assessment</h4>
          <p>Six areas to improve search visibility and buyer engagement.</p>
        </div>
        <span className="gca-commercial-source">Public article reviewed · Search Console data</span>
      </header>
      <div className="gca-commercial-table-wrap">
        <table className="gca-commercial-table">
          <thead><tr><th scope="col">Review area</th><th scope="col">Key finding</th><th scope="col">Recommended change</th></tr></thead>
          <tbody>
            {page.findings.map(finding => (
              <tr key={finding.id}>
                <th scope="row">
                  <span className="gca-commercial-theme">{finding.title}</span>
                  <span className={"gca-commercial-priority gca-commercial-" + finding.priority.toLowerCase()}>{finding.priority} priority</span>
                </th>
                <td><span className="gca-commercial-mobile-label">Key finding</span><p>{finding.observation}</p></td>
                <td>
                  <span className="gca-commercial-mobile-label">Recommended change</span>
                  {finding.changes.length === 1 ? <p>{finding.changes[0]}</p> : <ul>{finding.changes.map(change => <li key={change}>{change}</li>)}</ul>}
                  {(finding.example || finding.metric) && <details className="gca-commercial-details">
                    <summary>{finding.example ? (finding.id.endsWith("-search") ? "Suggested title & measurement" : "Suggested copy & measurement") : "How to measure"}</summary>
                    {finding.example && <p className="gca-commercial-example">{finding.example}</p>}
                    {finding.metric && <p className="gca-commercial-measure"><strong>Measure:</strong> {finding.metric}</p>}
                  </details>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="gca-commercial-footer">
        <p>Public article text and supplied search data reviewed. Vendor claims, live interactions and conversion data have not been independently verified.</p>
        <nav aria-label="Review pages">
          <button type="button" disabled={!canPrevious} onClick={previous}>← Previous page</button>
          <button type="button" disabled={!canNext} onClick={next}>Next page →</button>
        </nav>
      </footer>
    </section>
  );
}
