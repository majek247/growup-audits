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
    description: "The article introduces CodiTOS, agentic AI, self-healing and automated failure analysis. Help buyers explore these capabilities in more detail.",
    category: "Differentiation",
    assets: [
      { label: "Platform overview", href: "/platform/" },
      { label: "ContextQA at a glance", href: "/platform/at-a-glance/" },
      { label: "Evidence-backed product differentiation", href: "" }
    ]
  },
  {
    question: "Can it automate the types of tests we run?",
    description: "The article outlines coverage across web, mobile, API and enterprise applications. Connect readers to the solutions relevant to their application portfolio.",
    category: "Capabilities",
    assets: [
      { label: "Web automation", href: "/solutions/web-automation/" },
      { label: "Mobile automation", href: "/solutions/mobile-automation/" },
      { label: "API and enterprise testing documentation", href: "https://learning.contextqa.com/" }
    ]
  },
  {
    question: "How does the product actually work?",
    description: "Move beyond written feature descriptions by showing how tests are generated, executed, maintained and reviewed in practice.",
    category: "Product workflow",
    assets: [
      { label: "Product walkthrough", href: "/platform/at-a-glance/" },
      { label: "Core product features", href: "/platform/core-features/" },
      { label: "Real-world testing demonstrations", href: "" }
    ]
  },
  {
    question: "Will it work with our existing technology stack?",
    description: "The article references more than 50 integrations, including Jenkins, GitHub Actions and Azure DevOps. Help buyers assess compatibility with their own workflows.",
    category: "Integrations",
    assets: [
      { label: "Integrations directory", href: "/integrations/" },
      { label: "Technical documentation", href: "https://learning.contextqa.com/" }
    ]
  },
  {
    question: "Has it worked for engineering teams like ours?",
    description: "The article references IBM and customer-reported outcomes. Give buyers access to the underlying evidence and demonstrate results in comparable testing environments.",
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
    description: "The article introduces a 12-week pilot. Buyers also need to understand migration, onboarding, internal resource requirements and how success will be measured.",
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
    description: "The article references SOC 2 Type II, ISO 27001, SSO, role-based access and audit trails. Support these claims with information suitable for enterprise procurement.",
    category: "Enterprise readiness",
    assets: [
      { label: "Platform documentation", href: "https://learning.contextqa.com/" },
      { label: "Security and compliance evidence", href: "" },
      { label: "Deployment and data handling guidance", href: "" }
    ]
  },
  {
    question: "Does it make commercial sense?",
    description: "The article discusses custom pricing and total cost of ownership. Help buyers assess the investment against engineering time, test maintenance and existing software costs.",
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
    "title": "Create Clear Paths from Content to Product Evaluation",
    "description": ""
  },
  {
    "number": "03",
    "title": "Align Informational Content with Qualified Discovery",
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
        We've reviewed <strong>53 commercial ranking records,
        214 organic landing pages and 281 informational ranking records</strong>
        {" "}to understand where ContextQA already has search visibility
        and which existing content could better support product evaluation.
      </p>

      <p>
        Our recommendations focus on <strong>three commercial opportunities:</strong>
        {" "}improving existing content, connecting discovery with product evaluation,
        and aligning informational content with qualified buyer discovery.
      </p>
    </div>

<div className="cma-kpis">
        {[{n:quick.length, label:"Commercial ranking records"},{n:pages.length,label:"Organic landing pages"},{n:info.length,label:"Informational ranking records"}].map(({n,label})=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}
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
        <p>As part of our initial research, we reviewed <strong>53 commercial keyword rankings between positions 4 and 20</strong> to understand where ContextQA could make progress without necessarily creating more content.</p>

        <p style={{marginTop: "16px"}}>Several existing comparison articles stood out. Taking the QA Wolf alternatives article as an example, we'd like to see <strong>more of the product in action, practical testing scenarios and tangible evidence</strong> of what ContextQA could deliver for a prospective customer's QA team.</p>
      </div>
      <div className="cma-examples"><small className="cma-eyebrow">Examples</small>
        <Example name="QA Wolf alternatives" position={6} href={qaWolf}/>
        <Example name="SauceLabs alternative" position={14} href={sauce}/>
      </div>
      <div className="cma-recommendation"><small className="cma-eyebrow">Recommendation</small>
        <ul>{["Break up text-heavy sections with actual product screenshots and demonstrations.","Support comparisons with verified data around cost, testing efficiency and implementation.","Give readers relevant opportunities to explore the product without waiting until the end of the article."].map(t=><li key={t}><span className="cma-check"><Check size={15} strokeWidth={2.7}/></span><span>{t}</span></li>)}</ul>
      </div>
          </article>
        )}


        
{activeOpportunity === 1 && (
  <article className="cma-panel cma-opportunity-two">

    <div className="cma-map-finding">

      <small>KEY FINDING</small>

      <p>
        ContextQA already addresses many of the questions
        enterprise buyers are likely to ask when evaluating
        test automation platforms.
        <strong> Much of the supporting content also exists
        across its website.</strong>
      </p>

      <p>
        The opportunity is to connect discovery articles to
        relevant product information and customer evidence,
        while strengthening the areas where buyers need
        more detail before requesting a demo.
      </p>

      <p>
        Using the{" "}
        <a
          href="https://contextqa.com/blog/best-test-automation-tools-2026/"
          target="_blank"
          rel="noreferrer"
        >
          <strong>Best Test Automation Tools</strong>
        </a>
        {" "}article as an example, the mapping below
        identifies the questions buyers may want to explore
        and the content that could support their evaluation.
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

          <h3>Book an enterprise demo</h3>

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
      <summary><Info size={26} strokeWidth={1.8}/><div><strong>Supporting research &amp; methodology</strong><p>Data sources, Semrush filters, inclusion and exclusion criteria, and how we identified these opportunities.</p></div><ChevronDown size={22} className="cma-method-chevron"/></summary>
      <div className="cma-method-content">
        <p><strong>Research basis:</strong> supplied Semrush US desktop exports, 24 December 2026. Search performance figures are estimates; positions are keyword-level observations, not guarantees.</p>
        <div className="cma-method-grid">
          <div><h3>Commercial rankings</h3><p>53 records across 38 distinct ranking URLs, positions 4–20. We screened for QA buyer relevance and prioritised existing product, comparison and evaluation pages. Monitor newly published articles before making major changes.</p></div>
          <div><h3>Organic landing pages</h3><p>214 supplied URLs, with 455 estimated monthly organic visits. The homepage and SDLC phases article account for 323 estimated visits (71%). We grouped pages by type and proposed contextual paths to relevant product pages.</p></div>
          <div><h3>Informational rankings &amp; AI discovery</h3><p>281 informational ranking records across 105 URLs. We reviewed educational intent and cross-referenced existing content. The page export contains 33 page–prompt associations across 15 URLs; these are not unique prompts or verified referrals.</p></div>
        </div>
        <p><strong>Limitations:</strong> The recommended journeys, gaps and actions are hypotheses for validation. Search Console, analytics, CRM, live conversion tracking and a complete internal-link or content-gap audit are not available. Verify page content, publication dates, existing links and product evidence before implementing changes.</p>
        <div className="cma-source-tabs" role="group" aria-label="Supporting datasets">{sourceSets.map((s,i)=><button type="button" key={s.label} aria-pressed={i===source} onClick={()=>{setSource(i);setQuery("")}}>{s.label} · {s.records.length}</button>)}</div>
        <input className="cma-search" aria-label="Search supporting research" placeholder="Search keywords or URLs…" value={query} onChange={e=>setQuery(e.target.value)}/>
        <p className="cma-result-count">{filtered.length} matching records</p>
        <div className="cma-raw-table"><table><thead><tr>{active.columns.map(c=><th scope="col" key={c}>{c}</th>)}</tr></thead><tbody>{filtered.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}>{typeof cell==="string"&&cell.startsWith("https://")?<a href={cell} target="_blank" rel="noreferrer">{cell}</a>:cell??"—"}</td>)}</tr>)}</tbody></table></div>
      </div>
    </details>
  </section>;
}
