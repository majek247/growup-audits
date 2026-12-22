import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import './CompetitiveVisibility.css';

type Entry = {
  platform:string;
  prompt:{id:string;prompt:string};
  run:{run:number;status:string;branded:boolean;competitors:string[]};
};
// Compare attribution products, not broad CRM or general analytics platforms that
// are frequently named as integrations. Aliases are consolidated per answer.
const groups:Record<string,string[]> = {
  'Dreamdata':['dreamdata'], 'HockeyStack':['hockeystack'], 'Factors.ai':['factors.ai','factors ai','factors'],
  'Ruler Analytics':['ruler analytics'], 'Adobe Marketo Measure':['adobe marketo measure','marketo measure','bizible'],
  'Cometly':['cometly'], 'Usermaven':['usermaven'], 'Fibbler':['fibbler'], 'Heeet':['heeet'], 'Inseeq':['inseeq'],
  'Attribution App':['attribution app','attributionapp'], 'Attributer':['attributer'], 'Funnel':['funnel','funnel.io'],
  'SegmentStream':['segmentstream'], 'SourceLoop':['sourceloop'], 'LeadJourney':['leadjourney'], 'tracerHQ':['tracerhq'],
  'CaliberMind':['calibermind'], 'Full Circle Insights':['full circle insights'], 'WhatConverts':['whatconverts'],
  'LeadsRx':['leadsrx'], 'DemandSense':['demandsense'], 'Wicked Reports':['wicked reports'], 'ThoughtMetric':['thoughtmetric'],
  'ZenABM':['zenabm'], 'Northbeam':['northbeam'], 'Triple Whale':['triple whale'], 'Admetrics':['admetrics'],
  'Rockerbox':['rockerbox'], 'GA Connector':['ga connector','gaconnector'], 'Attribution IQ':['attribution iq','attributioniq'],
  'CallRail':['callrail'], 'SynterAI':['synterai'], 'SegMetrics':['segmetrics'], 'TrackStack':['trackstack'],
  'Porter Metrics':['porter metrics','portermetrics'], 'Windsor.ai':['windsor.ai','windsor ai']
};
const aliases = new Map(Object.entries(groups).flatMap(([name,keys])=>keys.map(key=>[key,name] as const)));
const own='AttributeIQ';
const normalize=(s:string)=>s.trim().toLowerCase().replace(/\s+/g,' ');
const nameSet=(r:Entry['run'])=>new Set((r.competitors||[]).map(name=>aliases.get(normalize(name))).filter((name):name is string=>!!name));
const includesBrand=(r:Entry['run'],brand:string)=>brand===own?['recommended','listed'].includes(r.status):nameSet(r).has(brand);
const rate=(n:number,d:number)=>d?n/d*100:0;
const fmt=(n:number)=>n.toFixed(1)+'%';
// Allocate one-decimal percentage units using largest remainders, so a
// populated column always displays exactly 100.0%, without inventing mentions.
function shares(counts:number[]){
 const total=counts.reduce((a,b)=>a+b,0);
 if(!total)return counts.map(()=>0);
 const units=counts.map(n=>Math.floor(n*1000/total));
 const order=counts.map((n,i)=>({i,remainder:(n*1000)%total})).sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
 const remaining=1000-units.reduce((a,b)=>a+b,0);
 for(let i=0;i<remaining;i++)units[order[i].i]++;
 return units.map(n=>n/10);
}
const keyOf=(r:Entry)=>r.platform+'|'+r.prompt.id+'|'+r.run.run;
function Tooltip({text}:{text:string}) {
 return <span className="gae-tooltip" tabIndex={0} aria-label={text}>ⓘ<span role="tooltip">{text}</span></span>;
}
export function getCompetitiveMatrix<T extends Entry>(records:T[],platforms:string[]){
 const eligible=Array.from(new Map(records.filter(r=>!r.run.branded&&['recommended','listed','absent'].includes(r.run.status)).map(r=>[keyOf(r),r])).values());
 const counts=new Map<string,number>();
 eligible.forEach(r=>nameSet(r.run).forEach(name=>counts.set(name,(counts.get(name)||0)+1)));
 const brands=[own,...Array.from(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3).map(([name])=>name)];
 const columns=platforms.map(platform=>{
   const all=eligible.filter(r=>r.platform===platform);
   const base=brands.map(brand=>({brand,matched:all.filter(r=>includesBrand(r.run,brand))}));
   const mentions=base.reduce((sum,c)=>sum+c.matched.length,0);
   const displayShares=shares(base.map(c=>c.matched.length));
   const cells=base.map((c,i)=>({...c,share:displayShares[i]}));
   const ownCount=cells[0].matched.length;
   const leader=cells.slice(1).sort((a,b)=>b.matched.length-a.matched.length)[0];
   return {platform,all,cells,mentions,ownCount,ownRate:rate(ownCount,mentions),ownShare:cells[0].share,leader:leader?.brand,gap:leader?rate(leader.matched.length-ownCount,mentions):0,displayGap:leader?leader.share-cells[0].share:0};
 });
 const total=eligible.filter(r=>includesBrand(r.run,own)).length;
 const totalMentions=columns.reduce((sum,c)=>sum+c.mentions,0);
 return {eligible,brands,columns,total,totalMentions};
}

export default function CompetitiveVisibility<T extends Entry>({records,platforms,renderLogo,onOpen}:{records:T[];platforms:string[];renderLogo:(i:number)=>ReactNode;onOpen:(entry:T)=>void}){
 const matrix=useMemo(()=>getCompetitiveMatrix(records,platforms),[records,platforms]);
 const [selected,setSelected]=useState<{platform:string;brand:string}|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const column=matrix.columns.find(c=>c.platform===selected?.platform);
 const cell=column?.cells.find(c=>c.brand===selected?.brand);
 useEffect(()=>{
   if(selected&&dialog.current&&!dialog.current.open)dialog.current.showModal();
   return ()=>{if(dialog.current?.open)dialog.current.close();};
 },[selected]);
 const available=matrix.columns.filter(c=>c.mentions>0);
 const best=available.slice().sort((a,b)=>b.ownRate-a.ownRate)[0];
 const gap=available.filter(c=>c.leader&&c.gap>0).sort((a,b)=>b.gap-a.gap)[0];
 const tied=best?available.filter(c=>c.ownRate===best.ownRate):[];
 const gapTies=gap?available.filter(c=>c.gap===gap.gap):[];
 return <section className="gcv">
  <header className="gcv-heading"><h2>Brand & Competitive Visibility</h2><p>See how AttributeIQ compares with its leading competitors across AI platforms and how it appears in responses to commercially relevant buyer questions.</p></header>
  <div className="gcv-kpis">
   <div><span>Overall Share of AI Voice <Tooltip text="Measures the percentage of total product mentions that belong to AttributeIQ across all tested AI platforms, compared with its tracked competitors."/></span><strong>{matrix.totalMentions?fmt(rate(matrix.total,matrix.totalMentions)):'—'}</strong><small>{matrix.total} of {matrix.totalMentions} tracked brand mentions</small></div>
   <div><span>Strongest AI Platform <Tooltip text="The AI platform where AttributeIQ achieves its highest share of AI voice compared with its performance on the other platforms tested."/></span><strong className="gcv-name">{tied.length>1?'Joint leaders':best?.platform||'—'}</strong><small>{best?`${fmt(best.ownShare)} share of AI voice${tied.length>1?' · '+tied.map(c=>c.platform).join(', '):''}`:'No tracked mentions'}</small></div>
   <div><span>Largest Competitive Gap <Tooltip text="The AI platform where AttributeIQ is furthest behind the leading competitor in terms of share of AI voice."/></span><strong className="gcv-name">{gapTies.length>1?'Joint largest gaps':gap?.platform||'—'}</strong><small>{gap?`${gap.displayGap.toFixed(1)} percentage points behind ${gapTies.length>1?gapTies.map(c=>c.platform+' / '+c.leader).join(', '):gap.leader}`:'No positive gap in the tracked sample'}</small></div>
  </div>
  <div className="gcv-table-panel">
   <div className="gcv-table-head"><div>
<h3 className="gcv-voice-title">
  Share of AI Voice by Platform
  <span
    className="gcv-voice-info"
    tabIndex={0}
    aria-label="How share of AI voice is calculated"
    aria-describedby="gcv-voice-tooltip"
  >
    ⓘ
    <span
      className="gcv-voice-tooltip"
      id="gcv-voice-tooltip"
      role="tooltip"
    >
      <span className="gcv-voice-tooltip-title">
        Share of AI Voice by Platform
      </span>

      <span className="gcv-voice-description">
        Shows how product mentions are distributed between
        AttributeIQ and its tracked competitors on each AI platform.
      </span>

      <span className="gcv-voice-formula">
        <span className="gcv-voice-formula-label">
          How it's calculated
        </span>
        (Brand mentions ÷ Total tracked brand mentions) × 100
      </span>

      <span className="gcv-voice-example">
        For example, 15 mentions out of 150 total mentions
        gives a <strong>10% share of AI voice.</strong>
      </span>

      <span className="gcv-voice-note">
        Each brand counts once per answer. Questions specifically
        naming AttributeIQ are excluded. This measures audit
        visibility, not market share.
      </span>
    </span>
  </span>
</h3>
<p>Select a percentage to review the supporting buyer prompts and answers.</p></div><div className="gcv-legend"><small>Lower</small>{[.12,.32,.54,.82].map(n=><i key={n} style={{background:`rgba(19,112,112,${n})`}}/>)}<small>Higher</small></div></div>
   <div className="gcv-scroll"><table><thead><tr><th scope="col">Brand</th>{matrix.columns.map((c,i)=><th scope="col" key={c.platform}><div>{renderLogo(i)}<span>{c.platform}</span></div><small>{c.all.length} unbranded answers</small></th>)}</tr></thead>
    <tbody>{matrix.brands.map((brand,index)=><tr key={brand} className={index===0?'gcv-own':''}><th scope="row">{brand}{index===0&&<small>Your brand</small>}</th>{matrix.columns.map(c=>{const n=c.cells[index].matched.length,d=c.mentions,pct=c.cells[index].share;return <td key={c.platform}><button type="button" disabled={!d} aria-label={`${brand} on ${c.platform}: ${n} of ${d} tracked brand mentions`} className="gcv-cell" style={{background:d?`rgba(19,112,112,${0.08+0.84*Math.min(1,pct/50)})`:'#f1f4f3',color:pct>=30?'#fff':'#163b40'}} onClick={()=>setSelected({platform:c.platform,brand})}><strong>{d?fmt(pct):'—'}</strong><small>{d?`${n} / ${d}`:'No data'}</small></button></td>})}</tr>)}<tr><th scope="row">Total</th>{matrix.columns.map(c=><td key={c.platform} style={{textAlign:'center',fontWeight:700,color:'#137070',padding:'12px 7px'}}>{c.mentions?'100.0%':'—'}</td>)}</tr></tbody>
   </table></div>
   
  </div>
  
  {selected&&column&&cell&&<dialog ref={dialog} className="gcv-dialog" aria-labelledby="gcv-dialog-title" onCancel={e=>{e.preventDefault();setSelected(null);}} onClick={e=>{if(e.target===e.currentTarget){const b=e.currentTarget.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)setSelected(null);}}}>
   <header><div><small>{selected.platform} · Unbranded answers</small><h3 id="gcv-dialog-title">{selected.brand}</h3></div><button type="button" aria-label="Close evidence" onClick={()=>setSelected(null)}>×</button></header>
   <div className="gcv-dialog-body"><div className="gcv-evidence-summary"><strong>{column.mentions?fmt(cell.share):'—'}</strong><span>{cell.matched.length} of {column.mentions} tracked brand mentions · Appears in {cell.matched.length} of {column.all.length} unbranded answers</span></div>
   {cell.matched.length?cell.matched.map(e=><div className="gcv-evidence-row" key={keyOf(e)}><div><b>{e.prompt.id} · Run {e.run.run}</b><p>{e.prompt.prompt}</p></div><button type="button" onClick={()=>{dialog.current?.close();setSelected(null);onOpen(e);}}>View full chat ↗</button></div>):<p>No captured product mentions in the selected answers.</p>}
   </div><footer><button type="button" onClick={()=>setSelected(null)}>Close</button></footer>
  </dialog>}
 </section>;
}
