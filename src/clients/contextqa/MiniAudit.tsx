import QualifiedDiscovery from "./QualifiedDiscovery";
import { useState } from "react";
import { Check, ChevronDown, ExternalLink, Info } from "lucide-react";
import { FileText as FileTextIcon } from "lucide-react";
import data from "./audit-data.json";
import "./mini-audit.css";

type Cell = string | number | null;
const [quick, pages, info] = data as Cell[][][];
const BASE = "https://contextqa.com";
const qaWolf = "/blog/best-qa-wolf-alternatives-in-2027-managed-qa-vs-ai-qa-engineers/";
const sauce = "/blog/best-sauce-labs-alternatives-for-web-and-mobile-test-automation/";
const tools = "/blog/best-test-automation-tools-2026/";
const sourceSets = [
  { label: "Commercial rankings", records: quick, columns: ["Keyword","Intent","Position","SERP features","Estimated traffic","Traffic %","Volume","KD %","URL","Updated"] },
  { label: "Organic landing pages", records: pages, columns: ["URL","Page type","Estimated traffic","Traffic change","Status","Keywords","LLM prompts","Referring domains","Top keyword","Intent","Priority","Suggested action"] },
  { label: "Informational rankings", records: info, columns: ["Keyword","Intent","Position","SERP features","Estimated traffic","Traffic %","Volume","KD %","URL","Updated"] }
];


const evaluationPaths = [
  {
    question: "How is ContextQA different from other tools?",
    description: "The article highlights several of ContextQA's distinguishing features, but we'd like to see more evidence of how these translate into advantages over competing platforms.",
    category: "Differentiation",
    assets: [
      { label: "Platform overview", href: "/platform/" },
      { label: "ContextQA at a glance", href: "/platform/at-a-glance/" },
      { label: "Evidence-backed product differentiation", href: "" }
    ]
  },
  {
    question: "Can it automate the types of tests we run?",
    description: "ContextQA already does a good job of linking readers to its individual testing solutions. We'd look at whether those pages provide enough technical detail and practical examples to support buyer evaluation.",
    category: "Capabilities",
    assets: [
      { label: "Web automation", href: "/solutions/web-automation/" },
      { label: "Mobile automation", href: "/solutions/mobile-automation/" },
      { label: "API automation", href: "https://contextqa.com/solutions/api-testing/" }
    ]
  },
  {
    question: "How does the product actually work?",
    description: "While the article describes several individual capabilities, we'd also give readers the opportunity to explore the platform as a whole and understand how it fits into their existing testing workflows.",
    category: "Product workflow",
    assets: [
      { label: "Product walkthrough", href: "/platform/at-a-glance/" },
      { label: "Core product features", href: "/platform/core-features/" },
      { label: "Real-world testing demonstrations", href: "" }
    ]
  },
  {
    question: "Will it work with our existing technology stack?",
    description: "The article already links to the integrations directory. We'd review this page to see whether it provides enough technical detail to help buyers assess compatibility with their existing stack.",
    category: "Integrations",
    assets: [
      { label: "Integrations directory", href: "/integrations/" },
      { label: "Technical documentation", href: "https://learning.contextqa.com/" }
    ]
  },
  {
    question: "Has it worked for engineering teams like ours?",
    description: "ContextQA already backs up some of its claims with customer-reported results. We'd like to see more detail around how those results were achieved and the types of teams achieving them.",
    category: "Customer evidence",
    assets: [
      { label: "IBM partnership", href: "/blog/contextqa-ibm-partnership-watsonx-ai/" },
      { label: "Customer testimonials", href: "/" },
      { label: "Detailed enterprise customer case studies", href: "" },
      { label: "Quantified outcomes by testing use case", href: "" }
    ]
  },
  {
    question: "What would implementation involve?",
    description: "The article does well to direct buyers to the pilot programme, but the page itself could be more detailed. We'd like to see an interactive roadmap showing what happens at each stage, what's required from the customer's team and how success is measured.",
    category: "Implementation",
    assets: [
      { label: "Migration guidance", href: "/migrate/" },
      { label: "Getting started documentation", href: "https://learning.contextqa.com/" },
      { label: "Detailed 12-week pilot roadmap", href: "" },
      { label: "Enterprise onboarding requirements", href: "" }
    ]
  },
  {
    question: "Does it meet our enterprise security requirements?",
    description: "The article highlights relevant security certifications and enterprise controls, but doesn't link to supporting evidence. We'd give buyers a dedicated resource where they can explore ContextQA's security and compliance credentials in more detail.",
    category: "Enterprise readiness",
    assets: [
      { label: "Platform documentation", href: "https://learning.contextqa.com/" },
      { label: "Security and compliance evidence", href: "" },
      { label: "Deployment and data handling guidance", href: "" }
    ]
  },
  {
    question: "Does it make commercial sense?",
    description: "The article mentions custom pricing but gives buyers little indication of what determines the cost of using ContextQA. We'd provide more detail on pricing factors and potential savings across software licences, engineering time and test maintenance.",
    category: "Commercial fit",
    assets: [
      { label: "Test automation pricing and TCO", href: "/blog/test-automation-pricing/" },
      { label: "ContextQA-specific cost breakdown", href: "" },
      { label: "ROI scenarios and supporting evidence", href: "" }
    ]
  }
];



function Example({name,position,href}: {name:string; position:number; href:string}) {
  return <a className="cma-example" href={BASE+href} target="_blank" rel="noreferrer">
    <div><ExternalLink size={16} aria-hidden="true"/><strong>{name}</strong><span>Position {position}</span></div>
    <small title={href}>{href}</small>
  </a>;
}
const auditOpportunities = [
  {
    "number": "01",
    "title": "Improve Existing Content Before Scaling Production",
    "description": ""
  },
  {
    "number": "02",
    "title": "Strengthen Internal Linking Around Buyer Evaluation",
    "description": ""
  },
  {
    "number": "03",
    "title": "Attract More Qualified Buyers Through Informational Content",
    "description": ""
  }
];

export default function MiniAudit() {
  const [activeOpportunity, setActiveOpportunity] = useState(0);
  const [source,setSource] = useState(0);
  const [query,setQuery] = useState("");
  const active = sourceSets[source];
  const filtered = active.records.filter(row => row.join(" ").toLowerCase().includes(query.toLowerCase()));
  return <section className="cma-v2">
    
    <div className="cq-intro">
      <p>
        As part of our initial research, we looked at ContextQA’s
        existing rankings, landing pages and content to understand
        where we could make meaningful progress without necessarily
        increasing content production.
      </p>

      <p>
        We've outlined <strong>three opportunities that we believe
        are worth exploring</strong>, alongside practical examples
        of how we would approach each one.
      </p>
    </div>

<div className="cma-workspace" id="contextqa-opportunities">

      <aside className="cma-opportunity-nav">

        <div className="cma-nav-heading">
          <h3>Opportunities</h3>
          <span>3 opportunities</span>
        </div>

        <div role="group" aria-label="Audit opportunities">

          {auditOpportunities.map((item, index) => (
            <button
              type="button"
              key={item.number}
              className={
                "cma-nav-item" +
                (activeOpportunity === index ? " active" : "")
              }
              aria-pressed={activeOpportunity === index}
              onClick={() => setActiveOpportunity(index)}
            >

              <span className="cma-nav-number">
                {item.number}
              </span>

              <span className="cma-nav-title">
                {item.title}
              </span>

              <span className="cma-nav-chevron" aria-hidden="true">
                ›
              </span>

            </button>
          ))}

        </div>

      </aside>

      <section
        className="cma-detail"
        aria-label={auditOpportunities[activeOpportunity].title}
      >

        <div className="cma-detail-header">

          <small className="cma-eyebrow">
            Opportunity {auditOpportunities[activeOpportunity].number} of 03
          </small>

          <h2 style={{
    fontSize: "28px",
    lineHeight: "1.25",
    marginBottom: "0"
}}>
            {auditOpportunities[activeOpportunity].title}
          </h2>

          {auditOpportunities[activeOpportunity].description && (
        <p>{auditOpportunities[activeOpportunity].description}</p>
    )}

        </div>

        {activeOpportunity === 0 && (
          <article className="cma-panel cma-opportunity-one">
<div className="cma-finding"><small className="cma-eyebrow">Key finding</small>
        <p>
  We started by looking at <strong>commercial keywords where ContextQA already ranks between positions 4 and 20</strong>, as these give us a useful starting point for making progress with existing content.
</p>
<p style={{ marginTop: "16px" }}>
  Among the pages we reviewed, we found that several comparison articles, the QA Wolf alternatives piece among them, rely heavily on text and generic stock imagery. We'd like to see <strong>more of the product in action, practical testing scenarios and stronger evidence of why buyers evaluating alternatives should consider ContextQA.</strong>
</p>
      </div>
      <div className="cma-examples"><small className="cma-eyebrow">Examples</small>
        <Example name="QA Wolf alternatives" position={6} href={qaWolf}/>
        <Example name="SauceLabs alternative" position={14} href={sauce}/>
      </div>
      <div className="cma-recommendation"><small className="cma-eyebrow">Recommendation</small>
        <ul>{["Replace generic stock imagery with relevant product screenshots and demonstrations.","Show how ContextQA handles common testing scenarios through practical examples.","Support comparisons with verified data around cost, testing efficiency and implementation.","Address common buyer concerns around switching platforms, onboarding and integration.","Give readers relevant opportunities to explore the product throughout the article."].map(t=><li key={t}><span className="cma-check"><Check size={15} strokeWidth={2.7}/></span><span>{t}</span></li>)}</ul>
      </div>
          </article>
        )}


        
{activeOpportunity === 1 && (
  <article className="cma-panel cma-opportunity-two">

    <div className="cma-map-finding">

      <small>KEY FINDING</small>

      <p>
  Alongside improving existing content, we'd look at how relevant articles can make better use of the product information and supporting resources that already exist across ContextQA's website.
</p>
<p style={{ marginTop: "16px", fontSize: "inherit", lineHeight: "inherit" }}>
  Using the <a href="https://contextqa.com/blog/best-test-automation-tools-2026/" target="_blank" rel="noopener noreferrer">Best Test Automation Tools</a> article as an example, the mapping below highlights <strong>where internal linking could better support buyer evaluation and where additional content may be needed.</strong>
</p>

    </div>

    <div className="cma-evaluation-map">

      

      <div className="cma-map-legend">
        <span>
          <i className="cma-legend-existing"/>
          Existing supporting content
        </span>

        <span>
          <i className="cma-legend-gap"/>
          Content to strengthen or develop
        </span>
      </div>

      <div className="cma-map-heading">
        <div>Search entry content</div>
        <div>Buyer question</div>
        <div>Supporting ContextQA content</div>
      </div>

      <div className="cma-map-body">

        <div className="cma-map-entry">
          <a
            className="cma-entry-card"
            href="https://contextqa.com/blog/best-test-automation-tools-2026/"
            target="_blank"
            rel="noreferrer"
          >
            <FileTextIcon />

            <small>EXISTING ARTICLE</small>

            <strong>Best Test Automation Tools</strong>

            <p>
              Introduces ContextQA alongside other
              test automation platforms and helps
              buyers establish their initial shortlist.
            </p>

            <span>
              View article <ExternalLink size={13}/>
            </span>
          </a>
        </div>

        <div className="cma-map-branches">

          {evaluationPaths.map((item, index) => (
            <div className="cma-map-row" key={item.question}>

              <div className="cma-map-question">
                <span className="cma-map-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{item.question}</h3>
                  <p>{item.description}</p>
                </div>
              </div>

              <div className="cma-map-assets">

                {item.assets.map(asset =>
                  asset.href ? (
                    <a
                      key={asset.label}
                      href={
                        asset.href.startsWith("https://")
                          ? asset.href
                          : "https://contextqa.com" + asset.href
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      {asset.label}
                      <ExternalLink size={12}/>
                    </a>
                  ) : (
                    <span
                      key={asset.label}
                      className="cma-map-asset"
                    >
                      {asset.label}
                    </span>
                  )
                )}

              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="cma-map-destination">
        <div>
          <small>CONVERSION DESTINATION</small>

          <h3 style={{ color: "#ffffff" }}>Book an enterprise demo</h3>

          <p>
            Provide a clear route to a tailored product
            demonstration from relevant evaluation pages.
          </p>
        </div>

        <a
          href="https://contextqa.com/book-a-demo/"
          target="_blank"
          rel="noreferrer"
        >
          Book a demo <ExternalLink size={15}/>
        </a>
      </div>

    </div>

    

  </article>
)}


        {activeOpportunity === 2 && (
          <QualifiedDiscovery records={info}/>
        )}

        <div className="cma-workspace-footer">

          <button
            type="button"
            disabled={activeOpportunity === 0}
            onClick={() =>
              setActiveOpportunity(value => Math.max(0, value - 1))
            }
          >
            ← Previous
          </button>

          <button
            type="button"
            disabled={activeOpportunity === 2}
            onClick={() =>
              setActiveOpportunity(value => Math.min(2, value + 1))
            }
          >
            Next →
          </button>

        </div>

      </section>

    </div>


    <details className="cma-methodology">
      <summary><Info size={26} strokeWidth={1.8}/><div><strong>Supporting research &amp; methodology</strong><p>How we identified and prioritised the opportunities in this review.</p></div><ChevronDown size={22} className="cma-method-chevron"/></summary>
      <div className="cma-method-content">
        <p><strong>Research basis:</strong> Our findings are based on Semrush US desktop data from 24 December 2026, alongside an initial review of ContextQA's existing content.</p>
        <p><strong>Limitations:</strong> At this stage, we haven't had access to ContextQA's first-party performance or conversion data. Further analysis would help us validate these findings and refine our recommendations.</p>
        <div className="cma-source-tabs" role="group" aria-label="Supporting datasets">{sourceSets.map((s,i)=><button type="button" key={s.label} aria-pressed={i===source} onClick={()=>{setSource(i);setQuery("")}}>{s.label} · {s.records.length}</button>)}</div>
        <input className="cma-search" aria-label="Search supporting research" placeholder="Search keywords or URLs…" value={query} onChange={e=>setQuery(e.target.value)}/>
        <p className="cma-result-count">{filtered.length} matching records</p>
        <div className="cma-raw-table"><table><thead><tr>{active.columns.map(c=><th scope="col" key={c}>{c}</th>)}</tr></thead><tbody>{filtered.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}>{typeof cell==="string"&&cell.startsWith("https://")?<a href={cell} target="_blank" rel="noreferrer">{cell}</a>:cell??"—"}</td>)}</tr>)}</tbody></table></div>
      </div>
    </details>
  </section>;
}
