import { Fragment, useState } from "react";
import ExcelJS from "exceljs";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import "./Roadmap.css";

type Initiative = {
  title: string; source: string; section: string; owner: string; timing: string;
  benefit: string; reason: string; tasks: string[]; measure: string; done: string;
};
type Phase = { days: string; title: string; focus: string; goal: string; initiatives: Initiative[] };

const phases: Phase[] = [
  {
    days: "Days 1–30", title: "Fix the foundations",
    focus: "Conversion improvements and indexing fixes.",
    goal: "Make it easier for existing visitors to discover, evaluate and adopt AttributeIQ.",
    initiatives: [
      {title:"Improve the homepage and signup journey",source:"Conversion Rate Optimisation",section:"competitors",owner:"Product + Design",timing:"Weeks 1–2",benefit:"Reduce barriers to starting a trial.",reason:"Before attracting more visitors, make sure interested buyers can move from the homepage into signup without unnecessary friction or unexpected steps.",tasks:["Implement the homepage and signup recommendations in the CRO audit.","Clarify the transition into Google authentication and what happens after signup.","Ensure consent controls remain compliant and accessible while reducing unnecessary interruption."],measure:"Homepage-to-signup completion rate; signup abandonment.",done:"Updated flow tested on desktop and mobile; conversion events verified."},
      {title:"Strengthen the pricing page",source:"Conversion Rate Optimisation",section:"competitors",owner:"Product Marketing + Design",timing:"Weeks 1–2",benefit:"Help buyers choose the right plan.",reason:"Pricing is a key evaluation point. Buyers need to understand what they can measure on each plan, how the trial works and what they need to connect.",tasks:["Clarify plan differences, GA4 and HubSpot requirements, trial terms and eligibility.","Keep pricing and plan-fit information consistent through signup.","Validate product and pricing claims with the product team."],measure:"Pricing-page-to-signup completion; plan-fit support queries.",done:"Plan details verified; pricing changes implemented and signup path tested."},
      {title:"Investigate and resolve indexing issues",source:"SEO Hygiene",section:"technical-seo",owner:"Technical SEO + Development",timing:"Weeks 1–3",benefit:"Make priority pages discoverable.",reason:"Content improvements have limited search value if important pages cannot be crawled or indexed. Confirm which reported exclusions affect pages intended for search before implementing changes.",tasks:["Validate the audit's crawled-not-indexed and 404 examples in Search Console and a live crawl.","Check HTTP status, canonical tags, noindex directives, sitemap inclusion and internal links.","Fix confirmed issues on valuable pages; redirect only where a relevant replacement exists. Request indexing where appropriate."],measure:"Index status of priority URLs; unresolved verified crawl and indexability issues.",done:"Priority URLs inspected, confirmed defects fixed, and reinspection scheduled. Index inclusion itself is not guaranteed."},
      {title:"Improve high-intent feature pages",source:"Conversion Rate Optimisation",section:"competitors",owner:"Product Marketing + Design",timing:"Weeks 2–4",benefit:"Turn product interest into qualified trials.",reason:"Visitors comparing attribution platforms need to understand what the product does, what data it requires and what useful result they can expect.",tasks:["Prioritise Multi-Touch Attribution, Buyer Intent Tracking, Journey Explorer and Board Reporting.","Clarify GA4-only versus HubSpot-connected capabilities and show realistic product workflows.","Strengthen contextual trial calls to action, proof and onboarding expectations."],measure:"Feature-page-to-signup conversion; GA4/CRM connection and first useful product action where instrumented.",done:"Priority feature improvements implemented and claims reviewed against actual product functionality."},
      {title:"Establish reliable conversion measurement",source:"Executive Summary & CRO",section:"executive-summary",owner:"Analytics + RevOps",timing:"Week 1",benefit:"Measure whether the fixes improve outcomes.",reason:"Measurement must run alongside the first changes so improvements can be compared with a meaningful baseline.",tasks:["Validate events for signup starts, completions, key activation actions and qualified opportunities.","Record starting performance by landing page and acquisition source.","Document attribution definitions and known measurement gaps."],measure:"Verified event coverage; baseline signup, activation and qualified pipeline metrics.",done:"Baseline recorded and event tracking checked before or alongside the first releases."},
      {title:"Resolve remaining technical SEO issues",source:"SEO Hygiene",section:"technical-seo",owner:"Technical SEO + Development",timing:"Weeks 3–4",benefit:"Improve the health of priority landing pages.",reason:"After addressing indexability, work through verified title, heading and metadata issues on commercially important pages rather than treating every minor warning equally.",tasks:["Validate reported metadata and heading issues against the live site.","Prioritise commercial landing pages and repair relevant broken internal links.","Re-crawl affected URLs after deployment."],measure:"Verified priority issues resolved; post-release crawl results.",done:"Agreed high-priority issues closed or assigned with an explicit follow-up."}
    ]
  },
  {
    days:"Days 31–60",title:"Capture existing demand",focus:"Content optimisation and quick-win keywords.",
    goal:"Make existing pages more competitive and convert more of the search visibility AttributeIQ already has.",
    initiatives:[
      {title:"Optimise the B2B attribution software comparison",source:"AI Search Visibility",section:"ai-visibility",owner:"SEO + Content",timing:"Weeks 5–6",benefit:"Improve visibility during vendor shortlisting.",reason:"AttributeIQ appeared in none of the 12 reviewed answers to the broad B2B attribution software question. Strengthen the existing comparison rather than create a competing article.",tasks:["Update the existing best B2B marketing attribution software guide.","Analyse the highest-cited competitor and publisher pages for buyer questions they answer well.","Add accurate comparison criteria, clear positioning, real product evidence and verified limitations."],measure:"Product mentions and recommendations for P01; organic clicks and signups from the updated page.",done:"Existing guide updated, internally linked and ready for a like-for-like AI prompt retest."},
      {
        title: "Optimise existing content for AI visibility gaps",
        source: "AI Search Visibility",
        section: "ai-visibility",
        owner: "SEO + Content",
        timing: "Weeks 5–7",
        benefit: "Improve visibility across commercially relevant buyer questions.",
        reason: "The AI visibility audit identifies several buyer questions where AttributeIQ is rarely mentioned or recommended. Prioritise existing content addressing these questions before creating new pages.",
        tasks: [
          "Follow the prioritised recommendations within AI Content Strategy.",
          "Optimise existing multi-touch attribution, affordable attribution software and content marketing ROI articles.",
          "Strengthen existing content attribution comparisons with clearer product differentiation and practical evidence.",
          "Analyse the most frequently cited competitor pages to identify gaps in coverage and positioning."
        ],
        measure: "AI product mentions, recommendations, organic clicks and signups from optimised pages.",
        done: "Priority existing pages updated and prepared for AI visibility retesting."
      },
      {title:"Target quick-win commercial keywords",source:"Quick-Win Keywords",section:"keywords",owner:"SEO + Content",timing:"Weeks 5–8",benefit:"Turn existing impressions into qualified visits.",reason:"The supplied Search Console query export shows substantial impressions for some commercial queries with limited clicks, including Cometly alternatives. Validate which pages earn those impressions before changing them.",tasks:["Map prioritised commercial queries to landing pages using page-level Search Console evidence.","Improve titles, introductions, content relevance and internal links for the verified target pages.","Review existing alternatives and comparison content before commissioning new articles."],measure:"Clicks, CTR and average position for selected queries; landing-page signups.",done:"Keyword-to-page mapping confirmed and priority on-page changes implemented."},
      {
        title: "Improve competitor comparison pages",
        source: "AI Search Visibility",
        section: "ai-visibility",
        owner: "SEO + Content",
        timing: "Weeks 6–8",
        benefit: "Increase visibility among buyers evaluating competing platforms.",
        reason: "AttributeIQ has limited visibility in AI-generated recommendations for alternatives to established attribution platforms, particularly HockeyStack and Dreamdata.",
        tasks: [
          "Prioritise existing HockeyStack and Dreamdata alternatives articles.",
          "Strengthen existing competitor comparisons with verified pricing, functionality and product differentiation.",
          "Investigate the leading cited comparison pages identified in the AI Content Strategy.",
          "Address buyer concerns around affordability, integrations and implementation."
        ],
        measure: "Product mentions in competitor-alternative prompts, organic clicks and qualified signups.",
        done: "Priority competitor comparison pages updated and ready for retesting."
      },
      {title:"Build stronger commercial internal links",source:"SEO Hygiene",section:"technical-seo",owner:"SEO + Content",timing:"Weeks 7–8",benefit:"Connect research to product evaluation.",reason:"Updated guides should provide a useful path to related feature, integration and pricing pages, helping visitors continue their evaluation.",tasks:["Add relevant contextual links from high-value guides to feature and integration pages.","Use descriptive anchor text and repair validated broken links.","Check that priority URLs are linked from relevant indexed pages."],measure:"Internal link coverage and referral clicks to commercial pages.",done:"Commercial content-to-product paths implemented and checked in a crawl."}
    ]
  },
  {
    days:"Days 61–90",title:"Expand visibility",focus:"New content, digital PR and AI search.",
    goal:"Fill validated content gaps, earn relevant external coverage and assess the quarter's results.",
    initiatives:[
      {title:"Create the highest-priority missing guides",source:"AI Content Strategy",section:"ai-visibility",owner:"SEO + Content",timing:"Weeks 9–11",benefit:"Capture buyer questions not yet well served.",reason:"New content should address a demonstrated gap after the existing inventory has been reviewed. Top SEO Attribution Tools is one proposed opportunity, subject to confirming that no suitable page already exists.",tasks:["Validate the SEO attribution tools opportunity and any remaining integration or comparison gaps.","Prioritise net-new content by buyer intent, product fit and evidence from the audit.","Create independently useful guides with accurate product claims, clear comparison methodology and relevant internal links."],measure:"Published and indexable new pages; qualified organic visits and signups; relevant prompt visibility.",done:"Approved new guides published and included in the measurement plan."},
      {title:"Investigate external publishers and cited pages",source:"AI Search Visibility · Source Analysis",section:"ai-visibility",owner:"Digital PR + SEO",timing:"Weeks 9–10",benefit:"Identify relevant editorial opportunities.",reason:"The source analysis identifies pages that AI platforms repeatedly cite. Recurrence is a starting point for research, not automatic proof of outreach suitability.",tasks:["Review frequent external sources such as HeySid and other relevant publishers from the heatmap.","Check exact cited pages, editorial relevance, existing AttributeIQ coverage and contact suitability.","Separate competitor content research from independently qualified outreach opportunities."],measure:"Relevant pages qualified; editorial opportunities and existing coverage documented.",done:"A researched outreach list with specific pages and credible reasons for contact."},
      {title:"Launch targeted backlink and digital PR outreach",source:"Backlink Analysis",section:"backlinks",owner:"Digital PR + SEO",timing:"Weeks 10–12",benefit:"Build relevant external validation.",reason:"Once priority content and product pages have been strengthened, they provide more useful destinations and evidence for editorial outreach.",tasks:["Review lost relevant links and credible reclaim opportunities.","Pitch qualified publishers with original insights, verified product evidence or relevant resources.","Track editorial responses and earned placements without assuming citations or backlinks are guaranteed."],measure:"Qualified replies, recovered links, relevant earned referring domains and referral visits.",done:"Outreach launched and tracked; accepted or declined opportunities recorded."},
      {title:"Retest AI visibility and competitive coverage",source:"AI Search Visibility",section:"ai-visibility",owner:"SEO + Analytics",timing:"Weeks 12–13",benefit:"Understand whether buyer visibility has changed.",reason:"The existing AI audit provides a repeatable baseline of 240 captured answers. Repeat the same buyer questions and compare outcomes without treating inherently variable AI responses as deterministic rankings.",tasks:["Repeat the original prompts across the same four platforms with three runs per prompt.","Compare product mentions, recommendations, tracked share of AI voice and page-level citations.","Review changes for the prompts targeted by content updates."],measure:"Unbranded mention and recommendation rates, tracked AI share of voice, relevant cited pages.",done:"Comparable retest archived with dates, settings and limitations."},
      {title:"Review commercial performance and set next-quarter priorities",source:"Executive Summary",section:"executive-summary",owner:"CMO + Analytics + SEO",timing:"Week 13",benefit:"Direct the next cycle towards proven opportunities.",reason:"The first 90 days should establish what has been implemented, what is showing early traction and what needs more time or different treatment.",tasks:["Compare signups, activation and qualified pipeline with the starting baseline.","Review page-level performance, indexing progress, content and outreach outcomes.","Separate leading indicators from revenue outcomes; agree the next prioritised backlog."],measure:"Qualified organic signups, activation, influenced pipeline where measurable, and delivery progress.",done:"Leadership review completed; next-quarter priorities and owners agreed."}
    ]
  }
];

const total = phases.reduce((n,p)=>n+p.initiatives.length,0);
const order = (phase:number,index:number) => phases.slice(0,phase).reduce((n,p)=>n+p.initiatives.length,0)+index+1;
const pad = (n:number)=>String(n).padStart(2,"0");

export default function Roadmap({onNavigate}:{onNavigate?:(id:string)=>void}){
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
      note.addRows([["Planning basis","Sample audit recommendations; owners and timing are proposed. Validate technical findings and product claims before implementing."],["Measurement","Review commercial conversion and qualified pipeline alongside search and AI visibility. No traffic, index inclusion, link or revenue uplift is guaranteed."],["Phase gate","Confirm critical conversion and indexing issues are addressed or have an agreed mitigation plan before scaling content. Measurement begins in week 1."],["Timing","Weeks 1–13 represent the 90-day planning window; later work depends on delivery and available resources."]]);
      note.getColumn(1).width=24;note.getColumn(2).width=110;note.getColumn(2).alignment={wrapText:true};
      const buffer=await wb.xlsx.writeBuffer();
      const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
      const a=document.createElement("a");a.href=url;a.download="AttributeIQ-90-day-growth-roadmap.xlsx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch{setError("The Excel plan could not be exported. Please try again.");}
    finally{setExporting(false);}
  }

  return <section id="roadmap" className="tb-page-section tb-pad grm-section">
    <div className="tb-container ka-container grm-container">
      <header className="grm-heading">
        <div><h2>90-Day Growth Roadmap</h2><p>A prioritised plan to improve conversion, capture existing search demand and expand competitive visibility.</p></div>
        <button type="button" className="grm-export" disabled={exporting} onClick={download}><Download size={16}/>{exporting?"Exporting…":"Export Excel plan"}</button>
      </header>
      {error&&<p className="grm-error" role="alert">{error}</p>}
      <div className="grm-context">
        <b>Context</b>
        <p>Before investing in additional content and traffic acquisition, AttributeIQ should <strong>address the barriers preventing existing visitors from converting and commercially important pages from being discovered.</strong> Once these foundations are in place, the focus shifts towards improving existing content, capturing untapped search demand and strengthening competitive visibility.</p>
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
      <p className="grm-note">Timing and owners are proposed. Start measurement in week one; validate technical findings before changes and review delivery before progressing to the next phase.</p>
    </div>
  </section>;
}
