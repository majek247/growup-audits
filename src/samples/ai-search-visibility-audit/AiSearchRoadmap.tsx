import { Fragment, useState } from "react";
import ExcelJS from "exceljs";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import "../seo-audit/Roadmap.css";

type Initiative = {
  title: string; source: string; section: string; owner: string; timing: string;
  benefit: string; reason: string; tasks: string[]; measure: string; done: string;
};
type Phase = { days: string; title: string; focus: string; goal: string; initiatives: Initiative[] };

const phases: Phase[] = [
  {
    "days": "Days 1–30",
    "title": "Strengthen existing content",
    "focus": "Priority comparisons, product evidence and measurement.",
    "goal": "Improve existing pages that address commercially important buyer questions.",
    "initiatives": [
      {
        "title": "Establish the AI visibility baseline",
        "source": "Platform Results",
        "section": "ai-visibility",
        "owner": "SEO + Analytics",
        "timing": "Week 1",
        "benefit": "Measure progress consistently.",
        "reason": "The existing audit provides a starting point for understanding where AttributeIQ appears in AI-generated recommendations and where competitors have stronger visibility.",
        "tasks": [
          "Record the existing share of AI voice, product mentions and recommendation figures.",
          "Retain the original buyer prompts, platform settings and captured responses.",
          "Identify the priority buyer questions to monitor throughout the next 90 days."
        ],
        "measure": "Brand mentions, recommendations, share of AI voice and cited pages.",
        "done": "A documented baseline and repeatable measurement approach."
      },
      {
        "title": "Optimise priority software comparisons",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 1–3",
        "benefit": "Improve visibility during vendor discovery.",
        "reason": "AttributeIQ was absent from all 12 tested answers for both broad B2B marketing attribution software and multi-touch attribution tools.",
        "tasks": [
          "Start with the existing B2B marketing attribution software comparison.",
          "Improve the multi-touch attribution tools comparison.",
          "Review frequently cited competitor pages and strengthen comparison criteria, product evidence and pricing information."
        ],
        "measure": "Mentions and recommendations across P01 and P02.",
        "done": "Priority comparison pages updated and ready for retesting."
      },
      {
        "title": "Improve existing alternatives and affordability guides",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 2–4",
        "benefit": "Reach buyers evaluating competing platforms.",
        "reason": "Several existing articles already address questions around pricing and competitor alternatives, but AttributeIQ is not consistently featured in the corresponding AI answers.",
        "tasks": [
          "Prioritise the HockeyStack and Dreamdata alternatives articles.",
          "Strengthen the existing affordability guide and address trial-related questions.",
          "Maintain the visibility already established for Factors.ai alternatives."
        ],
        "measure": "Product mentions across affordability and competitor-alternative prompts.",
        "done": "Priority articles updated with verified comparisons and product information."
      }
    ]
  },
  {
    "days": "Days 31–60",
    "title": "Expand coverage and citations",
    "focus": "New content, practical product evidence and editorial outreach.",
    "goal": "Address remaining buyer questions and improve the quality of supporting information.",
    "initiatives": [
      {
        "title": "Create content for validated buyer gaps",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 5–7",
        "benefit": "Reach buyers not adequately served by existing content.",
        "reason": "The content strategy identifies opportunities to address specific buyer needs, including SEO attribution and customer journey attribution tools.",
        "tasks": [
          "Confirm which opportunities genuinely require new pages.",
          "Develop the proposed SEO attribution tools comparison.",
          "Prioritise further content based on buyer relevance and verified product capabilities."
        ],
        "measure": "New content published, organic discovery and mentions for targeted prompts.",
        "done": "Approved new articles published and connected to relevant product pages."
      },
      {
        "title": "Strengthen integration and product evidence",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "Product Marketing + Content",
        "timing": "Weeks 5–8",
        "benefit": "Make product capabilities easier to evaluate.",
        "reason": "AttributeIQ has opportunities to provide clearer evidence around its integrations, reporting capabilities and attribution models.",
        "tasks": [
          "Improve GA4 and HubSpot integration content.",
          "Add practical examples of pipeline reporting and board-ready reporting.",
          "Explain supported attribution models with accurate product screenshots and examples."
        ],
        "measure": "Mentions across integration and feature-fit questions.",
        "done": "Updated pages supported by verified product information."
      },
      {
        "title": "Investigate and approach relevant external sources",
        "source": "Source Analysis",
        "section": "ai-visibility",
        "owner": "SEO + Digital PR",
        "timing": "Weeks 6–8",
        "benefit": "Expand relevant third-party coverage.",
        "reason": "Frequently cited external websites provide a starting point for identifying publishers and comparison pages that may be worth approaching.",
        "tasks": [
          "Review HeySid and other frequently referenced external domains.",
          "Qualify individual pages based on audience, editorial quality and relevance.",
          "Develop tailored outreach using original research, product examples or credible customer findings."
        ],
        "measure": "Qualified outreach opportunities, editorial responses and relevant coverage.",
        "done": "A researched outreach list and initial editorial pitches."
      }
    ]
  },
  {
    "days": "Days 61–90",
    "title": "Review and build on progress",
    "focus": "Repeat the research and refine content priorities.",
    "goal": "Understand which improvements are associated with stronger visibility and where further work is needed.",
    "initiatives": [
      {
        "title": "Retest priority AI buyer questions",
        "source": "Platform Results",
        "section": "ai-visibility",
        "owner": "SEO + Analytics",
        "timing": "Weeks 9–10",
        "benefit": "Assess changes against the original baseline.",
        "reason": "Repeating the original questions provides a more useful comparison than relying on isolated AI answers or introducing a different set of prompts.",
        "tasks": [
          "Repeat the original buyer questions across the same four AI platforms.",
          "Use three comparable runs per prompt and record the testing conditions.",
          "Compare brand mentions, recommendations and share of AI voice with the baseline."
        ],
        "measure": "Changes in mention rates, recommendation rates and competitive share.",
        "done": "Comparable results recorded with testing dates and limitations."
      },
      {
        "title": "Review citation changes and refine content",
        "source": "Source Analysis & AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 10–12",
        "benefit": "Identify remaining content and citation opportunities.",
        "reason": "The first round of improvements should be reviewed alongside any changes in the pages AI platforms reference.",
        "tasks": [
          "Review newly cited pages and changes in competitor coverage.",
          "Identify buyer questions where AttributeIQ remains underrepresented.",
          "Refine priority content using the latest findings and verified product evidence."
        ],
        "measure": "Relevant page citations, product mentions and completed content updates.",
        "done": "A revised list of content optimisation priorities."
      },
      {
        "title": "Review commercial outcomes and next-quarter priorities",
        "source": "Executive Summary",
        "section": "ai-visibility",
        "owner": "CMO + SEO + Analytics",
        "timing": "Weeks 12–13",
        "benefit": "Focus further work on promising opportunities.",
        "reason": "AI visibility should be considered alongside wider commercial performance rather than treated as a standalone measure of success.",
        "tasks": [
          "Review AI visibility, measurable referral visits and qualified signups.",
          "Assess content delivery, editorial coverage and commercial relevance.",
          "Agree priorities, owners and measurement requirements for the next quarter."
        ],
        "measure": "AI visibility, measurable referral traffic and qualified signups where attributable.",
        "done": "Leadership review completed and next-quarter priorities agreed."
      }
    ]
  }
];

const total = phases.reduce((n,p)=>n+p.initiatives.length,0);
const order = (phase:number,index:number) => phases.slice(0,phase).reduce((n,p)=>n+p.initiatives.length,0)+index+1;
const pad = (n:number)=>String(n).padStart(2,"0");

export default function AiSearchRoadmap({onNavigate}:{onNavigate?:(id:string)=>void}){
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
      sheet.addRow(["Priority","Phase","Days","Timing","Initiative","Expected benefit","Suggested owner","Audit section","Why it matters","Implementation","Success measure","Completion criteria"]);
      phases.forEach((p,pi)=>p.initiatives.forEach((t,i)=>sheet.addRow([order(pi,i),p.title,p.days,t.timing,t.title,t.benefit,t.owner,t.source,t.reason,t.tasks.map(x=>"• "+x).join("\n"),t.measure,t.done])));
      sheet.columns.forEach((c,i)=>{c.width=[12,27,15,18,45,44,28,34,65,82,60,65][i];});
      sheet.views=[{state:"frozen",ySplit:1}];
      sheet.autoFilter={from:{row:1,column:1},to:{row:1+total,column:12}};
      sheet.getRow(1).eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF10383D"}};});
      for(let i=2;i<=sheet.rowCount;i++){const row=sheet.getRow(i);row.height=105;row.alignment={vertical:"top",wrapText:true};}
      const note=wb.addWorksheet("Scope");
      note.addRows([["Planning basis", "Recommendations are based on the captured AI visibility audit. Owners and timelines are proposed."], ["Measurement", "Compare like-for-like prompts, brand mentions, recommendations and citations. Improved visibility or revenue is not guaranteed."], ["Priorities", "Improve relevant existing pages before creating overlapping content. Validate product claims before publication."], ["Timing", "Weeks 1–13 represent the 90-day planning window."]]);
      note.getColumn(1).width=24;note.getColumn(2).width=110;note.getColumn(2).alignment={wrapText:true};
      const buffer=await wb.xlsx.writeBuffer();
      const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
      const a=document.createElement("a");a.href=url;a.download="AttributeIQ-90-day-ai-search-roadmap.xlsx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch{setError("The Excel plan could not be exported. Please try again.");}
    finally{setExporting(false);}
  }

  return <section id="roadmap" className="tb-page-section tb-pad grm-section">
    <div className="tb-container ka-container grm-container">
      <header className="grm-heading">
        <div><h2>90-Day AI Search Roadmap</h2><p>A prioritised plan to improve AttributeIQ’s visibility across AI-generated buyer recommendations.</p></div>
        <button type="button" className="grm-export" disabled={exporting} onClick={download}><Download size={16}/>{exporting?"Exporting…":"Export Excel plan"}</button>
      </header>
      {error&&<p className="grm-error" role="alert">{error}</p>}
      <div className="grm-context">
        <p>We would recommend starting with <strong>the existing comparison pages where AttributeIQ has little or no visibility in AI-generated recommendations.</strong> Once these have been improved, the focus should move towards filling remaining content gaps, securing relevant third-party coverage and repeating the original buyer questions to understand what has changed.</p>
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
            <thead><tr><th scope="col">Priority</th><th scope="col">Initiative</th><th scope="col">Expected benefit</th><th scope="col">Suggested owner</th><th scope="col">Timing</th><th scope="col"><span className="grm-sr">Details</span></th></tr></thead>
            <tbody>{phase.initiatives.map((t,i)=>{
              const n=order(active,i),open=expanded===n;
              return <Fragment key={n}>
                <tr className={open?"grm-active":""}>
                  <td className="grm-order">{pad(n)}</td><td><strong>{t.title}</strong><small>{t.source}</small></td><td>{t.benefit}</td><td>{t.owner}</td><td className="grm-timing">{t.timing}</td>
                  <td><button className="grm-expand" type="button" aria-expanded={open} aria-controls={"grm-detail-"+n} aria-label={(open?"Close ":"Expand ")+t.title} onClick={()=>setExpanded(open?null:n)}><ChevronDown size={18}/></button></td>
                </tr>
                <tr id={"grm-detail-"+n} className="grm-detail-row" hidden={!open}><td colSpan={6}>{open&&<article className="grm-detail">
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
   
   
    </div>
  </section>;
}
