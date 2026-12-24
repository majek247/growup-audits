import { ChevronRight, ExternalLink } from "lucide-react";
import { PERFORMANCE_PAGES } from "./ContentPerformanceData";
import { CONSOLIDATION_GROUPS } from "./ContentConsolidationData";

const url = (path: string) => "https://attribute-iq.com" + path;
const fmt = (n: number) => n.toLocaleString("en-GB");
const find = (path: string) => PERFORMANCE_PAGES.find(p=>p.url===url(path));

export default function ContentConsolidation({ selected, onSelect }: {selected: string;onSelect:(id:string)=>void}) {
  const index = Math.max(0, CONSOLIDATION_GROUPS.findIndex(g=>g.id===selected));
  const group = CONSOLIDATION_GROUPS[index];
  const records = group.sources.map(find).filter(p=>p!==undefined);
  const total = records.reduce((a,p)=>({impressions:a.impressions+p.impressions,clicks:a.clicks+p.clicks}),{impressions:0,clicks:0});
  return <div className="cc-workspace">
    <div className="cc-intro"><h3>Content Consolidation Opportunities</h3><p>Proposed merged articles and the existing pages to review before combining them. Related resources that serve distinct buyer questions are listed separately.</p></div>
    <div className="cc-layout">
      <aside className="cc-list" aria-label="Consolidation opportunities">
        <div className="cc-list-head"><strong>Consolidation Plans</strong><small>{CONSOLIDATION_GROUPS.length} groups</small></div>
        {CONSOLIDATION_GROUPS.map((g,i)=><button type="button" key={g.id} aria-pressed={g.id===group.id} onClick={()=>onSelect(g.id)}><b>{String(i+1).padStart(2,"0")}</b><span><strong>{g.name}</strong><small>{g.sources.length} existing pages</small></span><ChevronRight size={15}/></button>)}
      </aside>
      <article className="cc-detail">
        <div className="cc-meta"><span>PLAN {String(index+1).padStart(2,"0")} OF {String(CONSOLIDATION_GROUPS.length).padStart(2,"0")}</span><span className={"cc-priority "+(group.priority==="High priority"?"is-high":"")}>{group.priority}</span></div>
        <h3>{group.name}</h3>
        <p className="cc-rationale"><strong>Why consolidate:</strong> {group.rationale}</p>
        <div className="cc-target"><small>Proposed Article Title</small><h4>{group.title}</h4><small>Suggested existing destination</small><a href={url(group.target)} target="_blank" rel="noreferrer">{group.target} <ExternalLink size={13}/></a></div>
        <section className="cc-section">
          <div className="cc-section-title"><h4>Existing Pages to Review for Consolidation</h4><small>{fmt(total.impressions)} impressions · {fmt(total.clicks)} clicks in supplied export{records.length!==group.sources.length?" (partial coverage)":""}</small></div>
          <div className="cc-table-wrap"><table className="cc-table"><thead><tr><th>Existing Page</th><th>Clicks</th><th>Impressions</th><th>Avg. Position</th></tr></thead><tbody>
          {group.sources.map(s=>{const p=find(s); return <tr key={s}><td><a href={url(s)} target="_blank" rel="noreferrer">{s} <ExternalLink size={11}/></a><small>{s===group.target?"Proposed destination":"Potential merge candidate"}</small></td><td>{p?fmt(p.clicks):"—"}</td><td>{p?fmt(p.impressions):"—"}</td><td>{p?.position!=null?p.position.toFixed(2):"—"}</td></tr>})}
          </tbody></table></div>
          {records.length!==group.sources.length&&<small className="cc-note">A dash indicates data unavailable in the supplied export; it does not mean zero.</small>}
        </section>
        <section className="cc-section"><h4>What the Combined Article Should Cover</h4><ul>{group.outline.map(s=><li key={s}>{s}</li>)}</ul></section>
        <section className="cc-section"><h4>Related Pages to Link, Not Merge Automatically</h4><div className="cc-related">{group.supporting.map(s=><a key={s} href={url(s)} target="_blank" rel="noreferrer">{s} <ExternalLink size={12}/></a>)}</div></section>
        <section className="cc-section cc-steps"><h4>Recommended Implementation</h4><ol>{group.steps.map(s=><li key={s}>{s}</li>)}</ol></section>
        <p className="cc-note">These are proposed plans based on URL intent and search data. Confirm content and query overlap, backlinks, conversions and canonical status before merging or redirecting.</p>
      </article>
    </div>
  </div>;
}
