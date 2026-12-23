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
        "reason": "Use the existing audit of 240 AI-generated responses as the starting point for measuring progress over the next 90 days. Future tests should follow the same approach so results can be compared consistently.",
        "tasks": [
          "Record AttributeIQ's 9.3% share of AI voice, 49 brand mentions and performance across each platform.",
          "Retain the 20 original buyer questions, using three runs per question across all four platforms.",
          "Establish a monthly reporting template covering brand mentions, competitor visibility and cited sources."
        ],
        "measure": "Monthly changes in brand mentions, share of AI voice and visibility for individual buyer questions.",
        "done": "Baseline figures recorded and monthly reporting established using the original testing methodology."
      },
      {
        "title": "Optimise priority software comparison pages",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 1–3",
        "benefit": "Improve visibility during vendor discovery.",
        "reason": "AttributeIQ did not appear in any of the 24 responses to the two priority software discovery questions. As the website already has articles covering both topics, the immediate opportunity is to improve these pages rather than create new ones.",
        "tasks": [
          "Update the existing B2B marketing attribution and multi-touch attribution software comparison articles.",
          "Review frequently cited competitor articles to identify missing comparison criteria, pricing details and product information.",
          "Strengthen both articles with verified feature comparisons, integration requirements, product screenshots and practical use cases."
        ],
        "measure": "Changes in AttributeIQ's mentions and recommendations across the two priority software discovery questions.",
        "done": "Both comparison articles updated, published and included in the next round of AI visibility testing."
      },
      {
        "title": "Improve existing alternatives and affordability guides",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 2–4",
        "benefit": "Reach buyers evaluating competing platforms.",
        "reason": "AttributeIQ was absent from all 12 responses to the affordable HockeyStack alternatives question and appeared in only three of the 12 responses to the equivalent Dreamdata question. Both represent opportunities to reach buyers who are actively considering a different software provider.",
        "tasks": [
          "Update the HockeyStack and Dreamdata alternatives articles with accurate pricing, feature comparisons and implementation requirements.",
          "Improve the affordability guide by addressing subscription costs, free trials and suitability for smaller B2B marketing teams.",
          "Review the existing Factors.ai alternatives article to ensure its information remains accurate and competitive."
        ],
        "measure": "Changes in AttributeIQ's mentions and recommendations across pricing, affordability and competitor alternatives questions.",
        "done": "Priority articles updated with verified pricing, product comparisons and trial information, then included in monthly visibility testing."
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
        "title": "Address gaps in SEO and customer journey attribution content",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 5–7",
        "benefit": "Reach buyers not adequately served by existing content.",
        "reason": "The audit highlights SEO attribution and customer journey tracking as areas where AttributeIQ could gain greater visibility. These topics are particularly relevant to marketing teams evaluating software that connects website activity with pipeline and revenue.",
        "tasks": [
          "Review the pages most frequently cited in responses to both buyer questions.",
          "Create dedicated comparison guides covering the evaluation criteria, product capabilities and integrations buyers need to consider.",
          "Include relevant AttributeIQ workflows, product screenshots and links to supporting feature pages."
        ],
        "measure": "Organic search visibility and changes in AttributeIQ's mentions and recommendations for the two targeted buyer questions.",
        "done": "Content gaps confirmed, new articles published where needed and both questions retested."
      },
      {
        "title": "Improve integration and product feature pages",
        "source": "AI Content Strategy",
        "section": "ai-visibility",
        "owner": "Product Marketing + Content",
        "timing": "Weeks 5–8",
        "benefit": "Make product capabilities easier to evaluate.",
        "reason": "The audit identifies visibility gaps around GA4 and HubSpot integrations, marketing pipeline reporting and attribution models. These questions come from buyers with specific technical and reporting requirements, making existing feature and integration pages important areas for optimisation.",
        "tasks": [
          "Update GA4 and HubSpot integration pages with connection requirements, supported functionality and examples of how data is combined.",
          "Improve pipeline and board-ready reporting pages with product screenshots, example reports and explanations of how metrics are calculated.",
          "Document the attribution models AttributeIQ supports, highlighting their differences, practical applications and any limitations."
        ],
        "measure": "Changes in AttributeIQ's mentions and recommendations across integration, reporting and attribution model questions.",
        "done": "Priority integration and feature pages updated with verified product information, screenshots and practical examples."
      },
      {
        "title": "Secure coverage on frequently cited websites",
        "source": "Source Analysis",
        "section": "ai-visibility",
        "owner": "SEO + Digital PR",
        "timing": "Weeks 6–8",
        "benefit": "Expand relevant third-party coverage.",
        "reason": "HeySid appeared as a source in 32 AI-generated answers, making it a useful starting point for outreach research. We recommend reviewing the individual articles being cited, alongside other relevant publications, to identify where AttributeIQ could be included.",
        "tasks": [
          "Review frequently cited software comparisons and buying guides that do not currently feature AttributeIQ.",
          "Assess each opportunity based on the publisher's audience, editorial standards and relevance to B2B attribution software.",
          "Contact relevant publishers with verified product information, customer examples and original research that could add value to their articles."
        ],
        "measure": "Relevant outreach prospects identified, positive editorial responses and new published brand mentions.",
        "done": "A shortlist of relevant publishers compiled and tailored outreach sent to priority contacts."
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
        "title": "Repeat the original AI visibility audit",
        "source": "Platform Results",
        "section": "ai-visibility",
        "owner": "SEO + Analytics",
        "timing": "Weeks 9–10",
        "benefit": "Assess changes against the original baseline.",
        "reason": "Once the priority content updates and initial outreach have been implemented, repeat the original audit to establish whether AttributeIQ is appearing more frequently in AI-generated recommendations.",
        "tasks": [
          "Repeat all 20 original buyer questions across ChatGPT, Gemini, Perplexity and Google AI Mode, collecting 240 new responses.",
          "Maintain three runs per question on each platform and document the testing dates and settings.",
          "Compare the new results against AttributeIQ's initial 49 brand mentions and 9.3% share of AI voice across unbranded answers."
        ],
        "measure": "Changes in brand mentions, competitive share of AI voice and visibility across individual buyer questions.",
        "done": "A complete follow-up audit with updated platform-level and question-level comparisons against the original baseline."
      },
      {
        "title": "Review citation changes and identify further content improvements",
        "source": "Source Analysis & AI Content Strategy",
        "section": "ai-visibility",
        "owner": "SEO + Content",
        "timing": "Weeks 10–12",
        "benefit": "Identify remaining content and citation opportunities.",
        "reason": "The follow-up audit should help us understand which content updates have been accompanied by improvements in visibility, which competitor pages AI platforms continue to reference and where further work is needed.",
        "tasks": [
          "Compare the websites and individual pages cited in the original and follow-up audits.",
          "Review competitor articles that continue to receive citations for questions where AttributeIQ is still absent.",
          "Identify and address remaining gaps in AttributeIQ's comparison articles, product information and supporting evidence."
        ],
        "measure": "Changes in citations to AttributeIQ's website, competitor citation frequency and brand mentions across priority buyer questions.",
        "done": "A prioritised list of further content improvements informed by the follow-up audit."
      },
      {
        "title": "Assess commercial performance and agree next-quarter priorities",
        "source": "Executive Summary",
        "section": "ai-visibility",
        "owner": "CMO + SEO + Analytics",
        "timing": "Weeks 12–13",
        "benefit": "Focus further work on promising opportunities.",
        "reason": "At the end of the 90 days, assess whether improvements in AI search visibility are translating into website visits, product signups and qualified leads. Use these findings to inform AttributeIQ's marketing priorities for the following quarter.",
        "tasks": [
          "Review changes in AI search visibility alongside referral traffic, trial signups and qualified leads originating from AI platforms, where identifiable.",
          "Assess which content updates and editorial placements have delivered measurable results.",
          "Agree which content, outreach and optimisation activities should receive further investment over the next 90 days."
        ],
        "measure": "Changes in competitive share of AI voice, AI referral traffic, trial signups and qualified leads where attribution is available.",
        "done": "A 90-day performance review completed and an agreed set of marketing priorities for the following quarter."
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
      sheet.addRow(["Priority","Phase","Days","Timing","Initiative","Suggested owner","Audit section","Why it matters","Implementation","Success measure","Completion criteria"]);
      phases.forEach((p,pi)=>p.initiatives.forEach((t,i)=>sheet.addRow([order(pi,i),p.title,p.days,t.timing,t.title,t.owner,t.source,t.reason,t.tasks.map(x=>"• "+x).join("\n"),t.measure,t.done])));
      sheet.columns.forEach((c,i)=>{c.width=[12,27,15,18,55,28,34,65,82,60,65][i];});
      sheet.views=[{state:"frozen",ySplit:1}];
      sheet.autoFilter={from:{row:1,column:1},to:{row:1+total,column:11}};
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
        <p>The initial priority over the next 90 days should be to <strong>update the B2B marketing attribution and multi-touch attribution software comparisons</strong>, given AttributeIQ's absence from the answers to both questions. From there, we recommend working through the remaining content recommendations and approaching relevant websites identified in the source analysis.</p>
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
          <table className="grm-table grm-table--ai-compact">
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
   
   
    </div>
  </section>;
}
