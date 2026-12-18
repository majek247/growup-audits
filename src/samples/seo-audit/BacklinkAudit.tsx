
import { useState } from "react";
import { Download, Search, ExternalLink } from "lucide-react";
import "./BacklinkAudit.css";

const categories = [
  {
    name: "Marketing publications",
    count: 24,
    colour: "#167273",
  },
  {
    name: "Software review websites",
    count: 18,
    colour: "#429B94",
  },
  {
    name: "Technology partners",
    count: 12,
    colour: "#83C3BB",
  },
  {
    name: "Industry associations and communities",
    count: 8,
    colour: "#A7D8D0",
  },
  {
    name: "Other relevant websites",
    count: 5,
    colour: "#CBDDD8",
  },
];

const opportunities = [
  {
    number: "01",
    title: "Industry research and editorial coverage",
    category: "Marketing publications",
    identified: 24,
    shortlisted: 8,
    targets: [
      {
        name: "MarTech",
        url: "https://martech.org/",
      },
      {
        name: "MarketingProfs",
        url: "https://www.marketingprofs.com/",
      },
      {
        name: "Search Engine Land",
        url: "https://searchengineland.com/",
      },
    ],
    approach:
      "Develop an original B2B marketing attribution benchmark report using appropriately anonymised and aggregated product data, where authorised and available. Explore which marketing channels and content formats appear throughout successful buying journeys, giving relevant industry publications original research they could reference.",
    resources:
      "Data analysis, research production, editorial design and digital PR outreach.",
    deliverable:
      "B2B Marketing Attribution Benchmark Report",
  },
  {
    number: "02",
    title: "Technology partner coverage",
    category: "Technology partners",
    identified: 12,
    shortlisted: 5,
    targets: [
      {
        name: "HubSpot",
        url: "https://www.hubspot.com/",
      },
      {
        name: "Slack",
        url: "https://slack.com/",
      },
    ],
    approach:
      "Review eligibility for relevant integration directories, partner listings, technical guides and joint customer case studies. Prioritise opportunities supported by AttributeIQ's existing integrations and documented product capabilities.",
    resources:
      "Partnership management, product documentation, technical support and customer marketing.",
    deliverable:
      "Integration and technology partnership outreach programme",
  },
  {
    number: "03",
    title: "Software discovery and customer reviews",
    category: "Software review websites",
    identified: 18,
    shortlisted: 6,
    targets: [
      {
        name: "G2",
        url: "https://www.g2.com/",
      },
      {
        name: "Capterra",
        url: "https://www.capterra.com/",
      },
      {
        name: "TrustRadius",
        url: "https://www.trustradius.com/",
      },
    ],
    approach:
      "Review relevant marketing attribution and marketing analytics software categories. Improve product profiles where eligibility and category fit are established, and encourage existing customers to leave genuine, unbiased reviews.",
    resources:
      "Product marketing, customer advocacy and review profile management.",
    deliverable:
      "Software discovery and customer review programme",
  },
];

type Prospect = {
  id: string;
  domain: string;
  website: string;
  category: string;
  method: string;
  priority: "High" | "Medium" | "Low";
  owner: string;
  notes: string;
};

const prospects: Prospect[] = [
  {
    id: "BL-001",
    domain: "martech.org",
    website: "https://martech.org/",
    category: "Marketing publications",
    method: "Original research and editorial outreach",
    priority: "High",
    owner: "Digital PR",
    notes:
      "Investigate editorial relevance for original marketing attribution research. No backlink gap has been verified.",
  },
  {
    id: "BL-002",
    domain: "marketingprofs.com",
    website: "https://www.marketingprofs.com/",
    category: "Marketing publications",
    method: "Research-led expert contribution",
    priority: "High",
    owner: "Content + Digital PR",
    notes:
      "Review contributor requirements and whether practical B2B attribution research fits the editorial audience.",
  },
  {
    id: "BL-003",
    domain: "searchengineland.com",
    website: "https://searchengineland.com/",
    category: "Marketing publications",
    method: "Organic search attribution research",
    priority: "Medium",
    owner: "Digital PR",
    notes:
      "Investigate opportunities to share original evidence about organic search and commercial performance.",
  },
  {
    id: "BL-004",
    domain: "hubspot.com",
    website: "https://www.hubspot.com/",
    category: "Technology partners",
    method: "Integration and partner listing",
    priority: "High",
    owner: "Partnerships",
    notes:
      "Confirm marketplace eligibility and integration listing requirements before approaching the partner team.",
  },
  {
    id: "BL-005",
    domain: "slack.com",
    website: "https://slack.com/",
    category: "Technology partners",
    method: "Integration directory",
    priority: "Medium",
    owner: "Product + Partnerships",
    notes:
      "Review eligibility for relevant integration documentation and directory placement.",
  },
  {
    id: "BL-006",
    domain: "g2.com",
    website: "https://www.g2.com/",
    category: "Software review websites",
    method: "Product profile and authentic reviews",
    priority: "High",
    owner: "Product Marketing",
    notes:
      "Confirm the relevant software categories and assess existing profile coverage.",
  },
  {
    id: "BL-007",
    domain: "capterra.com",
    website: "https://www.capterra.com/",
    category: "Software review websites",
    method: "Software discovery profile",
    priority: "High",
    owner: "Product Marketing",
    notes:
      "Investigate category relevance and listing eligibility.",
  },
  {
    id: "BL-008",
    domain: "trustradius.com",
    website: "https://www.trustradius.com/",
    category: "Software review websites",
    method: "Product profile and customer reviews",
    priority: "Medium",
    owner: "Customer Advocacy",
    notes:
      "Review eligibility and establish an appropriate process for gathering genuine customer feedback.",
  },
];

const total = categories.reduce(
  (sum, category) => sum + category.count,
  0
);

let offset = 0;

const chartBackground = `conic-gradient(${categories
  .map((category) => {
    const start = offset;
    offset += (category.count / total) * 100;

    return `${category.colour} ${start}% ${offset}%`;
  })
  .join(", ")})`;

const categoryFilters = [
  "All",
  ...Array.from(
    new Set(prospects.map((prospect) => prospect.category))
  ),
];

export default function BacklinkAudit() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedId, setSelectedId] = useState("BL-001");
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");

  const filtered = prospects.filter((prospect) => {
    const matchesCategory =
      category === "All" || prospect.category === category;

    const searchable = [
      prospect.id,
      prospect.domain,
      prospect.category,
      prospect.method,
      prospect.notes,
    ]
      .join(" ")
      .toLowerCase();

    return (
      matchesCategory &&
      searchable.includes(query.trim().toLowerCase())
    );
  });

  const selected =
    filtered.find((prospect) => prospect.id === selectedId) ??
    filtered[0];

  async function exportProspects() {
    setExporting(true);
    setError("");

    try {
      const { default: ExcelJS } = await import("exceljs");

      const workbook = new ExcelJS.Workbook();

      workbook.creator = "GrowUp";

      workbook.title =
        "AttributeIQ | Illustrative Backlink Opportunities";

      const sheet = workbook.addWorksheet(
        "Backlink Prospects"
      );

      sheet.columns = [
        { header: "ID", key: "id", width: 14 },
        { header: "Domain", key: "domain", width: 30 },
        { header: "Website", key: "website", width: 42 },
        { header: "Category", key: "category", width: 35 },
        { header: "Acquisition method", key: "method", width: 48 },
        { header: "Priority", key: "priority", width: 15 },
        { header: "Suggested owner", key: "owner", width: 25 },
        { header: "Research notes", key: "notes", width: 75 },
        { header: "Verification status", key: "status", width: 35 },
      ];

      filtered.forEach((prospect) => {
        sheet.addRow({
          ...prospect,
          status: "Research candidate — not verified",
        });
      });

      sheet.getRow(1).height = 32;

      sheet.getRow(1).eachCell((cell) => {
        cell.font = {
          bold: true,
          color: { argb: "FFFFFFFF" },
        };

        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FF011522" },
        };
      });

      sheet.views = [
        {
          state: "frozen",
          ySplit: 1,
        },
      ];

      sheet.autoFilter = "A1:I1";

      sheet.eachRow((row, index) => {
        if (index > 1) {
          row.height = 65;
          row.alignment = {
            vertical: "top",
            wrapText: true,
          };
        }
      });

      const buffer = await workbook.xlsx.writeBuffer();

      const blob = new Blob(
        [new Uint8Array(buffer)],
        {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download =
        "AttributeIQ-Sample-Backlink-Prospects.xlsx";

      link.click();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError(
        "The backlink register could not be exported. Please try again."
      );
    } finally {
      setExporting(false);
    }
  }

  return (
    <section
      id="backlinks"
      className="tb-page-section tb-pad ga-backlink"
    >
      <div className="tb-container">

        <header className="tb-section-intro">

          <div className="tb-eyebrow">
            <span>05</span>
            BACKLINK ANALYSIS
          </div>

          <h2>
            Understand where competitors are earning
            backlinks and how to compete.
          </h2>

          <p>
            Identify relevant referring-domain opportunities,
            assess practical acquisition routes and
            prioritise backlink activities that support
            commercial search visibility.
          </p>

        </header>

        {/* Competitor backlink gap overview */}

        <div className="ga-report-panel">

          <div className="ga-panel-heading">

            <span className="ga-kicker">
              ILLUSTRATIVE BACKLINK AUDIT
            </span>

            <h3>
              Where Competitors Are Earning Backlinks
            </h3>

            <p>
              B2B marketing attribution software ·
              Three hypothetical competitor backlink profiles
            </p>

          </div>

          <div className="ga-backlink-overview">

            <div className="ga-backlink-total">

              <strong>{total}</strong>

              <p>
                Relevant websites linking to competitors
                but not your business in this illustrative
                scenario.
              </p>

            </div>

            <div
              className="ga-backlink-donut"
              style={{
                background: chartBackground,
              }}
              role="img"
              aria-label="Illustrative breakdown of 67 backlink opportunities across five categories"
            >
              <div>
                <strong>{total}</strong>
                <span>Websites</span>
              </div>
            </div>

            <div className="ga-backlink-legend">

              {categories.map((item) => (
                <div key={item.name}>

                  <i
                    style={{
                      background: item.colour,
                    }}
                  />

                  <span>{item.name}</span>

                  <strong>{item.count}</strong>

                  <small>
                    {((item.count / total) * 100).toFixed(1)}%
                  </small>

                </div>
              ))}

            </div>

          </div>

          <p className="ga-data-note">
            Illustrative referring-domain analysis.
            These counts do not represent verified
            backlink gaps for AttributeIQ.
          </p>

        </div>

        {/* Acquisition strategies */}

        <div className="ga-backlink-strategies">

          <div className="ga-panel-heading">

            <h3>
              Acquisition opportunities worth investigating
            </h3>

            <p>
              Recommended approaches, potential outreach
              targets and resources required.
            </p>

          </div>

          {opportunities.map((opportunity) => (

            <article
              className="ga-backlink-strategy"
              key={opportunity.number}
            >

              <div className="ga-backlink-strategy-header">

                <span>{opportunity.number}</span>

                <div>
                  <small>{opportunity.category}</small>
                  <h3>{opportunity.title}</h3>
                </div>

              </div>

              <div className="ga-backlink-strategy-metrics">

                <div>
                  <span>Relevant websites identified</span>
                  <strong>{opportunity.identified}</strong>
                </div>

                <div>
                  <span>Shortlisted for investigation</span>
                  <strong>{opportunity.shortlisted}</strong>
                </div>

              </div>

              <div className="ga-backlink-strategy-details">

                <div>

                  <h4>Potential outreach targets</h4>

                  <div className="ga-backlink-targets">

                    {opportunity.targets.map((target) => (

                      <a
                        key={target.name}
                        href={target.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {target.name}
                        <ExternalLink size={12} />
                      </a>

                    ))}

                  </div>

                  <h4>Recommended approach</h4>

                  <p>{opportunity.approach}</p>

                </div>

                <div className="ga-backlink-resources">

                  <h4>Resources required</h4>

                  <p>{opportunity.resources}</p>

                  <h4>Suggested deliverable</h4>

                  <p>{opportunity.deliverable}</p>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* Backlink prospect register */}

        <div className="ga-report-panel ga-backlink-register">

          <div className="ga-panel-heading">

            <span className="ga-kicker">
              PROSPECT RESEARCH
            </span>

            <h3>Backlink Acquisition Register</h3>

            <p>
              Eight named examples of potential research
              prospects, drawn from the three proposed
              acquisition strategies.
            </p>

          </div>

          <div className="ga-backlink-toolbar">

            <label className="ga-backlink-search">

              <Search size={16} />

              <input
                type="search"
                aria-label="Search backlink prospects"
                placeholder="Search domains or acquisition methods..."
                value={query}
                onChange={(event) =>
                  setQuery(event.target.value)
                }
              />

            </label>

            <select
              aria-label="Prospect category"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
            >
              {categoryFilters.map((item) => (
                <option key={item} value={item}>
                  {item === "All"
                    ? "All categories"
                    : item}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="ga-backlink-export"
              onClick={exportProspects}
              disabled={
                exporting || filtered.length === 0
              }
            >
              <Download size={15} />

              {exporting
                ? "Exporting..."
                : `Export XLSX (${filtered.length})`}
            </button>

          </div>

          {error && (
            <p role="alert" className="ga-backlink-error">
              {error}
            </p>
          )}

          <div className="ga-backlink-count">
            Showing {filtered.length} of {prospects.length} example prospects
          </div>

          <div className="ga-table-wrap">

            <table className="ga-backlink-table">

              <thead>
                <tr>
                  <th scope="col">Referring domain prospect</th>
                  <th scope="col">Category</th>
                  <th scope="col">Acquisition method</th>
                  <th scope="col">Priority</th>
                </tr>
              </thead>

              <tbody>

                {filtered.map((prospect) => (

                  <tr
                    key={prospect.id}
                    className={
                      selected?.id === prospect.id
                        ? "ga-backlink-selected"
                        : ""
                    }
                  >

                    <td>
                      <button
                        type="button"
                        className="ga-backlink-domain"
                        onClick={() =>
                          setSelectedId(prospect.id)
                        }
                        aria-pressed={
                          selected?.id === prospect.id
                        }
                      >
                        <small>{prospect.id}</small>
                        {prospect.domain}
                      </button>
                    </td>

                    <td>{prospect.category}</td>

                    <td>{prospect.method}</td>

                    <td>
                      <span
                        className={`ga-backlink-priority ${prospect.priority.toLowerCase()}`}
                      >
                        {prospect.priority}
                      </span>
                    </td>

                  </tr>

                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4}>
                      No prospects match your filters.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          {selected && (

            <div className="ga-backlink-detail">

              <span className="ga-kicker">
                {selected.id} / RESEARCH PROSPECT
              </span>

              <h3>{selected.domain}</h3>

              <div className="ga-backlink-detail-grid">

                <div>
                  <span>Acquisition method</span>
                  <strong>{selected.method}</strong>
                </div>

                <div>
                  <span>Suggested owner</span>
                  <strong>{selected.owner}</strong>
                </div>

                <div>
                  <span>Verification status</span>
                  <strong>Requires investigation</strong>
                </div>

              </div>

              <h4>Recommended next step</h4>

              <p>{selected.notes}</p>

              <a
                href={selected.website}
                target="_blank"
                rel="noopener noreferrer"
                className="ga-backlink-visit"
              >
                Visit website
                <ExternalLink size={14} />
              </a>

            </div>

          )}

          <p className="ga-data-note">
            Named websites are potential research prospects,
            not verified competitor backlink gaps,
            confirmed outreach opportunities or guaranteed
            placements.
          </p>

        </div>

      </div>
    </section>
  );
}
