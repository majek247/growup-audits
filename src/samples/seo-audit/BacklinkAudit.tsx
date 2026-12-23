import BacklinkAcquisitionStrategy from "./BacklinkAcquisitionStrategy";
import CompetitorBacklinkBenchmark from "./CompetitorBacklinkBenchmark";
import { useState, useId } from "react";
import ExcelJS from "exceljs";
import {
  BarChart3,
  Link2,
  Target,
  Download,
  ExternalLink,
  Search,
  ChevronDown,
  AlertTriangle,
  Info
} from "lucide-react";

import "./KeywordPriorities.css";
import "./BacklinkAudit.css";

type Tab = "profile" | "gap" | "strategy";

const BASE = "https://attribute-iq.com";

const targetPages = [
  { path: "/", links: 76, sites: 8 },
  { path: "/blog", links: 1, sites: 1 },
  { path: "/features/board-ready-reporting", links: 1, sites: 1 },
  { path: "/features/buyer-intent-software", links: 1, sites: 1 },
  { path: "/features/journey-explorer", links: 1, sites: 1 },
  { path: "/features/multi-touch-attribution-software", links: 1, sites: 1 },
  { path: "/integrations/hubspot", links: 1, sites: 1 }
];

const sources = [
  { domain: "seo-growup.com", links: 38, type: "Associated business" },
  { domain: "saashub.com", links: 17, type: "Software directory" },
  { domain: "hubspot.com", links: 14, type: "Technology ecosystem" },
  { domain: "crunchbase.com", links: 2, type: "Company directory" },
  { domain: "indiehackers.com", links: 2, type: "Community" },
  { domain: "g2.com", links: 1, type: "Software reviews" },
  { domain: "machinerelations.ai", links: 1, type: "Other source" },
  { domain: "parse.gl", links: 1, type: "Other source" }
];

const qualityExamples = [
  {
    domain: "producthunt.com",
    da: 90,
    target: "/?ref=producthunt",
    type: "Product discovery",
    action: "Maintain an accurate product profile and monitor referral signups."
  },
  {
    domain: "sourceloop.ai",
    da: 15,
    target: "/blog/b2b-attribution-software-cost",
    type: "Relevant content reference",
    action: "Check the placement and develop further relationships with relevant SaaS publishers."
  },
  {
    domain: "folloze-abm.com",
    da: 3,
    target: "/blog/best-content-attribution-software",
    type: "Software comparison",
    action: "Validate editorial relevance and build relationships with other content intelligence publications."
  },
  {
    domain: "aeogrowth.co",
    da: 3,
    target: "/blog/best-b2b-marketing-attribution-software",
    type: "Relevant content reference",
    action: "Investigate opportunities for further evidence-led attribution coverage."
  },
  {
    domain: "theminee.com",
    da: 61,
    target: "/",
    type: "PBN promotion",
    action: "Investigate the source and link history. Do not treat it as a successful acquisition."
  },
  {
    domain: "kanuu5.com",
    da: 60,
    target: "/",
    type: "PBN promotion",
    action: "Review the link origin and check whether it was intentionally acquired."
  }
];

const gaps = [
  {
    domain: "g2.com",
    name: "G2",
    as: 68,
    dreamdata: 33,
    hockey: 12,
    ruler: 1,
    priority: "High",
    status: "Existing relationship",
    opportunity: "Improve category visibility and obtain genuine customer reviews.",
    asset: "Complete product profile and verified customer feedback",
    target: "/",
    approach: "Strengthen AttributeIQ’s presence in relevant G2 categories with up-to-date product information, clearer differentiators and reviews from existing customers.",
    owner: "Product marketing"
  },
  {
    domain: "substack.com",
    name: "Substack",
    as: 88,
    dreamdata: 65,
    hockey: 113,
    ruler: 16,
    priority: "High",
    status: "Potential new source",
    opportunity: "Earn coverage in independent B2B marketing newsletters.",
    asset: "Original content ROI research, proprietary attribution benchmarks, and actionable insights on how B2B companies measure marketing’s contribution to revenue.",
    target: "",
    approach: "Identify relevant B2B marketing newsletter authors and pitch original research, practical attribution examples and insights their readers can apply.",
    owner: "Digital PR & founder"
  },
  {
    domain: "forbes.com",
    name: "Forbes",
    as: 92,
    dreamdata: 1,
    hockey: 1,
    ruler: 6,
    priority: "Medium",
    status: "Potential new source",
    opportunity: "Pitch original attribution research to relevant journalists.",
    asset: "B2B content attribution benchmark report",
    target: "/",
    approach: "Develop a credible dataset with transparent methodology. Pitch findings that are useful to journalists covering marketing performance and SaaS growth.",
    owner: "Research & digital PR"
  },
  {
    domain: "medium.com",
    name: "Medium",
    as: 97,
    dreamdata: 3,
    hockey: 3,
    ruler: 8,
    priority: "Medium",
    status: "Potential new source",
    opportunity: "Seek independent practitioner coverage.",
    asset: "Practical guide to measuring content and SEO ROI",
    target: "/tools/content-roi-calculator",
    approach: "Identify relevant independent authors and publications. Offer original examples and reporting resources that add value to their existing content.",
    owner: "Content & outreach"
  },
  {
    domain: "zoominfo.com",
    name: "ZoomInfo",
    as: 70,
    dreamdata: 157,
    hockey: 320,
    ruler: 12,
    priority: "Medium",
    status: "Potential new source",
    opportunity: "Investigate relevant editorial and partnership opportunities.",
    asset: "B2B attribution use case or company profile",
    target: "/",
    approach: "Inspect the actual competitor referring pages to determine whether the links are editorial, profile-based or partnership-related before investing in outreach.",
    owner: "Partnerships & SEO"
  },
  {
    domain: "crunchbase.com",
    name: "Crunchbase",
    as: 74,
    dreamdata: 2,
    hockey: 1,
    ruler: 1,
    priority: "Medium",
    status: "Existing relationship",
    opportunity: "Strengthen the existing company profile.",
    asset: "Updated company information and product positioning",
    target: "/",
    approach: "Review the existing listing, confirm the website address and ensure company information accurately reflects AttributeIQ’s current positioning.",
    owner: "Product marketing"
  },
  {
    domain: "yahoo.com",
    name: "Yahoo",
    as: 100,
    dreamdata: 17,
    hockey: 12,
    ruler: 22,
    priority: "Low",
    status: "Potential new source",
    opportunity: "Investigate original media coverage behind syndication.",
    asset: "Original research or newsworthy company development",
    target: "/",
    approach: "Trace competitor mentions to their original publishers. Do not pursue syndicated links solely because of the authority score.",
    owner: "Digital PR"
  },
  {
    domain: "shopify.com",
    name: "Shopify",
    as: 84,
    dreamdata: 84,
    hockey: 17,
    ruler: 79,
    priority: "Low",
    status: "Potential new source",
    opportunity: "Investigate referring-page relevance before pursuing.",
    asset: "Relevant attribution education",
    target: "/",
    approach: "Determine whether competitor links come from ecommerce resources. Deprioritise them if they do not reach AttributeIQ’s B2B audience.",
    owner: "SEO"
  },
  {
    domain: "springer.com",
    name: "Springer",
    as: 82,
    dreamdata: 1,
    hockey: 1,
    ruler: 3,
    priority: "Low",
    status: "Potential new source",
    opportunity: "Explore research citation opportunities.",
    asset: "Transparent, original attribution research",
    target: "/",
    approach: "Check the context of competitor citations. Only pursue this opportunity if AttributeIQ can contribute credible research.",
    owner: "Research"
  },
  {
    domain: "bitly.com",
    name: "Bitly",
    as: 68,
    dreamdata: 7,
    hockey: 7,
    ruler: 1,
    priority: "Low",
    status: "Potential new source",
    opportunity: "Check whether links are simply short URLs.",
    asset: "Referring-page validation",
    target: "/",
    approach: "Inspect the links and their final destinations. Exclude URL-shortener records that do not represent meaningful editorial coverage.",
    owner: "SEO"
  }
];

const strategy = [
  {
    title: "Build authority around content attribution",
    priority: "High",
    target: "/blog/best-content-attribution-software",
    asset: "Original B2B Content Attribution Benchmark",
    prospects: "Independent content marketing newsletters, SaaS publications and marketing practitioners",
    actions: [
      "Collect anonymised, permissioned data on how content contributes to B2B pipeline.",
      "Publish original findings with charts and transparent methodology.",
      "Pitch the findings to relevant newsletter authors and editors.",
      "Link the research to the existing content attribution guide."
    ],
    owner: "SEO, research & digital PR",
    measure: "Relevant referring domains, editorial citations and assisted signups"
  },
  {
    title: "Earn links through free tools",
    priority: "High",
    target: "/tools/content-roi-calculator",
    asset: "Content ROI calculator and downloadable reporting template",
    prospects: "SEO agencies, content marketing communities and marketing operations practitioners",
    actions: [
      "Improve the calculator with clear methodology and practical examples.",
      "Create a downloadable reporting resource.",
      "Identify resource pages that already recommend marketing calculators.",
      "Pitch the tool where it adds genuine value to existing content."
    ],
    owner: "SEO & product",
    measure: "New referring domains, calculator usage and referral signups"
  },
  {
    title: "Develop technology partnerships",
    priority: "High",
    target: "/integrations/hubspot",
    asset: "GA4-to-HubSpot attribution implementation guide",
    prospects: "HubSpot agencies, consultants and relevant technology partners",
    actions: [
      "Create a verified integration walkthrough using actual product screenshots.",
      "Identify agencies helping B2B SaaS clients measure marketing ROI.",
      "Offer joint educational content or a practical reporting workshop.",
      "Investigate marketplace eligibility and relevant partner resources."
    ],
    owner: "Product & partnerships",
    measure: "Partner mentions, relevant links and integration-led signups"
  },
  {
    title: "Expand software comparison coverage",
    priority: "High",
    target: "/blog/best-b2b-marketing-attribution-software",
    asset: "Verified product comparison and evidence pack",
    prospects: "Software review websites, SaaS directories and independent comparison publishers",
    actions: [
      "Prepare accurate feature, pricing and implementation information.",
      "Identify relevant comparison guides that already cover competing products.",
      "Provide factual evidence to support appropriate inclusion.",
      "Encourage genuine customer reviews without restricting them to positive feedback."
    ],
    owner: "Product marketing & outreach",
    measure: "Relevant comparison inclusions, referral traffic and signups"
  },
  {
    title: "Build credibility through pricing research",
    priority: "Medium",
    target: "/blog/b2b-attribution-software-cost",
    asset: "Annual marketing attribution software pricing study",
    prospects: "SaaS procurement writers, RevOps practitioners and marketing publications",
    actions: [
      "Refresh the pricing guide using dated, verifiable sources.",
      "Compare implementation, subscription and ongoing operating costs.",
      "Publish a reusable buying checklist.",
      "Pitch the research to publications covering marketing technology expenditure."
    ],
    owner: "Content & digital PR",
    measure: "Editorial references, commercial organic clicks and signups"
  }
];

const phases = [
  {
    period: "Days 1–30",
    title: "Establish acquisition foundations",
    description: "Validate existing backlinks, investigate the suspicious sources, review existing directory listings and qualify 30 relevant outreach prospects."
  },
  {
    period: "Days 31–60",
    title: "Earn editorial coverage",
    description: "Produce one original linkable asset, launch targeted editorial outreach and approach relevant marketing newsletters and software comparison publishers."
  },
  {
    period: "Days 61–90",
    title: "Expand relevant coverage",
    description: "Develop technology partnerships, follow up on qualified prospects, refresh outreach assets and measure acquired links against commercial outcomes."
  }
];

const totalLinks = targetPages.reduce((sum, page) => sum + page.links, 0);
const homepageLinks = targetPages[0].links;
const homepageShare = homepageLinks / totalLinks * 100;
const deepLinks = totalLinks - homepageLinks;
const suspiciousLinks = 26;
const reviewedLinks = 38;
const suspiciousShare = suspiciousLinks / reviewedLinks * 100;

const fmt = (value: number) => value.toLocaleString("en-GB");

function Badge({ value }: { value: string }) {
  return (
    <span className={`ba-new-badge ba-new-${value.toLowerCase()}`}>
      {value}
    </span>
  );
}

function BacklinkInfo({
  label,
  description
}: {
  label: string;
  description: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span
      className="ba-info"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="ba-info-button"
        aria-label={`About ${label}`}
        aria-describedby={id}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        onKeyDown={event => {
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
      >
        <Info size={15} />
      </button>

      <span
        id={id}
        className="ba-info-tooltip"
        role="tooltip"
        hidden={!open}
      >
        <strong>{label}</strong>
        <span>{description}</span>
      </span>
    </span>
  );
}

export default function BacklinkAudit() {
  const [tab, setTab] = useState<Tab>("profile");
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("All priorities");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");

  const prospects = gaps.filter(gap =>
    (priority === "All priorities" || gap.priority === priority) &&
    Object.values(gap).join(" ").toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  const tabs = [
    {
      id: "profile" as Tab,
      label: "Backlink Profile",
      description: "Quality & distribution",
      tooltip: "An overview of which websites link to AttributeIQ and how those backlinks are distributed across its pages.",
      icon: BarChart3
    },
    {
      id: "gap" as Tab,
      label: "Competitor Gap",
      description: "Acquisition opportunities",
      tooltip: "Websites linking to competing software providers that could present backlink opportunities for AttributeIQ.",
      icon: Link2
    },
    {
      id: "strategy" as Tab,
      label: "Acquisition Strategy",
      description: "90-day priorities",
      tooltip: "Recommended link building activities and target websites to prioritise over the next 90 days.",
      icon: Target
    }
  ];

  async function exportWorkbook() {
    setExporting(true);
    setError("");

    try {
      const workbook = new ExcelJS.Workbook();

      function addSheet(
        name: string,
        headers: string[],
        rows: (string | number)[][]
      ) {
        const sheet = workbook.addWorksheet(name);

        sheet.addRow(headers);
        rows.forEach(row => sheet.addRow(row));

        sheet.views = [{ state: "frozen", ySplit: 1 }];

        sheet.columns.forEach((column, index) => {
          column.width = index === 0 ? 34 : 48;
          column.alignment = {
            vertical: "top",
            horizontal: "left",
            wrapText: true
          };
        });

        sheet.getRow(1).eachCell(cell => {
          cell.font = {
            bold: true,
            color: { argb: "FFFFFFFF" }
          };
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF0A2E2E" }
          };
        });

        sheet.autoFilter = {
          from: { row: 1, column: 1 },
          to: { row: 1, column: headers.length }
        };
      }

      addSheet(
        "Overview",
        ["Metric", "Value", "Source"],
        [
          ["External links", totalLinks, "Google Search Console"],
          ["Homepage links", homepageLinks, "Google Search Console"],
          ["Homepage share", homepageShare.toFixed(1) + "%", "Google Search Console"],
          ["Linked pages", targetPages.length, "Google Search Console"],
          ["Reviewed records", reviewedLinks, "Supplied Ubersuggest extract"],
          ["Potentially low-value records", suspiciousLinks, "Title and context screening"],
          ["Quality review note", "Not a finding of a Google penalty", "Manual validation required"]
        ]
      );

      addSheet(
        "Target pages",
        ["URL", "Incoming links", "Linking sites"],
        targetPages.map(page => [
          BASE + page.path,
          page.links,
          page.sites
        ])
      );

      addSheet(
        "Homepage sources",
        ["Domain", "Links", "Source type"],
        sources.map(source => [
          source.domain,
          source.links,
          source.type
        ])
      );

      addSheet(
        "Link quality",
        ["Domain", "DA", "Target page", "Context", "Recommended action"],
        qualityExamples.map(item => [
          item.domain,
          item.da,
          BASE + item.target,
          item.type,
          item.action
        ])
      );

      addSheet(
        "Competitor gap",
        [
          "Domain",
          "Authority Score",
          "Dreamdata",
          "HockeyStack",
          "Ruler Analytics",
          "Status",
          "Priority",
          "Opportunity",
          "Asset",
          "Target page",
          "Approach",
          "Owner"
        ],
        gaps.map(gap => [
          gap.domain,
          gap.as,
          gap.dreamdata,
          gap.hockey,
          gap.ruler,
          gap.status,
          gap.priority,
          gap.opportunity,
          gap.asset,
          BASE + gap.target,
          gap.approach,
          gap.owner
        ])
      );

      addSheet(
        "Acquisition strategy",
        [
          "Initiative",
          "Priority",
          "Target URL",
          "Asset",
          "Prospects",
          "Recommended actions",
          "Owner",
          "Measurement"
        ],
        strategy.map(item => [
          item.title,
          item.priority,
          BASE + item.target,
          item.asset,
          item.prospects,
          item.actions.join("\n"),
          item.owner,
          item.measure
        ])
      );

      addSheet(
        "90-day roadmap",
        ["Period", "Priority", "Deliverable"],
        phases.map(phase => [
          phase.period,
          phase.title,
          phase.description
        ])
      );

      addSheet(
        "Source notes",
        ["Source", "Scope"],
        [
          ["Search Console", "Supplied external links and target page snapshots."],
          ["Ubersuggest", "38 supplied records reviewed; 26 flagged by source context. Not a complete backlink population."],
          ["Competitor gap", "Supplied domain-level report for Dreamdata, HockeyStack and Ruler Analytics."],
          ["Existing relationships", "G2 and Crunchbase are present in Search Console despite zero links in the gap report."],
          ["Planning objective", "8–12 new relevant independent referring domains over 90 days; not guaranteed."],
          ["Validation", "Verify live links, editorial context and link attributes before outreach."]
        ]
      );

      const buffer = await workbook.xlsx.writeBuffer();

      const url = URL.createObjectURL(
        new Blob([new Uint8Array(buffer)], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        })
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = "AttributeIQ-Backlink-Audit-and-Acquisition.xlsx";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

    } catch {
      setError("The export could not be created. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <section id="backlinks" className="tb-page-section tb-pad ka-section ba-section">

      <div className="tb-container ka-container">

        <div className="ka-summary">
       <p>
  AttributeIQ’s backlink profile is heavily concentrated around its homepage, which accounts for <strong>76 of its 82 reported backlinks</strong>. There is considerable scope to build authority across its wider website, particularly its product and comparison pages, through partnerships, original research and editorial coverage on websites that reach its target audience.
</p>
        </div>

        <div className="ka-separator" />

        <nav className="ba-audit-tabs" aria-label="Backlink audit sections">
          {tabs.map(item => {
            const Icon = item.icon;

            return (
              <div key={item.id} className="ba-audit-tab-item">
                <button
                  type="button"
                  className={`ba-audit-tab ${tab === item.id ? "is-active" : ""}`}
                  aria-pressed={tab === item.id}
                  onClick={() => setTab(item.id)}
                >
                  <strong>
                    <Icon size={19} />
                    {item.label}
                  </strong>
                  <span>{item.description}</span>
                </button>

                <div className="ba-audit-tab-info">
                  <BacklinkInfo
                    label={item.label}
                    description={item.tooltip}
                  />
                </div>
              </div>
            );
          })}
        </nav>
<div className={`ba-new-toolbar ${tab === "gap" || tab === "strategy" ? "ba-new-toolbar--gap" : ""}`}>
  <span />

          <button
            className="ka-export"
            type="button"
            disabled={exporting}
            onClick={exportWorkbook}
          >
            <Download size={16} />
            {exporting ? "Preparing..." : "Export XLSX"}
          </button>
        </div>

        {error && <p role="alert" className="ka-error">{error}</p>}

        {tab === "profile" && (
          <div className="ba-new-profile">

            <div className="ba-new-metrics">
              <div>
                <span className="ba-metric-heading">
          External Links
          <BacklinkInfo
            label="External links"
            description="The number of incoming links Google Search Console reports from other websites. Multiple links can come from the same website, and the report may not include every backlink."
          />
        </span>
                <strong>{fmt(totalLinks)}</strong>
                <small>Google Search Console</small>
              </div>

              <div>
                <span className="ba-metric-heading">
          Pages Receiving Links
          <BacklinkInfo
            label="Pages receiving links"
         description="The number of pages on your website receiving backlinks from other websites. A healthy backlink profile should extend beyond the homepage to include product pages, guides and other commercially relevant content."
         
         />



        </span>
                <strong>{targetPages.length}</strong>
                <small>Across the website</small>
              </div>

              <div>
                <span className="ba-metric-heading">
          Homepage Concentration
          <BacklinkInfo
            label="Homepage concentration"
            description="The percentage of reported external links pointing to the homepage. A high concentration suggests an opportunity to attract more relevant links directly to product pages, guides and commercial content."
          />
        </span>
                <strong>{homepageShare.toFixed(1)}%</strong>
                <small>{homepageLinks} incoming links</small>
              </div>

              
            </div>

            <div className="ba-new-grid">

              <article className="ba-new-card">
                <h3 className="ba-chart-heading">
          Backlink Distribution
          <BacklinkInfo
            label="Backlink Distribution"
            description="Shows how external links are distributed between the homepage and the rest of the website. The aim is not an arbitrary percentage split, but to earn more relevant links to pages that support customer acquisition."
          />
        </h3>
                <p>Where existing links are directed.</p>

                <div className="ba-new-distribution">

                  <div className="ba-new-donut" style={{
                    background: `conic-gradient(#167273 0% ${homepageShare}%, #a8d1c9 ${homepageShare}% 100%)`
                  }}>
                    <div className="ba-new-donut-centre">
                      <strong>{totalLinks}</strong>
                      <span>External links</span>
                    </div>
                  </div>

                  <div className="ba-new-legend">
                    <div>
                      <span><i /> Homepage</span>
                      <strong>{homepageShare.toFixed(1)}%</strong>
                    </div>

                    <div>
                      <span><i /> All other pages</span>
                      <strong>{(100 - homepageShare).toFixed(1)}%</strong>
                    </div>
                  </div>

                </div>

                <div className="ba-new-insight">
                <strong>Recommended focus</strong>
                <p>Given the number of backlinks already pointing to the homepage, there is more value in building links to the wider website, particularly product pages and comparison articles that attract buyers actively researching attribution software.</p>
              </div>
              </article>

              <article className="ba-new-card">
                <h3 className="ba-chart-heading">
          Homepage Backlink Sources
          <BacklinkInfo
            label="Homepage backlink sources"
            description="Shows which websites link to AttributeIQ’s homepage and how many links each contributes. Links from independent, relevant websites can provide wider exposure than repeated links from a small number of sources."
          />
        </h3>
                <p>76 incoming links from eight websites.</p>

                <div className="ba-new-source-list">
                  {sources.map(source => (
                    <div className="ba-new-source" key={source.domain}>
                      <div>
                        <strong>{source.domain}</strong>
                        <span>{source.links}</span>
                      </div>

                      <div className="ba-new-track">
                        <i style={{
                          width: `${source.links / homepageLinks * 100}%`
                        }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="ba-new-insight">
                <strong>Source concentration</strong>
                <p>Nearly 91% of homepage backlinks come from just three websites, with GrowUp alone accounting for half. The priority should be to earn coverage from a broader range of independent industry publications and trusted websites.</p>
              </div>
              </article>

            </div>

            

        <div className="ba-new-section-heading">
  <h3 className="ba-chart-heading">
    Pages Receiving Backlinks
    <BacklinkInfo
      label="Pages Receiving Backlinks"
        description="Shows which pages receive backlinks and helps you decide where to focus your next link-building efforts."
    />
  </h3>
</div>
            <div className="ka-card">
              <div className="ka-table-scroll" tabIndex={0}>
                <table className="ba-new-target-table">
                  <thead>
                    <tr>
                      <th>Target page</th>
                      <th>Incoming links</th>
                      <th>Linking sites</th>
                      <th>Share of links</th>
                    </tr>
                  </thead>

                  <tbody>
                    {targetPages.map(page => (
                      <tr key={page.path}>
                        <td>
                          <a
                            href={BASE + page.path}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {page.path}
                            <ExternalLink size={13} />
                          </a>
                        </td>
                        <td><strong>{page.links}</strong></td>
                        <td>{page.sites}</td>
                        <td>
                          {(page.links / totalLinks * 100).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

     <div className="ba-new-section-heading">
  <h3 className="ba-chart-heading">
    Notable Backlinks to Review
    <BacklinkInfo
      label="Notable Backlinks to Review"
      description="A selection of existing backlinks worth reviewing based on their source, relevance and potential value to AttributeIQ. This includes credible links worth retaining and questionable placements that require further investigation."
    />
  </h3>
</div>

            <div className="ba-new-warning">
              <AlertTriangle size={23} />

              <div>
                
             
             
           <p>
  Of the 38 backlinks reviewed, <strong>{suspiciousShare.toFixed(0)}% are associated with websites promoting paid link-building services or private blog networks.</strong>
  {" "}Review how these links were acquired and shift future acquisition
  efforts towards independent publications, industry resources and
  websites that reach AttributeIQ’s target buyers.
</p>
            
              </div>
            </div>



            <div className="ka-card">
              <div className="ka-table-scroll" tabIndex={0}>
                <table className="ba-new-quality-table">
                  <thead>
                    <tr>
                      <th>Referring domain</th>
                      <th>DA</th>
                      <th>Target page</th>
                      <th>Link context</th>
                      <th>Recommended action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {qualityExamples.map(item => (
                      <tr key={item.domain}>
                        <td><strong>{item.domain}</strong></td>
                        <td><strong>{item.da}</strong></td>
                        <td>
                          <a href={BASE + item.target}
                            target="_blank" rel="noreferrer">
                            {item.target}
                          </a>
                        </td>
                        <td>{item.type}</td>
                        <td>{item.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {tab === "gap" && (
          <CompetitorBacklinkBenchmark
            InfoTooltip={BacklinkInfo}
          />
        )}

        {tab === "strategy" && (
          <BacklinkAcquisitionStrategy
            InfoTooltip={BacklinkInfo}
          />
        )}

      </div>
    </section>
  );
}

function GapRow({
  gap,
  open,
  toggle
}: {
  gap: typeof gaps[number];
  open: boolean;
  toggle: () => void;
}) {
  return (
    <>
      <tr>
        <td>
          <strong>{gap.name}</strong>
          <small>{gap.domain}</small>
          <small>{gap.status}</small>
        </td>

        <td><strong className="ba-new-score">{gap.as}</strong></td>

        <td>
          <strong>3 / 3</strong>
          <small>Competing platforms</small>
        </td>

        <td>{gap.opportunity}</td>

        <td><Badge value={gap.priority} /></td>

        <td>
          <button
            className="ba-new-expand"
            type="button"
            aria-expanded={open}
            onClick={toggle}
          >
            {open ? "Close" : "View plan"}
            <ChevronDown
              size={15}
              style={{
                transform: open ? "rotate(180deg)" : "none"
              }}
            />
          </button>
        </td>
      </tr>

      {open && (
        <tr className="ba-new-expanded">
          <td colSpan={6}>

            <div className="ba-new-gap-details">

              <div>
                <h4>Recommended approach</h4>
                <p>{gap.approach}</p>
              </div>

              <div>
                <h4>Asset to prepare</h4>
                <p>{gap.asset}</p>



          {gap.target &&
                  Object.values(gap).some(
                    (value) =>
                      typeof value === "string" &&
                      /^(?:https?:\/\/)?(?:www\.)?g2(?:\.com)?\/?$/i.test(value)
                  ) && (
                  <>
                    <h4>Target page</h4>
    <a
      href={BASE + gap.target}
      target="_blank"
      rel="noreferrer"
    >
      {gap.target}
      <ExternalLink size={12} />
    </a>
  </>
)}



              </div>

              <div>
                <h4>Reported competitor links</h4>
                <p>Dreamdata: <strong>{gap.dreamdata}</strong></p>
                <p>HockeyStack: <strong>{gap.hockey}</strong></p>
                <p>Ruler Analytics: <strong>{gap.ruler}</strong></p>

                <h4>Recommended owner</h4>
                <p>{gap.owner}</p>
              </div>

            </div>

          </td>
        </tr>
      )}
    </>
  );
}
