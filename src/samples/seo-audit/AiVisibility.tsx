import { createPortal } from 'react-dom';
import { useId } from 'react';
import { Fragment } from 'react';
import { BarChart3, Link2, ListChecks } from 'lucide-react';
import './KeywordPriorities.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import ExcelJS from 'exceljs';
import archive from './ChatgptEvidence.json';
import geminiArchive from './GeminiEvidence.json';
import aimodeArchive from './AiModeEvidence.json';
import perplexityArchive from './PerplexityEvidence.json';
import './AiVisibilityThreeTabs.css';
import './PerplexityEvidence.css';

type Link = { url: string; title: string; domain?:string };
type Run = {run:number;url:string;prompt:string;status:string;position:number|null;excerpt:string;html:string;text:string;markdown:string;sources:Link[];links:Link[];competitors:string[];branded:boolean;archived?:boolean;ownSource?:boolean;sourceOnly?:boolean};
type Prompt = {id:string;prompt:string;stage:string;buyer:string;priority:string;runs:Run[]};
const prompts = archive as Prompt[];
const platforms = ['ChatGPT','Gemini','Perplexity','AI Mode'];
const statusLabel:Record<string,string> = {recommended:'Recommended',listed:'Named',absent:'Not mentioned',pending:'Awaiting capture',unreviewed:'Awaiting review'};
const tabs = [['Platform Results','Brand & competitor visibility'],['Source Analysis','Captured citations'],['Content Opportunities','Pages to create & optimise']];
const stages=['All',...Array.from(new Set(prompts.map(p=>p.stage)))];
const gemini = geminiArchive as Prompt[];
const aimode = aimodeArchive as Prompt[];
const perplexity = perplexityArchive as Prompt[];
const getRuns=(p:Prompt,index:number):Run[]=>index===0?p.runs:index===1?(gemini.find(g=>g.id===p.id)?.runs??[]):index===2?(perplexity.find(g=>g.id===p.id)?.runs??[]):index===3?(aimode.find(g=>g.id===p.id)?.runs??[]):[];
const allRuns=(p:Prompt)=>[...getRuns(p,0),...getRuns(p,1),...getRuns(p,2),...getRuns(p,3)];
const runs=prompts.flatMap(allRuns);
const platformOf=(r:Run)=>perplexity.some(p=>p.runs.includes(r))?2:aimode.some(p=>p.runs.includes(r))?3:gemini.some(p=>p.runs.includes(r))?1:0;
const labelOf=(r:Run)=>platforms[platformOf(r)];
const classified=(r:Run)=>['recommended','listed','absent'].includes(r.status);
const reviewedRuns=runs.filter(classified);
const archivedRuns=runs.filter(r=>r.archived!==false);
const discovered=reviewedRuns.filter(r=>!r.branded);
const mentioned=(rs:Run[])=>rs.filter(r=>r.status==='recommended'||r.status==='listed').length;
const ownHits=(rs:Run[])=>rs.filter(r=>r.ownSource||r.sources.some(s=>sourceDomain(s)==='attribute-iq.com')).length;
const sampleCount=(rs:Run[])=>rs.filter(classified).length;
const count=(rs:Run[],s:string)=>rs.filter(r=>r.status===s).length;
const domain=(u:string)=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return u}};
const sourceDomain=(s:Link)=>(s.domain||domain(s.url)).toLowerCase().replace(/^www\./,'');
const isOwn=(s:Link)=>sourceDomain(s)==='attribute-iq.com';
const domainCounts = new Map<string,{domain:string;count:number;urls:Map<string,Link>}>();
runs.forEach(r=>{const seen=new Set<string>();r.sources.forEach(s=>{const d=sourceDomain(s);let entry=domainCounts.get(d);if(!entry){entry={domain:d,count:0,urls:new Map()};domainCounts.set(d,entry)}if(!seen.has(d)){entry.count++;seen.add(d)}entry.urls.set(s.url,s)})});
const sources=Array.from(domainCounts.values()).sort((a,b)=>b.count-a.count);
const logoDomains=['chatgpt.com','gemini.google.com','perplexity.ai','google.com'];
function Logo({index}:{index:number}){const [failed,setFailed]=useState(false);return index===2?<svg className="gae-logo" viewBox="0 0 32 32" fill="none" stroke="#208b96" strokeWidth="1.65" strokeLinejoin="round" aria-label="Perplexity"><path d="M16 2v28M6 3v22l10-9 10 9V3L16 12 6 3Zm0 8H2v14h4m20-14h4v14h-4M16 16 6 25m10-9 10 9"/></svg>:failed?<span className="gae-logo-fallback">{['GPT','G','P','AI'][index]}</span>:<img className="gae-logo" alt="" src={'https://img.logo.dev/'+logoDomains[index]+'?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=48&format=png'} onError={()=>setFailed(true)}/>;}
function Status({run}:{run:Run}){return <span className={'gae-status '+run.status}>{run.branded&&run.status==='listed'?'Brand queried':statusLabel[run.status]}</span>}
function Metric({value,label,note,tip}:{value:string|number;label:string;note?:string;tip:string}){return <div className="gae-metric"><div><strong>{value}</strong><span className="gae-tooltip" tabIndex={0} aria-label={tip}>ⓘ<span role="tooltip">{tip}</span></span></div><b>{label}</b>{note&&<small>{note}</small>}</div>}
function LinkOut({link}:{link:Link}){return <a href={link.url} target="_blank" rel="noreferrer noopener">{link.title} ↗</a>}
function ChatArchive({run,prompt,onClose}:{run:Run;prompt:Prompt;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{dialog.current?.showModal();},[]);
 return <dialog ref={dialog} className="gae-dialog" data-platform={labelOf(run)} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===dialog.current)onClose()}}>
 <header><div><span>Archived AI response</span><strong><Logo index={platformOf(run)}/> {labelOf(run)} · {prompt.id} · Run {run.run}</strong></div><button type="button" aria-label="Close transcript" onClick={onClose}>✕</button></header>
 <div className="gae-chat-scroll"><div className="gae-chat-content">
 <div className="gae-chat-note">{platformOf(run)===2?'Supplied response transcript':'Original captured response · 21 December 2026'} · Read-only record. </div>
 <div className="gae-user-message"><small>Buyer prompt</small><p>{run.prompt}</p></div>
 <div className="gae-chat-assistant"><Logo index={platformOf(run)}/><strong>{labelOf(run)}</strong><Status run={run}/></div>
 <div className="gae-transcript" dangerouslySetInnerHTML={{__html:run.html}}/>
 <section className="gae-chat-sources"><h3>Sources cited ({run.sources.length})</h3>{run.sources.length?<ol>{run.sources.map((s,i)=><li key={i}><LinkOut link={s}/><small>{s.url}</small></li>)}</ol>:<p>No citation links recovered from the response.</p>}
 {run.links.length>0&&<><h3>Other links in the answer</h3><ul>{run.links.map((s,i)=><li key={i}><LinkOut link={s}/><small>{s.url}</small></li>)}</ul></>}
 </section></div></div>
 <footer><span>Saved locally in the audit. Source websites remain external.</span><a href={run.url} target="_blank" rel="noreferrer noopener">Original shared chat ↗</a></footer>
 </dialog>
}
const recommendations:Record<string,[string,string]>={
 P01:['Absent from broad B2B recommendations','Strengthen the core B2B attribution software page with buyer fit, CRM coverage, transparent pricing and verified customer results.'],
 P02:['Absent from multi-touch recommendations','Improve the multi-touch attribution feature page with supported model detail, a working demo and verified revenue-reporting proof.'],
 P03:['Coverage exists but the final shortlist is inconsistent','Strengthen content attribution comparisons with page-level reporting examples and independently corroborated customer evidence.'],
 P04:['Limited discovery coverage','Improve SEO attribution content with organic-to-pipeline examples, GA4/HubSpot requirements and a documented customer workflow.'],
 P05:['Absent from content ROI answers','Improve the content ROI resource and calculator with a transparent methodology and a verified commercial measurement example.'],
 P06:['Appears in one affordability answer','Show total cost, pricing tiers and the distinction between conversion and revenue attribution.'],
 P07:['Absent for small-team evaluation','Add clear small-team buyer fit, setup effort and cost comparisons to the pricing and attribution pages.'],
 P08:['Consistent trial recommendation','Keep trial terms explicit on pricing and feature pages; explain access, requirements and trial expiry.'],
 P09:['Absent from Dreamdata alternatives','Develop or update a fact-checked Dreamdata alternatives comparison, including price, implementation and buyer suitability.'],
 P10:['Absent from HockeyStack alternatives','Develop or update a fact-checked HockeyStack comparison addressing affordability and reporting scope.'],
 P11:['Consistent Factors.ai alternative recommendation','Update the Factors.ai comparison around content-led HubSpot teams, SEO measurement and feature boundaries.'],
 P12:['Absent from HubSpot attribution recommendations','Strengthen the HubSpot integration page, including supported deal matching, source data and reporting examples.'],
 P13:['Consistent direct integration recommendation','Maintain detailed GA4 and HubSpot implementation documentation with real onboarding screenshots and verified constraints.'],
 P14:['Absent from CMO reporting answers','Improve board reporting with an actual sample presentation, available metrics and export details.'],
 P15:['Absent from pipeline reporting answers','Show pipeline and closed-won reporting examples, metric definitions and CRM prerequisites.'],
 P16:['Absent from journey attribution recommendations','Improve Journey Explorer with interactive examples, matched and unmatched visitor limitations and reporting availability.'],
 P17:['Absent from buyer intent recommendations','Clarify first-party intent tracking, contact matching, Slack alerts and supported HubSpot use cases.'],
 P18:['Absent from attribution model comparisons','Publish or improve documentation for supported models and explain how credit is allocated, including limitations.'],
 P19:['Brand validation raises independent evidence concerns','Support product and pricing claims with verified customer cases, independent reviews and accurate documentation.'],
 P20:['Brand-specific implementation answer','Keep setup timelines, technical prerequisites and data availability consistent across docs, feature pages and trial entry.'],
};
const findings=(p:Prompt)=>p.runs[0].branded?recommendations[p.id][0]:[0,1,2,3].map(i=>{const r=getRuns(p,i),n=sampleCount(r);return platforms[i]+': '+(n?mentioned(r)+'/'+n+' mentioned; '+count(r,'recommended')+' recommended':'awaiting review')}).join(' · ');
export function getAiVisibilityWorkbookData(){return prompts.map(p=>({id:p.id,stage:p.stage,buyer:p.buyer,keywords:[],prompt:p.prompt,priority:p.priority,why:findings(p),results:platforms.map((platform,i)=>{const rr=getRuns(p,i);return {platform,status:sampleCount(rr)?count(rr,'recommended')+' recommended / '+mentioned(rr)+' of '+sampleCount(rr)+' mentioned':rr.length?'Awaiting review':'Not tested',position:rr.map(r=>r.position?'#'+r.position:'—').join(' / '),cited:rr.flatMap(r=>r.sources.filter(s=>isOwn(s)).map(s=>s.url)).join(', '),said:rr.map(r=>r.excerpt).filter(Boolean).join('\n'),also:[...new Set(rr.flatMap(r=>r.competitors))],gap:''}}),fixes:[{action:'Improve',title:findings(p),text:recommendations[p.id][1],ref:''}],moves:[]}))}
async function exportXlsx(){
 const wb=new ExcelJS.Workbook();wb.creator='GrowUp';
 const sh=wb.addWorksheet('Run evidence');sh.columns=['Prompt ID','Prompt','Platform','Run','Status','Position','Excerpt','Original shared chat','Cited URLs','Other links','Full response text','Brand type','Competitors','AttributeIQ source present','Full transcript archived'].map((header,i)=>({header,key:'c'+i,width:i===1||i===6||i===10?65:28}));
 prompts.forEach(p=>platforms.forEach((platform,i)=>[1,2,3].forEach(n=>{const r=getRuns(p,i).find(r=>r.run===n);sh.addRow([p.id,r?.prompt??p.prompt,platform,n,r?statusLabel[r.status]:'Not tested',r?.position??'',r?.excerpt??'',r?.url??'',r?.sources.map(s=>[s.domain,s.url].filter(Boolean).join(' — ')).join('\n')??'',r?.links.map(s=>s.url).join('\n')??'',r?.markdown??'',p.runs[0].branded?'Branded':'Unbranded',r?.competitors.join(', ')??'',r?(ownHits([r])?'Yes':'Not verified'):'',r?(r.archived===false?'No':'Yes'):''])})));
 const ss=wb.addWorksheet('Citation sources');ss.addRow(['Domain','Runs citing domain','Captured URL','Title']);sources.forEach(s=>s.urls.forEach(u=>ss.addRow([s.domain,s.count,u.url,u.title])));
 const os=wb.addWorksheet('Content opportunities');os.addRow(['Prompt','Missing information / finding','Recommended update','Priority']);prompts.forEach(p=>os.addRow([p.prompt,findings(p),recommendations[p.id][1],p.priority]));
 for(const sheet of wb.worksheets){sheet.views=[{state:'frozen',ySplit:1}];sheet.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'}};sheet.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF157477'}};sheet.eachRow(row=>row.alignment={vertical:'top',wrapText:true});}
 const buffer=await wb.xlsx.writeBuffer(),url=URL.createObjectURL(new Blob([new Uint8Array(buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=document.createElement('a');a.href=url;a.download='attributeiq-ai-visibility-audit.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function ColumnInfo({
    label,
    description
}: {
    label: string;
    description: string;
}) {
    const id = useId();
    const ref = useRef<HTMLButtonElement>(null);

    const [position, setPosition] = useState<{
        left: number;
        top?: number;
        bottom?: number;
    } | null>(null);

    const show = () => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;

        const width = Math.min(
            320,
            window.innerWidth - 24
        );

        const left = Math.max(
            12,
            Math.min(
                rect.left + rect.width / 2 - width / 2,
                window.innerWidth - width - 12
            )
        );

        if (window.innerHeight - rect.bottom < 190) {
            setPosition({
                left,
                bottom: window.innerHeight - rect.top + 10
            });
        } else {
            setPosition({
                left,
                top: rect.bottom + 10
            });
        }
    };

    const hide = () => setPosition(null);

    useEffect(() => {
        if (!position) return;

        const close = () => setPosition(null);

        const handleKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close();
        };

        const handleOutside = (event: PointerEvent) => {
            if (
                ref.current &&
                !ref.current.contains(event.target as Node)
            ) close();
        };

        window.addEventListener('scroll', close, true);
        window.addEventListener('resize', close);
        document.addEventListener('keydown', handleKey);
        document.addEventListener(
            'pointerdown',
            handleOutside
        );

        return () => {
            window.removeEventListener('scroll', close, true);
            window.removeEventListener('resize', close);
            document.removeEventListener(
                'keydown',
                handleKey
            );
            document.removeEventListener(
                'pointerdown',
                handleOutside
            );
        };
    }, [position]);

    return (
        <span className="gae-column-heading">
            <span>{label}</span>

            <button
                ref={ref}
                type="button"
                className="gae-column-info"
                aria-label={'About ' + label}
                aria-describedby={position ? id : undefined}
                onMouseEnter={show}
                onMouseLeave={hide}
                onFocus={show}
                onBlur={hide}
                onClick={show}
            >
                i
            </button>

            {position && createPortal(
                <div
                    id={id}
                    role="tooltip"
                    className="gae-column-tooltip"
                    style={position}
                >
                    <strong>{label}</strong>
                    <p>{description}</p>
                </div>,
                document.body
            )}
        </span>
    );
}

export default function AiVisibility(){
 const [tab,setTab]=useState(0),[stage,setStage]=useState('All'),[search,setSearch]=useState(''),[vis,setVis]=useState('all'),[platform,setPlatform]=useState('all'),[selected,setSelected]=useState('P01'),[open,setOpen]=useState<{run:Run;prompt:Prompt}|null>(null),[expandedPlatform,setExpandedPlatform]=useState<string | null>(null),[sourceSearch,setSourceSearch]=useState(''),[expanded,setExpanded]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const filtered=useMemo(()=>prompts.filter(p=>{
 if(stage!=='All'&&p.stage!==stage)return false;
 if(![p.prompt,p.buyer,p.stage].join(' ').toLowerCase().includes(search.toLowerCase()))return false;
 const rr=platform==='all'?allRuns(p):getRuns(p,platforms.indexOf(platform));
 if(vis==='all')return true;
 if(vis==='pending')return !rr.length||rr.some(r=>!classified(r));
 return sampleCount(rr)>0&&(vis==='absent'?rr.filter(classified).every(r=>r.status==='absent'):rr.some(r=>r.status===vis));
 }),[stage,search,vis,platform]);
 const current=filtered.find(p=>p.id===selected)??filtered[0],index=current?filtered.indexOf(current):-1;
 const doExport=async()=>{setBusy(true);setError('');try{await exportXlsx()}catch{setError('Export failed. Please try again.')}finally{setBusy(false)}};
 return <section
  id="ai-visibility"
  className="tb-page-section tb-pad gae"
>
  <div className="tb-container ka-container gae-container">
 <div className="gae-summary">We tested 20 commercially relevant buyer prompts across ChatGPT, Gemini, Perplexity and Google AI Mode. The audit records recommendations, competitor mentions and referenced sources. Only reviewed responses contribute to visibility metrics; missing and unclassified answers remain pending.</div>
 <div className="gae-tabs" role="tablist">{tabs.map(([title,desc],i)=><button key={title} role="tab" aria-selected={tab===i} className={tab===i?'active':''} onClick={()=>setTab(i)}><strong>
  {i === 0 && <BarChart3 size={17} />}
  {i === 1 && <Link2 size={17} />}
  {i === 2 && <ListChecks size={17} />}
  {title}
</strong>
<small>{desc}</small></button>)}</div>
 <div className="gae-toolbar"><span>{tab===0?archivedRuns.length+' full responses archived · '+reviewedRuns.length+' classified · '+(240-reviewedRuns.length)+' awaiting review':tab===1?'Sources recovered from archived platform responses':'Initial recommendations based on reviewed platform evidence'}</span><button className="gae-outline" onClick={doExport} disabled={busy}>{busy?'Exporting…':'↓ Export XLSX'}</button></div>{error&&<p role="alert">{error}</p>}
 {tab===0&&<>
 <div className="gae-metrics"><Metric value={20} label="Buyer prompts" note="18 unbranded · 2 branded" tip="The same twenty buyer questions are used for each platform; the two questions mentioning AttributeIQ are analysed separately."/><Metric value={reviewedRuns.length+" / 240"} label="Responses reviewed" note={archivedRuns.length+" full answers archived"} tip="Three responses per prompt across four platforms are planned. Reviewed responses may have an original share link only when a full local archive is unavailable."/><Metric value={count(discovered,'recommended')} label="Unbranded recommendations" note={"Across "+discovered.length+" unbranded responses"} tip="Explicit or conditional recommendation of AttributeIQ in an unbranded answer. Listing it alone does not count."/><Metric value={(mentioned(discovered)/discovered.length*100).toFixed(1)+'%'} label="Unbranded mention rate" note={mentioned(discovered)+" of "+discovered.length+" responses"} tip="Share of reviewed unbranded responses recommending or listing AttributeIQ as a product. Appearing solely as a cited publisher does not count."/></div>
 <div className="gae-platform-strip">{platforms.map((p,i)=><div key={p}><Logo index={i}/><b>{p}</b><span>{prompts.flatMap(q=>getRuns(q,i)).filter(classified).length+' / 60 reviewed'}</span></div>)}</div>
 <div className="gae-stage">{stages.map(s=><button key={s} className={stage===s?'active':''} onClick={()=>setStage(s)}>{s}</button>)}</div>
 <div className="gae-filters"><input aria-label="Search prompts" placeholder="Search prompts, buyers or keywords…" value={search} onChange={e=>setSearch(e.target.value)}/><label>Visibility<select value={vis} onChange={e=>setVis(e.target.value)}><option value="all">All prompts</option><option value="recommended">Recommended</option><option value="listed">Named</option><option value="absent">Not mentioned in any tested run</option><option value="pending">Pending platform tests</option></select></label><label>Platform<select value={platform} onChange={e=>setPlatform(e.target.value)}><option value="all">Any platform</option>{platforms.map(p=><option key={p}>{p}</option>)}</select></label><small>{filtered.length} of 20 prompts</small></div>
 <div className="gae-layout"><aside><header><b>Buyer prompt library</b><small>{filtered.length} prompts</small></header><div className="gae-legend"><span className="recommended">● Recommended</span><span className="listed">● Named</span><span className="absent">○ None</span><span>○ Pending</span></div><div className="gae-prompt-list">{filtered.map(p=><button key={p.id} className={current?.id===p.id?'active':''} onClick={()=>setSelected(p.id)}><span className="gae-num">{p.id.slice(1)}</span><div><strong>{p.prompt}</strong><small>{p.stage} · {p.buyer}</small></div><div className="gae-dots">{(platform==='all'?allRuns(p):getRuns(p,platforms.indexOf(platform))).map(r=><span key={labelOf(r)+r.run} className={r.status} title={labelOf(r)+' · Run '+r.run+': '+statusLabel[r.status]}>●</span>)}</div></button>)}</div></aside>
 {current?<article className="gae-detail"><div className="gae-detail-meta"><span>{current.id} · {current.stage}</span><span>{current.runs[0].branded?'Branded prompt':'Unbranded prompt'}</span></div><h2>{current.prompt}</h2><p className="gae-buyer">Buyer <b>{current.buyer}</b></p><div className="gae-table-wrap"><table><thead><tr>
<th>
    <ColumnInfo
        label="Platform"
        description="The AI search platform tested. Each platform received the same buyer prompt across three separate runs to assess the consistency of its recommendations."
    />
</th>

<th>
    <ColumnInfo
        label="AttributeIQ’s presence"
        description="The number of reviewed responses that mentioned AttributeIQ as a software option. Recommendations are counted separately from simple mentions. Appearing only as a cited source does not count as a product mention."
    />
</th>

<th>
    <ColumnInfo
        label="Position"
        description="AttributeIQ’s recorded position within each of the three responses, displayed in run order. #1 means the first recorded product position. A dash indicates that no position was recorded."
    />
</th>

<th>
    <ColumnInfo
        label="Source"
        description="Indicates whether AttributeIQ’s website was identified as a referenced source. The run count shows how many responses referenced the website, not the total number of citations. Being cited does not necessarily mean AttributeIQ was recommended."
    />
</th>
<th className="gae-toggle-head" aria-label="Answer evidence"></th></tr></thead><tbody>{platforms.map((p,i)=>{if(platform!=='all'&&platform!==p)return null;const rr=getRuns(current,i);const own=[...new Set(rr.flatMap(r=>r.sources.filter(isOwn).map(s=>s.url)))];const n=sampleCount(rr);const panelId = 'gae-evidence-' + current.id + '-' + i;
const isExpanded = expandedPlatform === panelId;

return <Fragment key={p}>
<tr className={
    isExpanded
    ? 'gae-platform-row is-open'
    : 'gae-platform-row'
}><td><span className="gae-inline"><Logo index={i}/>{p}</span></td><td>{n?<><b>{mentioned(rr)} / {n} mentioned</b><small>{count(rr,'recommended')} recommended{n<3?' · '+(3-n)+' pending':''}</small></>:<span className="gae-status pending">{rr.length?'Awaiting review':'Not tested'}</span>}</td><td>{rr.length?rr.map(r=>r.position?'#'+r.position:'—').join(' / '):'—'}</td><td>{own.length?<a href={own[0]} target="_blank" rel="noreferrer">AttributeIQ · {ownHits(rr)} run{ownHits(rr)===1?'':'s'}</a>:ownHits(rr)?<span>AttributeIQ · {ownHits(rr)} source run{ownHits(rr)===1?'':'s'}</span>:'—'}</td><td className="gae-toggle-cell"><button
    type="button"
    className="gae-platform-toggle"
    aria-expanded={isExpanded}
    aria-controls={panelId}
    aria-label={
        (isExpanded ? 'Hide ' : 'Show ')
        + p + ' answer evidence'
    }
    onClick={() =>
        setExpandedPlatform(
            isExpanded ? null : panelId
        )
    }
>
    
    <span
        className="gae-platform-chevron"
        aria-hidden="true"
    />
</button></td></tr>

<tr
    id={panelId}
    className="gae-expanded-row"
    hidden={!isExpanded}
>
    <td colSpan={5}>
        {isExpanded && (
            <div className="gae-evidence-grid">
                {rr.length ? rr.map(r=><section className="gae-evidence-card" key={labelOf(r)+r.run}><header><span className="gae-inline"><Logo index={platformOf(r)}/><b>{labelOf(r)} · Run {r.run}</b></span><Status run={r}/></header>{r.excerpt?<blockquote>{r.excerpt}{!/[.!?]$/.test(r.excerpt)&&r.status==='recommended'?'…':''}</blockquote>:<p>{r.status==='pending'?'This shared result has not been captured.':r.status==='unreviewed'?'This archived answer awaits classification.':r.ownSource?'AttributeIQ appears as a source, not as a product recommendation.':'AttributeIQ was not mentioned as a product option.'}</p>}{r.archived!==false&&<><small>Also named</small><p className="gae-competitors">{r.competitors.join(' · ')||'No tracked competitor names'}</p></>}<div className="gae-card-foot"><span>{r.archived===false?(r.ownSource?'AttributeIQ source verified · original only':'Original shared result'):(r.sources.length+' sources')}</span>{r.archived===false?<a href={r.url} target="_blank" rel="noreferrer noopener">View original chat ↗</a>:<button onClick={()=>setOpen({run:r,prompt:current})}>View full chat ↗</button>}</div></section>) : (
                    <p>No responses collected for {p}.</p>
                )}
            </div>
        )}
    </td>
</tr>

</Fragment>})}</tbody></table></div>
 <div className="gae-pagination"><button disabled={index<=0} onClick={()=>setSelected(filtered[index-1].id)}>←</button><small>{index+1} / {filtered.length}</small><button disabled={index>=filtered.length-1} onClick={()=>setSelected(filtered[index+1].id)}>→</button></div></article>:<p>No prompts match the filters.</p>}</div></>}
 {tab===1&&<section><h3>Recurring sources across archived platform answers</h3><p>Counts indicate archived responses with a referenced publisher, not search rankings or endorsements. Google AI Mode may expose publisher names and redirect links rather than direct URLs; source-only appearances are separate from product mentions.</p><input className="gae-source-search" placeholder="Search cited domains" aria-label="Search cited domains" value={sourceSearch} onChange={e=>setSourceSearch(e.target.value)}/><div className="gae-table-wrap"><table><thead><tr><th>Referring source</th><th>Responses citing source</th><th>Captured URLs</th></tr></thead><tbody>{sources.filter(s=>s.domain.includes(sourceSearch.toLowerCase())).map(s=><tr key={s.domain}><td><b>{s.domain}</b></td><td>{s.count} / {archivedRuns.length}</td><td><button className="gae-evidence-link" onClick={()=>setExpanded(expanded===s.domain?'':s.domain)}>{s.urls.size} sources {expanded===s.domain?'−':'+'}</button>{expanded===s.domain&&<ul>{Array.from(s.urls.values()).map(u=><li key={u.url}><LinkOut link={u}/></li>)}</ul>}</td></tr>)}</tbody></table></div></section>}
 {tab===2&&<section><h3>Content opportunities</h3><p>Initial editorial recommendations from the reviewed platform baseline. Verify competitor pages, product claims and existing URLs before implementation.</p><div className="gae-table-wrap"><table><thead><tr><th>Buyer prompt</th><th>Missing information / finding</th><th>Recommended update</th><th>Priority</th></tr></thead><tbody>{prompts.map(p=><tr key={p.id}><td><strong>{p.prompt}</strong></td><td>{findings(p)}</td><td>{recommendations[p.id][1]}</td><td>{p.priority}</td></tr>)}</tbody></table></div></section>}
 {open&&<ChatArchive run={open.run} prompt={open.prompt} onClose={()=>setOpen(null)}/>}
 </div>
 </section>
}
