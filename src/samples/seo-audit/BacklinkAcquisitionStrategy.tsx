import { useState, type ComponentType } from "react";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Download,
  Link2,
  FileText,
} from "lucide-react";

import ExcelJS from "exceljs";

import "./BacklinkAcquisitionStrategy.css";

type Props = {
  InfoTooltip: ComponentType<{
    label: string;
    description: string;
  }>;
};

type Campaign = {
  name: string;
  priority: "High" | "Medium";
  pages: string[];
  assets: string[];
  outreach: string[];
  actions: string[];
  owner: string;
  measure: string;
};

const BASE = "https://attribute-iq.com";

const CAMPAIGNS: Campaign[] = [
  {
    name: "Content Attribution & ROI",
    priority: "High",

    pages: [
      "/blog/best-content-attribution-software",
      "/blog/best-content-marketing-roi-tools",
      "/blog/multi-touch-attribution-content-marketing-roi",
      "/features/multi-touch-attribution-software",
    ],

    assets: [
      "Original B2B content ROI research",
      "Proprietary attribution benchmarks",
      "Anonymised buyer journey data",
      "Content-to-revenue case studies",
    ],

    outreach: [
      "Independent Substack newsletter authors",
      "B2B marketing publications",
      "Content marketing practitioners",
      "SaaS marketing communities",
    ],

    actions: [
      "Collect permissioned customer data and identify findings worth publishing.",
      "Produce original research with downloadable charts and a clear methodology.",
      "Pitch individual findings to relevant newsletter authors and editors.",
      "Connect the research to existing content attribution and ROI pages through internal links.",
    ],

    owner: "SEO, research & digital PR",

    measure:
      "Editorial citations, new referring domains and assisted signups",
  },

  {
    name: "Free Tools & Resources",
    priority: "High",

    pages: [
      "/tools/content-roi-calculator",
      "/tools/attribution-roi-calculator",
      "/tools/content-roi-defensibility-tool",
      "/blog/marketing-roi-board-presentation",
    ],

    assets: [
      "Interactive ROI calculators",
      "Marketing ROI reporting templates",
      "Board reporting templates",
      "Downloadable attribution worksheets",
    ],

    outreach: [
      "SEO agencies",
      "Content marketing communities",
      "Marketing operations practitioners",
      "Marketing resource directories",
    ],

    actions: [
      "Improve existing calculators with practical examples and transparent formulas.",
      "Develop reusable reporting templates for marketing teams.",
      "Identify articles and resource pages that recommend similar tools.",
      "Pitch individual tools based on the publisher’s existing content.",
    ],

    owner: "SEO & product",

    measure:
      "New referring domains, tool usage and referral signups",
  },

  {
    name: "Technology & Agency Partnerships",
    priority: "High",

    pages: [
      "/integrations/hubspot",
      "/blog/hubspot-multi-touch-attribution",
      "/blog/ga4-hubspot-integration",
      "/blog/hubspot-pipeline-attribution",
    ],

    assets: [
      "HubSpot attribution implementation guides",
      "GA4 integration walkthroughs",
      "Joint customer case studies",
      "Marketing attribution workshops",
    ],

    outreach: [
      "HubSpot agencies",
      "RevOps consultancies",
      "Marketing technology partners",
      "B2B SaaS SEO agencies",
    ],

    actions: [
      "Identify agencies working with B2B SaaS companies that need attribution support.",
      "Develop verified integration resources using actual product data and screenshots.",
      "Offer joint educational content, case studies and workshops.",
      "Explore eligible partner directories and marketplace listings.",
    ],

    owner: "Product & partnerships",

    measure:
      "Partner backlinks, referral traffic and integration-led signups",
  },

  {
    name: "Software Discovery & Comparisons",
    priority: "High",

    pages: [
      "/blog/best-b2b-marketing-attribution-software",
      "/blog/best-multi-touch-attribution-tools",
      "/blog/best-pipeline-attribution-software",
      "/blog/top-revenue-attribution-platforms",
    ],

    assets: [
      "Verified product comparison sheets",
      "Product screenshots and feature documentation",
      "Customer reviews",
      "Implementation and pricing information",
    ],

    outreach: [
      "G2",
      "SaaS software directories",
      "Independent software reviewers",
      "Attribution comparison publishers",
    ],

    actions: [
      "Identify existing software roundups that cover competing attribution platforms.",
      "Provide accurate product evidence to support editorial inclusion.",
      "Improve relevant software directory and review profiles.",
      "Invite genuine customers to share their experience.",
    ],

    owner: "Product marketing & outreach",

    measure:
      "Comparison inclusions, referral visits and signups",
  },

  {
    name: "Pricing & Buying Research",
    priority: "Medium",

    pages: [
      "/blog/b2b-attribution-software-cost",
      "/blog/multi-touch-attribution-software-pricing",
      "/blog/most-affordable-b2b-marketing-attribution-software",
      "/blog/is-b2b-attribution-software-worth-the-cost",
    ],

    assets: [
      "Attribution software pricing benchmarks",
      "Total cost of ownership comparisons",
      "Software buying checklists",
      "Marketing technology expenditure research",
    ],

    outreach: [
      "SaaS procurement publications",
      "RevOps newsletters",
      "Marketing technology editors",
      "Software buying guide publishers",
    ],

    actions: [
      "Collect and verify publicly available software pricing information.",
      "Compare subscription, implementation and ongoing operating costs.",
      "Publish original findings and reusable buying resources.",
      "Pitch research findings to publications covering marketing technology and software expenditure.",
    ],

    owner: "Content & digital PR",

    measure:
      "Editorial references, commercial organic clicks and signups",
  },
];

const PHASES = [
  {
    days: "1–30",
    title: "Research & asset preparation",

    actions: [
      "Review existing backlinks and qualify 30–40 relevant outreach prospects.",
      "Improve G2 and existing directory profiles.",
      "Develop the first original research asset.",
      "Improve priority ROI calculators and reporting resources.",
    ],
  },

  {
    days: "31–60",
    title: "Editorial outreach & distribution",

    actions: [
      "Publish and distribute original research.",
      "Pitch independent newsletters and B2B publications.",
      "Approach software comparison publishers.",
      "Begin outreach to marketing resource websites.",
    ],
  },

  {
    days: "61–90",
    title: "Partnerships & performance review",

    actions: [
      "Develop joint content with technology and agency partners.",
      "Follow up on outstanding editorial opportunities.",
      "Review acquired backlinks and referral performance.",
      "Assess progress against the 8–12 new referring domains objective.",
    ],
  },
];

const SUCCESS_METRICS = [
  {
    metric: "New independent referring domains",
    objective: "8–12",
    source: "Backlink monitoring",
  },
  {
    metric: "Qualified outreach prospects",
    objective: "30–40",
    source: "Outreach tracker",
  },
  {
    metric: "Original research assets",
    objective: "1–2",
    source: "Content production tracker",
  },
  {
    metric: "Commercial pages supported",
    objective: "20",
    source: "Campaign tracker",
  },
  {
    metric: "Referral-generated signups",
    objective: "Track signup contribution",
    source: "AttributeIQ & analytics",
  },
  {
    metric: "Commercial organic search visibility",
    objective: "Compare against baseline",
    source: "Search Console",
  },
];

const TOTAL_PAGES = new Set(
  CAMPAIGNS.flatMap((campaign) => campaign.pages)
).size;

const numberLabel = (number: number) =>
  String(number).padStart(2, "0");

const CAMPAIGN_CONTEXT: Record<string, string> = {
  "Content Attribution & ROI": "Marketing leaders are under increasing pressure to demonstrate the revenue contribution of their content. Publishing original research, benchmarks and customer findings around content ROI would give industry publications and marketing practitioners something valuable to reference, while supporting AttributeIQ’s existing attribution pages.",
  "Free Tools & Resources": "Free calculators, reporting templates and practical resources give publishers a reason to link to AttributeIQ without directly endorsing its software. These resources can also introduce potential customers to the brand while they are working through attribution and reporting challenges.",
  "Technology & Agency Partnerships": "Technology providers and marketing agencies often publish integration guides, partner directories and educational resources for their customers. AttributeIQ could build on its existing integrations and industry relationships to secure relevant backlinks and gain exposure to audiences already using complementary software.",
  "Software Discovery & Comparisons": "Software reviews and comparison articles are particularly valuable because they reach buyers who are actively evaluating vendors. Securing coverage on relevant comparison websites, industry blogs and independent software publications could help AttributeIQ gain visibility before buyers finalise their shortlist.",
  "Pricing & Buying Research": "Software pricing and purchasing decisions provide interesting angles for original research. Publishing credible cost comparisons, pricing benchmarks and buying guides could attract references from industry publications while introducing AttributeIQ to buyers assessing the affordability of different attribution platforms."
};

export default function BacklinkAcquisitionStrategy({
  InfoTooltip,
}: Props) {
  const [active, setActive] = useState(0);

  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  const campaign = CAMPAIGNS[active];

  async function exportXlsx() {
    setExporting(true);
    setExportError("");

    try {
      const workbook = new ExcelJS.Workbook();

      workbook.creator = "GrowUp";

      const strategy = workbook.addWorksheet(
        "Acquisition Campaigns"
      );

      strategy.columns = [
        { header: "Campaign", width: 38 },
        { header: "Priority", width: 14 },
        { header: "Priority Pages", width: 65 },
        { header: "Linkable Assets", width: 60 },
        { header: "Who to Approach", width: 50 },
        { header: "Recommended Actions", width: 90 },
        { header: "Owner", width: 32 },
        { header: "Success Metrics", width: 65 },
      ];

      CAMPAIGNS.forEach((item) => {
        strategy.addRow([
          item.name,
          item.priority,
          item.pages.map((page) => BASE + page).join("\n"),
          item.assets.join("\n"),
          item.outreach.join("\n"),
          item.actions.join("\n"),
          item.owner,
          item.measure,
        ]);
      });

      strategy.eachRow((row, number) => {
        if (number > 1) {
          row.height = 135;

          row.alignment = {
            vertical: "top",
            wrapText: true,
          };
        }
      });

      const pages = workbook.addWorksheet(
        "Priority Pages"
      );

      pages.columns = [
        { header: "Campaign", width: 40 },
        { header: "Page URL", width: 95 },
        { header: "Priority", width: 18 },
      ];

      CAMPAIGNS.forEach((item) => {
        item.pages.forEach((page) => {
          pages.addRow([
            item.name,
            BASE + page,
            item.priority,
          ]);
        });
      });

      pages.autoFilter = "A1:C1";

      const roadmap = workbook.addWorksheet(
        "90-Day Roadmap"
      );

      roadmap.columns = [
        { header: "Days", width: 15 },
        { header: "Phase", width: 42 },
        { header: "Recommended Actions", width: 100 },
      ];

      PHASES.forEach((phase) => {
        phase.actions.forEach((action) => {
          roadmap.addRow([
            phase.days,
            phase.title,
            action,
          ]);
        });
      });

      const metrics = workbook.addWorksheet(
        "Success Metrics"
      );

      metrics.columns = [
        { header: "Metric", width: 50 },
        { header: "90-Day Objective", width: 40 },
        { header: "Measurement Source", width: 40 },
      ];

      SUCCESS_METRICS.forEach((item) => {
        metrics.addRow([
          item.metric,
          item.objective,
          item.source,
        ]);
      });

      metrics.addRow([]);

      metrics.addRow([
        "Note",
        "These are proposed planning targets, not guaranteed results.",
      ]);

      [strategy, pages, roadmap, metrics].forEach(
        (sheet) => {
          sheet.views = [
            { state: "frozen", ySplit: 1 },
          ];

          sheet.getRow(1).height = 28;

          sheet.getRow(1).eachCell((cell) => {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: {
                argb: "FF0A2E2E",
              },
            };

            cell.font = {
              bold: true,
              color: {
                argb: "FFFFFFFF",
              },
            };

            cell.alignment = {
              vertical: "middle",
            };
          });
        }
      );

      const bytes = await workbook.xlsx.writeBuffer();

      const blob = new Blob([bytes], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download =
        "AttributeIQ-90-Day-Backlink-Acquisition-Strategy.xlsx";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(
        () => URL.revokeObjectURL(url),
        1000
      );

    } catch {
      setExportError(
        "Unable to export the strategy. Please try again."
      );

    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="bas-root">

      {/* COMMERCIAL SUMMARY */}

      <div className="bas-summary">

        <h3>
        90-Day Backlink Acquisition Strategy
        </h3>

        <p>
          Focus link-building efforts on AttributeIQ’s core
          strengths in{" "}
          <strong>
            content attribution, marketing ROI and revenue
            measurement.
          </strong>{" "}
          Develop assets worth referencing and earn coverage
          from websites that reach B2B marketing leaders and
          prospective customers.
        </p>

      </div>

      {/* STRATEGY OBJECTIVES */}

      <div className="bas-metrics">

        <article>

          <div className="bas-metric-label">
            New referring domains

            <InfoTooltip
              label="New referring domains"
              description="The proposed number of new, independent and relevant websites to earn backlinks from over the next 90 days."
            />

          </div>

          <strong>8–12</strong>

          <small>Proposed quarterly target</small>

        </article>

        <article>

          <div className="bas-metric-label">
            Acquisition Campaigns

            <InfoTooltip
              label="Acquisition Campaigns"
              description="Five coordinated link-building campaigns covering research, tools, partnerships, software comparisons and pricing."
            />

          </div>

          <strong>{CAMPAIGNS.length}</strong>

          <small>Over 90 days</small>

        </article>

        <article>

          <div className="bas-metric-label">
            Priority pages

            <InfoTooltip
              label="Priority pages"
              description="Existing pages selected to benefit from link acquisition, either through direct backlinks or internal links from newly created assets."
            />

          </div>

          <strong>{TOTAL_PAGES}</strong>

          <small>Commercial pages to support</small>

        </article>

      </div>

      {/* CAMPAIGN HEADER AND EXPORT */}

      <div className="bas-section-toolbar">

        <h3>Acquisition Campaigns</h3>

        <button
          type="button"
          onClick={exportXlsx}
          className="bas-export"
          disabled={exporting}
        >
          <Download size={16} />

          {exporting
            ? "Exporting..."
            : "Export XLSX"}
        </button>

      </div>

      {exportError && (
        <p className="bas-error" role="alert">
          {exportError}
        </p>
      )}

      {/* SIDE-BY-SIDE CAMPAIGN WORKSPACE */}

      <div className="bas-workspace">

        {/* CAMPAIGN LIST */}

        <aside
          className="bas-campaign-list"
          aria-label="Acquisition campaigns"
        >

          <div className="bas-list-heading">

            <strong>Campaigns</strong>

            <span>
              {CAMPAIGNS.length} campaigns
            </span>

          </div>

          {CAMPAIGNS.map((item, index) => (

            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={
                `bas-campaign-button ${
                  active === index ? "is-active" : ""
                }`
              }
            >

              <span className="bas-campaign-number">
                {numberLabel(index + 1)}
              </span>

              <span className="bas-campaign-copy">

                <strong>{item.name}</strong>

                <small>
                  {item.pages.length} priority pages
                </small>

              </span>

              <ChevronRight size={15} />

            </button>

          ))}

        </aside>

        {/* SELECTED CAMPAIGN */}

        <div className="bas-detail">

          <div className="bas-detail-top">

            <span>
              CAMPAIGN {numberLabel(active + 1)} OF{" "}
              {numberLabel(CAMPAIGNS.length)}
            </span>

            <span
              className={
                `bas-priority bas-${campaign.priority.toLowerCase()}`
              }
            >
              {campaign.priority} priority
            </span>

          </div>

          <h2 className="bas-campaign-title">
            {campaign.name}
          </h2>

              <p className="bas-campaign-context">
                <strong>Campaign rationale:</strong>{" "}
                {CAMPAIGN_CONTEXT[campaign.name]}
              </p>


          {/* COMMERCIAL PAGES */}

          <section className="bas-pages">

            <h3>
              Priority pages to support

              <InfoTooltip
                label="Priority pages to support"
                description="These pages should benefit from the campaign. Editorial backlinks may point directly to relevant research or tools, with internal links helping support the commercial pages."
              />
            </h3>

            <div className="bas-page-list">

              {campaign.pages.map((page) => (

                <a
                  key={page}
                  href={BASE + page}
                  target="_blank"
                  rel="noreferrer"
                >

                  <Link2 size={16} />

                  <span>{page}</span>

                  <ExternalLink size={12} />

                </a>

              ))}

            </div>

          </section>

          {/* LINKABLE ASSETS */}

          <section className="bas-assets">

            <h3>
              Linkable assets to develop

              <InfoTooltip
                label="Linkable assets"
                description="Research, tools, templates and other resources that give relevant websites a genuine editorial reason to link to AttributeIQ."
              />
            </h3>

            <div className="bas-asset-list">

              {campaign.assets.map((asset) => (

                <div key={asset}>

                  <FileText size={17} />

                  <span>{asset}</span>

                </div>

              ))}

            </div>

          </section>

          {/* OUTREACH AUDIENCES */}

          <section className="bas-outreach">

            <h3>Who to approach</h3>

            <div className="bas-outreach-tags">

              {campaign.outreach.map((audience) => (

                <span key={audience}>
                  {audience}
                </span>

              ))}

            </div>

          </section>

          {/* RECOMMENDED ACTIONS */}

          <section className="bas-actions">

            <h3>Recommended actions</h3>

            <ul>

              {campaign.actions.map((action) => (

                <li key={action}>
                  {action}
                </li>

              ))}

            </ul>

          </section>

          {/* RESPONSIBILITY AND MEASUREMENT */}

          <div className="bas-delivery">

            <div>

              <span>Recommended owner</span>

              <strong>{campaign.owner}</strong>

            </div>

            <div>

              <span>Measure success</span>

              <strong>{campaign.measure}</strong>

            </div>

          </div>

          {/* CAMPAIGN NAVIGATION */}

          <div className="bas-navigation">

            <button
              type="button"
              disabled={active === 0}
              onClick={() =>
                setActive((previous) =>
                  Math.max(0, previous - 1)
                )
              }
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span>
              {active + 1} / {CAMPAIGNS.length}
            </span>

            <button
              type="button"
              disabled={
                active === CAMPAIGNS.length - 1
              }
              onClick={() =>
                setActive((previous) =>
                  Math.min(
                    CAMPAIGNS.length - 1,
                    previous + 1
                  )
                )
              }
            >
              Next
              <ChevronRight size={16} />
            </button>

          </div>

        </div>

      </div>

      

    </div>
  );
}
