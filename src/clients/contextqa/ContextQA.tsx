import logo from './growup.webp';
import MiniAudit from './MiniAudit';
import { useState } from 'react';
import { ArrowRight, ClipboardList, Target, FileText, Rocket, Check, Users, Code } from 'lucide-react';
import cover from './cover.webp';
import './contextqa.css';
const tabs=['Mini Audit','30-Day Priorities','Scope & Investment'];
const weeks=[{icon:ClipboardList,title:'Baseline and buyer mapping',text:'Review the sitemap, classify existing content and establish search and conversion baselines once access is available.'},{icon:Target,title:'Prioritise commercial pages',text:'Select existing pages to improve and gaps to fill based on buyer intent and product relevance.'},{icon:FileText,title:'Create evaluation content briefs',text:'Prepare comparison, use case and integration briefs with verified product evidence.'},{icon:Rocket,title:'Launch initial changes',text:'Publish agreed updates, verify tracking and monitor early search and conversion signals.'}];
export default function ContextQA(){const [tab,setTab]=useState(0);const navigate=(n:number)=>{setTab(n);window.scrollTo(0,0)};return <div className="cq-root"><aside className="cq-sidebar">
  <a href="/" aria-label="GrowUp home">
    <img className="cq-logo" src={logo} alt="GrowUp" />
  </a>

  <small>CLIENT BRIEF</small>

  <div className="cq-client">ContextQA</div>

  <nav aria-label="Client brief sections">
    {tabs.map((t, i) => (
      <button
        type="button"
        key={t}
        aria-current={tab === i ? 'page' : undefined}
        className={tab === i ? 'active' : ''}
        onClick={() => navigate(i)}
      >
        <span>{String(i + 1).padStart(2, '0')}</span>
        {t}
      </button>
    ))}
  </nav>

  <div className="cq-sidefoot">
    <small>PREPARED BY GROWUP</small>
    <p>SEO focused on qualified demand, pipeline and revenue.</p>
  </div>
</aside>
<main className="cq-main">

  <header className={"cq-top dark " + (tab === 0 ? "cq-overview-top" : "cq-section-top")}>

    <div className="cq-top-inner">

      <div className="cq-crumb">
        <strong>GrowUp</strong>
        <span>/</span>
        Client Brief: ContextQA
      </div>

      {tab === 0 ? (
        <div className="cq-hero">
          <div>
            <small className="cq-section-eyebrow">
              01 <span> / </span> SEARCH OPPORTUNITY ANALYSIS
            </small>

            <h1>Mini Audit</h1>

            <p className="cq-hero-description">
        An evidence-led review of where ContextQA can build on its existing search visibility to grow top-of-funnel demand and bring more qualified buyers into the pipeline.
            </p>

            <button
              type="button"
              className="cq-explore-opportunities"
              onClick={() =>
                document.getElementById("contextqa-opportunities")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                  })
              }
            >
              Explore opportunities
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <img
            className="cq-cover"
            src={cover}
            alt="ContextQA Growth Opportunity Review cover"
          />
        </div>
      ) : (
        <>
          <small className="cq-section-eyebrow">
            {String(tab + 1).padStart(2, "0")}
            <span> / </span>
            {tab === 1
              ? "IMPLEMENTATION ROADMAP"
              : "PROPOSAL"}
          </small>

          <h1>{tabs[tab]}</h1>

          <p>
            {tab === 1
              ? "A focused plan to validate opportunities, improve key pages and attract qualified buyers."
              : "A practical proposal to identify opportunities and turn them into measurable progress."}
          </p>
        </>
      )}

    </div>
  </header>

  <div className="cq-content">

    {tab === 1 && (
      <div className="cq-intro">
        <p>
          The first 30 days will focus on translating the mini audit findings into
          <strong> practical improvements across existing commercial content, product journeys and buyer evaluation pages.</strong>
          {" "}We'll establish the measurement baseline before implementation so that
          subsequent progress can be assessed against qualified trials and demos.
        </p>
      </div>
    )}

    {tab === 2 && (
      <div className="cq-intro">
        <p>
          We recommend starting with a comprehensive assessment of ContextQA's
          <strong> organic search performance, content and AI search visibility.</strong>
          {" "}The findings will inform a prioritised roadmap, with the option
          for GrowUp to support implementation over the following 90 days.
        </p>
      </div>
    )}

{tab===0?<MiniAudit/>:tab===1?<><div className="cq-grid four">{weeks.map(({icon:Icon,title,text},i)=><article className="cq-card" key={title}><small>WEEK {i+1}</small><Icon className="cq-icon"/><h3>{title}</h3><p>{text}</p></article>)}</div><section className="cq-measure"><small>MEASUREMENT FRAMEWORK</small><h2>From discovery to qualified demand</h2><div className="cq-flow">{['Google & AI discovery','Relevant landing pages','Demo requests','CRM-qualified demos'].map((x,i)=><div key={x}><span>{x}</span>{i<3&&<ArrowRight size={18}/>}</div>)}</div><p>Track search clicks and AI referrals where identifiable, landing-page conversions, and CRM-qualified demos. Establish qualification criteria and baseline before reporting impact.</p></section><p className="cq-muted">Provisional roadmap pending content review and access to measurement systems.</p></>:<><div className="cq-grid two"><article className="cq-card"><small>ONE-OFF AUDIT</small><h2>From £1,250</h2><p>Indicative starting price · Final scope agreed together</p><ul>{['Search opportunity and competitor analysis','Content and page-level assessment','AI search visibility review','Prioritised implementation roadmap'].map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul></article><article className="cq-card cq-tint"><small>OPTIONAL: FIRST 90 DAYS</small><h2>To be scoped</h2><p>Investment depends on agreed delivery capacity.</p><ul>{['Priority content creation and page improvements','On-page and internal linking optimisation','AI search visibility improvements','Performance reporting and ongoing recommendations'].map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul></article></div><h2 className="cq-subhead">Implementation ownership</h2><div className="cq-grid two"><article className="cq-card"><Users className="cq-icon"/><h3>GrowUp</h3><p>Strategy, content briefs, agreed content production, implementation guidance and reporting.</p></article><article className="cq-card"><Code className="cq-icon"/><h3>ContextQA</h3><p>Product validation, technical deployment, tracking access and publishing approvals.</p></article></div><article className="cq-card cq-case"><small>RELEVANT B2B SAAS CASE STUDY</small><h3>Comparable B2B SaaS case study</h3><p>Verified results and case study link to be added.</p></article></>}</div></main></div>}
