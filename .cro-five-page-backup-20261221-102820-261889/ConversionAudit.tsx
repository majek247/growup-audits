import { useRef, useState } from "react";
import { allFindings, BASE, CAPTURE_DATE, pages, type Finding } from "./ConversionAuditData";
import "./ConversionAudit.css";

const ASSETS = import.meta.env.BASE_URL + "images/attributeiq-cro/";
const phases = [
  { id: 1, title: "Remove signup barriers", time: "Days 1–30", note: "Resolve entry, plan and data-readiness questions; establish reliable signup measurement." },
  { id: 2, title: "Improve trial motivation", time: "Days 31–60", note: "Connect existing product demonstrations and page messaging to practical first-use outcomes." },
  { id: 3, title: "Review and iterate", time: "Days 61–90", note: "Compare completed signups, activation and paid conversion against the baseline. Refine the changes based on evidence." },
] as const;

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
  const [mode, setMode] = useState<"review" | "plan">("review");
  const detail = useRef<HTMLDivElement>(null);
  const page = pages[pageIndex];
  const finding = page.findings[findingIndex];
  const highCount = allFindings.filter(row => row.finding.priority === "High").length;
  const choose = (p: number, f = 0, scroll = false) => {
    setPageIndex(p); setFindingIndex(f); setMode("review");
    if (scroll) requestAnimationFrame(() => detail.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };
  return (
    <section id="competition" className="tb-page-section gca-audit">
      <div className="tb-container gca-container">
        <div className="gca-summary">
          <p>AttributeIQ’s free trial is already easy to discover, but visitors need a clearer reason to start it and fewer unanswered questions before connecting their data. <strong>Prioritise the signup journey, pricing clarity and setup expectations</strong>, then improve the existing product demonstrations so buyers can see how to use AttributeIQ for their own marketing.</p>
        </div>

        <div className="gca-overview" aria-label="Audit scope">
          <div><strong>{pages.length}</strong><span>Commercial pages reviewed</span></div>
          <div><strong>{allFindings.length}</strong><span>Audit review items</span></div>
          <div><strong>{highCount}</strong><span>High-priority improvements</span></div>
          <div className="gca-outcome"><strong>Completed signups</strong><span>Primary conversion goal</span></div>
        </div>

        <div className="gca-tabs" role="group" aria-label="Conversion audit view">
          <button type="button" aria-pressed={mode === "review"} onClick={() => setMode("review")}>Page review</button>
          <button type="button" aria-pressed={mode === "plan"} onClick={() => setMode("plan")}>Implementation priorities</button>
        </div>

        {mode === "review" ? (
          <div className="gca-workspace">
            <aside className="gca-sidebar">
              <div className="gca-sidebar-title"><h3>Pages reviewed</h3><span>{pages.length} pages</span></div>
              <div className="gca-page-list" role="group" aria-label="Select a page">
                {pages.map((item, i) => (
                  <button type="button" key={item.path} aria-pressed={i === pageIndex} onClick={() => choose(i, 0, window.matchMedia("(max-width: 900px)").matches)}>
                    <span className="gca-page-number">{String(i+1).padStart(2,"0")}</span>
                    <span><strong>{item.name}</strong><small>{item.findings.length} {i === 0 ? "review items" : "recommendations"}</small></span>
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
                <div><span>Conversion objective</span><p>{page.objective}</p></div>
              </div>
              <div className="gca-finding-nav" role="group" aria-label={pageIndex === 0 ? "Select a homepage section" : "Select a recommendation"}>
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
                {finding.strengths ? (
                  <div className="gca-observation gca-section-assessment">
                    <div><h5>What works well</h5><ul>{finding.strengths.map(item => <li key={item}>{item}</li>)}</ul></div>
                    <div><h5>What needs improvement</h5><p>{finding.observation}</p><p className="gca-signup-impact"><strong>Why it matters:</strong> {finding.barrier}</p></div>
                  </div>
                ) : (
                  <div className="gca-observation">
                    <div><h5>What we found</h5><p>{finding.observation}</p></div>
                    <div><h5>Why it matters for signups</h5><p>{finding.barrier}</p></div>
                  </div>
                )}
                <div className="gca-recommendations">
                  <h5>Recommended changes</h5>
                  <ul>{finding.changes.map(change => <li key={change}>{change}</li>)}</ul>
                  {finding.example && <div className="gca-example"><span>Suggested copy</span><p>{finding.example}</p></div>}
                </div>
                {finding.experiments && <section className="gca-experiments">
                  <h5>Prioritised experiments</h5>
                  {finding.experiments.map((item,i) => <div className="gca-experiment" key={item.name}>
                    <span className="gca-experiment-number">{String(i+1).padStart(2,"0")}</span>
                    <div><h6>{item.name}</h6><p>{item.hypothesis}</p><small><strong>Measure:</strong> {item.metric}</small></div>
                  </div>)}
                </section>}
                <div className="gca-delivery">
                  <div><span>Recommended owner</span><strong>{finding.owner}</strong></div>
                  <div><span>Measure success</span><strong>{finding.metric}</strong></div>
                </div>
                <details className="gca-validation"><summary>How to validate this recommendation</summary><p>{finding.test}</p></details>
                <div className="gca-bottom">
                  <a href={BASE+page.path} target="_blank" rel="noreferrer">Review existing page ↗</a>
                  <div>
                    <button type="button" disabled={findingIndex===0 && pageIndex===0} onClick={() => findingIndex>0 ? setFindingIndex(findingIndex-1) : choose(pageIndex-1,pages[pageIndex-1].findings.length-1)}>← Previous</button>
                    <button type="button" disabled={findingIndex===page.findings.length-1 && pageIndex===pages.length-1} onClick={() => findingIndex<page.findings.length-1 ? setFindingIndex(findingIndex+1) : choose(pageIndex+1)}>Next →</button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        ) : (
          <div className="gca-plan" ref={detail}>
            <h3>90-day conversion priorities</h3>
            <div className="gca-funnel" aria-label="Proposed conversion measurement journey">
              {["Commercial page visit","Trial CTA click","Completed signup","Data connected"].map((label,i) => <div key={label}><small>{["Entry","Intent","Conversion","Activation"][i]}</small><strong>{label}</strong></div>)}
            </div>
            <p className="gca-plan-note">Establish a baseline for each step, segmented by landing page and acquisition source. These are measurement stages, not observed conversion counts.</p>
            {phases.map(phase => (
              <section className="gca-phase" key={phase.id}>
                <header><span>{phase.time}</span><h4>{phase.title}</h4><p>{phase.note}</p></header>
                {allFindings.filter(row=>row.finding.phase===phase.id).map(row=>(
                  <button type="button" className="gca-task" key={row.finding.id} onClick={()=>choose(row.pageIndex,row.findingIndex,true)}>
                    <span><small>{row.page.name}</small><strong>{row.finding.title}</strong></span>
                    <Priority value={row.finding.priority}/><span aria-hidden="true">↗</span>
                  </button>
                ))}
                {phase.id===3 && <ul className="gca-phase-review"><li>Compare completed organic signups and activation by landing page.</li><li>Review trial-to-paid conversion and product-fit feedback.</li><li>Use qualitative evidence and comparable cohorts when traffic is too low for a reliable A/B test.</li></ul>}
              </section>
            ))}
          </div>
        )}
        <p className="gca-footnote">Review conducted 20–21 December 2026. Findings are observed page elements and proposed changes, not measured conversion losses. Establish a baseline and validate product behaviour before implementation.</p>
      </div>
    </section>
  );
}
