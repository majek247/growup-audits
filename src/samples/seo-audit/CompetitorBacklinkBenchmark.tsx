import { useState, type ComponentType } from "react";
import {
  ArrowRight,
  Download,
  Search,
  ExternalLink
} from "lucide-react";
import ExcelJS from "exceljs";

import "./CompetitorBacklinkBenchmark.css";

type Relevance = "High" | "Moderate" | "Unclear" | "Low";

type Opportunity = {
  name: string;
  domain: string;
  authority: number;
  source: string;
  relevance: Relevance;
  relationship: "Existing" | "Potential gap";
  dreamdata: number;
  hockeystack: number;
  ruler: number;
};

type Props = {
  InfoTooltip: ComponentType<{
    label: string;
    description: string;
  }>;
  onViewStrategy: () => void;
};

type SortKey = "authority" | "relevance";

const OPPORTUNITIES: Opportunity[] = [
  {
    name: "Substack",
    domain: "substack.com",
    authority: 88,
    source: "Newsletters",
    relevance: "High",
    relationship: "Potential gap",
    dreamdata: 65,
    hockeystack: 113,
    ruler: 16,
  },
  {
    name: "G2",
    domain: "g2.com",
    authority: 68,
    source: "Software reviews",
    relevance: "High",
    relationship: "Existing",
    dreamdata: 33,
    hockeystack: 12,
    ruler: 1,
  },
  {
    name: "Forbes",
    domain: "forbes.com",
    authority: 92,
    source: "Business media",
    relevance: "High",
    relationship: "Potential gap",
    dreamdata: 1,
    hockeystack: 1,
    ruler: 6,
  },
  {
    name: "Medium",
    domain: "medium.com",
    authority: 97,
    source: "Publishing",
    relevance: "Moderate",
    relationship: "Potential gap",
    dreamdata: 3,
    hockeystack: 3,
    ruler: 8,
  },
  {
    name: "ZoomInfo",
    domain: "zoominfo.com",
    authority: 70,
    source: "B2B intelligence",
    relevance: "Moderate",
    relationship: "Potential gap",
    dreamdata: 157,
    hockeystack: 320,
    ruler: 12,
  },
  {
    name: "Crunchbase",
    domain: "crunchbase.com",
    authority: 74,
    source: "Company directory",
    relevance: "Moderate",
    relationship: "Existing",
    dreamdata: 2,
    hockeystack: 1,
    ruler: 1,
  },
  {
    name: "Yahoo",
    domain: "yahoo.com",
    authority: 100,
    source: "Media",
    relevance: "Unclear",
    relationship: "Potential gap",
    dreamdata: 17,
    hockeystack: 12,
    ruler: 22,
  },
  {
    name: "Shopify",
    domain: "shopify.com",
    authority: 84,
    source: "E-commerce",
    relevance: "Unclear",
    relationship: "Potential gap",
    dreamdata: 84,
    hockeystack: 17,
    ruler: 79,
  },
  {
    name: "Springer",
    domain: "springer.com",
    authority: 82,
    source: "Research publishing",
    relevance: "Unclear",
    relationship: "Potential gap",
    dreamdata: 1,
    hockeystack: 1,
    ruler: 3,
  },
  {
    name: "Bitly",
    domain: "bitly.com",
    authority: 68,
    source: "URL shortening",
    relevance: "Low",
    relationship: "Potential gap",
    dreamdata: 7,
    hockeystack: 7,
    ruler: 1,
  },
];

const RELEVANCE_SCORE: Record<Relevance, number> = {
  High: 4,
  Moderate: 3,
  Unclear: 2,
  Low: 1,
};

const COMPETITORS = [
  {
    name: "HockeyStack",
    domain: "hockeystack.com",
    links: OPPORTUNITIES.reduce(
      (total, row) => total + row.hockeystack,
      0
    ),
  },
  {
    name: "Dreamdata",
    domain: "dreamdata.io",
    links: OPPORTUNITIES.reduce(
      (total, row) => total + row.dreamdata,
      0
    ),
  },
  {
    name: "Ruler Analytics",
    domain: "ruleranalytics.com",
    links: OPPORTUNITIES.reduce(
      (total, row) => total + row.ruler,
      0
    ),
  },
].sort((a, b) => b.links - a.links);

const fmt = (value: number) =>
  value.toLocaleString("en-GB");

function DomainLogo({ domain }: { domain: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="bgb-logo">
      {failed ? (
        <span>{domain.charAt(0).toUpperCase()}</span>
      ) : (
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

export default function CompetitorBacklinkBenchmark({
  InfoTooltip,
  onViewStrategy,
}: Props) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{
    key: SortKey;
    ascending: boolean;
  } | null>(null);

  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  const maximum = Math.max(
    ...COMPETITORS.map((item) => item.links)
  );

  const rows = OPPORTUNITIES.filter((row) =>
    [
      row.name,
      row.domain,
      row.source,
      row.relevance,
      row.relationship,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  ).sort((a, b) => {
    if (!sort) return 0;

    const difference =
      sort.key === "authority"
        ? a.authority - b.authority
        : RELEVANCE_SCORE[a.relevance] -
          RELEVANCE_SCORE[b.relevance];

    return sort.ascending
      ? difference
      : -difference;
  });

  function changeSort(key: SortKey) {
    setSort((previous) => ({
      key,
      ascending:
        previous?.key === key
          ? !previous.ascending
          : false,
    }));
  }

  function sortArrow(key: SortKey) {
    if (sort?.key !== key) return "↕";
    return sort.ascending ? "↑" : "↓";
  }

  async function exportXlsx() {
    setExporting(true);
    setExportError("");

    try {
      const workbook = new ExcelJS.Workbook();

      workbook.creator = "GrowUp";

      const sheet = workbook.addWorksheet(
        "Backlink Opportunities"
      );

      sheet.columns = [
        { header: "Domain", key: "domain", width: 26 },
        { header: "Authority Score", key: "authority", width: 20 },
        { header: "Source Type", key: "source", width: 28 },
        { header: "Commercial Relevance", key: "relevance", width: 26 },
        { header: "Relationship", key: "relationship", width: 24 },
        { header: "Dreamdata Links", key: "dreamdata", width: 20 },
        { header: "HockeyStack Links", key: "hockeystack", width: 20 },
        { header: "Ruler Analytics Links", key: "ruler", width: 24 },
      ];

      rows.forEach((row) => sheet.addRow(row));

      sheet.autoFilter = "A1:H1";

      const benchmark = workbook.addWorksheet(
        "Competitor Benchmark"
      );

      benchmark.columns = [
        { header: "Competitor", key: "name", width: 28 },
        { header: "Domain", key: "domain", width: 28 },
        { header: "Reported Backlinks", key: "links", width: 25 },
      ];

      COMPETITORS.forEach((row) =>
        benchmark.addRow(row)
      );

      benchmark.addRow([]);

      benchmark.addRow([
        "Scope",
        "Ten selected referring domains only",
      ]);

      const notes = workbook.addWorksheet("Notes");

      notes.columns = [
        { header: "Metric", width: 28 },
        { header: "Definition", width: 100 },
      ];

      notes.addRows([
        [
          "Authority Score",
          "Third-party score supplied in the competitor gap report.",
        ],
        [
          "Commercial Relevance",
          "Editorial assessment based on potential audience overlap and placement relevance.",
        ],
        [
          "Potential Gap",
          "Potential new source. Current link status and referring pages require verification.",
        ],
        [
          "Existing",
          "Domain already identified in AttributeIQ’s supplied backlink data.",
        ],
      ]);

      [sheet, benchmark, notes].forEach((worksheet) => {
        worksheet.views = [
          { state: "frozen", ySplit: 1 },
        ];

        worksheet.getRow(1).height = 28;

        worksheet.getRow(1).eachCell((cell) => {
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF0A2E2E" },
          };

          cell.font = {
            bold: true,
            color: { argb: "FFFFFFFF" },
          };

          cell.alignment = {
            vertical: "middle",
          };
        });
      });

      const bytes = await workbook.xlsx.writeBuffer();

      const blob = new Blob([bytes], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download =
        "AttributeIQ-Competitor-Backlink-Benchmark.xlsx";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setExportError(
        "The spreadsheet could not be exported. Please try again."
      );
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="bgb-root">

      {/* COMMERCIAL SUMMARY */}

      <div className="bgb-summary">
        <h3>Competitor Backlink Analysis</h3>

 <p>
  We analysed the backlink profiles of{" "}
  <strong>Dreamdata, HockeyStack and Ruler Analytics</strong>{" "}
  as three of AttributeIQ’s closest competitors. From this
  research, we identified{" "}
  <strong>eight potential new backlink sources</strong>{" "}
  alongside two existing relationships worth developing.
  These include independent newsletters, business
  publications and software review platforms.
</p>

      </div>

      {/* COMPETITOR BENCHMARK */}

      <section className="bgb-benchmark">

        <div className="bgb-heading">
          <h3>
            Competitor Backlink Benchmark
            <InfoTooltip
              label="Competitor Backlink Benchmark"
              description="Compares the number of backlinks each competitor receives from the ten reviewed domains. These figures do not represent their entire backlink profiles."
            />
          </h3>

          <p>
            Reported backlink coverage across the ten
            selected referring domains.
          </p>
        </div>

        <div className="bgb-chart">

          {COMPETITORS.map((competitor) => (
            <div
              key={competitor.domain}
              className="bgb-chart-row"
            >
              <DomainLogo domain={competitor.domain} />

              <div className="bgb-chart-main">
                <strong>{competitor.name}</strong>

                <div
                  className="bgb-track"
                  role="img"
                  aria-label={`${competitor.name}: ${competitor.links} reported backlinks`}
                >
                  <div
                    className="bgb-bar"
                    style={{
                      width:
                        `${(competitor.links / maximum) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <strong className="bgb-chart-value">
                {fmt(competitor.links)}
              </strong>
            </div>
          ))}

        </div>

        <p className="bgb-caption">
          Backlinks across the ten reviewed domains,
          not the competitors’ entire backlink profiles.
        </p>

      </section>

      {/* BACKLINK OPPORTUNITY TABLE */}

      <section className="bgb-assessment">

        <div className="bgb-heading">
          <h3>Backlink Opportunity Assessment</h3>
        </div>

        <div className="bgb-toolbar">

          <div className="bgb-search">
            <Search size={17} />

            <input
              type="search"
              aria-label="Search backlink opportunities"
              placeholder="Search domains or opportunities..."
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
            />
          </div>

          <button
            type="button"
            className="bgb-export"
            onClick={exportXlsx}
            disabled={exporting}
          >
            <Download size={16} />

            {exporting
              ? "Exporting..."
              : "Export XLSX"}
          </button>

        </div>

        {exportError && (
          <p role="alert" className="bgb-error">
            {exportError}
          </p>
        )}

        <div className="bgb-table-card">

          <div className="bgb-table-count">
            <strong>
              {rows.length} backlink{" "}
              {rows.length === 1
                ? "opportunity"
                : "opportunities"}
            </strong>
          </div>

          <div className="bgb-table-scroll">

            <table className="bgb-table">

              <thead>
                <tr>

                  <th>Referring domain</th>

                  <th
                    aria-sort={
                      sort?.key === "authority"
                        ? sort.ascending
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <span className="bgb-th-content">

                      <button
                        type="button"
                        onClick={() =>
                          changeSort("authority")
                        }
                        className="bgb-sort"
                      >
                        Authority score

                        <span
                          className={
                            sort?.key === "authority"
                              ? "bgb-arrow active"
                              : "bgb-arrow"
                          }
                        >
                          {sortArrow("authority")}
                        </span>
                      </button>

                      <InfoTooltip
                        label="Authority score"
                        description="A third-party score from 0 to 100 that estimates the authority of a website. A high score does not automatically make a backlink relevant or valuable to your business."
                      />

                    </span>
                  </th>

                  <th>Source type</th>

                  <th
                    aria-sort={
                      sort?.key === "relevance"
                        ? sort.ascending
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <span className="bgb-th-content">

                      <button
                        type="button"
                        onClick={() =>
                          changeSort("relevance")
                        }
                        className="bgb-sort"
                      >
                        Commercial relevance

                        <span
                          className={
                            sort?.key === "relevance"
                              ? "bgb-arrow active"
                              : "bgb-arrow"
                          }
                        >
                          {sortArrow("relevance")}
                        </span>
                      </button>

                      <InfoTooltip
                        label="Commercial relevance"
                        description="Our assessment of how closely a website’s audience and potential coverage align with AttributeIQ’s target customers and products."
                      />

                    </span>
                  </th>

                  <th>
                    <span className="bgb-th-content">
                      Relationship

                      <InfoTooltip
                        label="Relationship"
                        description="Existing means the domain already appears in AttributeIQ’s backlink data. Potential gap means it could be a new backlink source, subject to verification."
                      />
                    </span>
                  </th>

                </tr>
              </thead>

              <tbody>

                {rows.map((row) => (
                  <tr key={row.domain}>

                    <td>
                      <div className="bgb-domain">

                        <DomainLogo domain={row.domain} />

                        <div>
                          <strong>{row.name}</strong>

                          <a
                            href={`https://${row.domain}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {row.domain}
                            <ExternalLink size={11} />
                          </a>
                        </div>

                      </div>
                    </td>

                    <td>
                      <div className="bgb-authority">

                        <strong>
                          {row.authority}
                        </strong>

                        <div className="bgb-authority-track">
                          <span
                            style={{
                              width: `${row.authority}%`,
                            }}
                          />
                        </div>

                      </div>
                    </td>

                    <td>{row.source}</td>

                    <td>
                      <span
                        className={
                          `bgb-badge bgb-${row.relevance.toLowerCase()}`
                        }
                      >
                        {row.relevance}
                      </span>
                    </td>

                    <td>
                      <span
                        className={
                          row.relationship === "Existing"
                            ? "bgb-badge bgb-existing"
                            : "bgb-badge bgb-gap"
                        }
                      >
                        {row.relationship}
                      </span>
                    </td>

                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="bgb-empty"
                    >
                      No matching backlink opportunities.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

        <p className="bgb-caption">
          Commercial relevance is based on our editorial
          assessment of audience overlap and the potential
          value of a placement.
        </p>

      </section>

      {/* COMMERCIAL ASSESSMENT */}

      <div className="bgb-commercial">

        <div>
          <h3>Commercial assessment</h3>

          <p>
            Despite the higher authority scores of domains
            such as Yahoo and Shopify, Substack and G2 present
            more commercially relevant opportunities because
            of their potential to reach B2B marketing leaders
            and buyers evaluating attribution software.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onViewStrategy();
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
          className="bgb-strategy-button"
        >
          View Acquisition Strategy
          <ArrowRight size={17} />
        </button>

      </div>

    </div>
  );
}
