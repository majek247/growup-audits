import { Fragment, useMemo, useState } from "react";
import ExcelJS from "exceljs";
import { ChevronDown, ChevronLeft, ChevronRight, Download, ExternalLink, Search } from "lucide-react";
import { PAGES, type ContentPage, type Action } from "./ContentAuditData";
import "./ContentAudit.css";

const PAGE_SIZE = 15;
const number = (n: number) => n.toLocaleString("en-GB");
const percent = (n: number | null) => n === null ? "—" : (n * 100).toFixed(2) + "%";
const position = (n: number | null) => n === null ? "—" : n.toFixed(2);
const path = (url: string) => {
  const u = new URL(url);
  return (u.protocol !== "https:" || u.hostname !== "attribute-iq.com" ? u.origin : "") + u.pathname + u.search + u.hash;
};
const actions: Action[] = ["Keep", "Update", "Merge", "Redirect (301)", "Delete (404/410)"];
const rules = [
  ["Keep", "Healthy performance, important business/support purpose or insufficient evidence for change.", "Retain; recheck accuracy and business purpose."],
  ["Update", "Meaningful exposure with weak clicks, ranking headroom or deterioration; confirmed content quality issues.", "Review search intent, evidence, title, description and internal links."],
  ["Merge", "Confirmed competing URLs serving the same intent.", "Consolidate useful content into the stronger URL, then redirect the weaker URL."],
  ["Redirect (301)", "Verified obsolete equivalent or URL variant; relevant destination and any link equity to preserve.", "Confirm status and canonical first; redirect only if necessary."],
  ["Delete (404/410)", "Verified obsolete, no useful content, traffic, links or business value; no relevant replacement.", "Remove after validation; update internal links and sitemap."]
];
function trend(p: ContentPage) {
  if (!p.previousImpressions && p.impressions) return "New visibility";
  if (p.clicks > p.previousClicks) return "Growing clicks";
  if (p.clicks < p.previousClicks) return "Declining clicks";
  if (p.impressions && p.previousImpressions && p.impressions > p.previousImpressions * 1.2) return "Growing exposure";
  if (p.previousImpressions && p.impressions < p.previousImpressions * .8) return "Declining exposure";
  return "Stable clicks";
}
function Metric({ current, previous }: { current: string; previous: string }) {
  return <div className="ca-metric"><strong>{current}</strong><small>{previous}</small></div>;
}

export default function ContentAudit() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("top");
  const [sort, setSort] = useState("priority");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = PAGES.filter(p =>
      (view === "all" || (view === "top" ? p.rank !== null : p.action === view)) &&
      [p.url, p.title, p.kind, p.reason, p.action].some(v => v.toLowerCase().includes(q))
    );
    if (sort === "impressions") result.sort((a,b) => b.impressions - a.impressions);
    if (sort === "clicks") result.sort((a,b) => b.clicks - a.clicks);
    if (sort === "position") result.sort((a,b) => (a.position ?? Infinity) - (b.position ?? Infinity));
    if (sort === "url") result.sort((a,b) => a.url.localeCompare(b.url));
    return result;
  }, [query, view, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page,pages);
  const visible = rows.slice((current-1)*PAGE_SIZE,current*PAGE_SIZE);
  function reset() {setPage(1);setExpanded(null);}
  async function exportAudit() {
    setExporting(true); setError("");
    try {
      const wb = new ExcelJS.Workbook();
      const sheet = wb.addWorksheet("Content decisions");
      sheet.addRow(["Top 15 rank","URL","Page type","Clicks – last 6m","Clicks – prior 6m","Impressions – last 6m","Impressions – prior 6m","CTR – last 6m","CTR – prior 6m","Avg. position – last 6m","Avg. position – prior 6m","Trend","Proposed action","Decision reason","Proposed destination – validate","Priority","Detailed recommendation","Owner","Validation"]);
      rows.forEach(p=>sheet.addRow([p.rank,p.url,p.kind,p.clicks,p.previousClicks,p.impressions,p.previousImpressions,p.ctr,p.previousCtr,p.position,p.previousPosition,trend(p),p.action,p.reason,p.target,p.priority,p.recommendation??null,p.owner??null,p.validation??null]));
      sheet.getColumn(8).numFmt="0.00%";sheet.getColumn(9).numFmt="0.00%";
      sheet.getColumn(10).numFmt="0.00";sheet.getColumn(11).numFmt="0.00";
      sheet.columns.forEach((col,i)=>{col.width=i===1||i===14?80:i===13||i>=16?65:23;});
      sheet.views=[{state:"frozen",ySplit:1}];
      sheet.autoFilter={from:{row:1,column:1},to:{row:1,column:19}};
      sheet.getRow(1).eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF0A2E2E"}};});
      const method=wb.addWorksheet("Decision rules");
      method.addRows([["Source","AttributeIQ GSC Pages export, 19 Dec 2026; last six months vs previous six months; Web search"],["Scope","129 URL records including hostname/protocol variants and section anchors, not 129 distinct content assets."],["Decisions","Provisional desktop triage; merge/redirect candidates require live and query-level validation; no deletion is supported by the supplied evidence."],["Action","Decision rule","Implementation"],...rules]);
      method.getColumn(1).width=25;method.getColumn(2).width=100;method.getColumn(3).width=80;
      const buffer=await wb.xlsx.writeBuffer();
      const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
      const a=document.createElement("a");a.href=url;a.download="AttributeIQ-content-audit.xlsx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    } catch {setError("The export could not be created. Please try again.");} finally {setExporting(false);}
  }

  function detail(p: ContentPage) {
    return <div className="ca-detail">
      <div><h4>Recommended changes</h4><p>{p.brief}</p><p>{p.recommendation}</p></div>
      <div><h4>Performance evidence</h4><p>{number(p.impressions)} impressions vs {number(p.previousImpressions)}; {p.clicks} clicks vs {p.previousClicks}. Average position {position(p.position)} vs {position(p.previousPosition)}.</p><h4>Suggested owner</h4><p>{p.owner}</p></div>
      <div><h4>Validate &amp; measure</h4><p>{p.validation}</p><a href={p.url} target="_blank" rel="noopener noreferrer">Review live page <ExternalLink size={13}/></a></div>
    </div>;
  }

  return <section id="content-audit" className="tb-page-section tb-pad ca-section">
    <div className="tb-container ca-container">
      <div className="ca-summary">
        <p>Search visibility is growing, but clicks have not kept pace. Start with the <strong>15 priority pages generating 85,658 impressions and 38 clicks</strong>, then use the remaining URL inventory to identify content worth retaining, improving or consolidating.</p>
        <small>Google Search Console · Pages · Web search · Last 6 months vs previous 6 months · Exported 19 December 2026</small>
      </div>
      <div className="ca-stats">
        <div><span>Organic clicks</span><strong>82</strong><small>vs 3 previously</small></div>
        <div><span>Search impressions</span><strong>114,432</strong><small>vs 2,126 previously</small></div>
        <div><span>Aggregate page CTR</span><strong>0.07%</strong><small>vs 0.14% previously</small></div>
        <div><span>URL records</span><strong>129</strong><small>15 detailed recommendations</small></div>
      </div>
      <div className="ca-separator"/>
      <div className="ca-controls">
        <label className="ca-search"><Search size={17} aria-hidden="true"/><input aria-label="Search content audit" placeholder="Search pages, URLs or decisions…" value={query} onChange={e=>{setQuery(e.target.value);reset();}}/></label>
        <label className="ca-select"><span>View</span><select value={view} onChange={e=>{setView(e.target.value);reset();}}>
          
          
    <option value="top">Top 15 priorities</option>
<option value="all">All URLs ({PAGES.length})</option>
          
          {actions.map(a=><option key={a} value={a}>{a} ({PAGES.filter(p=>p.action===a).length})</option>)}</select></label>
        <label className="ca-select"><span>Sort by</span><select value={sort} onChange={e=>{setSort(e.target.value);reset();}}><option value="priority">Recommended</option><option value="impressions">Impressions (high–low)</option><option value="clicks">Clicks (high–low)</option><option value="position">Average position</option><option value="url">URL A–Z</option></select></label>
      </div>
      <div className="ca-toolbar"><span>Performance: <strong>last 6 months</strong> / previous 6 months</span><button className="ca-button" type="button" onClick={exportAudit} disabled={exporting||!rows.length}><Download size={16}/>{exporting?"Preparing…":"Export XLSX ("+rows.length+")"}</button></div>
      {error&&<p role="alert">{error}</p>}
      <div className="ca-card">
        <div className="ca-table-top"><strong>{rows.length} of {PAGES.length} URL records</strong><span>Actual GSC data · Proposed decisions</span></div>
        <div className="ca-table-scroll" tabIndex={0} aria-label="Content audit performance table">
          <table><thead><tr><th scope="col">Priority</th><th scope="col">Page / URL</th><th scope="col">Clicks</th><th scope="col">Impressions</th><th scope="col">CTR</th><th scope="col">Avg. pos.</th><th scope="col">Action / decision reason</th><th scope="col">Recommendation</th></tr></thead>
          <tbody>{visible.map(p=>{
            const open=expanded===p.url;
            return <Fragment key={p.url}>
              <tr className={open?"ca-open":""}>
                <td>{p.rank!==null?<span className="ca-rank">{String(p.rank).padStart(2,"0")}</span>:<span className="ca-priority-label">{p.priority}</span>}</td>
                <td className="ca-page"><strong>{p.title}</strong><a href={p.url} target="_blank" rel="noopener noreferrer">{path(p.url)} <ExternalLink size={12}/></a><small>{p.kind} · {trend(p)}</small></td>
                <td><Metric current={number(p.clicks)} previous={number(p.previousClicks)}/></td>
                <td><Metric current={number(p.impressions)} previous={number(p.previousImpressions)}/></td>
                <td><Metric current={percent(p.ctr)} previous={percent(p.previousCtr)}/></td>
                <td><Metric current={position(p.position)} previous={position(p.previousPosition)}/></td>
                <td className="ca-decision"><span className={"ca-action "+(p.action==="Keep"?"ca-keep":p.action==="Update"?"ca-update":p.action==="Merge"?"ca-merge":p.action==="Redirect (301)"?"ca-redirect":"ca-delete")}>{p.action}</span>{p.target&&<span className="ca-review">Review first</span>}<p>{p.reason}</p>{p.target&&<small>Candidate: <a href={p.target} target="_blank" rel="noopener noreferrer">{path(p.target)}</a></small>}</td>
                <td>{p.rank!==null?<button type="button" className="ca-button ca-expand" aria-expanded={open} aria-controls={open?"ca-detail-"+p.rank:undefined} onClick={()=>setExpanded(open?null:p.url)}>{open?"Close":"View recommendation"}<ChevronDown size={15} className={open?"ca-rotate":""}/></button>:<span className="ca-no-detail" aria-label="No detailed recommendation">—</span>}</td>
              </tr>
              {open&&p.rank!==null&&<tr className="ca-expanded" id={"ca-detail-"+p.rank}><td colSpan={8}>{detail(p)}</td></tr>}
            </Fragment>;
          })}{!rows.length&&<tr><td colSpan={8} className="ca-empty">{view==="Delete (404/410)"?"No deletion candidates are supported by this export. Confirm content, backlinks and business value before removal.":"No URLs match your filters."}</td></tr>}</tbody></table>
        </div>
        <div className="ca-pagination"><span>{rows.length?(current-1)*PAGE_SIZE+1+"–"+Math.min(current*PAGE_SIZE,rows.length)+" of "+rows.length:"0 records"}</span><div><button type="button" className="ca-button" aria-label="Previous page" disabled={current===1} onClick={()=>{setPage(current-1);setExpanded(null);}}><ChevronLeft size={16}/></button><span>{current} / {pages}</span><button type="button" className="ca-button" aria-label="Next page" disabled={current===pages} onClick={()=>{setPage(current+1);setExpanded(null);}}><ChevronRight size={16}/></button></div></div>
      </div>
      <details className="ca-method"><summary>Decision rules &amp; methodology</summary>
        <p>Six-month windows give low-volume B2B searches more observation time and align with refresh cycles. The previous period is small; changes are directional, not statistically established or seasonality-adjusted.</p>
        <p>All 129 exported records are included, including section anchors and protocol/hostname variants. Top 15 detail is prioritised editorially by commercial relevance, exposure, click opportunity and ranking headroom. Other rows receive a concise decision based on URL and page performance. Page titles and types are inferred from URLs; no content quality scores, query overlap, backlinks, update dates or conversions were supplied. Dashes mean unavailable metrics.</p>
        <p>Merge and redirect are candidates, not approved changes. Check live status, canonicalisation, query overlap, links and business purpose before implementation. No deletion is justified by this export alone.</p>
        <div className="ca-rule-scroll"><table><thead><tr><th>Action</th><th>Use it when</th><th>What to do</th></tr></thead><tbody>{rules.map(([a,b,c])=><tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody></table></div>
      </details>
      <p className="ca-footnote">Search performance is measured by GSC; page-level decisions are provisional and do not establish conversion or pipeline performance.</p>
    </div>
  </section>;
}
