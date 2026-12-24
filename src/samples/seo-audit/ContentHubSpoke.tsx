import { ChevronRight, ExternalLink } from "lucide-react";
import { PERFORMANCE_PAGES } from "./ContentPerformanceData";
import { CONTENT_HUBS } from "./ContentHubSpokeData";

const url = (path:string) => "https://attribute-iq.com" + path;
const fmt = (n:number) => n.toLocaleString("en-GB");
const find = (path:string) => PERFORMANCE_PAGES.find(p=>p.url===url(path));

export default function ContentHubSpoke({selected,onSelect}:{selected:string;onSelect:(id:string)=>void}) {
  const index = Math.max(0, CONTENT_HUBS.findIndex(g=>g.id===selected));
  const group = CONTENT_HUBS[index];
  const rows = [...(group.hubStatus==="Existing hub" ? [{path:group.hubPath,intent:"Hub · Overview",role:"Central guide and navigation to detailed resources"}] : []), ...group.spokes];
  const records=rows.map(s=>find(s.path)).filter(p=>p!==undefined);
  const total=records.reduce((a,p)=>({impressions:a.impressions+p.impressions,clicks:a.clicks+p.clicks}),{impressions:0,clicks:0});
  return <div className="cc-workspace">
    <div className="cc-intro"><h3>Hub &amp; Spoke Content Strategy</h3><p>Organise related articles around central guides, with individual pages answering specific buyer questions and contextual internal links connecting them.</p></div>
    <div className="cc-layout">
      <aside className="cc-list" aria-label="Content hubs">
        <div className="cc-list-head"><strong>Content Hubs</strong><small>{CONTENT_HUBS.length} hubs</small></div>
        {CONTENT_HUBS.map((g,i)=><button key={g.id} type="button" aria-pressed={g.id===group.id} onClick={()=>onSelect(g.id)}><b>{String(i+1).padStart(2,"0")}</b><span><strong>{g.name}</strong><small>{g.spokes.length} supporting {g.spokes.length===1?"page":"pages"}</small></span><ChevronRight size={15}/></button>)}
      </aside>
      <article className="cc-detail">
        <div className="cc-meta"><span>HUB {String(index+1).padStart(2,"0")} OF {String(CONTENT_HUBS.length).padStart(2,"0")}</span><span className={"cc-priority "+(group.priority==="High priority"?"is-high":"")}>{group.priority}</span></div>
        <h3>{group.name}</h3>
        <p className="cc-rationale"><strong>Why this hub:</strong> {group.rationale}</p>
        <div className="cc-target"><div className="hs-hub-label"><small>Proposed Hub Title</small><span>{group.hubStatus==="New hub"?"New page":"Update existing page"}</span></div><h4>{group.title}</h4><small>{group.hubStatus==="New hub"?"Proposed new URL":"Existing hub URL"}</small>{group.hubStatus==="New hub"?<span className="hs-new-url">{group.hubPath}</span>:<a href={url(group.hubPath)} target="_blank" rel="noreferrer">{group.hubPath} <ExternalLink size={13}/></a>}</div>
        <section className="cc-section">
          <div className="cc-section-title"><h4>Supporting Pages (Spokes)</h4><small>{fmt(total.impressions)} impressions · {fmt(total.clicks)} {total.clicks===1?"click":"clicks"} across {records.length} supplied URL records{records.length!==rows.length?" (partial coverage)":""}</small></div>
          <div className="cc-table-wrap"><table className="cc-table hs-table"><thead><tr><th>Page &amp; Search Intent</th><th>Clicks</th><th>Impressions</th><th>Avg. Position</th></tr></thead><tbody>
          {rows.map(s=>{const p=find(s.path);return <tr key={s.path}><td><a href={url(s.path)} target="_blank" rel="noreferrer">{s.path} <ExternalLink size={11}/></a><small><strong>{s.intent}</strong> · {s.role}</small></td><td>{p?fmt(p.clicks):"—"}</td><td>{p?fmt(p.impressions):"—"}</td><td>{p?.position!=null?p.position.toFixed(2):"—"}</td></tr>})}
          </tbody></table></div>
          {records.length!==rows.length&&<small className="cc-note">A dash indicates the URL was not measured in the supplied export.</small>}
        </section>
        <section className="cc-section"><h4>What the Hub Should Cover</h4><div role="list" className="hs-bullet-list">
  {group.outline.map(s => (
    <div role="listitem" key={s} style={{
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      marginBottom: "10px",
      fontSize: "13px",
      lineHeight: "1.8"
    }}>
      <span aria-hidden="true" style={{
        color: "#147579",
        fontWeight: 800,
        flexShrink: 0
      }}>•</span>
      <span>{s}</span>
    </div>
  ))}
</div></section>
        <section className="cc-section"><h4>Related Pages to Cross-Link</h4><div className="cc-related">{group.related.map(s=><a key={s} href={url(s)} target="_blank" rel="noreferrer">{s} <ExternalLink size={12}/></a>)}</div></section>
        <section className="cc-section cc-steps"><h4>Recommended Implementation</h4><ol>{group.steps.map(s=><li key={s}>{s}</li>)}</ol></section>
        <p className="cc-note">Proposed architecture based on existing URLs and search data. Confirm each page's distinct query intent and content before publishing or revising it. Hubs may share relevant spokes; group totals should not be added together.</p>
      </article>
    </div>
  </div>;
}
