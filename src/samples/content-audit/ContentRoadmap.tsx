import { Fragment, useState } from "react";
import ExcelJS from "exceljs";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import "../seo-audit/Roadmap.css";
import "./ContentStandalone.css";
import { phases } from "./ContentRoadmapData";

const total = phases.reduce((n,p)=>n+p.initiatives.length,0);
const order = (phase:number,index:number) => phases.slice(0,phase).reduce((n,p)=>n+p.initiatives.length,0)+index+1;
const pad = (n:number)=>String(n).padStart(2,"0");

export default function ContentRoadmap({onNavigate}:{onNavigate?:(id:string)=>void}){
  const [active,setActive]=useState(0);
  const [expanded,setExpanded]=useState<number|null>(null);
  const [exporting,setExporting]=useState(false);
  const [error,setError]=useState("");
  const phase=phases[active];

  async function download(){
    setExporting(true);setError("");
    try{
      const wb=new ExcelJS.Workbook();
      const sheet=wb.addWorksheet("90-Day Roadmap");
      sheet.addRow(["Priority","Phase","Days","Timing","Initiative","Suggested owner","Audit section","Why it matters","Implementation","Success measure","Completion criteria"]);
      phases.forEach((p,pi)=>p.initiatives.forEach((t,i)=>sheet.addRow([order(pi,i),p.title,p.days,t.timing,t.title,t.owner,t.source,t.reason,t.tasks.map(x=>"• "+x).join("\n"),t.measure,t.done])));
      sheet.columns.forEach((c,i)=>{c.width=[12,31,15,18,50,28,34,65,82,60,65][i];});
      sheet.views=[{state:"frozen",ySplit:1}];
      sheet.autoFilter={from:{row:1,column:1},to:{row:1+total,column:11}};
      sheet.getRow(1).eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF10383D"}};});
      for(let i=2;i<=sheet.rowCount;i++){const row=sheet.getRow(i);row.height=105;row.alignment={vertical:"top",wrapText:true};}
      const note=wb.addWorksheet("Scope");
      note.addRows([["Planning basis","Sample audit recommendations; owners and timing are proposed. Validate technical findings and product claims before implementing."],["Measurement","Review page-level search performance alongside measurable trials and qualified leads. No search or conversion uplift is guaranteed."],["Phase gate","Validate product facts and query overlap before publishing changes or approving redirects. Measurement starts in week 1."],["Timing","Weeks 1–13 represent the 90-day planning window; later work depends on delivery and available resources."]]);
      note.getColumn(1).width=24;note.getColumn(2).width=110;note.getColumn(2).alignment={wrapText:true};
      const buffer=await wb.xlsx.writeBuffer();
      const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
      const a=document.createElement("a");a.href=url;a.download="AttributeIQ-90-day-content-roadmap.xlsx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch{setError("The Excel plan could not be exported. Please try again.");}
    finally{setExporting(false);}
  }

  return <section id="roadmap" className="tb-page-section tb-pad grm-section gcr-section">
    <div className="tb-container ka-container grm-container">
      <header className="grm-heading">
        <div><h2>90-Day Content Roadmap</h2><p>A prioritised plan for improving existing commercial content, resolving overlap and measuring results.</p></div>
        <button type="button" className="grm-export" disabled={exporting} onClick={download}><Download size={16}/>{exporting?"Exporting…":"Export Excel plan"}</button>
      </header>
      {error&&<p className="grm-error" role="alert">{error}</p>}
      <div className="grm-context">
        <p>The initial priority over the next 90 days should be to <strong>improve the homepage, pricing and product pages that buyers use to evaluate AttributeIQ.</strong> From there, work through the existing software comparisons, develop the multi-touch attribution buying guide and review overlapping articles before deciding whether further content is needed.</p>
      </div>
      <div className="grm-phases" role="group" aria-label="Roadmap phase">
        {phases.map((p,i)=><button type="button" key={p.days} className={"grm-phase"+(active===i?" is-active":"")} aria-pressed={active===i} onClick={()=>{setActive(i);setExpanded(null);}}>
          <span className="grm-phase-meta">{p.days}<ArrowRight size={16}/></span>
          <strong>{p.title}</strong><span className="grm-phase-copy">{p.focus}</span>
        </button>)}
      </div>
      <section className="grm-panel" aria-label={phase.title}>
        <header className="grm-panel-head"><div><small>{phase.days}</small><h3>{phase.title}</h3><p>{phase.goal}</p></div><span className="grm-count">{phase.initiatives.length} initiatives</span></header>
        <div className="grm-scroll">
          <table className="grm-table">
            <thead><tr><th scope="col">Priority</th><th scope="col">Initiative</th><th scope="col">Suggested owner</th><th scope="col">Timing</th><th scope="col"><span className="grm-sr">Details</span></th></tr></thead>
            <tbody>{phase.initiatives.map((t,i)=>{
              const n=order(active,i),open=expanded===n;
              return <Fragment key={n}>
                <tr className={open?"grm-active":""}>
                  <td className="grm-order">{pad(n)}</td><td><strong>{t.title}</strong><small>{t.source}</small></td><td>{t.owner}</td><td className="grm-timing">{t.timing}</td>
                  <td><button className="grm-expand" type="button" aria-expanded={open} aria-controls={"grm-detail-"+n} aria-label={(open?"Close ":"Expand ")+t.title} onClick={()=>setExpanded(open?null:n)}><ChevronDown size={18}/></button></td>
                </tr>
                <tr id={"grm-detail-"+n} className="grm-detail-row" hidden={!open}><td colSpan={5}>{open&&<article className="grm-detail">
                  <div className="grm-detail-heading"><h4>{t.title}</h4>{onNavigate&&<button type="button" className="grm-evidence" onClick={()=>onNavigate(t.section)}>View supporting audit <ArrowRight size={15}/></button>}</div>
                  <p className="grm-reason">{t.reason}</p>
                  <h5>What to implement</h5><ul>{t.tasks.map(task=><li key={task}>{task}</li>)}</ul>
                  <div className="grm-measures"><div><h5>How to measure success</h5><p>{t.measure}</p></div><div><h5>Completion criteria</h5><p>{t.done}</p></div></div>
                </article>}</td></tr>
              </Fragment>;
            })}</tbody>
          </table>
        </div>
        <footer className="grm-footer"><span>Showing {phase.initiatives.length} of {total} proposed initiatives</span><div>{active>0&&<button type="button" onClick={()=>{setActive(active-1);setExpanded(null);}}>← Previous phase</button>}{active<phases.length-1&&<button type="button" onClick={()=>{setActive(active+1);setExpanded(null);}}>Next phase →</button>}</div></footer>
      </section>
      <p className="grm-note">Timing and owners are proposed. Confirm product claims and consolidation decisions before implementation; use comparable reporting periods when measuring results.</p>
    </div>
  </section>;
}
