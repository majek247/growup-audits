import { Info as KeywordInfoIcon } from "lucide-react";
import { useMemo, useState } from "react";
import ExcelJS from "exceljs";
import { ChevronLeft, ChevronRight, Download, Search, ExternalLink } from "lucide-react";
import { QUERIES, GAPS, PRIORITIES, QUERY_SOURCE, AUDIT_PERIOD, type QueryRow } from "./KeywordAuditData";
import "./KeywordPriorities.css";

type Group = "priorities" | "all" | "page-one" | "no-clicks" | "gaps";
const PAGE_SIZE = 15;
const fmt = (n: number) => n.toLocaleString("en-GB");
const ctr = (n: number) => (n * 100).toFixed(2) + "%";
const pos = (n: number) => n.toFixed(2);
const pageOne = QUERIES.filter(row => row[4] <= 10);
const noClicks = pageOne.filter(row => row[1] === 0);
const groupInfo = [
  {
    id: "priorities" as const,
    label: "Top 20 Quick Wins",
    range: "Recommended first",
    count: PRIORITIES.length
  },
  {
    id: "no-clicks" as const,
    label: "Page 1 Keywords: No Clicks",
    range: "Positions 1–10",
    count: noClicks.length
  },
  {
    id: "page-one" as const,
    label: "All Page 1 Keywords",
    range: "Positions 1–10",
    count: pageOne.length
  },
  {
    id: "all" as const,
    label: "All BOFU Keywords",
    range: "Positions 1–20",
    count: QUERIES.length
  },
  {
    id: "gaps" as const,
    label: "Keyword Gaps",
range: "candidates",
    count: GAPS.length
  },
];

const KEYWORD_TOOLTIPS: Record<Group, string> = {
  priorities:
    "Twenty keywords selected from page-one searches generating no clicks, prioritised by search impressions, commercial relevance and opportunities to improve existing content.",

  all:
    "BOFU stands for bottom of the funnel. These are searches that indicate someone is closer to making a purchase decision, such as comparing software, researching pricing or looking for alternatives. AttributeIQ already ranks within average positions 1–20 for these searches.",

  "page-one":
    "Searches where AttributeIQ has an average Google position between 1 and 10. These represent opportunities to build on existing search visibility.",

  "no-clicks":
    "Searches where AttributeIQ has an average position between 1 and 10 but received no clicks during the reporting period. Investigate why search visibility isn’t translating into website visits.",

  gaps:
    "Commercially relevant searches that competitors have created content for. These represent potential opportunities for AttributeIQ, subject to further keyword research.",
};


function getQueries(group: Group): QueryRow[] {
  return group === "page-one" ? pageOne : group === "no-clicks" ? noClicks : QUERIES;
}


function gapRationale(row: (typeof GAPS)[number]): string {
  const keyword = row.keyword.trim().toLowerCase();

  const rationales: Record<string, string> = {
    "seo attribution software":
      "Reach buyers looking to connect organic search performance with pipeline and revenue.",

    "content marketing dashboard":
      "Attract marketing leaders looking for a better way to report content performance to senior leadership.",

    "hubspot content attribution":
      "Capture HubSpot users looking to measure how website content contributes to sales opportunities and revenue.",

    "content influenced pipeline":
      "Reach demand generation teams looking to demonstrate how content contributes to pipeline.",

    "blog revenue attribution":
      "Reach content and SEO teams looking to identify which individual blog articles contribute to customer acquisition and revenue.",

    "seo roi calculator":
      "Attract marketing leaders looking to estimate the commercial return on SEO expenditure and justify further investment.",

    "content marketing roi report template":
      "Reach marketing teams looking for a practical way to communicate the commercial contribution of content to leadership."
  };

  if (rationales[keyword]) {
    return rationales[keyword];
  }

  if (keyword.includes("template")) {
    return `Attract marketing teams looking for a practical ${keyword} resource and introduce them to AttributeIQ's reporting capabilities.`;
  }

  if (keyword.includes("calculator")) {
    return `Reach buyers researching ${keyword} and demonstrate how marketing performance can be connected to commercial outcomes.`;
  }

  return `Reach potential customers researching ${keyword} and establish AttributeIQ as a relevant solution to their requirements.`;
}

export default function KeywordPriorities() {
  const [group, setGroup] = useState<Group>("priorities");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("priority");
  
  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
 
  
  const [openTooltip, setOpenTooltip] = useState<Group | null>(null);

  const isGap = group === "gaps";
  const isPriority = group === "priorities";
  
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const r = getQueries(group).filter(row => row[0].replace(/\s+/g, " ").toLowerCase().includes(needle));
    return [...r].sort((a, b) => {
      if (sort === "position") return a[4] - b[4] || b[2] - a[2];
      if (sort === "position-desc") return b[4] - a[4] || b[2] - a[2];
      if (sort === "impressions-asc") return a[2] - b[2];
      if (sort === "clicks-asc") return a[1] - b[1] || b[2] - a[2];
      if (sort === "ctr-asc") return a[3] - b[3] || b[2] - a[2];
      if (sort === "clicks") return b[1] - a[1] || b[2] - a[2];
      if (sort === "ctr") return b[3] - a[3] || b[2] - a[2];
      if (sort === "alphabetical") return a[0].localeCompare(b[0]);
      return b[2] - a[2] || a[4] - b[4];
    });
  }, [group, query, sort]);
  const filteredGaps = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = GAPS.filter(row => Object.values(row).some(value => value.toLowerCase().includes(q)));
    return [...rows].sort((a,b) => sort === "alphabetical" ? a.keyword.localeCompare(b.keyword) : (a.priority === b.priority ? 0 : a.priority === "High" ? -1 : 1));
  }, [query, sort]);
  const filteredPriorities = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const rows = PRIORITIES.filter(item =>
      [item.metrics[0], item.target, item.focus].some(value => value.toLowerCase().includes(needle))
    );
    return [...rows].sort((a,b) => {
      if (sort === "impressions") return b.metrics[2] - a.metrics[2] || a.rank - b.rank;
      if (sort === "position") return a.metrics[4] - b.metrics[4] || a.rank - b.rank;
      if (sort === "position-desc") return b.metrics[4] - a.metrics[4] || a.rank - b.rank;
      if (sort === "impressions-asc") return a.metrics[2] - b.metrics[2] || a.rank - b.rank;
      if (sort === "clicks-asc") return a.metrics[1] - b.metrics[1] || a.rank - b.rank;
      if (sort === "ctr-asc") return a.metrics[3] - b.metrics[3] || a.rank - b.rank;
      if (sort === "clicks") return b.metrics[1] - a.metrics[1] || a.rank - b.rank;
      if (sort === "ctr") return b.metrics[3] - a.metrics[3] || a.rank - b.rank;
      if (sort === "alphabetical") return a.metrics[0].localeCompare(b.metrics[0]);
      return a.rank - b.rank;
    });
  }, [query, sort]);
  const count = isPriority ? filteredPriorities.length : isGap ? filteredGaps.length : filtered.length;
  const pageSize = isPriority ? 20 : PAGE_SIZE;
  const pages = Math.max(1, Math.ceil(count / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const visibleGaps = filteredGaps.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const visiblePriorities = filteredPriorities.slice((current - 1) * pageSize, current * pageSize);


  function metricHeader(
    label: string,
    metric: "clicks" | "impressions" | "ctr" | "position"
  ) {
    const ascending =
      metric === "position" ? "position" : metric + "-asc";

    const descending =
      metric === "position" ? "position-desc" : metric;

    const active =
      sort === ascending || sort === descending;

    const isAscending = sort === ascending;

    function toggleSort() {
      setSort(
        active
          ? isAscending
            ? descending
            : ascending
          : metric === "position"
            ? ascending
            : descending
      );

      setPage(1);
    }

    return (
      <th
        scope="col"
        aria-sort={
          active
            ? isAscending
              ? "ascending"
              : "descending"
            : "none"
        }
      >
        <button
          type="button"
          className={`ka-sort-heading ${active ? "is-active" : ""}`}
          onClick={toggleSort}
          title={`Sort by ${label}`}
        >
          {label}

          <span className="ka-sort-arrow" aria-hidden="true">
            {active ? isAscending ? "↑" : "↓" : "↕"}
          </span>
        </button>
      </th>
    );
  }

  function changeGroup(id: Group) {
    setGroup(id);
    setQuery("");
    setSort(id === "gaps" || id === "priorities" ? "priority" : "impressions");
    
    setPage(1);
    setError("");
  }

  async function exportWorkbook() {
    setExporting(true);
    setError("");
    try {
      const book = new ExcelJS.Workbook();
      const info = book.addWorksheet("Methodology");
      info.addRow(["AttributeIQ · Quick-Win Keywords"]);
      info.addRow([QUERY_SOURCE]);
      info.addRow([AUDIT_PERIOD]);
      info.addRow(["Twenty keywords selected exclusively from commercially relevant Search Console queries with zero clicks and average positions between 1 and 10. Ordered by commercial relevance, impressions and suitability for optimisation."]);
      info.addRow(["Ten new-page opportunities identified through competitor research and relevance to its core product capabilities."]);
      info.getColumn(1).width = 115;
      [4,5].forEach(row => { info.getRow(row).alignment = { wrapText: true }; info.getRow(row).height = 42; });
      function formatSheet(sheet: ExcelJS.Worksheet, widths: number[]) {
        sheet.views = [{ state: "frozen", ySplit: 1 }];
        sheet.columns.forEach((c,i) => { c.width = widths[i] ?? 22; });
        sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: widths.length } };
        sheet.getRow(1).eachCell(cell => {
          cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
          cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0A2E2E" } };
        });
      }
      const prioritySheet = book.addWorksheet("Top 20 Quick Wins");
      prioritySheet.addRow(["Priority order","Query","Clicks","Impressions","Site CTR","Average Position","Focus","Target Page"]);
      PRIORITIES.forEach(row => prioritySheet.addRow([row.rank,...row.metrics,row.focus,row.target]));
      formatSheet(prioritySheet,[18,85,15,18,15,21,26,75]);
      prioritySheet.getColumn(5).numFmt = "0.00%";
      prioritySheet.getColumn(6).numFmt = "0.00";

      const specs: [string, QueryRow[]][] = [
        ["BOFU keywords 1-20", QUERIES],

        ["BOFU Page 1 no clicks", noClicks],
      ];
      specs.forEach(([name, rows]) => {
        const sheet = book.addWorksheet(name);
        sheet.addRow(["Query", "Clicks", "Impressions", "Site CTR", "Average Position"]);
        rows.forEach(row => sheet.addRow(row));
        formatSheet(sheet,[95,15,18,16,20]);
        sheet.getColumn(4).numFmt = "0.00%";
        sheet.getColumn(5).numFmt = "0.00";
      });
      const gapSheet = book.addWorksheet("Keyword gaps");
      gapSheet.addRow([
        "Target Keyword",
        "Competitor",
        "Competitor Page",
        "Competitor Evidence",
        "Why Create This Page?",
        "Priority"
      ]);
      GAPS.forEach(row => gapSheet.addRow([
        row.keyword,
        row.competitor,
        row.evidenceUrl,
        row.evidence,
        gapRationale(row),
        row.priority
      ]));
      formatSheet(gapSheet, [42, 24, 75, 65, 100, 15]);
      gapSheet.getColumn(4).alignment = { wrapText: true };
      gapSheet.getColumn(5).alignment = { wrapText: true };

      const buffer = await book.xlsx.writeBuffer();
      const href = URL.createObjectURL(new Blob([new Uint8Array(buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      const a = document.createElement("a");
      a.href = href;
      a.download = "AttributeIQ-keyword-strategy.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href),1000);
    } catch {
      setError("Unable to create the workbook. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <section className="tb-page-section tb-pad ka-section" id="keywords">
      <div className="tb-container ka-container">
        <div className="ka-summary">
         
         
 <p>
  AttributeIQ has <strong>{fmt(noClicks.length)} commercially relevant searches with average Google positions between 1 and 10 but no clicks</strong>.
  From these, we’ve shortlisted <strong>{fmt(PRIORITIES.length)} priority keywords</strong> for immediate optimisation based on search visibility, buyer relevance and commercial intent.
</p>

<p style={{ paddingTop: "10px", margin: 0 }}>
  We’ve also identified <strong>{fmt(GAPS.length)} keyword gaps</strong> across SEO attribution, content attribution and content ROI. We recommend creating dedicated pages to capture these opportunities alongside the optimisation of existing content.
</p>
        
        </div>
        <div className="ka-separator" />

        <nav className="ka-tabs" aria-label="Keyword opportunity groups">
          {groupInfo.filter(item => item.id !== "page-one").map(item => (
            <div className="ka-tab-item" key={item.id}>

              <button
                type="button"
                className={`ka-tab-select ${group === item.id ? "is-active" : ""}`}
                aria-pressed={group === item.id}
                onClick={() => changeGroup(item.id)}
              >
                <strong>{item.label}</strong>

                <span>
                  {fmt(item.count)} {item.id === "gaps" ? "candidates" : item.id === "priorities" ? "targets" : "queries"}
{item.id !== "gaps" && ` · ${item.range}`}
                </span>
              </button>

              <button
                type="button"
                className="ka-info-button"
                aria-label={`About ${item.label}`}
                aria-describedby={`ka-tooltip-${item.id}`}
                onMouseEnter={() => setOpenTooltip(item.id)}
                onMouseLeave={() => setOpenTooltip(null)}
                onFocus={() => setOpenTooltip(item.id)}
                onBlur={() => setOpenTooltip(null)}
                onClick={() => setOpenTooltip(item.id)}
                onKeyDown={e => {
                  if (e.key === "Escape") setOpenTooltip(null);
                }}
              >
                <KeywordInfoIcon size={14} />
              </button>

              <div
                id={`ka-tooltip-${item.id}`}
                role="tooltip"
                className={`ka-info-tooltip ${openTooltip === item.id ? "is-visible" : ""}`}
              >
                <strong>{item.label}</strong>
                <p>{KEYWORD_TOOLTIPS[item.id]}</p>
              </div>

            </div>
          ))}
        </nav>

        <div className="ka-controls">
          <label className="ka-search">
            <Search size={18} aria-hidden="true" />
            <input aria-label="Search keywords" placeholder={isGap ? "Search keywords, competitors or pages..." : "Search keywords..."} value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} />
          </label>
          
          <label className="ka-filter">
            <span>Sort by</span>
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
              {isGap ? <option value="priority">Priority</option> : <>
                {isPriority && <option value="priority">Recommended order</option>}
                <option value="impressions">Impressions (high–low)</option>
                <option value="impressions-asc">Impressions (low–high)</option>
                <option value="position">Average position (best first)</option>
                <option value="position-desc">Average position (lowest ranking first)</option>
                <option value="clicks">Clicks (high–low)</option>
                <option value="clicks-asc">Clicks (low–high)</option>
                <option value="ctr">CTR (high–low)</option>
                <option value="ctr-asc">CTR (low–high)</option>
              </>}
              <option value="alphabetical">Keyword A–Z</option>
            </select>
          </label>
        
<button className="ka-export" type="button" disabled={exporting} onClick={exportWorkbook}>
            <Download size={17} /> {exporting ? "Preparing..." : "Export XLSX"}
          </button>
</div>
        {error && <p className="ka-error" role="alert">{error}</p>}



        <div className="ka-card">
          <div className="ka-table-top">
            <strong>{fmt(count)} matching {isPriority ? "quick wins" : isGap ? "opportunities" : "queries"}</strong>
         
          
          </div>
          <div className="ka-table-scroll" tabIndex={0} aria-label="Scrollable keyword findings">
            {isPriority ? (
              <table className="ka-priority-table">
                <thead><tr><th scope="col">Rank</th><th scope="col">Target keyword</th>{metricHeader("Clicks", "clicks")}{metricHeader("Impressions", "impressions")}{metricHeader("Site CTR", "ctr")}{metricHeader("Avg. position", "position")}<th scope="col">Target Page</th></tr></thead>
                <tbody>
                  {visiblePriorities.map(item => (
                    <tr key={item.rank}>
                      <td><span className="ka-rank">{String(item.rank).padStart(2,"0")}</span></td>
                      <td className="ka-priority-keyword"><strong>{item.metrics[0]}</strong>  </td>
                      <td>{fmt(item.metrics[1])}</td>
                      <td>{fmt(item.metrics[2])}</td>
                      <td>{ctr(item.metrics[3])}</td>
                      <td><span className={"ka-position " + (item.metrics[4] <= 10 ? "is-page-one" : "")}>{pos(item.metrics[4])}</span></td>
                      <td className="ka-priority-recommendation"><a href={item.target} target="_blank" rel="noreferrer">{item.target.replace("https://attribute-iq.com","")} <ExternalLink size={12} /></a></td>
                    </tr>
                  ))}
                  {!count && <tr><td colSpan={7} className="ka-empty">No quick wins match your filters.</td></tr>}
                </tbody>
              </table>
            ) : isGap ? (
              <table className="ka-gap-table">
                <thead><tr><th scope="col">Target Keyword</th><th scope="col">Competitor evidence</th><th scope="col">Why Create This Page?</th><th scope="col">Priority</th></tr></thead>
                <tbody>
                  {visibleGaps.map(row => (
                    <tr key={row.keyword}>
                      <td><strong>{row.keyword}</strong></td>
                      <td><a href={row.evidenceUrl} target="_blank" rel="noreferrer">{row.competitor} <ExternalLink size={12} /></a><small>{row.evidence}</small></td>
                      <td className="ka-gap-rationale">{gapRationale(row)}</td>
                      <td><span className={"ka-priority " + (row.priority === "High" ? "is-high" : "")}>{row.priority}</span></td>
                    </tr>
                  ))}
                  {!count && <tr><td colSpan={4} className="ka-empty">No opportunities match your search.</td></tr>}
                </tbody>
              </table>
            ) : (
              <table className="ka-query-table">
                <thead><tr><th scope="col">Query</th>{metricHeader("Clicks", "clicks")}{metricHeader("Impressions", "impressions")}{metricHeader("Site CTR", "ctr")}{metricHeader("Avg. position", "position")}</tr></thead>
                <tbody>
                  {visible.map((row,i) => (
                    <tr key={row[0] + i}>
                      <td className="ka-query">{row[0]}</td>
                      <td>{fmt(row[1])}</td>
                      <td>{fmt(row[2])}</td>
                      <td>{ctr(row[3])}</td>
                      <td><span className={"ka-position " + (row[4] <= 10 ? "is-page-one" : "")}>{pos(row[4])}</span></td>
                    </tr>
                  ))}
                  {!count && <tr><td colSpan={5} className="ka-empty">No queries match your filters.</td></tr>}
                </tbody>
              </table>
            )}
          </div>
          <div className="ka-pagination">
            <span>{count ? ((current - 1) * pageSize + 1) + "–" + Math.min(current * pageSize,count) + " of " + fmt(count) : "0 records"}</span>
            <div>
              <button type="button" aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current-1)}><ChevronLeft size={18} /></button>
              <span>{current} / {pages}</span>
              <button type="button" aria-label="Next page" disabled={current === pages} onClick={() => setPage(current+1)}><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
   
     
      </div>
    </section>
  );
}
