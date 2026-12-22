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
              <span>Conversion Rate Optimisation</span>
            </div>
            <span className="ges-priority immediate">Immediate priority</span>
          </header>

          <h3>Turn existing traffic into qualified signups</h3>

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
            Before investing in additional traffic acquisition,
            AttributeIQ should improve how its homepage, pricing and
            feature pages communicate product value and guide potential
            customers towards starting a trial.
          </p>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Simplify the journey from product discovery to signup.</li>
            <li>Strengthen pricing transparency and plan differentiation.</li>
            <li>Demonstrate product capabilities through screenshots, use cases and customer evidence.</li>
            <li>Improve the positioning of trial calls to action across commercial pages.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Generate more qualified signups from existing website traffic.</p>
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

          <h3>Remove barriers to organic discovery</h3>

          <div className="ges-metric-grid ges-three">
            <div className="ges-metric">
              <span>Indexing issues</span>
              <strong>9</strong>
              <small>Pages not indexed</small>
            </div>

            <div className="ges-metric">
              <span>Missing metadata</span>
              <strong>14</strong>
              <small>Pages without descriptions</small>
            </div>

            <div className="ges-metric">
              <span>Page titles</span>
              <strong>12</strong>
              <small>Pages with lengthy titles</small>
            </div>
          </div>

          <p className="ges-note">
            Illustrative technical findings, subject to live validation.
          </p>

          <p className="ges-analysis">
            The immediate technical priority is to investigate why pages
            remain outside Google’s index, particularly where they address
            commercially relevant searches. Metadata and heading improvements
            should be implemented alongside keyword optimisation rather
            than treating every technical finding as equally important.
          </p>

          <h4>Recommended actions</h4>

          <ul className="ges-actions">
            <li>Validate and resolve indexing issues on commercially important pages.</li>
            <li>Investigate broken URLs and internal links.</li>
            <li>Improve titles and descriptions on pages with meaningful search visibility.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Ensure pages capable of generating qualified traffic are discoverable in search.</p>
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

          <h3>Capture commercial demand already within reach</h3>

          <div className="ges-metric-grid ges-two">
            <div className="ges-metric">
              <span>Untapped commercial searches</span>
              <strong>284</strong>
              <small>Commercial queries with zero clicks</small>
            </div>

            <div className="ges-metric">
              <span>Combined search impressions</span>
              <strong>30,958</strong>
              <small>Across these 284 queries over six months</small>
            </div>
          </div>

          <p className="ges-note">
            Queries with average ranking positions between 1 and 10.
          </p>

          <p className="ges-analysis">
            AttributeIQ already appears in search results for numerous
            commercially relevant queries but is not consistently capturing
            clicks. This presents an opportunity to generate additional
            qualified traffic without relying entirely on new content
            or substantial ranking improvements.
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
            <li>Prioritise software comparison, competitor alternative and product evaluation searches.</li>
            <li>Improve existing landing pages to better match buyer intent.</li>
            <li>Create new pages where existing content cannot adequately satisfy the search demand.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Capture more visitors who are actively evaluating attribution software.</p>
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

          <h3>Increase visibility during vendor shortlisting</h3>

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
              Based on 527 product mentions across the four tracked
              brands in answers to prompts that did not name AttributeIQ.
            </p>
          </div>

          <p className="ges-analysis">
            AttributeIQ has limited visibility compared with its established
            competitors when potential customers ask AI platforms to
            recommend attribution software. The most significant gaps
            include broader category and competitor-alternative questions.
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
            <li>Optimise existing software comparison and alternatives articles.</li>
            <li>Investigate frequently cited competitor pages to identify content gaps.</li>
            <li>Explore relevant external publications for potential editorial coverage.</li>
            <li>Create content addressing commercially important unanswered buyer questions.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Increase the likelihood of AttributeIQ appearing in buyers’ initial vendor shortlists.</p>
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

          <h3>Build authority where potential customers research software</h3>

          <p className="ges-analysis">
            Rather than prioritising backlink volume, AttributeIQ should
            concentrate on relevant websites that reach its target audience
            and have the potential to support both organic discovery
            and third-party credibility.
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
            <li>Qualify backlink opportunities based on audience and editorial relevance.</li>
            <li>Investigate external websites frequently cited by AI platforms.</li>
            <li>Develop outreach around original research, customer evidence and product expertise.</li>
          </ul>

          <footer className="ges-card-footer">
            <div>
              <b>Commercial objective</b>
              <p>Strengthen third-party credibility and visibility among prospective customers.</p>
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
