import { useMemo, useState } from "react";
import ExcelJS from "exceljs";
import { ChevronLeft, ChevronRight, Download, Search, ExternalLink } from "lucide-react";
import { QUERIES, GAPS, PRIORITIES, PRIORITY_NOTE, QUERY_SOURCE, AUDIT_PERIOD, SCREENING_NOTE, GAP_NOTE, type QueryRow } from "./KeywordAuditData";
import "./KeywordPriorities.css";

type Group = "priorities" | "all" | "page-one" | "no-clicks" | "gaps";
const PAGE_SIZE = 15;
const fmt = (n: number) => n.toLocaleString("en-GB");
const ctr = (n: number) => (n * 100).toFixed(2) + "%";
const pos = (n: number) => n.toFixed(2);
const pageOne = QUERIES.filter(row => row[4] <= 10);
const noClicks = pageOne.filter(row => row[1] === 0);
const groupInfo = [
  { id: "priorities" as const, label: "Top 20 Priorities", range: "Recommended first wave", count: PRIORITIES.length },
  { id: "all" as const, label: "BOFU keywords", range: "Position 1–20", count: QUERIES.length },
  { id: "page-one" as const, label: "Page 1", range: "Position 1–10", count: pageOne.length },
  { id: "no-clicks" as const, label: "Page 1 · No clicks", range: "Position 1–10 · 0 clicks", count: noClicks.length },
  { id: "gaps" as const, label: "Keyword gaps", range: "Competitor coverage", count: GAPS.length },
];
const descriptions: Record<Group, string> = {
  priorities: "Start here. Twenty distinct search intents, prioritised by commercial relevance, measured impressions, CTR opportunity, ranking distance and existing page coverage. Verify the actual ranking URL before implementing changes.",
  all: "Prioritise relevant searches already gaining visibility; investigate the actual ranking URL in Search Console before changing a page.",
  "page-one": "Protect existing visibility and improve how your page answers commercial intent. Average position is a proxy for Page 1, not a live ranking check.",
  "no-clicks": "Start with high-impression queries. Inspect the live results, actual landing page, title and snippet, then test changes against the baseline.",
  gaps: "Competitor pages demonstrate coverage of these topics. Validate search demand, rankings and product fit before commissioning new pages.",
};
function getQueries(group: Group): QueryRow[] {
  return group === "page-one" ? pageOne : group === "no-clicks" ? noClicks : QUERIES;
}

export default function KeywordPriorities() {
  const [group, setGroup] = useState<Group>("priorities");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("priority");
  const [threshold, setThreshold] = useState(0);
  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [showMethod, setShowMethod] = useState(false);

  const isGap = group === "gaps";
  const isPriority = group === "priorities";
  const activeInfo = groupInfo.find(item => item.id === group)!;
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const r = getQueries(group).filter(row => row[0].replace(/\s+/g, " ").toLowerCase().includes(needle) && row[2] >= threshold);
    return [...r].sort((a, b) => {
      if (sort === "position") return a[4] - b[4] || b[2] - a[2];
      if (sort === "clicks") return b[1] - a[1] || b[2] - a[2];
      if (sort === "ctr") return b[3] - a[3] || b[2] - a[2];
      if (sort === "alphabetical") return a[0].localeCompare(b[0]);
      return b[2] - a[2] || a[4] - b[4];
    });
  }, [group, query, sort, threshold]);
  const filteredGaps = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = GAPS.filter(row => Object.values(row).some(value => value.toLowerCase().includes(q)));
    return [...rows].sort((a,b) => sort === "alphabetical" ? a.keyword.localeCompare(b.keyword) : (a.priority === b.priority ? 0 : a.priority === "High" ? -1 : 1));
  }, [query, sort]);
  const filteredPriorities = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const rows = PRIORITIES.filter(item =>
      [item.metrics[0], item.target, item.focus, item.recommendation].some(value => value.toLowerCase().includes(needle)) && item.metrics[2] >= threshold
    );
    return [...rows].sort((a,b) => {
      if (sort === "impressions") return b.metrics[2] - a.metrics[2] || a.rank - b.rank;
      if (sort === "position") return a.metrics[4] - b.metrics[4] || a.rank - b.rank;
      if (sort === "clicks") return b.metrics[1] - a.metrics[1] || a.rank - b.rank;
      if (sort === "ctr") return b.metrics[3] - a.metrics[3] || a.rank - b.rank;
      if (sort === "alphabetical") return a.metrics[0].localeCompare(b.metrics[0]);
      return a.rank - b.rank;
    });
  }, [query, sort, threshold]);
  const count = isPriority ? filteredPriorities.length : isGap ? filteredGaps.length : filtered.length;
  const pageSize = isPriority ? 20 : PAGE_SIZE;
  const pages = Math.max(1, Math.ceil(count / pageSize));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const visibleGaps = filteredGaps.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const visiblePriorities = filteredPriorities.slice((current - 1) * pageSize, current * pageSize);

  function changeGroup(id: Group) {
    setGroup(id);
    setQuery("");
    setSort(id === "gaps" || id === "priorities" ? "priority" : "impressions");
    setThreshold(0);
    setPage(1);
    setError("");
  }

  async function exportWorkbook() {
    setExporting(true);
    setError("");
    try {
      const book = new ExcelJS.Workbook();
      const info = book.addWorksheet("Methodology");
      info.addRow(["AttributeIQ · Keyword Priorities"]);
      info.addRow([QUERY_SOURCE]);
      info.addRow([AUDIT_PERIOD]);
      info.addRow([SCREENING_NOTE]);
      info.addRow([GAP_NOTE]);
      info.addRow([PRIORITY_NOTE]);
      info.getColumn(1).width = 115;
      [4,5,6].forEach(row => { info.getRow(row).alignment = { wrapText: true }; info.getRow(row).height = 75; });
      function formatSheet(sheet: ExcelJS.Worksheet, widths: number[]) {
        sheet.views = [{ state: "frozen", ySplit: 1 }];
        sheet.columns.forEach((c,i) => { c.width = widths[i] ?? 22; });
        sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: widths.length } };
        sheet.getRow(1).eachCell(cell => {
          cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
          cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0A2E2E" } };
        });
      }
      const prioritySheet = book.addWorksheet("Top 20 priorities");
      prioritySheet.addRow(["Priority order","Query","Clicks","Impressions","Site CTR","Average Position","Focus","Suggested target URL","Recommended action"]);
      PRIORITIES.forEach(row => prioritySheet.addRow([row.rank,...row.metrics,row.focus,row.target,row.recommendation]));
      formatSheet(prioritySheet,[18,85,15,18,15,21,26,75,100]);
      prioritySheet.getColumn(5).numFmt = "0.00%";
      prioritySheet.getColumn(6).numFmt = "0.00";

      const specs: [string, QueryRow[]][] = [
        ["BOFU keywords 1-20", QUERIES],
        ["BOFU Page 1", pageOne],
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
      gapSheet.addRow(["Keyword","Intent","AttributeIQ in export","Volume","Difficulty","Competitor","Competitor page","Coverage evidence","Suggested existing target","Action","Priority","Recommendation"]);
      GAPS.forEach(row => gapSheet.addRow([row.keyword,row.intent,"Exact phrase not found","Not measured","Not measured",row.competitor,row.evidenceUrl,row.evidence,row.target,row.action,row.priority,row.recommendation]));
      formatSheet(gapSheet,[48,17,28,18,18,20,75,50,75,26,15,100]);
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
            AttributeIQ has <strong>{fmt(QUERIES.length)} screened commercial queries</strong> within average positions 1–20.
            Of these, <strong>{fmt(noClicks.length)} sit within positions 1–10 without a click</strong>.
            Start with the 20 recommended priorities below, led by “cometly alternatives” (13,515 impressions, position 6.41, zero clicks), then use the supporting query and gap tabs for deeper research.
          </p>
          <div className="ka-summary-source">{QUERY_SOURCE} · {AUDIT_PERIOD}</div>
        </div>
        <div className="ka-separator" />

        <nav className="ka-tabs" aria-label="Keyword opportunity groups">
          {groupInfo.map(item => (
            <button type="button" key={item.id} className={group === item.id ? "is-active" : ""} aria-pressed={group === item.id} onClick={() => changeGroup(item.id)}>
              <strong>{item.label}</strong>
              <span>{fmt(item.count)} {item.id === "gaps" ? "candidates" : item.id === "priorities" ? "targets" : "queries"} · {item.range}</span>
            </button>
          ))}
        </nav>

        <div className="ka-controls">
          <label className="ka-search">
            <Search size={18} aria-hidden="true" />
            <input aria-label="Search keywords" placeholder={isGap ? "Search keywords, competitors or pages..." : "Search keywords..."} value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} />
          </label>
          {!isGap && <label className="ka-filter">
            <span>Impressions</span>
            <select value={threshold} onChange={e => { setThreshold(Number(e.target.value)); setPage(1); }}>
              <option value={0}>All impressions</option>
              <option value={25}>25+</option>
              <option value={50}>50+</option>
              <option value={100}>100+</option>
              <option value={500}>500+</option>
            </select>
          </label>}
          <label className="ka-filter">
            <span>Sort by</span>
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
              {isGap ? <option value="priority">Priority</option> : <>
                {isPriority && <option value="priority">Recommended order</option>}
                <option value="impressions">Impressions (high–low)</option>
                <option value="position">Average position (best first)</option>
                <option value="clicks">Clicks (high–low)</option>
                <option value="ctr">CTR (high–low)</option>
              </>}
              <option value="alphabetical">Keyword A–Z</option>
            </select>
          </label>
        </div>
        <div className="ka-toolbar">
          <button className="ka-method-toggle" type="button" aria-expanded={showMethod} onClick={() => setShowMethod(!showMethod)}>
            {showMethod ? "Hide methodology" : "Data & methodology"}
          </button>
          <button className="ka-export" type="button" disabled={exporting} onClick={exportWorkbook}>
            <Download size={17} /> {exporting ? "Preparing..." : "Export XLSX"}
          </button>
        </div>
        {error && <p className="ka-error" role="alert">{error}</p>}
        {showMethod && <div className="ka-method"><p>{SCREENING_NOTE}</p><p>{GAP_NOTE}</p><p>{PRIORITY_NOTE}</p></div>}

        <div className="ka-context">
          <strong>{activeInfo.label}</strong>
          <p>{descriptions[group]}</p>
          {isPriority && <p className="ka-gap-note">Includes selected strategic queries beyond position 20. Suggested targets are existing sitemap URLs, not measured landing-page assignments.</p>}
          {isGap && <p className="ka-gap-note">Exact phrases are absent from the supplied query export, not proven ranking gaps. Search volume, difficulty and competitor positions are unverified.</p>}
        </div>
        <div className="ka-card">
          <div className="ka-table-top">
            <strong>{fmt(count)} matching {isPriority ? "priorities" : isGap ? "opportunities" : "queries"}</strong>
            <span>{isPriority ? "Actual Search Console metrics · recommended actions" : isGap ? "Competitor page coverage · research candidates" : "Actual Search Console data"}</span>
          </div>
          <div className="ka-table-scroll" tabIndex={0} aria-label="Scrollable keyword findings">
            {isPriority ? (
              <table className="ka-priority-table">
                <thead><tr><th scope="col">Rank</th><th scope="col">Target keyword</th><th scope="col">Clicks</th><th scope="col">Impressions</th><th scope="col">Site CTR</th><th scope="col">Avg. position</th><th scope="col">Recommended page &amp; action</th></tr></thead>
                <tbody>
                  {visiblePriorities.map(item => (
                    <tr key={item.rank}>
                      <td><span className="ka-rank">{String(item.rank).padStart(2,"0")}</span></td>
                      <td className="ka-priority-keyword"><strong>{item.metrics[0]}</strong><span className="ka-priority-focus">{item.focus}</span></td>
                      <td>{fmt(item.metrics[1])}</td>
                      <td>{fmt(item.metrics[2])}</td>
                      <td>{ctr(item.metrics[3])}</td>
                      <td><span className={"ka-position " + (item.metrics[4] <= 10 ? "is-page-one" : "")}>{pos(item.metrics[4])}</span></td>
                      <td className="ka-priority-recommendation"><a href={item.target} target="_blank" rel="noreferrer">{item.target.replace("https://attribute-iq.com","")} <ExternalLink size={12} /></a><small>{item.recommendation}</small></td>
                    </tr>
                  ))}
                  {!count && <tr><td colSpan={7} className="ka-empty">No priorities match your filters.</td></tr>}
                </tbody>
              </table>
            ) : isGap ? (
              <table className="ka-gap-table">
                <thead><tr><th scope="col">Keyword / intent</th><th scope="col">Competitor evidence</th><th scope="col">AttributeIQ opportunity</th><th scope="col">Priority</th></tr></thead>
                <tbody>
                  {visibleGaps.map(row => (
                    <tr key={row.keyword}>
                      <td><strong>{row.keyword}</strong><small>{row.intent} · Exact phrase not in export</small></td>
                      <td><a href={row.evidenceUrl} target="_blank" rel="noreferrer">{row.competitor} <ExternalLink size={12} /></a><small>{row.evidence}</small></td>
                      <td><span className="ka-action">{row.action}</span><a className="ka-target" href={row.target} target="_blank" rel="noreferrer">{row.target.replace("https://attribute-iq.com","")}</a><small>{row.recommendation}</small></td>
                      <td><span className={"ka-priority " + (row.priority === "High" ? "is-high" : "")}>{row.priority}</span></td>
                    </tr>
                  ))}
                  {!count && <tr><td colSpan={4} className="ka-empty">No opportunities match your search.</td></tr>}
                </tbody>
              </table>
            ) : (
              <table className="ka-query-table">
                <thead><tr><th scope="col">Query</th><th scope="col">Clicks</th><th scope="col">Impressions</th><th scope="col">Site CTR</th><th scope="col">Average position</th></tr></thead>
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
        <p className="ka-footnote">The three query evidence tabs are overlapping views of the same screened queries. The Top 20 list is a distinct recommended shortlist drawn from the full export. Average position does not guarantee a fixed Google ranking; impressions are not keyword search volume.</p>
      </div>
    </section>
  );
}
