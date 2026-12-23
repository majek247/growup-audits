import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useMemo, useState } from "react";
import ExcelJS from "exceljs";
import { ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { ISSUE_GROUPS, type Cell } from "./TechnicalAuditData";
import "./TechnicalAudit.css";

const PAGE_SIZE = 15;

const TECHNICAL_TOOLTIPS: Record<string, string> = {
  "missing-title":
    "These pages have no title tag. A title helps search engines and potential customers understand what the page is about.",

  "long-title":
    "These page titles exceed 60 characters. Longer titles may be shortened in search results, hiding important information that could encourage someone to click.",

  "missing-meta":
    "These pages have no meta description. A well-written description can help explain what someone will find on the page before they visit it.",

  "long-meta":
    "These meta descriptions exceed 155 characters. Longer descriptions may be shortened in search results, making the message less clear.",

  "missing-h1":
    "These pages have no main heading. An H1 helps visitors understand the primary topic of a page and makes its content easier to navigate.",

  "multiple-h1":
    "As a best practice, each page should have one descriptive H1 that establishes its primary topic, with H2s and H3s used to organise supporting content.",

  "not-indexed":
    "Google has discovered and crawled these pages but has not indexed them. Until they are indexed, they cannot normally appear in Google search results.",

  "404":
    "These URLs return a page-not-found error. Check whether each page should be restored, redirected to a relevant replacement or intentionally left removed."
};

function TechnicalIssueTooltip({
  id,
  label,
}: {
  id: string;
  label: string;
}) {
  const iconRef = useRef<HTMLSpanElement>(null);

  const [position, setPosition] = useState<{
    left: number;
    top: number;
    width: number;
    above: boolean;
  } | null>(null);

  const description = TECHNICAL_TOOLTIPS[id];

  function showTooltip() {
    if (!iconRef.current || !description) return;

    const rect = iconRef.current.getBoundingClientRect();

    const width = Math.min(
      300,
      window.innerWidth - 24
    );

    const above =
      window.innerHeight - rect.bottom < 190;

    const left = Math.max(
      12,
      Math.min(
        rect.left + rect.width / 2 - width / 2,
        window.innerWidth - width - 12
      )
    );

    setPosition({
      left,
      top: above ? rect.top - 10 : rect.bottom + 10,
      width,
      above,
    });
  }

  function hideTooltip() {
    setPosition(null);
  }

  useEffect(() => {
    const button =
      iconRef.current?.closest("button");

    if (!button) return;

    function handleFocus() {
      if (button?.matches(":focus-visible")) {
        showTooltip();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        hideTooltip();
      }
    }

    button.addEventListener("focus", handleFocus);
    button.addEventListener("blur", hideTooltip);

    window.addEventListener(
      "scroll",
      hideTooltip,
      true
    );

    window.addEventListener(
      "resize",
      hideTooltip
    );

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      button.removeEventListener("focus", handleFocus);
      button.removeEventListener("blur", hideTooltip);

      window.removeEventListener(
        "scroll",
        hideTooltip,
        true
      );

      window.removeEventListener(
        "resize",
        hideTooltip
      );

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [id, description]);

  if (!description) return null;

  return (
    <>
      <span
        ref={iconRef}
        className="ta-info-icon"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        aria-hidden="true"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </svg>
      </span>

      <span className="ta-tooltip-sr">
        {description}
      </span>

      {position &&
        createPortal(
          <div
            className="ta-floating-tooltip"
            aria-hidden="true"
            style={{
              left: position.left,
              top: position.top,
              width: position.width,
              transform: position.above
                ? "translateY(-100%)"
                : "none",
            }}
          >
            <strong>{label}</strong>
            <p>{description}</p>
          </div>,
          document.body
        )}
    </>
  );
}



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
      const overview = workbook.addWorksheet("Overview (Sample)");

      overview.addRow(["Issue", "Records"]);

      overview.views = [
        { state: "frozen", ySplit: 1 }
      ];

      overview.autoFilter = "A1:B1";

      overview.getRow(1).height = 23;

      overview.getRow(1).eachCell(cell => {
        cell.font = {
          bold: true,
          color: { argb: "FFFFFFFF" }
        };

        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FF0A2E2E" }
        };

        cell.alignment = {
          vertical: "middle"
        };
      });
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
      overview.getColumn(1).width = 48;
      overview.getColumn(2).width = 16;

      const buffer = await workbook.xlsx.writeBuffer();
      const objectUrl = URL.createObjectURL(new Blob([new Uint8Array(buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "AttributeIQ-technical-seo.xlsx";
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
The most pressing technical issue is the<strong> 9 pages that remain outside Google’s index.</strong> We would recommend establishing whether these pages serve commercially important searches before addressing <strong>missing descriptions and lengthy titles</strong> as part of the wider keyword optimisation work.
  </p>
</div>

<div className="ta-separator" />
        <nav className="ta-tabs" aria-label="Technical issue categories">
          {ISSUE_GROUPS.map((item) => (
            <button type="button" key={item.id} aria-pressed={active === item.id} className={active === item.id ? "is-active" : ""} onClick={() => selectGroup(item.id)}>
              <div className="ta-tab-label">
                <strong>{item.tab}</strong>

                <TechnicalIssueTooltip
                  id={item.id}
                  label={item.tab}
                />
              </div>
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


        <div className="ta-recommendation-strip">
          <span className="ta-recommendation-icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="4" width="14" height="17" rx="2" />
              <rect x="9" y="2" width="6" height="4" rx="1" />
              <path d="m9 13 2 2 4-4" />
            </svg>
          </span>

          <div className="ta-recommendation-copy">
            <strong>Recommended action</strong>
            <p>{group.recommendation}</p>
          </div>
        </div>

        <div className="ta-table-card">
          <div className="ta-table-head">
            <div className="ta-results-heading">
              <h3>{group.label}</h3>
              <small>
                {group.rows === null
                  ? "No source data"
                  : filtered.length.toLocaleString() + " matching records"}
              </small>
            </div>
            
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


    
      </div>
    </section>
  );
}
