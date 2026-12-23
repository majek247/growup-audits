import {
  ArrowRight,
  MousePointerClick,
  Settings,
  Search,
  ChartNoAxesCombined,
  Link2,
  Handshake,
  Newspaper,
  LayoutList
} from "lucide-react";
import "./ExecutiveGrowthSummary.css";

type Props = {
  onNavigate?: (id: string) => void;
};

const voice = [
  { brand: "Dreamdata", value: 35.5 },
  { brand: "HockeyStack", value: 29.2 },
  { brand: "Ruler Analytics", value: 26.0 },
  { brand: "AttributeIQ", value: 9.3 },
];

const keywords = [
  { keyword: "Cometly alternatives", impressions: "13,515", position: "6.4", clicks: 0 },
  { keyword: "Ruler Analytics alternatives", impressions: "908", position: "3.6", clicks: 0 },
  { keyword: "Dreamdata alternatives", impressions: "453", position: "16.8", clicks: 0 },
];

const gaps = [
  { topic: "Best B2B marketing attribution software", mentions: "0 / 12" },
  { topic: "Best multi-touch attribution tools", mentions: "0 / 12" },
  { topic: "Affordable HockeyStack alternatives", mentions: "0 / 12" },
];

export default function ExecutiveSummary({ onNavigate }: Props) {

  const navigate = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const findingsLink = (id: string, label: string) => (
    <button
      type="button"
      className="ges-link"
      onClick={() => navigate(id)}
    >
      {label} <ArrowRight size={16} />
    </button>
  );

  return (
    <section
      id="executive-summary"
      className="tb-page-section tb-pad ges-section"
    >
      <div className="tb-container ka-container ges-container">

        {/* AUDIT OVERVIEW */}

        <section className="ges-overview">
          <h2>Audit Overview</h2>

          <p className="ges-intro">
This audit looks at how well AttributeIQ is reaching potential customers through Google and AI search. Alongside ranking and competitor analysis, we’ve reviewed the technical health of the website and its ability to convert visitors, with recommendations on where to focus over the next 90 days.
          </p>

          <div className="ges-overview-grid">

            <div>
              <h3>Research &amp; data sources</h3>
              <div className="ges-source-list">
                <span>Google Search Console</span>
                <span>Website and product page reviews</span>
                <span>AI-generated responses</span>
                <span>Backlink research</span>
              </div>
            </div>

            <div>
              <h3>Key competitors tracked</h3>

              <div className="ges-competitors">
                <div>
                  <img
                    src="https://img.logo.dev/dreamdata.io?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
                    alt=""
                    loading="lazy"
                  />
                  <span>Dreamdata</span>
                </div>

                <div>
                  <img
                    src="https://img.logo.dev/hockeystack.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
                    alt=""
                    loading="lazy"
                  />
                  <span>HockeyStack</span>
                </div>

                <div>
                  <img
                    src="https://img.logo.dev/ruleranalytics.com?token=pk_KnI5jJk1QmKibGPEWPdFjw&size=64&format=png"
                    alt=""
                    loading="lazy"
                  />
                  <span>Ruler Analytics</span>
                </div>
              </div>

              <p className="ges-small">
                Primary competitors tracked in the AI search analysis.
              </p>
            </div>

          </div>
        </section>

        <div className="ges-findings-heading">
          <h2>Key Findings &amp; Recommendations</h2>
          <p>
            The commercial significance of each audit finding
            and where AttributeIQ should focus its resources.
          </p>
        </div>

        {/* CONVERSION RATE OPTIMISATION */}

        <article className="ges-card">
          <header className="ges-card-header">
            <div className="ges-card-label">
              <span className="ges-icon"><MousePointerClick size={20} /></span>
              <span>Conversion Rate Optimisation (CRO)</span>
            </div>
            <span className="ges-priority immediate">Immediate priority</span>
          </header>

          <h3>Remove barriers to product signups</h3>

          <div className="ges-metric-grid ges-two">
            <div className="ges-metric">
              <span>Pages reviewed</span>
              <strong>6</strong>
              <small>Homepage, pricing and four feature pages</small>
            </div>

            <div className="ges-metric">
              <span>Primary focus</span>
              <strong className="ges-metric-text">
                Product discovery <ArrowRight size={20} /> Trial signup
              </strong>
              <small>Reduce friction throughout the conversion journey.</small>
            </div>
          </div>

          <p className="ges-analysis">
            There is little value in driving more traffic to the website if potential customers struggle to understand the product, evaluate its suitability or complete the signup process. We recommend addressing these areas across the homepage, pricing and feature pages before scaling acquisition.
          </p>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Reduce unnecessary steps in the signup process.</li>
            <li>Clarify pricing, plan differences and integration requirements.</li>
            <li>Show how the product works through practical examples and customer evidence.</li>
            <li>Make trial calls to action more prominent across commercial pages.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Increase qualified signups and marketing-sourced pipeline.</p>
            </div>

            {findingsLink("competitors", "View CRO findings")}
          </footer>
        </article>

        {/* SEO HYGIENE */}

        <article className="ges-card">
          <header className="ges-card-header">
            <div className="ges-card-label">
              <span className="ges-icon"><Settings size={20} /></span>
              <span>SEO Hygiene</span>
            </div>
            <span className="ges-priority immediate">Immediate priority</span>
          </header>

          <h3>Improve the search visibility of priority pages</h3>

          <div className="ges-metric-grid ges-three">
            <div className="ges-metric">
              <span>Indexing issues</span>
              <strong>9</strong>
              <small>Pages not indexed</small>
            </div>

            <div className="ges-metric">
              <span>Missing descriptions</span>
              <strong>14</strong>
              <small>Pages without meta descriptions</small>
            </div>

            <div className="ges-metric">
              <span>Lengthy titles</span>
              <strong>12</strong>
              <small>Pages with long title tags</small>
            </div>
          </div>


          <p className="ges-analysis">
            Alongside the CRO work, we recommend investigating why nine pages remain outside Google’s index, particularly those targeting commercially important searches. Other on-page issues, such as missing descriptions and lengthy titles, can be addressed during keyword optimisation, with priority given to pages with the greatest commercial potential.
          </p>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Investigate indexing exclusions on priority landing pages.</li>
            <li>Resolve broken pages and affected internal links.</li>
            <li>Improve page titles and descriptions in line with target keywords.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Maximise the search visibility of pages with customer acquisition potential.</p>
            </div>

            {findingsLink("technical-seo", "View SEO hygiene findings")}
          </footer>
        </article>

        {/* KEYWORD OPPORTUNITIES */}

        <article className="ges-card">
          <header className="ges-card-header">
            <div className="ges-card-label">
              <span className="ges-icon"><Search size={20} /></span>
              <span>Quick-Win Keywords</span>
            </div>
            <span className="ges-priority">High priority</span>
          </header>

          <h3>Capture more high-intent search traffic</h3>

          <div className="ges-metric-grid ges-two">
            <div className="ges-metric">
              <span>Commercial keyword opportunities</span>
              <strong>284</strong>
              <small>Keywords ranking in positions 1–10 with zero clicks</small>
            </div>

            <div className="ges-metric">
              <span>Combined impressions</span>
              <strong>30,958</strong>
              <small>Across these queries over six months</small>
            </div>
          </div>

          <p className="ges-analysis">
            We would recommend focusing initially on commercially relevant searches where AttributeIQ has already established rankings. There are particularly interesting opportunities around competitor alternatives and software comparisons, where buyers are likely to be further along in their purchasing decisions.
          </p>

          <h4>Examples of existing opportunities</h4>

          <div className="ges-table-scroll">
            <table className="ges-table">
              <thead>
                <tr>
                  <th>Search query</th>
                  <th>Impressions</th>
                  <th>Avg. position</th>
                  <th>Clicks</th>
                </tr>
              </thead>
              <tbody>
                {keywords.map((item) => (
                  <tr key={item.keyword}>
                    <td><strong>{item.keyword}</strong></td>
                    <td>{item.impressions}</td>
                    <td>{item.position}</td>
                    <td><span className="ges-zero">{item.clicks}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Review competing search results to understand what buyers are looking for.</li>
            <li>Strengthen existing comparison and product evaluation pages.</li>
            <li>Create dedicated landing pages where relevant content does not exist.</li>
            <li>Rewrite page titles and meta descriptions to attract more qualified clicks.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Improve organic visibility and capture more commercially relevant search traffic.</p>
            </div>

            {findingsLink("keywords", "View keyword opportunities")}
          </footer>
        </article>

        {/* AI SEARCH VISIBILITY */}

        <article className="ges-card">
          <header className="ges-card-header">
            <div className="ges-card-label">
              <span className="ges-icon"><ChartNoAxesCombined size={20} /></span>
              <span>AI Search Visibility</span>
            </div>
            <span className="ges-priority">High priority</span>
          </header>

          <h3>Strengthen competitive visibility across AI search</h3>

          <div className="ges-voice">
            <div className="ges-voice-heading">
              <h4>Overall Share of AI Voice</h4>
              <span>240 AI-generated answers reviewed</span>
            </div>

            {voice.map((item) => (
              <div
                className={"ges-voice-row" + (item.brand === "AttributeIQ" ? " is-owned" : "")}
                key={item.brand}
              >
                <strong>{item.brand}</strong>

                <div
                  className="ges-bar-track"
                  role="img"
                  aria-label={`${item.brand}: ${item.value}% share of AI voice`}
                >
                  <div
                    className="ges-bar"
                    style={{ width: `${item.value / 40 * 100}%` }}
                  />
                </div>

                <b>{item.value.toFixed(1)}%</b>
              </div>
            ))}

            <p className="ges-note">
              Calculated from 527 product mentions across the four tracked brands.
            </p>
          </div>

          <p className="ges-analysis">
            AttributeIQ is mentioned considerably less frequently than its competitors when buyers use AI platforms to research attribution software. Of particular concern is its absence from recommendations for broader software discovery questions, where potential customers are still deciding which vendors to evaluate.
          </p>

          <h4>Priority content gaps</h4>

          <div className="ges-table-scroll">
            <table className="ges-table ges-gap-table">
              <thead>
                <tr>
                  <th>Buyer topic</th>
                  <th>AttributeIQ mentions</th>
                </tr>
              </thead>
              <tbody>
                {gaps.map((item) => (
                  <tr key={item.topic}>
                    <td><strong>{item.topic}</strong></td>
                    <td><span className="ges-zero">{item.mentions}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Strengthen existing software comparison and competitor alternatives pages.</li>
            <li>Review frequently cited competitor content to understand gaps in coverage.</li>
            <li>Investigate relevant third-party websites for potential editorial inclusion.</li>
            <li>Create dedicated content for commercially relevant buyer questions.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Increase AttributeIQ’s visibility among buyers actively researching and comparing attribution platforms.</p>
            </div>

            {findingsLink("ai-visibility", "View AI search visibility findings")}
          </footer>
        </article>

        {/* BACKLINK ANALYSIS */}

        <article className="ges-card">
          <header className="ges-card-header">
            <div className="ges-card-label">
              <span className="ges-icon"><Link2 size={20} /></span>
              <span>Backlink Analysis</span>
            </div>
            <span className="ges-priority secondary">Secondary priority</span>
          </header>

          <h3>Identify relevant link building opportunities</h3>

          <p className="ges-analysis">
            We would not recommend making link building the main focus at this stage. Once the conversion and on-page improvements are underway, there are opportunities to secure coverage through technology partners, industry publications and websites that already feature other attribution software providers.
          </p>

          <div className="ges-channel-grid">
            <div className="ges-channel">
              <Handshake size={26} />
              <h4>Technology partners</h4>
              <p>Integration ecosystems and partner directories.</p>
            </div>

            <div className="ges-channel">
              <Newspaper size={26} />
              <h4>Industry publications</h4>
              <p>Editorial coverage and expert contributions.</p>
            </div>

            <div className="ges-channel">
              <LayoutList size={26} />
              <h4>Software directories</h4>
              <p>Relevant comparison and product discovery websites.</p>
            </div>
          </div>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Identify relevant publications currently covering competitors.</li>
            <li>Explore partner listings with existing technology providers.</li>
            <li>Approach publishers of relevant attribution software comparisons.</li>
            <li>Use original data and customer stories to secure editorial coverage.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Improve search rankings and increase brand exposure within the target market.</p>
            </div>

            {findingsLink("backlinks", "View backlink opportunities")}
          </footer>
        </article>

        {/* 90-DAY IMPLEMENTATION SEQUENCE */}

        <section className="ges-roadmap">
          <div className="ges-roadmap-heading">
            <h2>Where to focus over the next 90 days</h2>
            <p>
              Prioritise improvements that support commercial performance
              before expanding acquisition.
            </p>
          </div>

          <div className="ges-roadmap-grid">

            <div className="ges-phase first">
              <span>Days 1–30</span>
              <h3>Fix the foundations</h3>
              <p>
                Improve conversion journeys, resolve indexing issues
                and establish reliable conversion measurement.
              </p>
              <ArrowRight className="ges-phase-arrow" size={18} />
            </div>

            <div className="ges-phase second">
              <span>Days 31–60</span>
              <h3>Capture existing demand</h3>
              <p>
                Optimise commercial landing pages, quick-win keywords
                and existing content with AI visibility gaps.
              </p>
              <ArrowRight className="ges-phase-arrow" size={18} />
            </div>

            <div className="ges-phase third">
              <span>Days 61–90</span>
              <h3>Expand visibility</h3>
              <p>
                Create new commercial content, pursue relevant editorial
                opportunities and reassess search and AI performance.
              </p>
            </div>

          </div>

          <div className="ges-roadmap-footer">
            <button
              type="button"
              className="ges-primary-button"
              onClick={() => navigate("roadmap")}
            >
              Explore the full 90-day roadmap <ArrowRight size={18} />
            </button>
          </div>
        </section>

      </div>
    </section>
  );
}
