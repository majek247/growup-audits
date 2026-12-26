import { Helmet } from "react-helmet-async";
import ScopeInvestment from './ScopeInvestment';

import MiniAudit from './MiniAudit';
import GrowthRoadmap from './GrowthRoadmap';
import { useState } from 'react';

import cover from './cover.webp';
import './contextqa.css';
const tabs=['Mini Audit','30-Day Roadmap','Scope & Investment'];
export default function ContextQA(){const [tab,setTab]=useState(0);const navigate=(n:number)=>{setTab(n);window.scrollTo(0,0)};return <div className="cq-root">
  <Helmet>
    <title>ContextQA SEO Growth Opportunity Review | GrowUp</title>
    <meta name="description" content="A tailored review of ContextQA's search opportunities, content improvements, 30-day implementation priorities and proposed SEO investment." />
    <meta name="robots" content="noindex, nofollow" />
    <meta property="og:title" content="ContextQA SEO Growth Opportunity Review | GrowUp" />
    <meta property="og:description" content="A tailored review of ContextQA's search opportunities, content improvements, 30-day implementation priorities and proposed SEO investment." />
    <meta property="og:url" content="https://audits.seo-growup.com/clients/contextqa/" />
    <meta name="twitter:title" content="ContextQA SEO Growth Opportunity Review | GrowUp" />
    <meta name="twitter:description" content="A tailored review of ContextQA's search opportunities, content improvements, 30-day implementation priorities and proposed SEO investment." />
    <link rel="canonical" href="https://audits.seo-growup.com/clients/contextqa/" />
  </Helmet>
<aside className="cq-sidebar">
  <a href="/" aria-label="GrowUp home">
    <img className="cq-logo" src="/images/growupblacklogotransparent.png" alt="GrowUp" />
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

          <h1>{tab === 1 ? "30-Day Growth Roadmap" : tabs[tab]}</h1>

          <p>
            {tab === 1
              ? "What we'd prioritise in the first 30 days and how we'd put the mini audit findings into practice."
              : "A clear scope, investment and next steps to grow qualified demand through organic search."}
          </p>
        </>
      )}

    </div>
  </header>

  <div className="cq-content">

    

    

{tab===0?<MiniAudit/>:tab===1?<GrowthRoadmap/>:<ScopeInvestment/>}</div></main></div>}
