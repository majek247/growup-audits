import { useRef, useState, type KeyboardEvent } from "react";
import { ExternalLink, Globe, Search } from "lucide-react";
import { PRIORITIES, AUDIT_PERIOD } from "./KeywordAuditData";
import { COVERAGE } from "./CompetitorCoverageData";
import { PAGES } from "./ContentAuditData";
import "./ContentOpportunities.css";
import "./CompetitorAnalysis.css";

type View = "landscape" | "direction";
const rows = [...PRIORITIES].sort((a,b) => a.rank - b.rank);
const fmt = (n: number) => n.toLocaleString("en-GB");

function ResultFavicon({ url }: { url: string }) {
  const { hostname, origin } = new URL(url);
  const [attempt, setAttempt] = useState(0);
  const sources = [
    `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`,
    `${origin}/favicon.ico`,
  ];

  return (
    <span className="co-serp-fav ca-favicon" aria-hidden="true">
      {attempt < sources.length ? (
        <img src={sources[attempt]} alt="" width={20} height={20}
          loading="lazy" decoding="async" referrerPolicy="no-referrer"
          onError={() => setAttempt((previous) => previous + 1)} />
      ) : <Globe size={16} />}
    </span>
  );
}

export default function CompetitorAnalysis() {
  const [index,setIndex] = useState(0);
  const [view,setView] = useState<View>("landscape");
  const listRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const selected = rows[index] ?? rows[0];
  const [query] = selected.metrics;
  const coverage = COVERAGE[query];

  const targetUrl = new URL(
    selected.target,
    "https://attribute-iq.com"
  );

  const targetPath = targetUrl.pathname;

  const pageData = PAGES.find(p => {
    const url = new URL(p.url);

    return (
      url.origin === targetUrl.origin &&
      url.pathname.replace(/\/$/, "") ===
        targetPath.replace(/\/$/, "") &&
      url.search === targetUrl.search &&
      url.hash === targetUrl.hash
    );
  });

  const isCometly =
    query.toLowerCase().trim() === "cometly alternatives";

  const recommendedChanges = isCometly
    ? [
        "Rewrite the title around B2B buyers evaluating Cometly alternatives.",
        "Keep the comparison table prominent and easy to scan.",
        "Strengthen pricing, feature and CRM integration comparisons using verified product information.",
        "Demonstrate AttributeIQ’s content-to-revenue attribution capabilities using product screenshots.",
        "Place a relevant free trial CTA after explaining who AttributeIQ is best suited to."
      ]
    : Array.from(
        new Set(
          [
            selected.recommendation,
            coverage?.angle,
            pageData?.recommendation
          ].filter(
            (value): value is string => Boolean(value)
          )
        )
      );

  
  const googleUrl = "https://www.google.com/search?q=" + encodeURIComponent(query);

  function pick(next: number, scroll = false) {
    if (next < 0 || next >= rows.length) return;
    setIndex(next);
    setView("landscape");
    if (scroll) requestAnimationFrame(() => detailRef.current?.scrollIntoView({ block:"start", behavior:"smooth" }));
  }
  function handleListKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const next = index + (e.key === "ArrowDown" ? 1 : -1);
    if (next < 0 || next >= rows.length) return;
    e.preventDefault();
    pick(next);
    requestAnimationFrame(() => listRef.current?.querySelector<HTMLButtonElement>(`[data-index="${next}"]`)?.focus());
  }
  return (
    <section id="competition" className="tb-page-section tb-pad co-section ca-audit">
      <div className="tb-container ca-container">
        <div className="ca-summary">
          <p>
            Review the competitive landscape for the <strong>{rows.length} priority searches</strong> identified in Quick-Win Keywords.
            Review the recommended content direction and available competitor research for each keyword. Newly selected keywords require fresh competitor research.
          </p>
          <small>Search Console: {AUDIT_PERIOD} · Public page research: 18 Dec 2026 · No competitor ranking positions have been verified.</small>
        </div>
        <div className="ca-separator" />

        <div className="co-workspace">
          <aside className="co-list-card">
            <div className="co-list-head">
              <h3>Priority searches</h3>
              <span>{rows.length} searches</span>
            </div>
            <div className="co-list ca-list" ref={listRef} role="group" aria-label="Priority searches; use arrow keys to navigate" onKeyDown={handleListKey}>
              {rows.map((row,i) => (
                <button key={row.metrics[0]} data-index={i} type="button" className={`co-item${index===i?" active":""}`} aria-pressed={index===i} onClick={() => pick(i,window.matchMedia("(max-width: 900px)").matches)}>
                  <span className="co-item-n">{String(row.rank).padStart(2,"0")}</span>
                  <span className="co-item-main"><strong>{row.metrics[0]}</strong></span>
                  <span className="co-item-score serp-list-impressions">
                    <b>{fmt(row.metrics[2])}</b>
                    <small>query impr.</small>
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div className="co-detail" ref={detailRef}>
            <div className="co-detail-top">
              <span className="co-detail-meta">{String(selected.rank).padStart(2,"0")} OF {rows.length} <span>/</span> {selected.focus}</span>
            </div>
            <h3 className="co-query-title">{query}</h3>
            
            <a
              className="serp-target-url"
              href={selected.target}
              target="_blank"
              rel="noreferrer"
            >
              {targetPath}
              <ExternalLink size={14} />
            </a>

            <div className="serp-page-metrics">

              <div>
                <span>Impressions</span>
                <strong>
                  {pageData
                    ? fmt(pageData.impressions)
                    : "—"}
                </strong>
              </div>

              <div>
                <span>Clicks</span>
                <strong>
                  {pageData
                    ? fmt(pageData.clicks)
                    : "—"}
                </strong>
              </div>

              <div>
                <span>Avg. position</span>
                <strong>
                  {pageData?.position == null
                    ? "—"
                    : pageData.position.toFixed(2)}
                </strong>
              </div>

            </div>

            <p className="serp-metrics-caption">
              {pageData
                ? "Page performance · Last 6 months"
                : "No matching page data in the supplied Search Console export"}
            </p>

            <nav className="co-section-nav" aria-label="Competitor analysis views">
              <button type="button" aria-pressed={view==="landscape"} className={view==="landscape"?"active":""} onClick={()=>setView("landscape")}>Search Landscape</button>
              <button type="button" aria-pressed={view==="direction"} className={view==="direction"?"active":""} onClick={()=>setView("direction")}>Content Direction</button>
            </nav>
            {view==="landscape" ? (
              <div className="co-panel">
                <div className="co-serp">
                  <div className="co-serp-bar ca-searchbar">
                    <a className="ca-google-link" href={googleUrl} target="_blank" rel="noreferrer" aria-label="Open live Google search">
                      <img className="co-google-logo" src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" width={92} height={30} decoding="async" />
                    </a>
                    <a className="co-serp-search ca-search-link" href={googleUrl} target="_blank" rel="noreferrer" aria-label={`Search Google for ${query}`}>
                      <span>{query}</span><Search size={18} aria-hidden="true" />
                    </a>
                  </div>
                  <p className="ca-evidence-note">Relevant pages found during public web research. Listed in research order, not Google rank. Competitor positions and traffic are not verified.</p>
                  <ol className="co-serp-list ca-source-list">
                    {(coverage?.sources ?? []).map((source) => (
                      <li className="co-serp-item" key={source.url}>
                        <div className="co-serp-body">
                          <div className="co-serp-site">
                            <ResultFavicon key={source.url} url={source.url} />
                            <span className="co-serp-site-text"><strong>{source.name}</strong><small title={source.url}>{source.url.replace(/^https?:\/\//, "").replace(/\/$/, "").split("/").join(" › ")}</small></span>
                            <span className="co-serp-type">{source.type}</span>
                          </div>
                          <h4 className="co-serp-title"><a href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={13} aria-hidden="true" /></a></h4>
                          <p className="co-serp-description">{source.observation}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  {!coverage && <p className="ca-evidence-note">No public page coverage has been added for this new priority yet.</p>}
                </div>
              </div>
            ) : (
              <div className="co-panel">
                
                <div className="serp-content-direction">

                  <div className="serp-competitor-insight">

                    <h4>What competing pages do well</h4>

                    {isCometly ? (
                      <p>
                        G2 provides a review-led directory
                        of alternatives, while Admira and
                        Upstack Data use vendor comparison
                        guides. AttributeIQ can differentiate
                        its content by focusing on B2B buying
                        requirements, CRM-connected pipeline
                        and content-to-revenue attribution.
                      </p>
                    ) : coverage?.sources.length ? (
                      <div className="serp-competitor-findings">
                        {coverage.sources.map(source => (
                          <p key={source.url}>
                            <strong>{source.name}:</strong>{" "}
                            {source.observation}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p>
                        Competitor research for this keyword
                        is pending. The recommendations below
                        are based on the existing keyword
                        and content assessment.
                      </p>
                    )}

                  </div>

                  <div className="serp-recommendations">

                    <h4>Recommended changes</h4>

                    <ul>
                      {recommendedChanges.map(change => (
                        <li key={change}>{change}</li>
                      ))}
                    </ul>

                  </div>

                  <div className="serp-delivery">

                    <div>
                      <span>Recommended owner</span>
                      <strong>
                        SEO &amp; product marketing
                      </strong>
                    </div>

                    <div>
                      <span>Measure success</span>
                      <strong>
                        Organic CTR &amp; signups
                      </strong>
                    </div>

                  </div>

                  <div className="serp-direction-footer">

                    <a
                      className="serp-review-button"
                      href={selected.target}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Review existing page
                      <ExternalLink size={15} />
                    </a>

                  </div>

                </div>
                
              </div>
            )}
          </div>
        </div>
        <footer className="co-footer"><div className="co-pager">
          <button type="button" disabled={index===0} onClick={()=>pick(index-1,true)}><span aria-hidden="true">←</span> Previous</button>
          <span aria-live="polite">{index+1} / {rows.length}</span>
          <button type="button" disabled={index===rows.length-1} onClick={()=>pick(index+1,true)}>Next <span aria-hidden="true">→</span></button>
        </div></footer>
      </div>
    </section>
  );
}
