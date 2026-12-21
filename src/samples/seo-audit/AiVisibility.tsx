import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import ExcelJS from 'exceljs';
import './KeywordPriorities.css';
import './AiVisibilityThreeTabs.css';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type PlatformKey = 'chatgpt' | 'gemini' | 'perplexity' | 'aio';
type Status = 'recommended' | 'listed' | 'passing' | 'absent';
type Priority = 'High' | 'Medium' | 'Low';
type Stage =
  | 'Software discovery'
  | 'Pricing & affordability'
  | 'Competitor alternatives'
  | 'Integrations'
  | 'Feature fit'
  | 'Brand validation';
type MoveType =
  | 'Backlinks'
  | 'Digital PR'
  | 'Partners'
  | 'Reviews'
  | 'Community'
  | 'Expert content';

type Result = {
  s: Status;
  pos?: [number, number]; // [illustrative position, number of vendors named]
  said?: string; // simulated direct answer excerpt, not a captured response
  also?: string[]; // other vendors named in the same answer
  cited?: string; // hypothetical AttributeIQ citation, not captured
  gap?: string; // what is thin or missing in that answer
};


type Fix = {
  action: 'Create' | 'Improve';
  title: string;
  text: string;
  ref?: string;
};



type Move = { type: MoveType; title: string; text: string };
type Prompt = {
  id: string;
  stage: Stage;
  buyer: string;
  keywords: string[];
  prompt: string;
  // Order matches PLATFORMS: ChatGPT, Gemini, Perplexity, AI Overviews
  results: Result[];
  priority: Priority;
  why: string;
  fix: Fix[];
  moves: Move[];
};

/* ------------------------------------------------------------------ */
/* Reference data                                                      */
/* ------------------------------------------------------------------ */

const PLATFORMS: { key: PlatformKey; name: string; short: string }[] = [
  { key: 'chatgpt', name: 'ChatGPT', short: 'GPT' },
  { key: 'gemini', name: 'Gemini', short: 'GEM' },
  { key: 'perplexity', name: 'Perplexity', short: 'PPX' },
  { key: 'aio', name: 'AI Overviews', short: 'AIO' },
];


const LOGO_DEV_PUBLIC_KEY = 'pk_KnI5jJk1QmKibGPEWPdFjw';

const PLATFORM_LOGO_DOMAINS: Record<PlatformKey, string> = {
  chatgpt: 'chatgpt.com',
  gemini: 'gemini.google.com',
  perplexity: 'perplexity.ai',
  aio: 'google.com',
};

function PlatformLogo({
  platform,
}: {
  platform: PlatformKey;
}) {
  const [failed, setFailed] = useState(false);

  const domain = PLATFORM_LOGO_DOMAINS[platform];
  const label = PLATFORMS.find((item) => item.key === platform);

  const src =
    `https://img.logo.dev/${domain}` +
    `?token=${encodeURIComponent(LOGO_DEV_PUBLIC_KEY)}` +
    '&size=48&format=png&retina=true&theme=light&fallback=404';

  return (
    <span className="av-platform-logo" aria-hidden="true">
      {failed ? (
        <span className="av-logo-fallback">
          {label?.short}
        </span>
      ) : (
        <img
          src={src}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}


const STAGES: Stage[] = [
  "Software discovery",
  "Pricing & affordability",
  "Competitor alternatives",
  "Integrations",
  "Feature fit",
  "Brand validation"
];

const STATUS_LABEL: Record<Status, string> = {
  recommended: 'Recommended',
  listed: 'Named',
  passing: 'Passing mention',
  absent: 'Not mentioned',
};

/* ------------------------------------------------------------------ */
/* Prompt data                                                         */
/*                                                                     */
/* IMPORTANT: every `results` entry below is an ILLUSTRATIVE SAMPLE     */
/* showing how a live audit is reported. Replace with logged            */
/* observations (platform, date, geography, cited sources) before       */
/* drawing any conclusion.                                              */
/* ------------------------------------------------------------------ */

/* Buyer prompt library — awaiting live research */

const BASE = 'https://attribute-iq.com';

const PROMPTS: Prompt[] = [
  {
    "id": "P01",
    "stage": "Software discovery",
    "buyer": "CMO / VP Marketing",
    "keywords": [
      "marketing attribution software for B2B SaaS"
    ],
    "prompt": "I’m looking for marketing attribution software for a B2B SaaS company. Which platforms would you recommend and why?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Strengthen product positioning, supported attribution models, reporting capabilities, implementation requirements and verified customer evidence. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Multi-touch attribution software page",
        "text": "Strengthen product positioning, supported attribution models, reporting capabilities, implementation requirements and verified customer evidence.",
        "ref": "https://attribute-iq.com/features/multi-touch-attribution-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P02",
    "stage": "Software discovery",
    "buyer": "Head of Demand Generation",
    "keywords": [
      "multi-touch attribution tools"
    ],
    "prompt": "What are the best multi-touch attribution tools for understanding how marketing contributes to pipeline and revenue?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Strengthen product positioning, supported attribution models, reporting capabilities, implementation requirements and verified customer evidence. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Multi-touch attribution software page",
        "text": "Strengthen product positioning, supported attribution models, reporting capabilities, implementation requirements and verified customer evidence.",
        "ref": "https://attribute-iq.com/features/multi-touch-attribution-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P03",
    "stage": "Software discovery",
    "buyer": "Head of Content",
    "keywords": [
      "content attribution software"
    ],
    "prompt": "What content attribution software would you recommend for a B2B marketing team looking to measure the revenue contribution of its content?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Demonstrate page-level content attribution, content ROI reporting and CRM-connected revenue using actual product examples and customer evidence. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Content attribution software page",
        "text": "Demonstrate page-level content attribution, content ROI reporting and CRM-connected revenue using actual product examples and customer evidence.",
        "ref": "https://attribute-iq.com/features/content-attribution-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P04",
    "stage": "Software discovery",
    "buyer": "Head of SEO",
    "keywords": [
      "SEO attribution tools"
    ],
    "prompt": "What are the best SEO attribution tools for connecting organic search performance to qualified pipeline and revenue?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Verify that no dedicated page already exists. Explain how organic search traffic, individual landing pages and customer journeys can be connected to pipeline and revenue. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Create",
        "title": "SEO attribution software landing page",
        "text": "Verify that no dedicated page already exists. Explain how organic search traffic, individual landing pages and customer journeys can be connected to pipeline and revenue.",
        "ref": "https://attribute-iq.com/features/seo-attribution-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P05",
    "stage": "Software discovery",
    "buyer": "Head of Content",
    "keywords": [
      "content marketing ROI tools"
    ],
    "prompt": "What tools would you recommend for measuring content marketing ROI beyond traffic and engagement metrics?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Demonstrate page-level content attribution, content ROI reporting and CRM-connected revenue using actual product examples and customer evidence. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Content attribution software page",
        "text": "Demonstrate page-level content attribution, content ROI reporting and CRM-connected revenue using actual product examples and customer evidence.",
        "ref": "https://attribute-iq.com/features/content-attribution-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P06",
    "stage": "Pricing & affordability",
    "buyer": "CMO / Finance",
    "keywords": [
      "affordable B2B attribution software"
    ],
    "prompt": "What are the most affordable marketing attribution platforms for B2B companies? Compare their current pricing and features.",
    "results": [],
    "priority": "High",
    "why": "Research priority: Clarify monthly and annual pricing, plan-level features, HubSpot requirements, free trial access and subscription commitments. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Pricing page",
        "text": "Clarify monthly and annual pricing, plan-level features, HubSpot requirements, free trial access and subscription commitments.",
        "ref": "https://attribute-iq.com/pricing"
      }
    ],
    "moves": []
  },
  {
    "id": "P07",
    "stage": "Pricing & affordability",
    "buyer": "Head of Marketing",
    "keywords": [
      "attribution software for small B2B teams"
    ],
    "prompt": "We’re a small B2B marketing team without a large software budget. Which marketing attribution platforms would you recommend?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Clarify monthly and annual pricing, plan-level features, HubSpot requirements, free trial access and subscription commitments. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Pricing page",
        "text": "Clarify monthly and annual pricing, plan-level features, HubSpot requirements, free trial access and subscription commitments.",
        "ref": "https://attribute-iq.com/pricing"
      }
    ],
    "moves": []
  },
  {
    "id": "P08",
    "stage": "Pricing & affordability",
    "buyer": "Marketing Manager",
    "keywords": [
      "multi-touch attribution free trial"
    ],
    "prompt": "Which multi-touch attribution tools currently offer a free trial without requiring a credit card?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Clarify monthly and annual pricing, plan-level features, HubSpot requirements, free trial access and subscription commitments. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Pricing page",
        "text": "Clarify monthly and annual pricing, plan-level features, HubSpot requirements, free trial access and subscription commitments.",
        "ref": "https://attribute-iq.com/pricing"
      }
    ],
    "moves": []
  },
  {
    "id": "P09",
    "stage": "Competitor alternatives",
    "buyer": "VP Marketing",
    "keywords": [
      "affordable Dreamdata alternatives"
    ],
    "prompt": "We’re considering Dreamdata but want to explore more affordable options. What alternatives should we evaluate?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Compare verified pricing, implementation requirements, supported integrations and relevant attribution capabilities. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Dreamdata alternatives article",
        "text": "Compare verified pricing, implementation requirements, supported integrations and relevant attribution capabilities.",
        "ref": "https://attribute-iq.com/blog/affordable-dreamdata-alternatives"
      }
    ],
    "moves": []
  },
  {
    "id": "P10",
    "stage": "Competitor alternatives",
    "buyer": "Head of Growth",
    "keywords": [
      "HockeyStack alternatives"
    ],
    "prompt": "What are the best alternatives to HockeyStack for a B2B SaaS company looking for marketing and revenue attribution?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Provide a current comparison covering attribution functionality, content performance, integration requirements and subscription costs. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "HockeyStack alternatives article",
        "text": "Provide a current comparison covering attribution functionality, content performance, integration requirements and subscription costs.",
        "ref": "https://attribute-iq.com/blog/affordable-hockeystack-alternatives"
      }
    ],
    "moves": []
  },
  {
    "id": "P11",
    "stage": "Competitor alternatives",
    "buyer": "Head of SEO / Content",
    "keywords": [
      "Factors.ai alternatives"
    ],
    "prompt": "What are the best alternatives to Factors.ai for a B2B marketing team focused on content performance and SEO attribution?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Check whether a dedicated comparison already exists. Compare relevant content attribution, SEO measurement and buyer intent capabilities using current verified information. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Create",
        "title": "Factors.ai alternatives article",
        "text": "Check whether a dedicated comparison already exists. Compare relevant content attribution, SEO measurement and buyer intent capabilities using current verified information.",
        "ref": "https://attribute-iq.com/blog/factors-ai-alternatives"
      }
    ],
    "moves": []
  },
  {
    "id": "P12",
    "stage": "Integrations",
    "buyer": "Marketing Operations Lead",
    "keywords": [
      "HubSpot attribution software"
    ],
    "prompt": "We use HubSpot as our CRM. Which marketing attribution platforms integrate with it and help us understand marketing’s contribution to revenue?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Explain how website activity is matched to HubSpot contacts, opportunities and revenue. Document supported functionality, limitations, setup requirements and eligible plans. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "HubSpot integration page",
        "text": "Explain how website activity is matched to HubSpot contacts, opportunities and revenue. Document supported functionality, limitations, setup requirements and eligible plans.",
        "ref": "https://attribute-iq.com/integrations/hubspot"
      }
    ],
    "moves": []
  },
  {
    "id": "P13",
    "stage": "Integrations",
    "buyer": "Marketing Operations Lead",
    "keywords": [
      "GA4 and HubSpot attribution"
    ],
    "prompt": "Our marketing team uses GA4 and HubSpot. Which attribution tools can connect both platforms to provide a view of customer journeys and revenue?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Explain how website activity is matched to HubSpot contacts, opportunities and revenue. Document supported functionality, limitations, setup requirements and eligible plans. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "HubSpot integration page",
        "text": "Explain how website activity is matched to HubSpot contacts, opportunities and revenue. Document supported functionality, limitations, setup requirements and eligible plans.",
        "ref": "https://attribute-iq.com/integrations/hubspot"
      }
    ],
    "moves": []
  },
  {
    "id": "P14",
    "stage": "Feature fit",
    "buyer": "CMO",
    "keywords": [
      "marketing reporting tools for CMOs"
    ],
    "prompt": "What are the best marketing reporting tools for CMOs who need to present marketing performance to their leadership team?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Provide a sample PowerPoint report, explain available metrics and show how customers connect their accounts and generate presentations. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Board Reporting product page",
        "text": "Provide a sample PowerPoint report, explain available metrics and show how customers connect their accounts and generate presentations.",
        "ref": "https://attribute-iq.com/features/board-ready-reporting"
      }
    ],
    "moves": []
  },
  {
    "id": "P15",
    "stage": "Feature fit",
    "buyer": "VP Marketing",
    "keywords": [
      "marketing pipeline and revenue reporting"
    ],
    "prompt": "Which software would you recommend for reporting marketing-generated pipeline and closed-won revenue?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Provide a sample PowerPoint report, explain available metrics and show how customers connect their accounts and generate presentations. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Board Reporting product page",
        "text": "Provide a sample PowerPoint report, explain available metrics and show how customers connect their accounts and generate presentations.",
        "ref": "https://attribute-iq.com/features/board-ready-reporting"
      }
    ],
    "moves": []
  },
  {
    "id": "P16",
    "stage": "Feature fit",
    "buyer": "Head of Demand Generation",
    "keywords": [
      "customer journey attribution tools"
    ],
    "prompt": "What are the best customer journey attribution tools for understanding the interactions buyers have before converting?",
    "results": [],
    "priority": "Medium",
    "why": "Research priority: Demonstrate individual customer journeys, recurring conversion patterns, historical data availability and CRM matching requirements. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Journey Explorer product page",
        "text": "Demonstrate individual customer journeys, recurring conversion patterns, historical data availability and CRM matching requirements.",
        "ref": "https://attribute-iq.com/features/journey-explorer"
      }
    ],
    "moves": []
  },
  {
    "id": "P17",
    "stage": "Feature fit",
    "buyer": "Head of Growth / Sales Operations",
    "keywords": [
      "buyer intent tools for HubSpot"
    ],
    "prompt": "We use HubSpot and want to know when existing prospects return to our website. Which buyer intent tools should we consider?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Explain first-party website tracking, HubSpot contact identification, supported alert rules and Slack notifications. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Buyer Intent Tracking product page",
        "text": "Explain first-party website tracking, HubSpot contact identification, supported alert rules and Slack notifications.",
        "ref": "https://attribute-iq.com/features/buyer-intent-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P18",
    "stage": "Feature fit",
    "buyer": "Marketing Operations Lead",
    "keywords": [
      "first-touch last-touch multi-touch attribution"
    ],
    "prompt": "Which B2B marketing attribution platforms support first-touch, last-touch and multi-touch attribution models? Compare their capabilities.",
    "results": [],
    "priority": "Medium",
    "why": "Research priority: Strengthen product positioning, supported attribution models, reporting capabilities, implementation requirements and verified customer evidence. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Multi-touch attribution software page",
        "text": "Strengthen product positioning, supported attribution models, reporting capabilities, implementation requirements and verified customer evidence.",
        "ref": "https://attribute-iq.com/features/multi-touch-attribution-software"
      }
    ],
    "moves": []
  },
  {
    "id": "P19",
    "stage": "Brand validation",
    "buyer": "CMO / VP Marketing",
    "keywords": [
      "AttributeIQ review"
    ],
    "prompt": "I’m considering AttributeIQ for our B2B SaaS marketing team. Is it worth using, and how does its pricing and functionality compare with other attribution platforms?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Improve product positioning, verified customer evidence, commercial use cases, trial messaging and links to relevant pricing and implementation information. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Improve",
        "title": "Homepage",
        "text": "Improve product positioning, verified customer evidence, commercial use cases, trial messaging and links to relevant pricing and implementation information.",
        "ref": "https://attribute-iq.com/"
      }
    ],
    "moves": []
  },
  {
    "id": "P20",
    "stage": "Brand validation",
    "buyer": "Marketing Operations Lead",
    "keywords": [
      "AttributeIQ implementation"
    ],
    "prompt": "How long does it take to set up AttributeIQ with GA4 and HubSpot, and what technical requirements should our marketing team be aware of?",
    "results": [],
    "priority": "High",
    "why": "Research priority: Review existing documentation before creating a guide. Explain account permissions, technical requirements, setup steps, historical coverage and realistic timelines for initial reporting. Validate against captured AI responses before implementation.",
    "fix": [
      {
        "action": "Create",
        "title": "GA4 and HubSpot implementation guide",
        "text": "Review existing documentation before creating a guide. Explain account permissions, technical requirements, setup steps, historical coverage and realistic timelines for initial reporting."
      }
    ],
    "moves": []
  }
];

const samples: Prompt[] = [];

const status = (r?:Result)=>r ? STATUS_LABEL[r.s] : 'Not tested';
const sampleCells = samples.flatMap(p=>p.results);
const knownCites = [...new Set(sampleCells.flatMap(r=>r.cited?[r.cited]:[]))];
const testCount=PROMPTS.length*PLATFORMS.length*3;
const fmtPath=(url:string)=>url.startsWith(BASE)?url.slice(BASE.length)||'/':url;
const sourceTargets=[
  {name:'G2',url:'https://www.g2.com/',type:'Software reviews',check:'Verify existing category listing, product information, reviews and whether relevant buying guides cite it.'},
  {name:'Dreamdata',url:'https://dreamdata.io/',type:'Competitor website',check:'Review revenue attribution use cases, implementation details, pricing and customer evidence.'},
  {name:'HockeyStack',url:'https://www.hockeystack.com/',type:'Competitor website',check:'Review reporting coverage, integration documentation, pricing and product demonstrations.'},
  {name:'Ruler Analytics',url:'https://www.ruleranalytics.com/',type:'Competitor website',check:'Review lead-to-revenue workflows, supported integrations, pricing and case studies.'},
  {name:'Independent buying guides',url:'',type:'Editorial comparison',check:'Identify actual cited articles, check product inclusion and whether comparisons are current.'},
  {name:'Industry publications & newsletters',url:'',type:'Editorial coverage',check:'Identify actual cited publications and opportunities for original data or independent evaluation.'},
  {name:'Product documentation & case studies',url:'',type:'Primary evidence',check:'Check the exact cited URLs, supported feature claims, setup requirements and customer proof.'}
];
type Opportunity={id:string;title:string;kind:string;ref?:string;priority:Priority;prompts:Prompt[];updates:string[];distribution:string[]};
const opportunityMap=new Map<string,Opportunity>();
function addOpportunity(p:Prompt,f:Fix){
  const key=f.ref ? f.ref.replace(/\/$/,'') : f.title.toLowerCase();
  let o=opportunityMap.get(key);
  if(!o){o={id:'O'+(opportunityMap.size+1),title:f.title,kind:f.action==='Create'?'Create new page':'Optimise existing page',ref:f.ref,priority:p.priority,prompts:[],updates:[],distribution:[]};opportunityMap.set(key,o);}
  if(p.priority==='High')o.priority='High';
  if(!o.prompts.includes(p))o.prompts.push(p);
  if(!o.updates.includes(f.text))o.updates.push(f.text);
  if(f.action==='Create'&&!f.ref)o.kind='Produce customer evidence';
  p.moves.forEach(m=>{const line=m.title+': '+m.text;if(!o!.distribution.includes(line))o!.distribution.push(line);});
}
PROMPTS.forEach(p=>p.fix.forEach(f=>addOpportunity(p,f)));
const shortlist=PROMPTS.filter(p=>p.stage==='Software discovery'||p.stage==='Competitor alternatives');
[
 {title:'Software review profiles',kind:'Improve third-party listing',ref:'https://www.g2.com/',updates:['Verify the existing listing and relevant category coverage. Update factual product information and invite genuine customer feedback.']},
 {title:'Independent attribution buying guides',kind:'Earn editorial coverage',ref:undefined,updates:['Qualify actual cited editorial pages first. Provide factual product screenshots, independent customer evidence and dated comparison information to relevant editors.']}
].forEach((x,i)=>opportunityMap.set('external'+i,{...x,id:'X'+i,priority:'High',prompts:shortlist,distribution:[]}));
const priorityValue={High:0,Medium:1,Low:2};
const opportunities=[...opportunityMap.values()].sort((a,b)=>priorityValue[a.priority]-priorityValue[b.priority]);

// Preserve the existing named export used by the main audit workbook.
export function getAiVisibilityWorkbookData(){
 return PROMPTS.map(p=>({id:p.id,stage:p.stage,buyer:p.buyer,keywords:[...p.keywords],prompt:p.prompt,priority:p.priority,why:p.why,
 results:PLATFORMS.map((platform,i)=>{const r=p.results[i];return {platform:platform.name,status:r?'Illustrative: '+status(r):'Not tested',position:r?.pos?'Named '+r.pos[0]+' of '+r.pos[1]:'',cited:r?.cited??'',said:r?.said??'',also:r?.also??[],gap:r?.gap??''};}),
 fixes:p.fix.map(f=>({...f,ref:f.ref??''})),moves:p.moves.map(m=>({...m}))}));
}
async function exportXlsx(){
 const wb=new ExcelJS.Workbook();wb.creator='GrowUp';
 function sheet(name:string,headers:string[],rows:(string|number)[][]){
  const ws=wb.addWorksheet(name,{views:[{state:'frozen',ySplit:1}]});
  ws.columns=headers.map((h,i)=>({header:h,key:'c'+i,width:i===0?15:h.length>20?50:32}));
  rows.forEach(row=>ws.addRow(row));
  ws.getRow(1).eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF157477'}};c.font={bold:true,color:{argb:'FFFFFFFF'}};});
  ws.eachRow((r,i)=>{r.alignment={vertical:'top',wrapText:true};r.height=i===1?30:80;});
  ws.autoFilter={from:{row:1,column:1},to:{row:1,column:headers.length}};
 }
 sheet('Platform results',['Prompt ID','Buyer prompt','Stage','Buyer','Platform','Evidence status','Brand presence','Position','Sample cited URL','Sample excerpt','Sample competitors'],PROMPTS.flatMap(p=>PLATFORMS.map((platform,i)=>{const r=p.results[i];return [p.id,p.prompt,p.stage,p.buyer,platform.name,r?'Illustrative only':'Not tested',status(r),r?.pos?.join(' / ')??'',r?.cited??'',r?.said??'',r?.also?.join(', ')??''];})));
 sheet('Source analysis',['Source','URL','Type','Evidence status','Check'],sourceTargets.map(s=>[s.name,s.url,s.type,'Research target – not a captured citation',s.check]).concat(knownCites.map(url=>['AttributeIQ',url,'Own website','Illustrative only','Verify against live responses'])));
 sheet('Content opportunities',['ID','Buyer prompts','Missing information to validate','Recommended update','Target / proposed URL','Action','Priority','Distribution','Evidence'],opportunities.map(o=>[o.id,o.prompts.map(p=>p.prompt).join('\n'),o.prompts.map(p=>p.results.map(r=>r.gap).filter(Boolean).join('; ')||p.why).join('\n'),o.updates.join('\n'),o.ref??'',o.kind,o.priority,o.distribution.join('\n'),'Proposed, validate live evidence and URLs']));
 sheet('Live test log',['Prompt ID','Buyer prompt','Platform','Run','Date','Region / language','Model / mode','Session conditions','Brand presence','Competitors mentioned','Position','Cited URLs','Full response / evidence','Notes'],PROMPTS.flatMap(p=>PLATFORMS.flatMap(platform=>[1,2,3].map(run=>[p.id,p.prompt,platform.name,run,'','','','','Not tested','','','','','']))));
 sheet('Monthly tracking',['Month','Responses collected','Mention rate','Recommendation rate','Citation rate','Uncovered prompts','AI-referred signups'],['Baseline','Month 1','Month 2','Month 3'].map(m=>[m,'','','','','','']));
 const buffer=await wb.xlsx.writeBuffer();const url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
 const a=document.createElement('a');a.href=url;a.download='attributeiq-ai-visibility-audit.xlsx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function PriorityBadge({value}:{value:Priority}){return <span className={'gai-priority gai-'+value.toLowerCase()}>{value}</span>}
function LinkOut({url,label}:{url:string;label?:string}){return <a href={url} target="_blank" rel="noreferrer">{label||fmtPath(url)} ↗</a>}
function Metric({
  value,
  label,
  note
}: {
  value: string | number;
  label: string;
  note?: string;
}) {
  const descriptions: Record<string, string> = {
    "Buyer prompts": "The 20 questions represent different stages of software evaluation, from discovering attribution platforms to comparing pricing, integrations and specific products. Eighteen exclude AttributeIQ’s name to measure natural visibility, while two assess how the product is represented when buyers ask about it directly.",
    "AI platforms": "The audit covers ChatGPT, Gemini, Perplexity and Google AI Overviews. Each platform may recommend different products, cite different websites and interpret buying requirements differently. Testing across all four helps identify visibility opportunities that a ChatGPT-only assessment could miss.",
    "Planned runs per prompt": "AI-generated answers can vary even when someone asks the same question. Each prompt will be tested three times per platform in fresh sessions under consistent conditions to establish whether AttributeIQ is recommended repeatedly or only occasionally.",
    "Planned responses": "The total number of responses expected from testing 20 buyer prompts three times across four AI platforms. These responses will form the baseline for measuring brand mentions, product recommendations, competitor visibility and cited sources against future monthly assessments."
};

  const description = descriptions[label];
  const tooltipId = "gai-tooltip-" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className="gai-metric">
      
<div className="gai-metric-number">
  <strong>{value}</strong>

        {description && (
          <span
            className="gai-info-tooltip"
            tabIndex={0}
            aria-label={"Information about " + label}
            aria-describedby={tooltipId}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 11v5" />
              <path d="M12 7h.01" />
            </svg>

            <span
              className="gai-info-tooltip-content"
              id={tooltipId}
              role="tooltip"
            >
              {description}
            </span>
          </span>
        )}
      
</div>

<div className="gai-metric-label">
  <b>{label}</b>
</div>

{note && <small>{note}</small>}
    </div>
  );
}

function Table({headers,children}:{headers:string[];children:ReactNode}){return <div className="gai-table-wrap"><table><thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>}
const tabs=[['results','Platform Results','Brand & competitor visibility'],['sources','Source Analysis','Citations & competitor research'],['opportunities','Content Opportunities','Pages to create & optimise']] as const;
type Tab=typeof tabs[number][0];

export default function AiVisibility(){
 const [tab,setTab]=useState<Tab>('results');
 const [stage,setStage]=useState('All'),[query,setQuery]=useState(''),[vis,setVis]=useState('all'),[plat,setPlat]=useState('all');
 const [selected,setSelected]=useState('P01');
 const [oq,setOq]=useState(''),[kind,setKind]=useState('All actions'),[priority,setPriority]=useState('All priorities');
 const [sourceMode,setSourceMode]=useState('all');
 const [exporting,setExporting]=useState(false),[exportError,setExportError]=useState('');
 const listRef=useRef<HTMLDivElement>(null), detailRef=useRef<HTMLDivElement>(null);
 const rows=useMemo(()=>PROMPTS.filter(p=>{
   if(stage!=='All'&&p.stage!==stage)return false;
   if(query&&!([p.prompt,p.buyer,p.stage,...p.keywords].join(' ').toLowerCase().includes(query.toLowerCase().trim())))return false;
   const r=plat==='all'?p.results:p.results.filter((_,i)=>PLATFORMS[i].key===plat);
   if(vis==='pending')return !p.results.length;
   if(vis==='appears')return r.some(x=>x.s!=='absent');
   if(vis==='absent')return r.length>0&&r.every(x=>x.s==='absent');
   return true;
 }),[stage,query,vis,plat]);
 const current=rows.find(p=>p.id===selected)||rows[0];const index=rows.indexOf(current);
 const filteredOpp=opportunities.filter(o=>(kind==='All actions'||kind===o.kind)&&(priority==='All priorities'||priority===o.priority)&&[o.title,o.ref,o.kind,...o.updates,...o.prompts.map(p=>p.prompt)].join(' ').toLowerCase().includes(oq.trim().toLowerCase()));
 const doExport=async()=>{setExporting(true);setExportError('');try{await exportXlsx()}catch{setExportError('Export failed. Please try again.')}finally{setExporting(false)}};
 function navigate(e:KeyboardEvent<HTMLDivElement>){if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();const next=rows[index+(e.key==='ArrowDown'?1:-1)];if(next){setSelected(next.id);requestAnimationFrame(()=>listRef.current?.querySelector<HTMLButtonElement>('[data-prompt="'+next.id+'"]')?.focus());}}
 function choose(p:Prompt){setSelected(p.id);if(window.innerWidth<850)requestAnimationFrame(()=>detailRef.current?.scrollIntoView({block:'start',behavior:'smooth'}));}
 return <section className="tb-page-section tb-pad gai-section" id="ai-visibility"><div className="tb-container ka-container gai-container">
   <div className="gai-intro">
  <p>
    We’ve shortlisted <strong>20 commercially relevant buyer prompts</strong>
    covering software discovery, pricing, competitor alternatives,
    integrations and product capabilities. The objective is to understand
    whether AI platforms recommend AttributeIQ to prospective customers,
    which competitors appear and what information could improve its
    visibility.
  </p>
  <small>
    18 unbranded prompts · 2 branded prompts ·
    240 planned platform responses
  </small>
</div>
   <nav className="gai-tabs" aria-label="AI visibility sections">{tabs.map(([id,title,sub],i)=><button key={id} type="button" aria-pressed={tab===id} className={tab===id?'active':''} onClick={()=>setTab(id)}><span className="gai-tab-icon" aria-hidden="true">{['▥','◎','☷'][i]}</span><div><b>{title}</b><small>{sub}</small></div></button>)}</nav>
   <div className="gai-toolbar"><span>{tabs.find(t=>t[0]===tab)?.[1]}</span><button type="button" className="gai-export" onClick={doExport} disabled={exporting}>{exporting?'Preparing…':'↓ Export XLSX'}</button></div>{exportError&&<p role="alert">{exportError}</p>}
   {tab==='results'&&<>
     <div className="gai-metrics">
  <Metric value={PROMPTS.length} label="Buyer prompts"/>
  <Metric value={4} label="AI platforms"/>
  <Metric value={3} label="Planned runs per prompt"/>
  <Metric value={testCount} label="Planned responses"/>
</div>
     <div className="gai-platform-strip">
  {PLATFORMS.map(platform => (
    <div key={platform.key}>
      <PlatformLogo platform={platform.key} />
      <b>{platform.name}</b>
      <strong>Not tested</strong>
    </div>
  ))}
</div>
<div className="gai-chips" role="group" aria-label="Prompt category">{['All',...STAGES].map(s=><button key={s} type="button" aria-pressed={stage===s} className={stage===s?'active':''} onClick={()=>setStage(s)}>{s}</button>)}</div>
     <div className="gai-filters"><input aria-label="Search prompts" placeholder="Search prompts, buyers or keywords…" value={query} onChange={e=>setQuery(e.target.value)}/><label>Visibility<select value={vis} onChange={e=>setVis(e.target.value)}><option value="all">All prompts</option><option value="appears">AttributeIQ mentioned</option><option value="absent">AttributeIQ not mentioned</option><option value="pending">Not tested</option></select></label><label>Platform<select value={plat} onChange={e=>setPlat(e.target.value)}><option value="all">Any platform</option>{PLATFORMS.map(p=><option key={p.key} value={p.key}>{p.name}</option>)}</select></label><small>{rows.length} of {PROMPTS.length} prompts</small></div>
     <div className="gai-workspace"><aside className="gai-library"><header><b>Buyer prompt library</b><small>{rows.length} prompts</small></header><div ref={listRef} className="gai-list" onKeyDown={navigate}>{rows.map(p=><button type="button" key={p.id} data-prompt={p.id} aria-pressed={current?.id===p.id} className={current?.id===p.id?'active':''} onClick={()=>choose(p)}><strong>{p.id.slice(1)}</strong><span><b>{p.prompt}</b><small>{p.stage} · {p.buyer}</small></span><span className="gai-dots">{p.results.length?p.results.map((r,i)=><i key={i} className={'gai-dot '+r.s} title={PLATFORMS[i].name+': '+status(r)}/>):<small>Not tested</small>}</span></button>)}{!rows.length&&<p className="gai-empty">No matching prompts.</p>}</div><footer>↑ ↓ to navigate</footer></aside>
     <article className="gai-detail" ref={detailRef}>{current?<><div className="gai-label-row"><small>{current.id} · {current.stage}</small><PriorityBadge value={current.priority}/></div><h3>{current.prompt}</h3><div className="gai-meta">Buyer <b>{current.buyer}</b> · Maps to <b>{current.keywords.join(', ')}</b></div><p className="gai-note">{current.results.length?'Illustrative scenarios, not captured AI responses. Open a platform below to inspect the sample evidence.':'Awaiting live testing across the four AI platforms.'}</p>
      <Table headers={['Platform','Brand presence','Position','Cited URL']}>{PLATFORMS.map((p,i)=>{const r=current.results[i];if(plat!=='all'&&plat!==p.key)return null;return <tr key={p.key}><td><span className="gai-platform-name"><PlatformLogo platform={p.key}/>{p.name}</span></td><td><span className={'gai-status '+(r?.s||'pending')}>{status(r)}</span></td><td>{r?.pos?'Named '+r.pos[0]+' of '+r.pos[1]:'—'}</td><td>{r?.cited?<LinkOut url={r.cited}/>: '—'}</td></tr>})}</Table>
      <h4>Answer evidence</h4>{PLATFORMS.filter(p=>plat==='all'||plat===p.key).map(p=>{const r=current.results[PLATFORMS.indexOf(p)];return <details className="gai-disclosure" key={current.id+p.key}><summary><PlatformLogo platform={p.key}/><b>{p.name}</b><span>{r?'Sample scenario':'Not tested'}</span></summary><div>{r?<><p className="gai-note">Simulated example only; not a recorded answer.</p>{r.said&&<blockquote>{r.said}</blockquote>}<p><b>Sample competitors: </b>{r.also?.join(' · ')||'None supplied'}</p>{r.gap&&<p><b>Potential gap: </b>{r.gap}</p>}{r.cited&&<p><b>Sample URL: </b><LinkOut url={r.cited}/></p>}</>:<p>No answer collected.</p>}<div className="gai-run-strip">{[1,2,3].map(n=><span key={n}>Run {n} · Not tested</span>)}</div></div></details>})}
      <div className="gai-pager"><button type="button" disabled={index<=0} onClick={()=>setSelected(rows[index-1].id)}>← Previous</button><small>{index+1} / {rows.length}</small><button type="button" disabled={index===rows.length-1} onClick={()=>setSelected(rows[index+1].id)}>Next →</button></div></>:<p className="gai-empty">Adjust filters to view a prompt.</p>}</article></div>
   </>}
   {tab==='sources'&&<>
     <div className="gai-heading"><h3>Where AI platforms get their information</h3><p>Review the websites cited in buyer recommendations and compare the information available about AttributeIQ and competing platforms.</p></div>
     <div className="gai-metrics"><Metric value="0" label="Verified citations" note="Awaiting live tests"/><Metric value={knownCites.length} label="Cited URLs" note="Awaiting live tests"/><Metric value={3} label="Competitors to review"/><Metric value={sourceTargets.length} label="Source targets"/></div>
     <div className="gai-block"><div className="gai-heading"><h3>Citation distribution</h3><p>Actual source frequencies will be calculated from the captured responses.</p></div>{['Software review platforms','Competitor-owned content','Independent comparison articles','Product documentation','Customer case studies','Industry publications'].map(s=><div className="gai-bar-row gai-pending-bar" key={s}><b>{s}</b><div className="gai-bar-track"/><small>Pending</small></div>)}</div>
     <div className="gai-heading gai-source-header"><h3>Source assessment</h3><select aria-label="Filter source evidence" value={sourceMode} onChange={e=>setSourceMode(e.target.value)}><option value="all">All sources</option><option value="target">Research targets</option><option value="sample">Illustrative URLs</option></select></div>
     <Table headers={['Source','Source type','Evidence status','Research opportunity']}>{sourceMode!=='sample'&&sourceTargets.map(s=><tr key={s.name}><td><b>{s.url?<LinkOut url={s.url} label={s.name}/>:s.name}</b></td><td>{s.type}</td><td><span className="gai-status pending">Not verified</span></td><td>{s.check}</td></tr>)}{sourceMode!=='target'&&knownCites.map(url=><tr key={url}><td><LinkOut url={url}/></td><td>AttributeIQ website</td><td>Sample only · {sampleCells.filter(r=>r.cited===url).length} scenarios</td><td>Verify whether this exact page is cited by a live response.</td></tr>)}</Table>
     <div className="gai-heading"><h3>Competitor content analysis</h3><p>Review these three competitors for relevant product information. These checks are a research brief, not verified findings.</p></div>
     <div className="gai-competitors">{sourceTargets.slice(1,4).map((s,i)=><article key={s.name} className="gai-block"><h4>{s.name}</h4><p>{s.check}</p><ul>{[['SEO and content attribution use cases','CRM and implementation requirements','Case studies and revenue reporting'],['Feature-specific workflows','Pricing and setup details','Report examples and customer results'],['Lead-to-deal attribution','Supported CRM integrations','Pricing and independent reviews']][i].map(x=><li key={x}>{x}</li>)}</ul><LinkOut url={s.url} label="Review website"/></article>)}</div>
     <p className="gai-note">A competitor’s content coverage is not proof that it caused an AI recommendation. Capture cited URLs and check their relevance before prioritising changes.</p>
   </>}
   {tab==='opportunities'&&<>
     <div className="gai-heading"><h3>Content opportunities</h3><p>Prioritise relevant buyer questions around SEO attribution, content ROI, CRM-connected revenue reporting and pricing. Consolidate overlapping recommendations by target page and validate each against captured responses and the current sitemap.</p></div>
     <div className="gai-metrics"><Metric value={opportunities.length} label="Proposed work items"/><Metric value={opportunities.filter(o=>o.kind==='Optimise existing page').length} label="Optimisation candidates"/><Metric value={opportunities.filter(o=>o.kind==='Create new page').length} label="New page candidates"/><Metric value={opportunities.filter(o=>o.priority==='High').length} label="Proposed high priority"/></div>
     <div className="gai-filters"><input aria-label="Search opportunities" placeholder="Search pages, prompts or recommendations…" value={oq} onChange={e=>setOq(e.target.value)}/><label>Action<select value={kind} onChange={e=>setKind(e.target.value)}>{['All actions',...new Set(opportunities.map(o=>o.kind))].map(k=><option key={k}>{k}</option>)}</select></label><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}>{['All priorities','High','Medium','Low'].map(k=><option key={k}>{k}</option>)}</select></label><small>{filteredOpp.length} opportunities</small></div>
     <Table headers={['Buyer prompt','Missing information to validate','Recommended update','Priority']}>{filteredOpp.map(o=><tr key={o.id}><td><b>{o.prompts[0]?.prompt}</b>{o.prompts.length>1&&<small className="gai-muted">+ {o.prompts.length-1} related prompts</small>}</td><td>{o.prompts[0]?.results.find(r=>r.gap)?.gap||o.prompts[0]?.why}</td><td><b>{o.title}</b><small className="gai-muted">{o.kind}{o.ref?' · '+fmtPath(o.ref):''}</small><details className="gai-opportunity-detail"><summary>View recommendations</summary><h5>Buyer prompts addressed</h5><ul>{o.prompts.map(p=><li key={p.id}>{p.prompt}</li>)}</ul><h5>Recommended page coverage</h5><ul>{o.updates.map(x=><li key={x}>{x}</li>)}</ul>{o.ref&&<p><LinkOut url={o.ref} label={o.kind==='Create new page'?'Proposed URL (verify first)':'Review target'}/></p>}{o.distribution.length>0&&<><h5>Distribution opportunities</h5><ul>{o.distribution.map(x=><li key={x}>{x}</li>)}</ul></>}<p><b>Recommended owner:</b> SEO & product marketing<br/><b>Measure success:</b> AI recommendations, qualified visits and signups.</p><small>Proposed action. Validate live results and URL status before implementation.</small></details></td><td><PriorityBadge value={o.priority}/></td></tr>)}{!filteredOpp.length&&<tr><td colSpan={4}>No opportunities match these filters.</td></tr>}</Table>
     <div className="gai-heading"><h3>Monthly visibility tracking</h3><p>Repeat the same 20 prompts three times per platform under consistent conditions. Record date, region, model, session conditions and exact cited URLs. No AI Overview generated should be logged separately from a missing brand mention.</p></div>
     <Table headers={['Performance indicator','Baseline','Month 1','Month 2','Month 3']}>{['Brand mention rate','Active recommendation rate','Citation rate','Uncovered buyer prompts','AI-referred signups'].map(x=><tr key={x}><td><b>{x}</b></td>{[0,1,2,3].map(n=><td key={n}>—</td>)}</tr>)}</Table>
     <p className="gai-note">Export XLSX includes a 240-row live test log for recording each planned run and a monthly tracking sheet. Actual results must be collected before comparing performance.</p>
   </>}
 </div></section>;
}
