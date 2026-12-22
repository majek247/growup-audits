import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import './SourceIntelligence.css';

type Citation = { url: string; title: string; domain?: string };
type EvidenceRecord = {
  platform: string;
  prompt: { id: string; prompt: string; stage: string };
  run: { run: number; status: string; branded: boolean; archived?: boolean; url: string; sources: Citation[] };
};
type Lane = 'Owned' | 'Competitor' | 'Platform / marketplace' | 'Other external sources';
type Page = { key: string; url: string; title: string; runs: Set<string>; direct: boolean };
type Source<T extends EvidenceRecord> = {
  domain: string; lane: Lane; records: T[]; allRecords: T[]; pages: Page[]; allCount: number;
  n: number; missing: number; listed: number; recommended: number; platformCount: number;
  prompts: number; stages: Record<string, number>;
};
type Review = { sourceType?: string };
const own = 'attribute-iq.com';
const competitors = new Set(['factors.ai','usermaven.com','cometly.com','inseeq.com','dreamdata.io','ruleranalytics.com','hockeystack.com','heeet.io','sourceloop.ai','fibbler.co','segmentstream.com','attributionapp.com','leadjourney.io','synterai.com','tracerhq.co','zenabm.com','calibermind.com','portermetrics.com','whatconverts.com','attributer.io','windsor.ai','demandbase.com','6sense.com','funnel.io','admetrics.io','northbeam.io','triplewhale.com','wickedreports.com','segmetrics.io','leadsrx.com','trackstack.io','demandsense.com','tryatria.com','spectaclehq.com','ga-connector.com','gaconnector.com','attribution-iq.com']);
const market = new Set(['hubspot.com','g2.com','capterra.com','getapp.com','saasworthy.com','trustradius.com','softwareadvice.com','reddit.com','youtube.com','linkedin.com','google.com','salesforce.com','adobe.com','microsoft.com']);
const stageNames = ['Software discovery','Pricing & affordability','Competitor alternatives','Integrations','Feature fit'];
const stageShort = ['Discovery','Pricing','Alternatives','Integrations','Features'];
const lanes = ['All sources','Competitor','Owned','Platform / marketplace','Other external sources'] as const;
const normalized = (s: string) => s.trim().toLowerCase().replace(/^www\./,'').replace(/\.$/,'');
const hostOf = (url: string) => { try { return normalized(new URL(url).hostname); } catch { return ''; } };
const domainOf = (s: Citation) => normalized(s.domain || hostOf(s.url) || s.title || 'Unknown source');
const related = (set: Set<string>, d: string) => Array.from(set).some(x => d===x || d.endsWith('.'+x));
function laneOf(d: string): Lane {
  if (d===own || d.endsWith('.'+own)) return 'Owned';
  if (related(market,d)) return 'Platform / marketplace';
  if (related(competitors,d)) return 'Competitor';
  return 'Other external sources';
}
function assignedLane(d:string, review?:Review):Lane {
  const inferred=laneOf(d);
  if(inferred==='Owned') return 'Owned';
  const saved=review?.sourceType;
  if(saved==='Competitor'||saved==='Platform / marketplace'||saved==='Other external sources') return saved;
  // Migrate previously saved outreach/unclassified labels to the neutral category.
  if(saved==='Outreach candidate'||saved==='Unclassified') return 'Other external sources';
  return inferred;
}
function safeUrl(s: string) { try {const u=new URL(s);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch{return '';} }
function pageOf(s: Citation, d: string) {
  const href=safeUrl(s.url);
  if (!href) return {key:'label:'+s.title+'|'+s.url,url:'',direct:false};
  const u=new URL(href);
  const direct=hostOf(href)===d || hostOf(href).endsWith('.'+d) || d.endsWith('.'+hostOf(href));
  if (!direct) return {key:href,url:href,direct:false};
  for(const k of Array.from(u.searchParams.keys())) if(k.startsWith('utm_') || ['googsrc','gclid','fbclid'].includes(k))u.searchParams.delete(k);
  u.searchParams.sort();u.hash='';u.hostname=normalized(u.hostname);
  const key=u.origin+u.pathname.replace(/\/$/,'')+u.search;
  return {key,url:href,direct:true};
}
function idOf(r: EvidenceRecord){return r.platform+'|'+r.prompt.id+'|'+r.run.run;}
function reviewed(r: EvidenceRecord){return r.run.archived!==false && ['absent','listed','recommended'].includes(r.run.status);}
function countBy<T>(arr:T[],fn:(x:T)=>string){const out:Record<string,number>={};arr.forEach(x=>{const k=fn(x);out[k]=(out[k]||0)+1;});return out;}
export function buildSources<T extends EvidenceRecord>(records:T[],reviews:Record<string,Review>={}):Source<T>[] {
  const eligible=records.filter(reviewed);
  const map=new Map<string,{hits:Map<string,T>;pages:Map<string,Page>}>();
  for (const r of eligible){
    for (const s of r.run.sources){
      const d=domainOf(s);if(!d)continue;
      const item=map.get(d)||{hits:new Map<string,T>(),pages:new Map<string,Page>()};
      item.hits.set(idOf(r),r);const p=pageOf(s,d);
      const page=item.pages.get(p.key)||{...p,title:s.title||s.url||d,runs:new Set<string>()};
      page.runs.add(idOf(r));item.pages.set(p.key,page);map.set(d,item);
    }
  }
  const sources=Array.from(map,([domain,item]):Source<T>=>{
    const all=Array.from(item.hits.values()), rs=all.filter(r=>!r.run.branded);
    const n=rs.length,missing=rs.filter(r=>r.run.status==='absent').length;
    return {domain,lane:assignedLane(domain,reviews[domain]),records:rs,allRecords:all,allCount:all.length,n,missing,listed:rs.filter(r=>r.run.status==='listed').length,recommended:rs.filter(r=>r.run.status==='recommended').length,platformCount:new Set(rs.map(r=>r.platform)).size,prompts:new Set(rs.map(r=>r.prompt.id)).size,stages:countBy(rs,r=>r.prompt.stage),pages:Array.from(item.pages.values()).sort((a,b)=>b.runs.size-a.runs.size)};
  });
  return sources.sort((a,b)=>b.n-a.n||b.allCount-a.allCount||a.domain.localeCompare(b.domain));
}
function loadReviews():Record<string,Review>{try{return JSON.parse(localStorage.getItem('growup-attributeiq-source-reviews-v1')||'{}')||{};}catch{return {};}}
function exportCsv<T extends EvidenceRecord>(sources:Source<T>[]){
  const rows=[['Domain','Source type (provisional)','Unbranded citing responses','All citing responses','Brand absent in citing responses','Brand named','Brand recommended','Platforms','Prompts','Top captured page'],...sources.map(s=>[s.domain,s.lane,s.n,s.allCount,s.missing,s.listed,s.recommended,s.platformCount,s.prompts,s.pages[0]?.url||''])];
  const csv=rows.map(row=>row.map(v=>{let x=String(v);if(/^[=+\-@\t\r]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"';}).join(',')).join('\r\n');
  const href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=href;a.download='attributeiq-source-strategy.csv';a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);
}

/* Page-first citation drilldown. Counts use only the selected domain and filters. */
function rankedSourcePages<T extends EvidenceRecord>(source:Source<T>,matched:T[]){
  const byId=new Map(matched.map(r=>[idOf(r),r] as const));
  return source.pages.map(p=>{
    const records=Array.from(p.runs).map(id=>byId.get(id)).filter((r):r is T=>r!==undefined);
    const groups=new Map<string,{id:string;prompt:string;records:T[]}>();
    records.forEach(r=>{
      const g=groups.get(r.prompt.id)||{id:r.prompt.id,prompt:r.prompt.prompt,records:[]};
      g.records.push(r);groups.set(g.id,g);
    });
    return {p,records,groups:Array.from(groups.values()).sort((a,b)=>a.id.localeCompare(b.id))};
  }).filter(x=>x.records.length).sort((a,b)=>b.records.length-a.records.length||a.p.title.localeCompare(b.p.title));
}
function SourcePagesDialog<T extends EvidenceRecord>({source,matched,scope,onReview,onClose,onOpen}:{source:Source<T>;matched:T[];scope:string;onReview:(patch:Review)=>void;onClose:()=>void;onOpen:(r:T)=>void}){
  const ref=useRef<HTMLDialogElement>(null);
  const [openPage,setOpenPage]=useState('');
  const rows=rankedSourcePages(source,matched);
  const uniquePrompts=new Set(matched.map(r=>r.prompt.id)).size;
  const directCount=rows.filter(row=>row.p.direct).length;
  useEffect(()=>{const el=ref.current;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close();};},[]);
  return <dialog className="gsi-page-dialog" ref={ref} aria-labelledby="gsi-page-dialog-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget){const b=e.currentTarget.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)onClose();}}}>
    <header className="gsi-page-head"><div><small>{scope}</small><h3 id="gsi-page-dialog-title">{source.domain}</h3><span>{source.lane}</span></div><button type="button" className="gsi-page-close" aria-label="Close cited pages" onClick={onClose}>×</button></header>
    <div className="gsi-page-body">
      <div className="gsi-page-summary"><div><b>{matched.length}</b><span>Citing answers</span></div><div><b>{directCount}</b><span>Cited pages</span></div><div><b>{uniquePrompts}</b><span>Buyer prompts</span></div></div>
      <h4>Captured pages to investigate</h4>
      <div className="gsi-page-table-wrap"><table className="gsi-page-table"><thead><tr><th>Page</th><th title="Unique AI answers citing this page within the selected filter.">Answers ⓘ</th><th title="Distinct buyer questions in those answers.">Buyer prompts ⓘ</th></tr></thead>
        <tbody>{rows.map(({p,records,groups})=>{
          const expanded=openPage===p.key;
          return <Fragment key={p.key}><tr className={expanded?'gsi-page-active':''}><td><div>{p.url?<a className="gsi-page-title" href={p.url} target="_blank" rel="noopener noreferrer" title={p.url}>{p.title} ↗</a>:<b>{p.title}</b>}<small className="gsi-page-url">{p.direct?p.key:p.url?'Captured link · destination not verified':'Publisher label only'}</small></div></td><td><b className="gsi-page-count">{records.length}</b></td><td><button className="gsi-page-prompt-toggle" type="button" aria-expanded={expanded} onClick={()=>setOpenPage(expanded?'':p.key)}>{groups.length} {groups.length===1?'prompt':'prompts'} <span aria-hidden="true">{expanded?'⌃':'⌄'}</span></button><small className="gsi-page-prompt-ids" title={groups.map(g=>g.id).join(' · ')}>{groups.slice(0,4).map(g=>g.id).join(' · ')}{groups.length>4?' · +'+(groups.length-4):''}</small></td></tr>
            {expanded&&<tr className="gsi-page-prompt-row"><td colSpan={3}><div className="gsi-page-prompt-list">{groups.map(g=><div className="gsi-page-prompt" key={g.id}><div><b>{g.id}</b><span>{g.prompt}</span></div><details><summary>{g.records.length} {g.records.length===1?'answer':'answers'}</summary><div className="gsi-page-run-list">{g.records.map(r=><button key={idOf(r)} type="button" title="Open archived response" onClick={()=>{onClose();onOpen(r);}}>{r.platform} · Run {r.run.run} ↗</button>)}</div></details></div>)}</div></td></tr>}
          </Fragment>;
        })}</tbody></table>{!rows.length&&<p className="gsi-empty">No unbranded cited pages match this selection.</p>}</div>
      <p className="gsi-page-note">Ranked by unique citing answers. A response can cite several pages, so page counts can add up to more than {matched.length}. Tracking parameters are grouped; links open the original captured URLs.{rows.some(x=>!x.p.direct)?' Unresolved links and publisher labels are shown separately from the direct-page count.':''}</p>
      {source.lane!=='Owned'&&<details className="gsi-page-settings"><summary>Source classification</summary>
        <div className="gsi-review"><label>Source classification<select value={source.lane} onChange={e=>onReview({sourceType:e.target.value as Lane})}>{lanes.filter(l=>l!=='All sources'&&l!=='Owned').map(l=><option key={l}>{l}</option>)}</select></label>
        </div><small>Classification is editable and saved in this browser.</small></details>}
      {source.allRecords.some(r=>r.run.branded)&&<details className="gsi-page-settings"><summary>Branded validation answers ({source.allRecords.filter(r=>r.run.branded).length})</summary><div className="gsi-page-run-list">{source.allRecords.filter(r=>r.run.branded).map(r=><button key={idOf(r)} onClick={()=>{onClose();onOpen(r);}}>{r.prompt.id} · {r.platform} · Run {r.run.run} ↗</button>)}</div></details>}
    </div>
    <footer className="gsi-page-footer"><span>Archived evidence · unbranded answers</span><button className="gsi-btn" onClick={onClose}>Close</button></footer>
  </dialog>;
}

export default function SourceIntelligence<T extends EvidenceRecord>({records,onOpen}:{records:T[];onOpen:(r:T)=>void}){
  const [lane,setLane]=useState<string>('All sources'), [pageSelection,setPageSelection]=useState<{domain:string;stage:string;platform:string}|null>(null),[limit,setLimit]=useState(10),[reviews,setReviews]=useState(loadReviews);
  const [sourcePlatform,setSourcePlatform]=useState('All platforms');
  const all=useMemo(()=>records.filter(reviewed),[records]);

  const sources=useMemo(()=>buildSources(records,reviews),[records,reviews]);




  const leading=sources.find(s=>s.lane==='Competitor'&&s.n);
  const topPublisher=sources.find(s=>s.lane==='Other external sources'&&s.n);
  const mostCitedPage=(category:Lane)=>sources.filter(s=>s.lane===category&&s.n)
    .flatMap(source=>rankedSourcePages(source,source.records).filter(row=>row.p.direct&&row.p.url).map(row=>({...row,source})))
    .sort((a,b)=>b.records.length-a.records.length||a.p.title.localeCompare(b.p.title)||a.p.key.localeCompare(b.p.key))[0];
  const topCompetitorPage=mostCitedPage('Competitor');
  const topOwnedPage=mostCitedPage('Owned');
  const updateReview=(d:string,patch:Review)=>setReviews(prev=>{const next={...prev,[d]:{...prev[d],...patch}};try{localStorage.setItem('growup-attributeiq-source-reviews-v1',JSON.stringify(next));}catch{/* private browsing */}return next;});
  const selectLane=(next:string)=>{setLane(next);setPageSelection(null);};
  const activeSource=pageSelection?(pageSelection.platform==='All platforms'?sources:buildSources(records.filter(r=>r.platform===pageSelection.platform),reviews)).find(s=>s.domain===pageSelection.domain):undefined;
  const activeMatches=activeSource&&pageSelection?activeSource.records.filter(r=>(pageSelection.platform==='All platforms'||r.platform===pageSelection.platform)&&(pageSelection.stage==='All stages'||r.prompt.stage===pageSelection.stage)):[];
  const platformSources=sourcePlatform==='All platforms'?sources:buildSources(records.filter(r=>r.platform===sourcePlatform),reviews);
  const heatSources=platformSources.filter(s=>s.n&&(lane==='All sources'||s.lane===lane));
  const heat=heatSources.slice(0,limit);
  const heatMax=Math.max(1,...heat.flatMap(s=>stageNames.map(t=>s.stages[t]||0)));

  return <section className="gsi">
    <header className="gsi-heading"><div><h2>Source intelligence</h2><p>See which websites and pages AI platforms cite across the buying journey.</p></div><span className="gsi-pill positive">{all.length} archived & reviewed responses</span></header>
    <div className="gsi-kpis gsi-source-kpis">
      <div><span className="gsi-kpi-label">Top competitor source <span className="gae-tooltip" tabIndex={0} aria-label="The competitor website most frequently cited in unbranded AI responses. Reviewing its most cited pages can help identify effective content formats, commercially relevant topics and opportunities for AttributeIQ to develop stronger content.">ⓘ<span role="tooltip">The competitor website most frequently cited in unbranded AI responses. Reviewing its most cited pages can help identify effective content formats, commercially relevant topics and opportunities for AttributeIQ to develop stronger content.</span></span></span>
        <strong className="gsi-domain-kpi">{leading?<button className="gsi-kpi-link" type="button" onClick={()=>setPageSelection({domain:leading.domain,stage:'All stages',platform:'All platforms'})}>{leading.domain}</button>:'—'}</strong>
        <small>{leading?leading.n+' unbranded answers':'No competitor citations'}</small>
      </div>
      <div><span className="gsi-kpi-label">Top external publisher <span className="gae-tooltip" tabIndex={0} aria-label="The most frequently cited website outside the owned, competitor and marketplace categories. Review its relevant articles to identify potential editorial coverage, product inclusion and outreach opportunities.">ⓘ<span role="tooltip">The most frequently cited website outside the owned, competitor and marketplace categories. Review its relevant articles to identify potential editorial coverage, product inclusion and outreach opportunities.</span></span></span>
        <strong className="gsi-domain-kpi">{topPublisher?<button className="gsi-kpi-link" type="button" onClick={()=>setPageSelection({domain:topPublisher.domain,stage:'All stages',platform:'All platforms'})}>{topPublisher.domain}</button>:'—'}</strong>
        <small>{topPublisher?topPublisher.n+' unbranded answers':'No external source citations'}</small>
      </div>
      <div><span className="gsi-kpi-label">Most cited competitor page <span className="gae-tooltip" tabIndex={0} aria-label="The individual competitor page appearing most frequently in unbranded AI responses. Analyse its structure, topic coverage and positioning to identify content gaps, develop a stronger original resource or explore editorial inclusion where appropriate.">ⓘ<span role="tooltip">The individual competitor page appearing most frequently in unbranded AI responses. Analyse its structure, topic coverage and positioning to identify content gaps, develop a stronger original resource or explore editorial inclusion where appropriate.</span></span></span>
        <strong className="gsi-article-kpi">{topCompetitorPage?<a className="gsi-kpi-link" href={topCompetitorPage.p.url} target="_blank" rel="noopener noreferrer" title={topCompetitorPage.p.title}>{topCompetitorPage.p.title} ↗</a>:'—'}</strong>
        <small>{topCompetitorPage?topCompetitorPage.records.length+' citations':'—'}</small>
      </div>
      <div><span className="gsi-kpi-label">Most cited AttributeIQ page <span className="gae-tooltip" tabIndex={0} aria-label="AttributeIQ's most frequently cited page in unbranded AI responses. Understanding which buyer questions it supports can help inform future content creation, improve product positioning and apply successful content approaches to other pages.">ⓘ<span role="tooltip">AttributeIQ's most frequently cited page in unbranded AI responses. Understanding which buyer questions it supports can help inform future content creation, improve product positioning and apply successful content approaches to other pages.</span></span></span>
        <strong className="gsi-article-kpi">{topOwnedPage?<a className="gsi-kpi-link" href={topOwnedPage.p.url} target="_blank" rel="noopener noreferrer" title={topOwnedPage.p.title}>{topOwnedPage.p.title} ↗</a>:'—'}</strong>
        <small>{topOwnedPage?topOwnedPage.records.length+' citations':'—'}</small>
      </div>
    </div>
    <div className="gsi-insight"><div><b>Context</b><p>Rather than looking at citations in isolation, we've broken them down by the types of questions potential customers are asking. This makes it easier to <strong>identify which websites are worth investigating for outreach, which competitor pages deserve closer attention and where AttributeIQ could strengthen its content</strong> to better support buyer decisions.</p></div></div>
    <section className="gsi-panel" id="gsi-heatmap"><header><div><h3>Citation Landscape by Buyer Intent</h3><p>Select any number to explore the individual pages cited.</p></div><div style={{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}}>
        <span className="gsi-heat-legend">Fewer <i/><i/><i/><i/> More</span>
        <select aria-label="AI platform" value={sourcePlatform} onChange={e=>{setSourcePlatform(e.target.value);setPageSelection(null);}} style={{width:'auto'}}>
          {['All platforms','ChatGPT','Gemini','Perplexity','AI Mode'].map(x=><option key={x} value={x}>{x==='AI Mode'?'Google AI Mode':x}</option>)}
        </select>
        <select aria-label="Source category" value={lane} onChange={e=>selectLane(e.target.value)} style={{width:'auto'}}>
          {lanes.map(x=><option key={x} value={x}>{x==='Competitor'?'Competitors':x==='Owned'?'Owned content':x}</option>)}
        </select>
        <button className="gsi-btn" onClick={()=>exportCsv(heatSources)}>↓ Export CSV</button>
      </div></header>
      <div className="gsi-table-scroll"><table className="gsi-heat"><thead><tr><th>Source</th>{stageShort.map((t,i)=><th key={t} title={stageNames[i]}>{t}</th>)}<th>Total</th></tr></thead><tbody>{heat.map(s=><tr key={s.domain}><th>{s.domain}<small>{s.lane}</small></th>{stageNames.map(t=>{const n=s.stages[t]||0;return <td key={t}><button className="gsi-heatcell" style={{background:n?'rgba(19,112,112,'+(0.12+0.78*n/heatMax)+')':'#f2f5f4',color:n/heatMax>.56?'#fff':'#163b40'}} aria-label={s.domain+' · '+t+' · '+n+' citing answers'} disabled={!n} onClick={()=>setPageSelection({domain:s.domain,stage:t,platform:sourcePlatform})}>{n||'—'}</button></td>;})}<td><button className="gsi-total-link" type="button" onClick={()=>setPageSelection({domain:s.domain,stage:'All stages',platform:sourcePlatform})}>{s.n}</button></td></tr>)}</tbody></table></div>
      {!heat.length&&<p className="gsi-empty">No unbranded citing answers for these filters.</p>}
      <footer className="gsi-footer">
        <small>Showing {heat.length} of {heatSources.length} cited domains · Counts represent unique unbranded answers.</small>
        <div className="gsi-row-options">
          <small>Show:</small>
          {[10,25,50,100,Infinity].map(size=><button key={size} type="button" className={limit===size?'active':''} aria-pressed={limit===size} onClick={()=>setLimit(size)}>{size===Infinity?'All':size}</button>)}
        </div>
      </footer>
    </section>
    
    
    {pageSelection&&activeSource&&<SourcePagesDialog key={pageSelection.domain+'|'+pageSelection.stage+'|'+pageSelection.platform} source={activeSource} matched={activeMatches} scope={pageSelection.stage+(pageSelection.platform==='All platforms'?'':' · '+pageSelection.platform)} onReview={patch=>updateReview(activeSource.domain,patch)} onClose={()=>setPageSelection(null)} onOpen={onOpen}/>}
  </section>;
}
