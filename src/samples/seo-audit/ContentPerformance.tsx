import { useMemo, useState, type ReactNode } from "react";
import { PRIORITY_REVIEW_PAGES, priorityPageType, type PriorityReviewPage, type PriorityPageType } from "./PriorityReviewData";
import { ExternalLink, Search, Eye, MousePointer2, Percent, BarChart3, CheckCircle2 } from "lucide-react";
import { PERFORMANCE_PAGES, type PerformancePage } from "./ContentPerformanceData";
import ContentHubSpoke from "./ContentHubSpoke";
import { CONTENT_HUBS } from "./ContentHubSpokeData";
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
  { id: "all", name: "All Pages", count: PERFORMANCE_PAGES.length, unit: "pages", tooltip: "An overview of 56 pages, their organic search performance and our recommendations on which to keep, update or consolidate." },
  { id: "priority", name: "Priority Optimisations", count: priorities.length, unit: "pages reviewed", tooltip: "We've prioritised six core website pages and nine articles with at least 1,000 search impressions and a click-through rate of 0.10% or below. We focused first on articles ranking in positions 1–10, before extending the selection to position 15." },
  { id: "hub-spoke", name: "Content Consolidation & Linking", count: CONTENT_HUBS.length, unit: "content groups", tooltip: "We've grouped related articles by topic and identified where to expand existing guides, combine overlapping content and improve internal links." }
] as const;

type Sort = "impressions" | "clicks" | "position" | "ctr" | "growth";
function Metric({ current, previous }: {current: string; previous: string}) {
  return <><strong>{current}</strong><small className="cp-previous">Prev: {previous}</small></>;
}
export default function ContentPerformance({ renderPriorityReviews }: { renderPriorityReviews: (pages: PriorityReviewPage[], group: PriorityFilter) => ReactNode }) {
  const [view, setView] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const filteredPriorityPages = priorities.filter(p => priorityFilter === "all" || priorityPageType(p.path) === priorityFilter);

  const [selectedGroup, setSelectedGroup] = useState(CONTENT_HUBS[0].id);
  const [query, setQuery] = useState("");

  const [sort, setSort] = useState<Sort>("impressions");
  const [sortDirection, setSortDirection] =
    useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const q = query.toLowerCase().trim();
    return PERFORMANCE_PAGES.filter(p =>
      
      
      [p.url,p.segment].some(v => v.toLowerCase().includes(q))
    ).sort((a,b) => {
      const direction = sortDirection === "asc" ? 1 : -1;

      if (sort === "position") {
        if (a.position == null && b.position == null) return 0;
        if (a.position == null) return 1;
        if (b.position == null) return -1;
        return (a.position - b.position) * direction;
      }

      if (sort === "growth") {
        return (
          (a.impressions - a.previousImpressions) -
          (b.impressions - b.previousImpressions)
        ) * direction;
      }

      return ((a[sort] ?? 0) - (b[sort] ?? 0)) * direction;
    });
  }, [view,query,sort,sortDirection]);
  const maxPage = Math.max(1,Math.ceil(rows.length/12));
  const current = Math.min(page,maxPage);
  const shown = rows.slice((current-1)*12,current*12);
  const reset = () => {setPage(1);};

  return <div className="cp-workspace">
    <div className="cp-unified-views" role="group" aria-label="Content audit views">
      {views.map(v => <div key={v.id} className={"cp-unified-card"+(view===v.id?" is-active":"")}>
        <button className="cp-unified-button" type="button" aria-pressed={view===v.id} onClick={()=>{setView(v.id);reset();}}>
          <span>{v.name}</span><strong>{v.count}</strong>
        </button>
        <div className="cp-unified-tooltip">
          <button type="button" aria-label={"About "+v.name} aria-describedby={"cp-unified-tip-"+v.id}><span aria-hidden="true">ⓘ</span></button>
          <div role="tooltip" id={"cp-unified-tip-"+v.id}><strong>{v.name}</strong><p>{v.tooltip}</p></div>
        </div>
      </div>)}
    </div>
    {view === "hub-spoke" ? <ContentHubSpoke selected={selectedGroup} onSelect={setSelectedGroup}/> : view === "priority" ? <div className="cp-priority-review">
      <section className="cp-priority-summary" aria-label="Priority optimisation summary">
        
        <p>We've included the homepage, all four product pages and the pricing page in this review, as these are where potential customers are likely to spend time before deciding to try AttributeIQ. For the blog, we've focused on nine articles that already rank well for commercial searches but aren't bringing enough visitors to the website. Between them, they generated <strong>55,595 impressions and only 14 clicks</strong> over six months.</p>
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
  
    
    <div className="cp-controls">
      <label className="cp-search"><Search size={17}/><input aria-label="Search pages" placeholder="Search pages…" value={query} onChange={e=>{setQuery(e.target.value);reset();}}/></label>
      
    </div>
    <ContentPerformanceOverview/>
    <div className="cp-card cp-clean-table">
      <div className="cp-count"><strong>{rows.length} matching pages</strong><span>Current vs previous six months</span></div>
      <div className="cp-table-scroll"><table className="cp-table">
        <thead>
          <tr>
            <th scope="col">Page</th>

            {([
              ["clicks", "Clicks"],
              ["impressions", "Impressions"],
              ["ctr", "CTR"],
              ["position", "Avg. Position"]
            ] as const).map(([key, label]) => (
              <th
                key={key}
                scope="col"
                aria-sort={
                  sort === key
                    ? sortDirection === "asc"
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button
                  type="button"
                  className={
                    "cp-sort-heading" +
                    (sort === key ? " is-active" : "")
                  }
                  title={"Sort by " + label}
                  onClick={() => {
                    if (sort === key) {
                      setSortDirection(
                        sortDirection === "asc" ? "desc" : "asc"
                      );
                    } else {
                      setSort(key);
                      setSortDirection(
                        key === "position" ? "asc" : "desc"
                      );
                    }
                    reset();
                  }}
                >
                  <span>{label}</span>

                  <svg
                    width="12"
                    height="14"
                    viewBox="0 0 12 14"
                    fill="none"
                    aria-hidden="true"
                    className="cp-sort-arrows"
                  >
                    <path
                      d="M3 5L6 2L9 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={
                        sort === key && sortDirection === "asc"
                          ? "is-selected"
                          : ""
                      }
                    />
                    <path
                      d="M3 9L6 12L9 9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={
                        sort === key && sortDirection === "desc"
                          ? "is-selected"
                          : ""
                      }
                    />
                  </svg>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{shown.map(p=><PerformanceRow key={p.url} p={p}/>)}
        {!shown.length && <tr><td colSpan={5} className="cp-empty">No pages match these filters.</td></tr>}</tbody>
      </table></div>
      <div className="cp-pagination"><span>{rows.length ? (current-1)*12+1 : 0}–{Math.min(current*12,rows.length)} of {rows.length} pages</span><div><button type="button" disabled={current===1} onClick={()=>{setPage(current-1);}}>← Previous</button><span>{current} / {maxPage}</span><button type="button" disabled={current===maxPage} onClick={()=>{setPage(current+1);}}>Next →</button></div></div>
    </div>
    </>}
    <details className="cp-notes"><summary>How to interpret the data and recommendations</summary><p>Figures come from the two supplied Google Search Console page exports. These are URL records, not the entire website or unique queries. A dash indicates no impressions in that period, so CTR or position is unavailable. Average position reflects the full set of impressions, not a current ranking for a single keyword. Very small impression counts are not reliable ranking evidence. The aggregate CTR is total clicks divided by total impressions. Validate page content, canonical and index status, query overlap, backlinks, conversion value and destination suitability before changing or redirecting any URL. No removal is recommended solely because a page received no clicks.</p></details>
  </div>;
}

function PerformanceRow({p}: {p: PerformancePage}) {
  return (
    <tr>
      <td>
        <a className="cp-url" href={p.url}
           target="_blank" rel="noreferrer">
          {path(p.url)} <ExternalLink size={12}/>
        </a>
        <small className="cp-previous">{p.segment}</small>
      </td>
      <td>
        <Metric current={fmt(p.clicks)}
                previous={fmt(p.previousClicks)}/>
      </td>
      <td>
        <Metric current={fmt(p.impressions)}
                previous={fmt(p.previousImpressions)}/>
      </td>
      <td>
        <Metric current={pct(p.ctr)}
                previous={pct(p.previousCtr)}/>
      </td>
      <td>
        <Metric current={pos(p.position)}
                previous={pos(p.previousPosition)}/>
      </td>
    </tr>
  );
}


function ContentPerformanceOverview() {
  const pages = PERFORMANCE_PAGES;

  const aggregate = (previous: boolean) => {
    let impressions = 0;
    let clicks = 0;
    let weightedPosition = 0;
    let positionImpressions = 0;

    pages.forEach(p => {
      const i = previous ? p.previousImpressions : p.impressions;
      const c = previous ? p.previousClicks : p.clicks;
      const position = previous ? p.previousPosition : p.position;

      impressions += i;
      clicks += c;

      if (position !== null && Number.isFinite(position) && i > 0) {
        weightedPosition += position * i;
        positionImpressions += i;
      }
    });

    return {
      impressions,
      clicks,
      ctr: impressions ? clicks / impressions : null,
      position: positionImpressions
        ? weightedPosition / positionImpressions
        : null
    };
  };

  const current = aggregate(false);
  const previous = aggregate(true);

  const change = (a: number | null, b: number | null) => {
    if (a === null || b === null || b === 0) return null;
    return ((a - b) / b) * 100;
  };

  const changeLabel = (n: number | null) =>
    n === null ? "N/A" :
    (n > 0 ? "+" : "") + n.toFixed(1) + "%";

  const impressionChange = change(
    current.impressions, previous.impressions
  );

  const clickChange = change(
    current.clicks, previous.clicks
  );

  const ctrChange = change(
    current.ctr, previous.ctr
  );

  const positionChange =
    current.position !== null && previous.position !== null
      ? current.position - previous.position
      : null;

  const zeroClickPages = pages.filter(
    p => p.impressions > 0 && p.clicks === 0
  );

  const cometly = pages.find(
    p => new URL(p.url).pathname === "/blog/top-cometly-alternatives"
  );

  const cometlyImpressionShare = current.impressions
    ? (cometly?.impressions ?? 0) / current.impressions * 100
    : 0;

  const cometlyClickShare = current.clicks
    ? (cometly?.clicks ?? 0) / current.clicks * 100
    : 0;

  const potentialClicks = Math.round(current.impressions * 0.005);


  const highVisibilityPages = pages.filter(
    p => p.impressions >= 1000 &&
         p.position !== null &&
         p.position <= 15 &&
         p.ctr !== null &&
         p.ctr <= 0.001
  );

  const topPages = [...pages]
    .sort((a,b) => b.impressions - a.impressions)
    .slice(0,5);

  const topShare = current.impressions
    ? topPages.reduce((sum,p) => sum + p.impressions,0)
      / current.impressions * 100
    : 0;

  const metrics = [
    {
      label: "Impressions",
      value: fmt(current.impressions),
      previous: fmt(previous.impressions),
      delta: changeLabel(impressionChange),
      direction: impressionChange,
      icon: Eye
    },
    {
      label: "Clicks",
      value: fmt(current.clicks),
      previous: fmt(previous.clicks),
      delta: previous.clicks === 0 && current.clicks > 0 ? "+" + fmt(current.clicks) : changeLabel(clickChange),
      direction: previous.clicks === 0 && current.clicks > 0 ? 1 : clickChange,
      icon: MousePointer2
    },
    {
      label: "CTR",
      value: pct(current.ctr),
      previous: pct(previous.ctr),
      delta: previous.ctr === 0 && current.ctr !== null ? "+" + (current.ctr * 100).toFixed(2) + "pp" : changeLabel(ctrChange),
      direction: ctrChange,
      icon: Percent
    },
    {
      label: "Average position",
      value: pos(current.position),
      previous: pos(previous.position),
      delta: positionChange === null
        ? "N/A"
        : (positionChange > 0 ? "+" : "") +
          positionChange.toFixed(2),
      direction: positionChange === null
        ? null : -positionChange,
      icon: BarChart3
    }
  ];



  return (
    <section className="cp-overview"
             aria-label="Content audit performance">

      <div className="cp-overview-main">

        
        <div className="cp-overview-intro">
          <h3>Content Audit Performance</h3>

          <p>
            Your content generated
            {" "}<strong>{fmt(current.impressions)}
            {" "}impressions</strong> and
            {" "}<strong>{fmt(current.clicks)}
            {" "}clicks</strong> over the last six months.
            Despite growing search visibility, the overall
            click-through rate remains low at
            {" "}<strong>{pct(current.ctr)}</strong>.
          </p>

          <div className="cp-overview-focus">
            <strong>
              {highVisibilityPages.length} priority opportunities
            </strong>
            <span>
              Pages ranking in the top 15 with
              significant visibility but very few clicks.
            </span>
          </div>
        </div>

        <div className="cp-overview-metrics">
          {metrics.map(m => {
            const Icon = m.icon;

            return (
              <div className="cp-overview-metric" key={m.label}>
                <div className="cp-overview-icon">
                  <Icon size={19}/>
                </div>
                <div className="cp-overview-metric-body">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                  <small>Prev: {m.previous}</small>
                </div>
                <span className={
                  "cp-overview-delta " +
                  (m.direction === null || m.direction === 0
                    ? "is-neutral"
                    : m.direction > 0
                      ? "is-positive" : "is-negative")
                }>
                  {m.delta}
                </span>
              </div>
            );
          })}
        </div>

        
        <div className="cp-overview-insights">
          <h4>Key takeaways</h4>

          <div>
            <CheckCircle2 size={16}/>
            <p>
              <strong>{zeroClickPages.length} pages</strong>
              {" "}appeared in search results without
              generating a single click.
            </p>
          </div>

          <div>
            <CheckCircle2 size={16}/>
            <p>
              The Cometly alternatives article accounts for
              {" "}<strong>{cometlyImpressionShare.toFixed(1)}% of total impressions but just {cometlyClickShare.toFixed(0)}% of clicks</strong>.
            </p>
          </div>

          <div>
            <CheckCircle2 size={16}/>
            <p>
              The five most visible pages account for
              {" "}<strong>{topShare.toFixed(1)}%</strong>
              {" "}of all reviewed impressions.
            </p>
          </div>

          <div>
            <CheckCircle2 size={16}/>
            <p>
              Increasing overall CTR to just
              {" "}<strong>0.5% could generate {fmt(potentialClicks)} clicks</strong>
              {" "}at current impression levels, over {Math.floor(potentialClicks / Math.max(current.clicks, 1))} times the current volume.
            </p>
          </div>
        </div>

      </div>

      </section>
  );
}
