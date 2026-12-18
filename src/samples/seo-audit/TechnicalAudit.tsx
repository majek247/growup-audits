import { useMemo, useState } from "react";
import ExcelJS from "exceljs";
import { ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { ISSUE_GROUPS, SAMPLE_NOTE, type Cell } from "./TechnicalAuditData";
import "./TechnicalAudit.css";

const PAGE_SIZE = 15;

function textCell(value: Cell, column: string) {
  if (value === "") return <span className="ta-empty">Missing</span>;
  if (column === "Status") return <span className="ta-status">{value}</span>;
  if (column === "URL") return <span className="ta-url">{value}</span>;
  return value;
}

export default function TechnicalAudit() {
  const [active, setActive] = useState("missing-h1");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("source");
   
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  const group = ISSUE_GROUPS.find((item) => item.id === active) ?? ISSUE_GROUPS[0];
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const rows = (group.rows ?? []).filter((row) =>
      row.some((value) => String(value).toLowerCase().includes(needle))
    );
    if (sort === "url-asc") return [...rows].sort((a,b) => String(a[0]).localeCompare(String(b[0])));
    if (sort === "url-desc") return [...rows].sort((a,b) => String(b[0]).localeCompare(String(a[0])));
    if (sort === "length") {
      const index = group.columns.findIndex(c => c === "Title length" || c === "Description length");
      if (index >= 0) return [...rows].sort((a,b) => Number(b[index]) - Number(a[index]));
    }
    if (sort === "date") return [...rows].sort((a,b) => String(b[1]).localeCompare(String(a[1])));
    return rows;
  }, [group, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
   

  function selectGroup(id: string) {
    setActive(id);
    setPage(1);
    setQuery("");
    setSort("source");
    setExportError("");
  }

  async function exportAll() {
    setExporting(true);
    setExportError("");
    try {
      const workbook = new ExcelJS.Workbook();
      const overview = workbook.addWorksheet("Overview");
      overview.addRow(["Illustrative technical SEO audit", "AttributeIQ"]);
      overview.addRow([SAMPLE_NOTE]);
      overview.addRow(["Issue", "Records"]);
      for (const item of ISSUE_GROUPS) {
        overview.addRow([item.label, item.rows?.length ?? "Not supplied"]);
        if (!item.rows) continue;
        const sheet = workbook.addWorksheet(item.sheet);
        sheet.addRow(item.columns);
        item.rows.forEach(row => sheet.addRow(row));
        sheet.views = [{ state: "frozen", ySplit: 1 }];
        sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: item.columns.length } };
        sheet.columns.forEach((column, i) => { column.width = i === 0 ? 85 : item.columns[i].includes("description") || item.columns[i] === "Page title" ? 78 : 20; });
        sheet.getRow(1).eachCell(cell => {
          cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
          cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0A2E2E" } };
        });
      }
      overview.getColumn(1).width = 100;
      overview.getColumn(2).width = 26;
      overview.getRow(2).alignment = { wrapText: true };
      overview.getRow(2).height = 58;
      const buffer = await workbook.xlsx.writeBuffer();
      const objectUrl = URL.createObjectURL(new Blob([new Uint8Array(buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "AttributeIQ-illustrative-technical-seo.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      setExportError("The export could not be created. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <section id="technical-seo" className="tb-page-section tb-pad ta-section">
      <div className="tb-container ta-container">
     
     
    <div className="ta-summary">
  <p>
    Three areas warrant attention this quarter:{" "}
    <strong>14 missing meta descriptions</strong>,{" "}
    <strong>12 potentially overlong page titles</strong> and{" "}
    <strong>9 crawled but unindexed URLs</strong>.
    Prioritising commercially relevant pages could improve
    search visibility and click-through rates, subject to
    validation. These findings are illustrative.
  </p>
</div>

<div className="ta-separator" />
        <nav className="ta-tabs" aria-label="Technical issue categories">
          {ISSUE_GROUPS.map((item) => (
            <button type="button" key={item.id} aria-pressed={active === item.id} className={active === item.id ? "is-active" : ""} onClick={() => selectGroup(item.id)}>
              <strong>{item.tab}</strong>
              <small>{item.rows === null ? "Not supplied" : item.rows.length + " records"}</small>
            </button>
          ))}
        </nav>

        <div className="ta-controls">
          <label className="ta-search">
            <Search size={17} aria-hidden="true" />
            <input aria-label="Search technical findings" placeholder="Search URLs, titles or findings..." value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} />
          </label>
          <label className="ta-sort">
            <span>Sort by</span>
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
              <option value="source">Original order</option>
              <option value="url-asc">URL A–Z</option>
              <option value="url-desc">URL Z–A</option>
              {group.columns.some(c => c.includes("length")) && <option value="length">Longest first</option>}
              {group.columns.includes("Last crawled") && <option value="date">Most recently crawled</option>}
            </select>
          </label>
        </div>

        <div className="ta-export-row">
  <button
    className="ta-export"
    type="button"
    onClick={exportAll}
    disabled={exporting}
  >
    <Download size={17} />
    {exporting ? "Preparing..." : "Export XLSX"}
  </button>
</div>

{exportError && (
  <p role="alert" className="ta-error">
    {exportError}
  </p>
)}

<div className="ta-context">
          <div>
            <h3>{group.label}</h3>
            <p>{group.description}</p>
          </div>
          <div className="ta-action">
            <strong>Recommended action</strong>
            <p>{group.recommendation}</p>
          </div>
        </div>
        <div className="ta-table-card">
          <div className="ta-table-head">
            <strong>{group.rows === null ? "No source data" : filtered.length.toLocaleString() + " matching records"}</strong>
            <span>Illustrative data</span>
          </div>
          <div className="ta-table-scroll" tabIndex={0} aria-label="Scroll technical findings table">
            <table>
              <thead><tr>{group.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
              <tbody>
                {visible.map((row, i) => (
                  <tr key={active + "-" + currentPage + "-" + i}>
                    {group.columns.map((column, j) => (
                      <td key={column} className={typeof row[j] === "number" ? "ta-number" : ""}>{textCell(row[j] ?? "", column)}</td>
                    ))}
                  </tr>
                ))}
                {visible.length === 0 && <tr><td className="ta-no-results" colSpan={group.columns.length}>{group.rows === null ? "This issue category was not included in the reference workbook. No findings are assumed." : "No records match your search."}</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="ta-pagination">
            <span>{filtered.length ? ((currentPage - 1) * PAGE_SIZE + 1) + "–" + Math.min(currentPage * PAGE_SIZE, filtered.length) + " of " + filtered.length : "0 records"}</span>
            <div>
              <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={17} /></button>
              <span>{currentPage} / {pages}</span>
              <button type="button" aria-label="Next page" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}><ChevronRight size={17} /></button>
            </div>
          </div>
        </div>

        <p className="ta-footnote">Prioritise confirmed issues on indexable, commercially relevant pages before making site-wide changes.</p>
      </div>
    </section>
  );
}
