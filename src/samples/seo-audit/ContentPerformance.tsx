import { useMemo, useState, type ReactNode } from "react";
import { PRIORITY_REVIEW_PAGES, priorityPageType, type PriorityReviewPage, type PriorityPageType } from "./PriorityReviewData";
import { ChevronDown, ExternalLink, Search, Info } from "lucide-react";
import { PERFORMANCE_PAGES, type PerformancePage } from "./ContentPerformanceData";
import ContentHubSpoke from "./ContentHubSpoke";
import { CONTENT_HUBS, findContentHub } from "./ContentHubSpokeData";
import "./ContentPerformance.css";

const fmt = (n: number) => n.toLocaleString("en-GB");
const pct = (n: number | null) => n === null ? "—" : (n * 100).toFixed(2) + "%";
const pos = (n: number | null) => n === null ? "—" : n.toFixed(2);
const path = (url: string) => (new URL(url).hostname.startsWith("www.") ? "www.attribute-iq.com" : "") + new URL(url).pathname;
const priorities = PRIORITY_REVIEW_PAGES;
type PriorityFilter = "all" | PriorityPageType;
const priorityFilters: {id: PriorityFilter; label: string}[] = [
  {id:"all", label:"All priority pages"},
  {id:"Homepage", label:"Homepage"},
  {id:"Product pages", label:"Product pages"},
  {id:"Pricing", label:"Pricing"},
  {id:"Commercial articles", label:"Commercial articles"}
];
const articleUrls = new Set(priorities.filter(p => priorityPageType(p.path) === "Commercial articles").map(p => new URL(p.path, "https://attribute-iq.com").href));
const articleTotals = PERFORMANCE_PAGES.filter(p => articleUrls.has(p.url)).reduce(
  (total,p) => ({impressions:total.impressions+p.impressions, clicks:total.clicks+p.clicks}),
  {impressions:0, clicks:0}
);
const views = [
  { id: "all", name: "All Pages", count: PERFORMANCE_PAGES.length, unit: "URL records", tooltip: "A review of 56 URL records using Google Search Console data from the last six months compared with the previous six months, providing a clearer picture of how the website's content is performing in organic search." },
  { id: "priority", name: "Priority Optimisations", count: priorities.length, unit: "pages reviewed", tooltip: "We've prioritised six core website pages and nine commercial articles. The nine articles received at least 1,000 impressions each, with a CTR of 0.10% or below. We prioritised positions 1–10 before extending the shortlist to position 15. The core pages have screenshot-based reviews; each article has six thematic findings covering buyer fit, messaging, search, conversion and linking." },
  { id: "hub-spoke", name: "Hub & Spoke", count: CONTENT_HUBS.length, unit: "content hubs", tooltip: "Alongside individual page optimisations, we've identified opportunities to improve how existing articles work together. For example, Dreamdata's pricing, alternatives and competitor comparison articles could be connected through a central buying guide rather than being optimised in isolation." }
] as const;
const actions = ["Optimise", "Link to hub", "Review redirect"];
type Sort = "impressions" | "clicks" | "position" | "ctr" | "growth";
function Metric({ current, previous }: {current: string; previous: string}) {
  return <><strong>{current}</strong><small className="cp-previous">Prev: {previous}</small></>;
}
export default function ContentPerformance({ renderPriorityReviews }: { renderPriorityReviews: (pages: PriorityReviewPage[], group: PriorityFilter) => ReactNode }) {
  const [view, setView] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const filteredPriorityPages = priorities.filter(p => priorityFilter === "all" || priorityPageType(p.path) === priorityFilter);
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState(CONTENT_HUBS[0].id);
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");
  const [sort, setSort] = useState<Sort>("impressions");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);
  const rows = useMemo(() => {
    const q = query.toLowerCase().trim();
    return PERFORMANCE_PAGES.filter(p =>
      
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
  const reset = () => {setPage(1);setExpanded(null);};
  const openGroup = (id: string) => {setSelectedGroup(id);setView("hub-spoke");reset();};
  return <div className="cp-workspace">
    <div className="cp-heading">
      <h2>Content Performance &amp; Opportunities</h2>
      <p>Review search performance across existing pages, identify the strongest optimisation opportunities and organise related articles into hubs and dedicated supporting pages.</p>
    </div>
    <div className="cp-unified-views" role="group" aria-label="Content audit views">
      {views.map(v => <div key={v.id} className={"cp-unified-card"+(view===v.id?" is-active":"")}>
        <button className="cp-unified-button" type="button" aria-pressed={view===v.id} onClick={()=>{setView(v.id);setAction("all");reset();}}>
          <span>{v.name}</span><strong>{v.count}</strong><small>{v.unit}</small>
        </button>
        <div className="cp-unified-tooltip">
          <button type="button" aria-label={"About "+v.name} aria-describedby={"cp-unified-tip-"+v.id}><span aria-hidden="true">ⓘ</span></button>
          <div role="tooltip" id={"cp-unified-tip-"+v.id}><strong>{v.name}</strong><p>{v.tooltip}</p></div>
        </div>
      </div>)}
    </div>
    {view === "hub-spoke" ? <ContentHubSpoke selected={selectedGroup} onSelect={setSelectedGroup}/> : view === "priority" ? <div className="cp-priority-review">
      <section className="cp-priority-summary" aria-label="Priority optimisation summary">
        
        <p>We’ve reviewed the homepage, four product pages and pricing page section by section, looking at how clearly AttributeIQ explains its product, demonstrates its capabilities and helps prospective customers decide whether to start a free trial.</p>
        <p>Selected from pages with average positions between 1 and 15, the nine priority commercial articles generated <strong>{fmt(articleTotals.impressions)} search impressions but only {fmt(articleTotals.clicks)} clicks</strong> over the last six months. Each article is reviewed across six areas, from buyer fit and messaging to conversion elements, internal linking and source credibility.</p>
      </section>
      <div className="cp-priority-filter-row">
        <span className="cp-priority-filter-label" id="cp-priority-filter-label">Filter by page type</span>
        <div className="cp-priority-segments" role="group" aria-labelledby="cp-priority-filter-label">
          {priorityFilters.map(item => {
            const count = item.id === "all" ? priorities.length : priorities.filter(p => priorityPageType(p.path) === item.id).length;
            return <button key={item.id} type="button" aria-pressed={priorityFilter===item.id} onClick={()=>setPriorityFilter(item.id)}>
              <span>{item.label}</span><small>{count}</small>
            </button>;
          })}
        </div>
      </div>
      {renderPriorityReviews(filteredPriorityPages, priorityFilter)}
    </div> : <>
    <p className="cp-method">Recommendations are based on search performance and URL intent. Hub and spoke plans give related pages distinct search intents and reciprocal internal links. Legacy redirect candidates require validation.</p>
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
