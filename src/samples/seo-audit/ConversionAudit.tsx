import { useRef, useState } from "react";
import { BASE, CAPTURE_DATE, pages, type Finding } from "./ConversionAuditData";
import "./ConversionAudit.css";

const ASSETS = import.meta.env.BASE_URL + "images/attributeiq-cro/";


function Priority({ value }: { value: Finding["priority"] }) {
  return <span className={"gca-priority gca-priority-" + value.toLowerCase()}>{value}</span>;
}
function Evidence({ finding }: { finding: Finding }) {
  const { evidence } = finding;
  const [alternate, setAlternate] = useState(false);
  const image = alternate && evidence.extra ? evidence.extra : evidence.image;
  const src = ASSETS + image + ".jpg";
  return (
    <figure className="gca-evidence">
      <div className="gca-evidence-head">
        <div><span>Screenshot evidence</span><strong>{alternate ? "Public onboarding · five-step setup" : evidence.label}</strong></div>
        <a href={src} target="_blank" rel="noreferrer">Open full size ↗</a>
      </div>
      <a href={src} target="_blank" rel="noreferrer" className="gca-screenshot" aria-label="Open original screenshot in new tab">
        <img src={src} alt={alternate ? "AttributeIQ onboarding screen with Google connection as step one of five" : evidence.alt} width={1348} height={926} decoding="async" />
        {!alternate && evidence.point && <span aria-hidden="true" className="gca-pin" style={{ left: evidence.point[0]+"%", top: evidence.point[1]+"%" }}>!</span>}
      </a>
      <figcaption>
        <span>Actual website capture · {alternate ? CAPTURE_DATE : (evidence.date ?? CAPTURE_DATE)}</span>
        {evidence.extra && <button type="button" onClick={() => setAlternate(!alternate)}>{alternate ? "Show first screenshot" : "Compare onboarding screen"} →</button>}
      </figcaption>
    </figure>
  );
}

export default function ConversionAudit() {
  const [pageIndex, setPageIndex] = useState(0);
  const [findingIndex, setFindingIndex] = useState(0);

  const detail = useRef<HTMLDivElement>(null);
  const page = pages[pageIndex];
  const finding = page.findings[findingIndex];
  const choose = (p: number, f = 0, scroll = false) => {
    setPageIndex(p); setFindingIndex(f); 
    if (scroll) requestAnimationFrame(() => detail.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };
  return (
    <section id="competition" className="tb-page-section gca-audit">
      <div className="tb-container gca-container">
       
   <div className="gca-summary">
  <p>
    As we work towards bringing more potential customers to AttributeIQ’s
    website, we also need to consider what happens once they arrive.
    We’ve reviewed the <strong>homepage, four core product pages and pricing page</strong> to
    see how well they explain the product, demonstrate its value and
    address the questions buyers are likely to have before deciding
    whether to start a free trial.
  </p>
</div>

        

        
          <div className="gca-workspace">
            <aside className="gca-sidebar">
              <div className="gca-sidebar-title"><h3>Pages Reviewed</h3><span>{pages.length} pages</span></div>
              <div className="gca-page-list" role="group" aria-label="Select a page">
                {pages.map((item, i) => (
                  <button type="button" key={item.path} aria-pressed={i === pageIndex} onClick={() => choose(i, 0, window.matchMedia("(max-width: 900px)").matches)}>
                    <span className="gca-page-number">{String(i+1).padStart(2,"0")}</span>
                    <span><strong>{item.name}</strong><small>{item.findings.length} review items</small></span>
                    <span className="gca-chevron" aria-hidden="true">›</span>
                  </button>
                ))}
              </div>
              <div className="gca-sidebar-foot">
                <strong>Review scope</strong>
                <p>Desktop page observations and the public signup entry. No account was created; conversion impact requires first-party analytics.</p>
              </div>
            </aside>
            <div className="gca-detail" ref={detail}>
              <header className="gca-page-header">
                <div><h3>{page.name}</h3><a href={BASE + page.path} target="_blank" rel="noreferrer">{page.path} ↗</a></div>
                <span>{pageIndex+1} / {pages.length}</span>
              </header>
              <div className="gca-intent">
                <div><span>Buyer intent</span><p>{page.intent}</p></div>
                
              </div>
              <div className="gca-finding-nav" role="group" aria-label="Select a page section">
                {page.findings.map((item,i) => (
                  <button type="button" key={item.id} aria-pressed={i === findingIndex} onClick={() => setFindingIndex(i)}>
                    <span className="gca-finding-num">{String(i+1).padStart(2,"0")}</span>
                    <span className="gca-finding-title">{item.title}</span><Priority value={item.priority}/>
                  </button>
                ))}
              </div>
              <article className="gca-finding" key={finding.id}>
                <div className="gca-finding-header"><h4>{finding.title}</h4><Priority value={finding.priority}/></div>
                <Evidence key={finding.id} finding={finding}/>
                
{finding.id === "home-overall" ? (
  <section className="gca-overall-review">

    <p className="gca-overall-intro">
      {finding.observation}
    </p>

    <div className="gca-journey-grid">
      {finding.journey?.map((stage, index) => (
        <div className="gca-journey-stage" key={stage.name}>
          <span className="gca-journey-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h5>{stage.name}</h5>
          <p>{stage.description}</p>
        </div>
      ))}
    </div>

    <div className="gca-experiment-table-wrap">
      <table className="gca-experiment-table">
        <thead>
          <tr>
            <th>Conversion stage</th>
            <th>Recommended experiment</th>
            <th>Measure success</th>
          </tr>
        </thead>
        <tbody>
          {finding.experiments?.map((experiment) => (
            <tr key={experiment.name}>
              <td>{experiment.name}</td>
              <td>{experiment.hypothesis}</td>
              <td>{experiment.metric}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {finding.additionalRecommendation && (
      <div className="gca-additional-recommendation">
        <h5>Additional recommendation</h5>
        <p>{finding.additionalRecommendation}</p>
      </div>
    )}

  </section>
) : (
  <>
<div className="gca-observation gca-assessment-wide">
                  <h5>What needs improvement</h5>
                  <p>{finding.observation}</p>
                </div>
                <div className="gca-recommendations">
                  <h5>Recommended changes</h5>
                  <ul>{finding.changes.map(change => <li key={change}>{change}</li>)}</ul>
                  {finding.example && (
  <div className="gca-example">
    <span>
      {["home-faq", "mta-section-7"].includes(finding.id) ? "Suggested questions" : "Suggested copy"}
    </span>

    {["home-faq", "mta-section-7"].includes(finding.id) ? (
      <ul className="gca-suggested-questions">
        {finding.example.split(/\n+/).filter(Boolean).map(question => (
          <li key={question}>{question}</li>
        ))}
      </ul>
    ) : finding.example.split(/\n+/).filter(Boolean).map((line, index, lines) => (
      <p
        key={index}
        className={
          /^(CTA|Primary CTA|Secondary CTA):/.test(line)
            ? "gca-copy-cta"
            : line.startsWith("14 days free")
              ? "gca-copy-reassurance"
              : index === 0 && lines.length > 1
                ? "gca-copy-headline"
                : "gca-copy-body"
        }
      >
        {line}
      </p>
    ))}
  </div>
)}
                </div>
                {finding.experiments && <section className="gca-experiments">
                  <h5>Prioritised experiments</h5>
                  {finding.experiments.map((item,i) => <div className="gca-experiment" key={item.name}>
                    <span className="gca-experiment-number">{String(i+1).padStart(2,"0")}</span>
                    <div><h6>{item.name}</h6><p>{item.hypothesis}</p><small><strong>Measure:</strong> {item.metric}</small></div>
                  </div>)}
                </section>}
                
  </>
)}
<div className="gca-bottom">
                  
                  <div>
                    <button type="button" disabled={findingIndex===0 && pageIndex===0} onClick={() => findingIndex>0 ? setFindingIndex(findingIndex-1) : choose(pageIndex-1,pages[pageIndex-1].findings.length-1)}>← Previous</button>
                    <button type="button" disabled={findingIndex===page.findings.length-1 && pageIndex===pages.length-1} onClick={() => findingIndex<page.findings.length-1 ? setFindingIndex(findingIndex+1) : choose(pageIndex+1)}>Next →</button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        
        <p className="gca-footnote">Recommendations are based on website observations. Conversion impact requires validation against actual signup data.</p>
      </div>
    </section>
  );
}
