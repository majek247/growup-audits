import { useMemo, useState } from "react";
import ExcelJS from "exceljs";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Download, ExternalLink, Search, Link2 } from "lucide-react";
import { GAINS, LOSSES, GAPS, type Gap } from "./BacklinkAuditData";
import "./KeywordPriorities.css";
import "./BacklinkAudit.css";

const PERIOD = "20 Sep – 18 Dec 2026";
const dateLabel = (date: string) => new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric", timeZone:"UTC" });
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function ProspectDetails({ prospect }: { prospect: Gap }) {
  return <div className="ba-detail">
    <div><span>Recommended approach</span><p>{prospect.approach}</p></div>
    <div><span>Asset to prepare</span><p>{prospect.asset}</p><span>Owner</span><p>{prospect.owner}</p></div>
    <div><span>Before outreach</span><p>{prospect.prerequisite} Confirm competitor backlinks, absence of an existing AttributeIQ link, and editorial relevance.</p><a href={prospect.url} target="_blank" rel="noreferrer">View research source <ExternalLink size={13}/></a></div>
  </div>;
}

export default function BacklinkAudit() {
  const [tab, setTab] = useState<"gains"|"losses"|"gaps">("gains");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("dr");
  const [gapQuery, setGapQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const rows = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return (tab === "gains" ? GAINS : LOSSES).filter(row => Object.values(row).join(" ").toLowerCase().includes(needle)).sort((a,b) => sort === "date" ? b.date.localeCompare(a.date) : sort === "domain" ? a.domain.localeCompare(b.domain) : b.dr - a.dr);
  }, [tab,query,sort]);
  const prospects = useMemo(() => GAPS.map((gap,i) => ({...gap,rank:i+1})).filter(gap =>
    (category === "All categories" || gap.category === category) &&
    Object.values(gap).join(" ").toLowerCase().includes(gapQuery.trim().toLowerCase())
  ), [category,gapQuery]);

  async function exportWorkbook() {
    setExporting(true); setError("");
    try {
      const workbook = new ExcelJS.Workbook();
      const notes = workbook.addWorksheet("Read me");
      notes.addRow(["AttributeIQ · Backlink analysis sample"]);
      notes.addRow(["Gains and losses are fictional examples, using reserved .example domains and illustrative DR, dates and link details."]);
      notes.addRow(["Prospects are real research candidates, not verified competitor backlink gaps. Validate against a backlink export before outreach."]);
      notes.addRow(["Sample period", PERIOD]);
      notes.getColumn(1).width = 125;
      for (const [name,data] of [["Top 10 gains",GAINS],["Top 10 losses",LOSSES]] as const) {
        const sheet = workbook.addWorksheet(name);
        sheet.addRow(["Referring domain","Illustrative referring URL","Sample DR","Target URL","Anchor","Date","Link type","Context","Action"]);
        data.forEach(row => sheet.addRow([row.domain,"https://"+row.domain+row.path,row.dr,row.target,row.anchor,row.date,row.type,row.context,row.action]));
      }
      const gapSheet = workbook.addWorksheet("Top 10 gap prospects");
      gapSheet.addRow(["Rank","Domain","Evidence URL","Category","Why investigate","Priority","Asset","Acquisition approach","Owner","Prerequisite"]);
      GAPS.forEach((gap,i) => gapSheet.addRow([i+1,gap.name,gap.url,gap.category,gap.evidence,gap.priority,gap.asset,gap.approach,gap.owner,gap.prerequisite]));
      workbook.worksheets.slice(1).forEach(sheet => {
        sheet.views = [{state:"frozen",ySplit:1}];
        sheet.autoFilter = {from:{row:1,column:1},to:{row:1,column:sheet.columnCount}};
        sheet.columns.forEach((col,i) => {col.width = i===0?26:42;});
        sheet.getRow(1).eachCell(cell => {cell.font={bold:true,color:{argb:"FFFFFFFF"}};cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF0A2E2E"}};});
      });
      const bytes = await workbook.xlsx.writeBuffer();
      const blob = new Blob([new Uint8Array(bytes)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href=url; a.download="AttributeIQ-sample-backlink-analysis.xlsx"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    } catch {setError("Could not export the workbook. Please try again.");}
    finally {setExporting(false);}
  }

  return <section id="backlinks" className="tb-page-section tb-pad ka-section ba-section">
    <div className="tb-container ka-container">
      <div className="ka-summary">
        <p>Focus on retaining commercially relevant backlinks, recovering valuable lost links and building new coverage around AttributeIQ’s priority product pages. Review the <strong>top 10 gains and losses</strong> over the last 90 days, then assess <strong>10 potential acquisition targets</strong> across software directories, technology partners, editorial publications and communities.</p>
        <div className="ka-summary-source">Last 90 days · {PERIOD} · Illustrative link changes; real research prospects, gap status not verified.</div>
      </div>
      <div className="ka-separator"/>
      <nav className="ka-tabs ba-tabs" aria-label="Backlink analysis categories">
        <button type="button" className={tab==="gains"?"is-active":""} aria-pressed={tab==="gains"} onClick={()=>{setTab("gains");setQuery("");}}>
          <strong><ArrowUpRight size={19}/> Top 10 Gains</strong><span>10 sample referring domains · Last 90 days</span>
        </button>
        <button type="button" className={tab==="losses"?"is-active":""} aria-pressed={tab==="losses"} onClick={()=>{setTab("losses");setQuery("");}}>
          <strong><ArrowDownRight size={19}/> Top 10 Losses</strong><span>10 sample referring domains · Last 90 days</span>
        </button>
        <button type="button" className={tab==="gaps"?"is-active":""} aria-pressed={tab==="gaps"} onClick={()=>{setTab("gaps");setGapQuery("");setCategory("All categories");setExpanded(null);}}>
          <strong><Link2 size={19}/> Backlink Gap</strong><span>10 high-value research prospects</span>
        </button>
      </nav>
      {tab !== "gaps" ? <>
      <div className="ka-controls">
        <label className="ka-search"><Search size={18}/><input aria-label="Search backlinks" placeholder="Search referring domains, anchors or target URLs..." value={query} onChange={e=>setQuery(e.target.value)}/></label>
        <label className="ka-filter">Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="dr">Sample DR (high–low)</option><option value="date">Most recent</option><option value="domain">Domain A–Z</option></select></label>
      </div>
      <div className="ka-toolbar ba-toolbar">
        <span>{tab==="gains"?"Protect relevant newly acquired links.":"Check link status before attempting recovery."}</span>
        <button className="ka-export" type="button" disabled={exporting} onClick={exportWorkbook}><Download size={16}/>{exporting?"Preparing...":"Export XLSX"}</button>
      </div>
      {error && <p className="ka-error" role="alert">{error}</p>}
      <div className="ka-card">
        <div className="ka-table-top"><strong>{rows.length} matching records</strong><span>Illustrative data · DR = sample domain rating</span></div>
        <div className="ka-table-scroll" tabIndex={0} aria-label="Backlink changes table">
          <table className="ba-changes-table">
            <thead><tr><th>Referring domain / page</th><th>Sample DR</th><th>Target URL / anchor</th><th>{tab==="gains"?"First seen":"Lost on"}</th><th>Link type</th><th>Recommended action</th></tr></thead>
            <tbody>{rows.map(row=><tr key={row.domain}>
              <td><strong>{row.domain}</strong><small>{row.path}</small></td>
              <td><span className="ba-dr">{row.dr}</span><div className="ba-dr-track" aria-hidden="true"><i style={{width:row.dr+"%"}}/></div></td>
              <td><a href={row.target} target="_blank" rel="noreferrer">{row.target.replace("https://attribute-iq.com","")||"/"} <ExternalLink size={12}/></a><small>Anchor: {row.anchor}</small></td>
              <td className="ba-date">{dateLabel(row.date)}</td>
              <td><span className={"ba-link-type "+(row.type==="Follow"?"is-follow":"")}>{row.type}</span></td>
              <td><strong>{row.context}</strong><small>{row.action}</small></td>
            </tr>)}
            {!rows.length&&<tr><td className="ka-empty" colSpan={6}>No backlinks match your search.</td></tr>}</tbody>
          </table>
        </div>
      </div>

      </> : <>
      <div className="ba-gap-tab">
        <div className="ka-controls">
          <label className="ka-search"><Search size={18}/><input aria-label="Search backlink prospects" placeholder="Search domains, opportunities or acquisition ideas..." value={gapQuery} onChange={e=>setGapQuery(e.target.value)}/></label>
          <label className="ka-filter">Category<select value={category} onChange={e=>setCategory(e.target.value)}>{["All categories","Software directory","Technology partner","Editorial","Community & events"].map(c=><option key={c}>{c}</option>)}</select></label>
        </div>
        <div className="ka-toolbar ba-toolbar">
          <span>Top 10 high-value domains to investigate for acquisition.</span>
          <button className="ka-export" type="button" disabled={exporting} onClick={exportWorkbook}><Download size={16}/>{exporting?"Preparing...":"Export XLSX"}</button>
        </div>
        {error && <p className="ka-error" role="alert">{error}</p>}
        <div className="ka-card">
          <div className="ka-table-top"><strong>{prospects.length} research prospects</strong><span>Editorial priority · Not verified backlink gaps</span></div>
          <div className="ka-table-scroll" tabIndex={0} aria-label="Backlink gap research prospects">
            <table className="ba-gap-table">
              <thead><tr><th>Rank</th><th>Prospect</th><th>Opportunity</th><th>Evidence / relevance</th><th>Priority</th><th>Acquisition plan</th></tr></thead>
              <tbody>{prospects.map(gap=><GapRows key={gap.name} gap={gap} expanded={expanded===gap.name} toggle={()=>setExpanded(expanded===gap.name?null:gap.name)}/>)}
              {!prospects.length&&<tr><td colSpan={6} className="ka-empty">No prospects match your filters.</td></tr>}</tbody>
            </table>
          </div>
        </div>
        <p className="ka-footnote">Priorities reflect editorial assessment of commercial relevance and feasibility, not measured Domain Rating. No placements are guaranteed. Check existing and competitor backlinks, link attributes, editorial requirements and integration availability before outreach.</p>
      </div>
      </>}
    </div>
  </section>;
}

function GapRows({gap,expanded,toggle}:{gap:Gap & {rank:number};expanded:boolean;toggle:()=>void}) {
  return <>
    <tr>
      <td><span className="ka-rank">{String(gap.rank).padStart(2,"0")}</span></td>
      <td><strong>{gap.name}</strong><a href={gap.url} target="_blank" rel="noreferrer">{host(gap.url)} <ExternalLink size={12}/></a></td>
      <td><strong>{gap.asset}</strong><small>{gap.category}</small></td>
      <td>{gap.evidence}</td>
      <td><span className={"ka-priority "+(gap.priority==="High"?"is-high":"")}>{gap.priority}</span></td>
      <td><button className="ba-expand" type="button" aria-expanded={expanded} onClick={toggle}>{expanded?"Close":"View plan"} <ChevronDown size={16} className={expanded?"is-open":""}/></button></td>
    </tr>
    {expanded&&<tr className="ba-expanded"><td colSpan={6}><ProspectDetails prospect={gap}/></td></tr>}
  </>;
}
