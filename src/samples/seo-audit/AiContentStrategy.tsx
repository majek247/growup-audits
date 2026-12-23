import { Fragment, useMemo, useState } from 'react';
import './AiContentStrategy.css';

type Evidence = {platform:string;prompt:{id:string;prompt:string;stage:string};run:{run:number;status:string;branded:boolean;archived?:boolean;url:string;competitors:string[];sources:{url:string;title:string;domain?:string}[]}};
type Plan = {id:string;title:string;intent:string;action:'Optimise'|'Create if missing'|'Consolidate'|'Strengthen';ids:string[];url?:string;related?:string[];why:string;tasks:string[];proof:string;measure:string};
const base='https://attribute-iq.com';
const plans:Plan[]=[
 {id:'b2b',title:'Best B2B Marketing Attribution Software',intent:'Software discovery',action:'Optimise',ids:['P01'],url:'/blog/best-b2b-marketing-attribution-software',related:['/blog/best-marketing-attribution-software','/blog/top-revenue-attribution-platforms'],why:'This is likely to be one of the first questions buyers ask when researching attribution software. The existing comparison page could do more to help them understand the available options and where AttributeIQ fits within the market.',tasks:['Lead with a short shortlist by CRM, sales motion, team size and budget.','Build a comparison table with verified plan prices, integrations, attribution model support, implementation needs and limitations.','Give AttributeIQ a factual, prominent entry with a product screenshot and links to pricing, documentation and evidence.','Check overlapping comparison pages; differentiate intent and consolidate genuinely duplicative coverage.'],proof:'A dated comparison methodology, current vendor documentation, real AttributeIQ screenshots and a verified customer result.',measure:'Retest P01 across all four platforms; compare named/recommended appearances and citations to the target URL.'},
 {id:'mta',title:'Best Multi-Touch Attribution Tools for B2B',intent:'Software discovery',action:'Optimise',ids:['P02'],url:'/blog/best-multi-touch-attribution-tools',related:['/features/multi-touch-attribution-software','/blog/evaluate-multi-touch-attribution-software'],why:'This is a good opportunity to reach marketing teams looking for a better understanding of how their activities contribute to pipeline and revenue. The existing article could go further in explaining the differences between platforms, particularly their attribution models, reporting capabilities and CRM integrations.',tasks:['Compare first-touch, last-touch, multi-touch, custom model availability and CRM revenue matching.','Explain how GA4-to-HubSpot deal matching differs from account-level B2B journey tracking.','Add a worked pipeline example using verified product capabilities; explain model and data limitations.','Link to the product feature page, pricing, implementation docs and relevant customer evidence.'],proof:'Actual attribution reports, a worked deal example and current model and integration documentation.',measure:'Retest P02 and compare target-page citation frequency and AttributeIQ product appearances.'},
 {id:'seo',title:'Top SEO Attribution Tools',intent:'Software discovery',action:'Create if missing',ids:['P04'],related:['/blog/how-to-track-blog-posts-that-drive-demos','/docs/pipeline-intelligence/page-influence'],why:'We would explore creating a dedicated SEO attribution software comparison, provided there isn’t already a suitable article on the website. The focus should be on helping buyers understand which platforms can connect organic search performance with pipeline and revenue, rather than simply reporting traffic and rankings.',tasks:['Explain the GA4, Search Console and CRM measurement workflow, separating search performance from revenue attribution.','Show how organic landing pages can be associated with qualified leads, pipeline and closed-won deals, with known data limitations.','Compare relevant tools by CRM coverage, page-level reporting, attribution models and pricing.','Link to relevant owned content, integration docs and a verifiable example.'],proof:'A real anonymised organic-to-pipeline report; clearly identify query-level versus page-level evidence.',measure:'Retest P04 and track product mentions and citations to the new or revised guide.'},
 {id:'content',title:'Best Content Attribution Software for B2B',intent:'Software discovery',action:'Strengthen',ids:['P03'],url:'/blog/best-content-attribution-software',related:['/blog/how-to-track-blog-posts-that-drive-demos'],why:'Content teams need to understand which assets contribute to pipeline and revenue. Strengthen the existing comparison guide with clearer product differentiation, practical reporting examples and verified evidence of AttributeIQ’s content attribution capabilities.',tasks:['Compare page-level attribution, content groups, CRM opportunity matching and supported models.','Include examples of blogs, webinars and case studies influencing a deal.','Add a clear buying decision table and limitations for anonymous and offline touches.'],proof:'A genuine content-to-pipeline report and a clear methodology for attributing influence.',measure:'Retest P03; monitor brand appearances and which owned URL is cited.'},
 {id:'roi',title:'How to Measure Content Marketing ROI Beyond Traffic',intent:'Software discovery',action:'Optimise',ids:['P05'],url:'/blog/best-content-marketing-roi-tools',related:['/blog/multi-touch-attribution-content-marketing-roi','/tools/content-roi-calculator'],why:'Marketing leaders are often looking to understand whether their content investment is contributing to revenue, rather than simply generating traffic and engagement. The existing article could be strengthened with practical examples of how to measure content performance against qualified signups, pipeline and customer acquisition.',tasks:['Publish a transparent ROI formula with cost and attributed-revenue assumptions.','Compare tools by asset-level pipeline reporting, CRM fit and reporting effort.','Include a worked example and clarify influence versus causality; link to the calculator.'],proof:'An auditable example with content costs, attribution assumptions and actual report screenshots.',measure:'Retest P05; track brand mentions, citations and calculator engagement separately.'},
 {id:'afford',title:'Most Affordable B2B Marketing Attribution Software',intent:'Pricing & affordability',action:'Optimise',ids:['P06','P07','P08'],url:'/blog/most-affordable-b2b-marketing-attribution-software',related:['/pricing','/blog/multi-touch-attribution-software-pricing'],why:'There is an opportunity to position AttributeIQ as a viable option for marketing teams working with smaller budgets. Rather than creating separate articles around affordability, low-cost software and free trials, we would address these related questions within the existing comparison.',tasks:['Compare entry plans, relevant revenue-attribution tiers, minimum commitments and onboarding costs with dates and sources.','Separate genuinely free tiers from trials; verify duration, credit-card requirements and limitations.','Show an appropriate HubSpot/GA4 small-team workflow and explain when a more advanced tool is necessary.'],proof:'Verified public pricing, trial terms and a realistic small-team implementation example.',measure:'Retest P06–P08 separately; measure shortlist presence and citations to the guide and pricing page.'},
 {id:'dream',title:'Affordable Dreamdata Alternatives',intent:'Competitor alternatives',action:'Consolidate',ids:['P09'],url:'/blog/affordable-dreamdata-alternatives',related:['/blog/best-dreamdata-alternatives','/blog/dreamdata-roi-cost-analysis'],why:'Buyers searching for Dreamdata alternatives are likely to have a good understanding of what they need from an attribution platform, but may be concerned about cost. The existing comparison should help them understand how alternative platforms differ in pricing, functionality and implementation requirements.',tasks:['Compare total cost, HubSpot/GA4 fit, buying-group reporting, data depth and setup requirements.','Explain who should retain Dreamdata and who may prefer AttributeIQ; avoid implying feature parity.','Use a dated pricing table, direct links and a realistic switching checklist.'],proof:'Verified vendor pricing or documented quote limitations, integration requirements and a real AttributeIQ workflow.',measure:'Retest P09 and monitor alternative-shortlist inclusion and target URL citations.'},
 {id:'hockey',title:'Affordable HockeyStack Alternatives',intent:'Competitor alternatives',action:'Optimise',ids:['P10'],url:'/blog/affordable-hockeystack-alternatives',related:['/blog/hockeystack-pricing-breakdown','/blog/hockeystack-cost-value'],why:'This is a good opportunity to reach B2B marketing teams that are interested in HockeyStack but have concerns about its cost or complexity. We would recommend improving the comparison to explain which platforms can meet their core attribution needs without requiring functionality they may not use.',tasks:['Compare attribution versus wider product analytics and GTM intelligence.','Show verified pricing, CRM coverage, implementation effort and model support.','Position AttributeIQ around the teams and measurement needs it can demonstrably serve.'],proof:'Current vendor sources, plan-specific capabilities and an actual revenue-attribution report.',measure:'Retest P10; measure product shortlist presence and citations.'},
 {id:'factors',title:'Factors.ai Alternatives for Content and SEO Teams',intent:'Competitor alternatives',action:'Strengthen',ids:['P11'],url:'/blog/top-factors-ai-alternatives',why:'AttributeIQ already has strong visibility for this question, so the focus should be on protecting and building on that position. The existing comparison could provide more detail on how each platform helps marketing teams connect content and organic search with revenue.',tasks:['Compare content reporting and SEO-to-pipeline measurement with account intelligence and activation.','Explain HubSpot and GA4 setup, pricing and the limitations of each approach.','Add decision guidance for marketing teams who value content measurement more than account activation.'],proof:'Verified feature comparison and screenshots of page-level attribution.',measure:'Retest P11; track named and recommended appearances.'},
 {id:'integration',title:'Connect GA4 and HubSpot for Revenue Attribution',intent:'Integrations',action:'Optimise',ids:['P12','P13'],url:'/blog/ga4-hubspot-integration',related:['/integrations/hubspot','/blog/hubspot-multi-touch-attribution','/docs/getting-started/setting-up-bigquery'],why:'Buyers already using GA4 and HubSpot want to understand how their existing marketing data can be connected to revenue. The article should demonstrate how this works in practice and where AttributeIQ adds value.',tasks:['Document the end-to-end connection, permissions, BigQuery history and deal-matching script where applicable.','Compare alternatives and explain the practical differences between CRM-native reports and linked GA4 event data.','Show a real example from website activity to CRM deals and clearly label plan requirements.'],proof:'Current setup screenshots, integration docs and a validated deal-matching example.',measure:'Retest P12 and P13 independently; track mentions and citations to integration resources.'},
 {id:'report',title:'Marketing Pipeline and Board Reporting for CMOs',intent:'Feature fit',action:'Optimise',ids:['P14','P15'],url:'/features/board-ready-reporting',related:['/blog/best-pipeline-attribution-software','/blog/marketing-roi-board-presentation','/tools/marketing-report-board-meeting-template'],why:'CMOs need to demonstrate how marketing contributes to pipeline and revenue when reporting to senior leadership. The existing feature page could be strengthened with real dashboard examples, board reporting templates and a clearer explanation of how AttributeIQ calculates these figures.',tasks:['Show a real board-ready report with sourced versus influenced pipeline, closed-won revenue and channel contribution.','Explain how metrics are calculated, which CRM deal data is required and how exports work.','Link to the reporting template and a documented customer example.'],proof:'A verified anonymised board report, metric definitions and screenshots of the export workflow.',measure:'Retest P14 and P15; monitor product recommendations and relevant feature-page citations.'},
 {id:'journey',title:'Customer Journey Attribution Tools',intent:'Feature fit',action:'Create if missing',ids:['P16'],related:['/features/journey-explorer','/docs/how-it-works/journey-explorer'],why:'There is an opportunity to reach marketing teams looking to understand how customers interact with their website and wider marketing activities before converting. A dedicated comparison could explain how different tools capture these interactions and connect them with sales outcomes.',tasks:['Compare B2B account journeys, person-level web activity and ecommerce journey analytics without conflating them.','Demonstrate the Journey Explorer workflow and specify matched versus unmatched visibility.','Include a real example of a journey leading to a deal and transparent limitations.'],proof:'Screenshots and a verified journey example with sensitive fields redacted.',measure:'Retest P16; compare product mentions and citations to the guide or feature page.'},
 {id:'intent',title:'Buyer Intent Tools for Returning HubSpot Prospects',intent:'Feature fit',action:'Optimise',ids:['P17'],url:'/blog/top-buyer-intent-tools',related:['/features/buyer-intent-software','/blog/top-buyer-intent-tracking-tools','/integrations/slack'],why:'Sales and marketing teams using HubSpot may want to know when existing prospects return to their website and which pages they engage with. The comparison should explain which tools can provide this level of visibility and how that information can support more timely sales follow-ups.',tasks:['Compare native HubSpot Buyer Intent with appropriate visitor-tracking and alert tools.','Show the actual AttributeIQ prospect-identification and notification workflow, if supported.','Explain identity-matching requirements, consent, privacy limitations and who receives alerts.'],proof:'Verified product demo, integration requirements and privacy documentation.',measure:'Retest P17 and track relevant product mentions and supporting citations.'},
 {id:'models',title:'First-Touch, Last-Touch and Multi-Touch Attribution Models',intent:'Feature fit',action:'Optimise',ids:['P18'],url:'/features/multi-touch-attribution',related:['/what-is-multi-touch-attribution','/docs/how-it-works/first-touch-channels','/docs/how-it-works/last-touch-channels','/docs/how-it-works/multi-touch-channels'],why:'Marketing teams comparing attribution software will want to understand how different models assign credit to the activities that contribute to conversion. We would strengthen the existing content with practical examples of each model and a clear comparison of the capabilities available across different platforms.',tasks:['Publish a model-support table using verified current documentation.','Show the same example deal under first-touch, last-touch and multi-touch models.','Explain how credit is allocated and which custom or data-driven models are unavailable if applicable.'],proof:'Verified model definitions and example reports with reconciled totals.',measure:'Retest P18; measure mention and recommendation rate.'},
];
const groups=['All','Software discovery','Pricing & affordability','Competitor alternatives','Integrations','Feature fit'];
const reviewed=(r:Evidence)=>!r.run.branded&&['absent','listed','recommended'].includes(r.run.status);
const mentioned=(r:Evidence)=>['listed','recommended'].includes(r.run.status);
const domain=(url:string)=>{try{return new URL(url).hostname.toLowerCase().replace(/^www\./,'')}catch{return '';}};
const own='attribute-iq.com';
const safe=(url:string)=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
const canonical=(url:string)=>{try{const u=new URL(url);u.hostname=domain(url);u.hash='';for(const k of Array.from(u.searchParams.keys()))if(k.startsWith('utm_')||['googsrc','gclid','fbclid'].includes(k))u.searchParams.delete(k);u.searchParams.sort();return u.origin+u.pathname.replace(/\/$/,'')+u.search;}catch{return '';}};
const key=(r:Evidence)=>r.platform+'|'+r.prompt.id+'|'+r.run.run;
const directCompetitors=new Set(['factors.ai','dreamdata.io','hockeystack.com','ruleranalytics.com','usermaven.com','inseeq.com','cometly.com','heeet.io','sourceloop.ai','segmentstream.com','fibbler.co','calibermind.com','attributer.io','synterai.com','leadjourney.io','tracerhq.co','demandsense.com','funnel.io','attributionapp.com']);
const isCompetitor=(d:string)=>Array.from(directCompetitors).some(x=>d===x||d.endsWith('.'+x));
type Page={url:string;title:string;domain:string;count:number};
function pages<T extends Evidence>(records:T[]){
 const found=new Map<string,{page:Omit<Page,'count'>;answers:Set<string>}>();
 for(const r of records)for(const s of r.run.sources||[]){
   const url=safe(s.url);if(!url)continue;const host=domain(url);
   if(host==='vertexaisearch.cloud.google.com'||(host==='google.com'&&new URL(url).pathname==='/url')||host==='share.google')continue;
   const declared=(s.domain||host).toLowerCase().replace(/^www\./,'').trim();
   if(!host||!(host===declared||host.endsWith('.'+declared)||declared.endsWith('.'+host)))continue;
   const k=canonical(url);if(!k)continue;
   const item=found.get(k)||{page:{url,title:s.title||k,domain:declared},answers:new Set<string>()};
   item.answers.add(key(r));found.set(k,item);
 }
 return Array.from(found.values()).map(x=>({...x.page,count:x.answers.size})).sort((a,b)=>b.count-a.count||a.title.localeCompare(b.title));
}
export function buildContentPlan<T extends Evidence>(records:T[]){
 const data=Array.from(new Map(records.filter(reviewed).map(r=>[key(r),r])).values());
 return plans.map((plan,i)=>{
   const matched=data.filter(r=>plan.ids.includes(r.prompt.id));
   const hits=matched.filter(mentioned);
   const rec=hits.filter(r=>r.run.status==='recommended').length;
   const sources=pages(matched);
   const competitorPages=sources.filter(p=>isCompetitor(p.domain));
   const otherPages=sources.filter(p=>p.domain!==own&&!p.domain.endsWith('.'+own)&&!isCompetitor(p.domain));
   const ownedPages=sources.filter(p=>p.domain===own||p.domain.endsWith('.'+own));
   const target=plan.url?ownedPages.find(p=>canonical(p.url)===canonical(base+plan.url)):undefined;
   return {...plan,rank:i+1,matched,hits,rec,missed:matched.length-hits.length,competitorPages,otherPages,ownedPages,target};
 });
}
function csvValue(v:unknown){let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
export function contentPlanRows<T extends Evidence>(records:T[]){
 return buildContentPlan(records).map(p=>[p.rank,p.title,p.intent,p.action,p.url?base+p.url:'Verify existing inventory before creating',p.ids.join(', '),p.matched.length,p.hits.length,p.rec,p.missed,p.why,p.tasks.join('\n'),p.proof,p.measure,p.competitorPages.slice(0,3).map(x=>x.url+' ('+x.count+' citing answers)').join('\n'),p.otherPages.slice(0,3).map(x=>x.url+' ('+x.count+' citing answers)').join('\n')]);
}
export const contentPlanHeaders=['Priority','Content title','Buyer intent','Action','Target URL','Related prompts','Reviewed answers','Brand mentions','Recommendations','Brand absent','Rationale','Content brief','Evidence to include','Success metric','Competitor cited pages','Other external cited pages'];
function download<T extends Evidence>(records:T[]){
 const csv=[contentPlanHeaders,...contentPlanRows(records)].map(row=>row.map(csvValue).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='attributeiq-ai-content-strategy.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function sourceDisplay(p:Page){
 try{
   const u=new URL(p.url);
   const path=u.pathname.replace(/\/$/,'');
   const plain=p.title.trim().toLowerCase().replace(/^www\./,'');
   const generic=!plain||plain===p.domain||plain===p.domain.split('.')[0]||plain===u.hostname.replace(/^www\./,'')||plain===p.url;
   return {title:generic&&path?decodeURIComponent(path.split('/').filter(Boolean).pop()||path).replace(/[-_]+/g,' '):p.title, path:p.domain+(path||'/')};
 }catch{return {title:p.title,path:p.domain};}
}
function SourceList({items}:{items:Page[]}){
 return items.length?<div className="gcp-sources gcp-sources-clean"><div className="gcp-source-head">
<span>Cited page</span>
<span>Answers</span>
</div>{items.slice(0,5).map(p=>{const label=sourceDisplay(p);return <div key={canonical(p.url)} className="gcp-source-row"><div><a href={p.url} target="_blank" rel="noreferrer noopener" title={p.url}>{label.title} ↗</a><small title={p.url}>{label.path}</small></div><b className="gcp-source-count">{p.count}</b></div>})}</div>:<p className="gcp-muted">No direct captured URLs in this group of answers.</p>;
}
export default function AiContentStrategy<T extends Evidence>({records}:{records:T[];onOpen:(r:T)=>void}){
 const plan=useMemo(()=>buildContentPlan(records),[records]);
 const [intent,setIntent]=useState('All'),[open,setOpen]=useState<string|null>(null);
 const filtered=plan.filter(p=>intent==='All'||p.intent===intent);
 return <section className="gcp">
  <header className="gcp-heading"><div><h2>AI Content Strategy</h2><p>Prioritised content recommendations based on buyer questions, competitor visibility and recurring citations.</p></div><button type="button" className="gcp-btn" onClick={()=>download(records)}>↓ Export content plan</button></header>
  
  <div className="gcp-featured" style={{display:"block",marginBottom:22}}>
   
<p style={{margin:0,fontSize:16,lineHeight:1.8,maxWidth:"none"}}>
  There are several opportunities to get more out of AttributeIQ’s existing content. A good place to start would be the B2B marketing attribution software comparison, given that <strong>none of the 12 answers to this question mentioned AttributeIQ.</strong> We’ve also looked at the pages AI platforms are referencing to help inform the recommended content improvements.
</p>

  </div>

<section className="gcp-panel"><header><div><h3>Recommended Content Pipeline</h3><p>Expand a recommendation to see the target page and the cited content worth investigating.</p></div><label><span>Buyer intent</span><select value={intent} onChange={e=>{setIntent(e.target.value);setOpen(null);}}>{groups.map(g=><option key={g}>{g}</option>)}</select></label></header>
   <div className="gcp-table-scroll"><table><thead><tr><th>Priority</th><th>Content opportunity</th><th>Action</th><th>Current visibility</th><th>Brief</th></tr></thead><tbody>
   {filtered.map(p=><ContentRow key={p.id} plan={p} expanded={open===p.id} onToggle={()=>setOpen(open===p.id?null:p.id)}/>)}
   </tbody></table></div>
   <footer>Showing {filtered.length} of {plan.length} recommendations. Editorial order weighs category relevance, buyer intent and captured visibility gaps; it is not an automated revenue forecast. Existing URLs are from the earlier content audit and should be checked before editing.</footer>
  </section>
  
 </section>;
}
function ContentRow<T extends Evidence>({plan:p,expanded,onToggle}:{plan:ReturnType<typeof buildContentPlan<T>>[number];expanded:boolean;onToggle:()=>void}){
 return <Fragment><tr id={'gcp-'+p.id} className={expanded?'gcp-active':''}><td><b className="gcp-rank">{String(p.rank).padStart(2,'0')}</b></td><td><b>{p.title}</b><small>{p.intent} · {p.ids.join(', ')}</small></td><td><span className={'gcp-action '+(p.action==='Create if missing'?'new':'')}>{p.action}</span></td><td><b>{p.hits.length} / {p.matched.length} mentioned</b><small>{p.missed} answers without AttributeIQ</small></td><td><button type="button" className="gcp-btn" aria-expanded={expanded} aria-controls={'gcp-brief-'+p.id} onClick={onToggle}>{expanded?'Close ↑':'Expand ↓'}</button></td></tr>
 <tr id={'gcp-brief-'+p.id} hidden={!expanded} className="gcp-expanded"><td colSpan={5}>{expanded&&<div className="gcp-brief gcp-brief-clean">
  <header className="gcp-brief-heading"><h3>{p.title}</h3><p>{p.why}</p></header>
  <div className="gcp-clean-target"><div><b>{p.url?'Target existing page':'Suggested new content'}</b>{p.url?<a href={base+p.url} target="_blank" rel="noreferrer noopener">{base+p.url} ↗</a>:<p>Top SEO Attribution Tools for B2B Marketers</p>}</div></div>
  
  <div className="gcp-research-head">
    <h4>
      Top 5 Cited Pages to Investigate
      {' '}
      <span className="gae-tooltip" tabIndex={0} aria-label="About cited pages">
        ⓘ
        <span role="tooltip">
          These are the most frequently cited external pages for this
          content opportunity. Analyse competitor content to identify
          useful formats, positioning and content gaps. Review other
          relevant publishers for potential editorial inclusion,
          partnerships or outreach.
        </span>
      </span>
    </h4>
    <p>Ranked by citation frequency across the relevant buyer prompts.</p>
  </div>

  <div className="gcp-research-single">
    <SourceList items={
      [...p.competitorPages, ...p.otherPages]
        .sort((a,b) => b.count - a.count || a.title.localeCompare(b.title))
        .slice(0,5)
    }/>
  </div>

 </div>}</td></tr></Fragment>;
}
