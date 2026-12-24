import { useMemo, useState } from "react";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { PERFORMANCE_PAGES, type PerformancePage } from "./ContentPerformanceData";
import ContentHubSpoke from "./ContentHubSpoke";
import { CONTENT_HUBS, findContentHub } from "./ContentHubSpokeData";
import "./ContentPerformance.css";

const fmt = (n: number) => n.toLocaleString("en-GB");
const pct = (n: number | null) => n === null ? "—" : (n * 100).toFixed(2) + "%";
const pos = (n: number | null) => n === null ? "—" : n.toFixed(2);
const path = (url: string) => (new URL(url).hostname.startsWith("www.") ? "www.attribute-iq.com" : "") + new URL(url).pathname;
const priorities = PERFORMANCE_PAGES.filter(p => p.priority);
const views = [
  { id: "all", name: "All Pages", count: PERFORMANCE_PAGES.length, unit: "URL records" },
  { id: "priority", name: "Priority Optimisations", count: priorities.length, unit: "URL records" },
  { id: "hub-spoke", name: "Hub & Spoke", count: CONTENT_HUBS.length, unit: "content hubs" }
] as const;
const actions = ["Optimise", "Link to hub", "Review redirect"];
type Sort = "impressions" | "clicks" | "position" | "ctr" | "growth";
function Metric({ current, previous }: {current: string; previous: string}) {
  return <><strong>{current}</strong><small className="cp-previous">Prev: {previous}</small></>;
}
export default function ContentPerformance() {
  const [view, setView] = useState<string>("all");
  const [selectedGroup, setSelectedGroup] = useState(CONTENT_HUBS[0].id);
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");
  const [sort, setSort] = useState<Sort>("impressions");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);
  const rows = useMemo(() => {
    const q = query.toLowerCase().trim();
    return PERFORMANCE_PAGES.filter(p =>
      (view === "all" || (view === "priority" && p.priority)) &&
      (action === "all" || p.action === action) &&
      [p.url,p.action,p.recommendation,p.target ?? ""].some(v => v.toLowerCase().includes(q))
    ).sort((a,b) => {
      if (sort === "position") return (a.position ?? Infinity) - (b.position ?? Infinity);
      if (sort === "growth") return (b.impressions-b.previousImpressions)-(a.impressions-a.previousImpressions);
      return b[sort] - a[sort];
    });
  }, [view,query,action,sort]);
  const maxPage = Math.max(1,Math.ceil(rows.length/12));
  const current = Math.min(page,maxPage);
  const shown = rows.slice((current-1)*12,current*12);
  const total = PERFORMANCE_PAGES.reduce((s,p)=>({clicks:s.clicks+p.clicks,impressions:s.impressions+p.impressions}),{clicks:0,impressions:0});
  const reset = () => {setPage(1);setExpanded(null);};
  const openGroup = (id: string) => {setSelectedGroup(id);setView("hub-spoke");reset();};
  return <div className="cp-workspace">
    <div className="cp-heading">
      <h2>Content Performance &amp; Opportunities</h2>
      <p>Review search performance across existing pages, identify the strongest optimisation opportunities and organise related articles into hubs and dedicated supporting pages.</p>
    </div>
    <div className="cp-kpis">
      <div><span>URL Records Analysed</span><strong>{PERFORMANCE_PAGES.length}</strong><small>Includes historical URL variants</small></div>
      <div><span>Search Impressions</span><strong>{fmt(total.impressions)}</strong><small>Across the supplied URL records</small></div>
      <div><span>Organic Clicks</span><strong>{fmt(total.clicks)}</strong><small>{pct(total.clicks/total.impressions)} aggregate CTR</small></div>
      <div><span>Priority Optimisations</span><strong>{priorities.length}</strong><small>Commercial pages with existing visibility</small></div>
    </div>
    <div className="cp-views" role="group" aria-label="Content performance views">
      {views.map(v=><button key={v.id} type="button" aria-pressed={view===v.id} onClick={()=>{setView(v.id);setAction("all");reset();}}><span>{v.name}</span><small>{v.count} {v.unit}</small></button>)}
    </div>
    {view === "hub-spoke" ? <ContentHubSpoke selected={selectedGroup} onSelect={setSelectedGroup}/> : <>
    <p className="cp-method">{view === "priority" ? "Priority selection: commercial pages with at least 1,000 impressions, an average position of 20 or better, and CTR of 0.10% or below." : "Recommendations are based on search performance and URL intent. Hub and spoke plans give related pages distinct search intents and reciprocal internal links. Legacy redirect candidates require validation."}</p>
    <div className="cp-controls">
      <label className="cp-search"><Search size={17}/><input aria-label="Search pages" placeholder="Search pages or recommendations…" value={query} onChange={e=>{setQuery(e.target.value);reset();}}/></label>
      <label className="cp-select"><span>Action</span><select aria-label="Filter by recommended action" value={action} onChange={e=>{setAction(e.target.value);reset();}}><option value="all">All actions</option>{actions.map(a=><option key={a}>{a}</option>)}</select></label>
      <label className="cp-select"><span>Sort by</span><select aria-label="Sort pages" value={sort} onChange={e=>{setSort(e.target.value as Sort);reset();}}><option value="impressions">Impressions</option><option value="clicks">Clicks</option><option value="ctr">CTR</option><option value="position">Average position</option><option value="growth">Impression growth</option></select></label>
    </div>
    <div className="cp-card">
      <div className="cp-count"><strong>{rows.length} matching URL records</strong><span>Current vs previous six months</span></div>
      <div className="cp-table-scroll"><table className="cp-table">
        <thead><tr><th>Page</th><th>Clicks</th><th>Impressions</th><th>CTR</th><th>Avg. Position</th><th>Recommended Action</th></tr></thead>
        <tbody>{shown.map(p=><PerformanceRow key={p.url} p={p} open={expanded===p.url} toggle={()=>setExpanded(expanded===p.url?null:p.url)} onGroup={openGroup}/>)}
        {!shown.length && <tr><td colSpan={6} className="cp-empty">No pages match these filters.</td></tr>}</tbody>
      </table></div>
      <div className="cp-pagination"><span>{rows.length ? (current-1)*12+1 : 0}–{Math.min(current*12,rows.length)} of {rows.length} records</span><div><button type="button" disabled={current===1} onClick={()=>{setPage(current-1);setExpanded(null);}}>← Previous</button><span>{current} / {maxPage}</span><button type="button" disabled={current===maxPage} onClick={()=>{setPage(current+1);setExpanded(null);}}>Next →</button></div></div>
    </div>
    </>}
    <details className="cp-notes"><summary>How to interpret the data and recommendations</summary><p>Figures come from the two supplied Google Search Console page exports. These are URL records, not the entire website or unique queries. A dash indicates no impressions in that period, so CTR or position is unavailable. Average position reflects the full set of impressions, not a current ranking for a single keyword. Very small impression counts are not reliable ranking evidence. The aggregate CTR is total clicks divided by total impressions. Validate page content, canonical and index status, query overlap, backlinks, conversion value and destination suitability before changing or redirecting any URL. No removal is recommended solely because a page received no clicks.</p></details>
  </div>;
}
function PerformanceRow({p,open,toggle,onGroup}:{p:PerformancePage;open:boolean;toggle:()=>void;onGroup:(id:string)=>void}) {
  const group = findContentHub(p.url);
  return <>
    <tr className={open?"cp-open":""}>
      <td><a className="cp-url" href={p.url} target="_blank" rel="noreferrer">{path(p.url)} <ExternalLink size={12}/></a><small className="cp-previous">{p.segment}</small></td>
      <td><Metric current={fmt(p.clicks)} previous={fmt(p.previousClicks)}/></td>
      <td><Metric current={fmt(p.impressions)} previous={fmt(p.previousImpressions)}/></td>
      <td><Metric current={pct(p.ctr)} previous={pct(p.previousCtr)}/></td>
      <td><Metric current={pos(p.position)} previous={pos(p.previousPosition)}/></td>
      <td><button type="button" className={"cp-action cp-"+p.action.toLowerCase().split(" ")[0]} aria-expanded={open} onClick={toggle}><span>{p.action}</span><ChevronDown size={15}/></button></td>
    </tr>
    {open&&<tr className="cp-detail"><td colSpan={6}><h4>Recommended next step</h4><p>{p.recommendation}</p>{p.target && <p>{group?.hubStatus==="New hub"&&p.target===group.hubPath ? <>Proposed hub: <strong>{p.target}</strong></> : <>Suggested related page: <a href={"https://attribute-iq.com"+p.target} target="_blank" rel="noreferrer">{p.target}</a></>}</p>}{p.action==="Review redirect"&&<small>Candidate only — verify search intent, live status and business value before making changes.</small>}{group && <div><button type="button" className="cc-plan-link" onClick={()=>onGroup(group.id)}>View hub & spoke plan →</button></div>}</td></tr>}
  </>;
}
