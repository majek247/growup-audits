
import { useMemo, useState } from "react";
import ExcelJS from "exceljs";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
FileText,
Info,
Layers,
  Search,
  Target
} from "lucide-react";

import { PAGES, type ContentPage } from "./ContentAuditData";
import { PRIORITIES } from "./KeywordAuditData";
import ConversionAudit from "./ConversionAudit";
import { BASE as CRO_BASE, pages as CRO_PAGES, CAPTURE_DATE as CRO_CAPTURE_DATE } from "./ConversionAuditData";
import "./ContentAudit.css";
import ContentPerformance from "./ContentPerformance";
import { PERFORMANCE_PAGES } from "./ContentPerformanceData";
import { CONTENT_HUBS } from "./ContentHubSpokeData";


const COMMERCIAL_PAGES = PAGES.filter((page) => {
  const url = new URL(page.url);
  const pathname = url.pathname.replace(/\/$/, "") || "/";

  if (
    url.protocol !== "https:" ||
    url.hostname !== "attribute-iq.com" ||
    url.hash ||
    url.search
  ) {
    return false;
  }

  const excludedPaths = [
    "/blog/best-dreamdata-alternatives",
    "/blog/multi-touch-attribution-blog-roi",
    "/blog/best-marketing-attribution-software",
    "/blog/best-multi-channel-marketing-software",
    "/blog/top-buyer-intent-tools",
    "/blog/top-content-attribution-software",
    "/blog/top-marketing-attribution-tools",
    "/blog/top-digital-marketing-attribution-tools-for-b2b-marketing-and-revenue-teams",
    "/blog/best-marketing-attribution-software-for-multi",
  ];

  if (excludedPaths.includes(pathname)) {
    return false;
  }

  const commercialPaths = [
    "/",
    "/pricing",
    "/contact",
    "/security",
    "/claude-mcp",
    "/blog",
    "/tools",
    "/what-is-multi-touch-attribution",
    "/complete-guide-to-buying-multi-touch-attribution-software",
  ];

  const commercialPrefixes = [
    "/blog/",
    "/features/",
    "/integrations/",
    "/tools/",
    "/case-studies/",
  ];

  return (
    commercialPaths.includes(pathname) ||
    commercialPrefixes.some((prefix) =>
      pathname.startsWith(prefix)
    )
  );
});

const PAGE_SIZE = 15;

const number = (n: number) => n.toLocaleString("en-GB");
const percent = (n: number | null) =>
  n === null ? "—" : (n * 100).toFixed(2) + "%";

const position = (n: number | null) =>
  n === null ? "—" : n.toFixed(2);

const path = (url: string) => {
  try {
    const u = new URL(url, "https://attribute-iq.com");
    return (
      (u.hostname.replace(/^www\./, "") !== "attribute-iq.com"
        ? u.origin
        : "") +
      u.pathname +
      u.search +
      u.hash
    );
  } catch {
    return url;
  }
};

function normalise(url: string) {
  try {
    const u = new URL(url, "https://attribute-iq.com");
    return (
      u.hostname.replace(/^www\./, "") +
      u.pathname.replace(/\/$/, "") +
      u.search +
      u.hash
    );
  } catch {
    return url;
  }
}

const ACTIONS = [
  "Keep",
  "Update",
  "Merge",
  "Redirect (301)",
  "Delete (404/410)",
  "Redirected"
];

type Tab = "performance" | "priority" | "consolidation" | "inventory";


const PAGE_REVIEWS = [
  {
    "url": "https://attribute-iq.com/",
    "title": "Homepage",
    "category": "Homepage",
    "purpose": "Explain the product and convert relevant visitors into free trials.",
    "reviewed": true,
    "observed": "The homepage leads with content-to-revenue attribution, an interactive customer journey example and a 14-day trial.",
    "relevance": "The positioning is distinctive, but the GA4 and HubSpot requirements could be communicated earlier to qualify prospective customers.",
    "evidence": "The page demonstrates attribution workflows. Distinguish illustrative product data from verified customer outcomes.",
    "conversion": "The primary free trial CTA is visible. Reinforce the expected first outcome for a new user.",
    "changes": [
      "Make the supported GA4 and HubSpot stack clear within the opening section.",
      "Explain how a marketing team progresses from signup to its first useful attribution report.",
      "Place verified customer evidence alongside the product demonstration.",
      "Test a short content-to-revenue use case near the primary signup CTA."
    ]
  },
  {
    "url": "https://attribute-iq.com/pricing",
    "title": "Pricing",
    "category": "Pricing page",
    "purpose": "Help prospective customers select a suitable plan and start a free trial.",
    "reviewed": true,
    "observed": "The pricing page presents Starter, Pro and Agency plans, with CRM-connected revenue attribution included in Pro.",
    "relevance": "The distinction between basic attribution and revenue attribution is commercially important but requires buyers to compare numerous features.",
    "evidence": "Plan capabilities and data-history limitations are explained. Make the required integrations and product limitations easier to scan.",
    "conversion": "Every plan includes a free trial CTA. Explain which plan is appropriate for a marketer trying to measure content revenue.",
    "changes": [
      "Add a concise plan-selection guide based on the buyer's reporting objectives.",
      "Make the difference between page attribution and CRM-connected revenue attribution more prominent.",
      "Standardise starting-price claims across product pages and comparison articles.",
      "Explain what users can realistically establish during the trial, including data-history limitations."
    ]
  },
  {
    "url": "https://attribute-iq.com/features/content-attribution-software",
    "title": "Content Attribution Software",
    "category": "Product page",
    "purpose": "Convert marketing teams looking to connect individual content assets with pipeline and revenue.",
    "reviewed": false,
    "observed": "The URL appears in the supplied sitemap, but its current page content could not be retrieved for this review.",
    "relevance": "Content-to-pipeline attribution is central to AttributeIQ's product positioning. The dedicated landing page should communicate that distinction.",
    "evidence": "Manually review whether the page contains a credible page-level attribution report and customer journey example.",
    "conversion": "Check that the landing page explains the next step from content measurement to starting a free trial.",
    "changes": [
      "Review the live page before approving copy changes.",
      "Demonstrate how blog posts, comparison pages and case studies contribute to observed buyer journeys.",
      "Distinguish content-influenced pipeline from attributed revenue.",
      "Explain which subscription and integrations are required for revenue reporting."
    ]
  },
  {
    "url": "https://attribute-iq.com/features/multi-touch-attribution-software",
    "title": "Multi-Touch Attribution Software",
    "category": "Product page",
    "purpose": "Convert buyers evaluating multi-touch attribution platforms.",
    "reviewed": false,
    "observed": "The dedicated URL appears in the supplied sitemap and Search Console data, but its current page content could not be retrieved.",
    "relevance": "The page should address buyers evaluating attribution models, implementation and reporting reliability.",
    "evidence": "Verify whether the page demonstrates the same customer journey under first-touch, last-touch and multi-touch models.",
    "conversion": "Review how clearly the page moves visitors from product evaluation to a free trial.",
    "changes": [
      "Manually review the current landing page before implementing changes.",
      "Show how the same customer journey receives different credit under each supported attribution model.",
      "Explain the supported data sources, implementation requirements and limitations.",
      "Connect the feature page to the existing buyer's guide and pricing page."
    ]
  },
  {
    "url": "https://attribute-iq.com/features/board-ready-reporting",
    "title": "Board-Ready Reporting",
    "category": "Product page",
    "purpose": "Persuade marketing leaders evaluating executive-level revenue reporting tools.",
    "reviewed": true,
    "observed": "The page demonstrates automated board reporting, a sample presentation and reconciliation of marketing and CRM figures.",
    "relevance": "The executive reporting message is commercially relevant. Make the time-saving and reporting workflow more tangible.",
    "evidence": "The sample deck is useful product evidence, but example figures should not be confused with confirmed customer results.",
    "conversion": "A free trial CTA and pricing link are present. Connect the trial to a specific reporting workflow.",
    "changes": [
      "Use a clearly labelled before-and-after board reporting example.",
      "Offer a preview of the export and clarify the Pro plan requirement.",
      "Add verified evidence of reporting time saved where available.",
      "Explain how marketing leaders can trace individual reported figures back to CRM records."
    ]
  },
  {
    "url": "https://attribute-iq.com/features/buyer-intent-software",
    "title": "Buyer Intent Software",
    "category": "Product page",
    "purpose": "Convert teams evaluating first-party website intent tracking.",
    "reviewed": true,
    "observed": "The page positions the feature around first-party intent signals and configurable Slack notifications.",
    "relevance": "The first-party focus is useful differentiation from third-party intent databases.",
    "evidence": "Explain the difference between identifying known CRM contacts and identifying previously unknown website visitors.",
    "conversion": "Make the workflow from configuring an intent rule to receiving an actionable notification clear.",
    "changes": [
      "Demonstrate a specific high-intent visit triggering a Slack alert.",
      "Clarify identity requirements and what happens when visitor identity is unavailable.",
      "Explain how the feature differs from third-party account intent platforms.",
      "Connect the page to the relevant plan and free trial workflow."
    ]
  },
  {
    "url": "https://attribute-iq.com/integrations/hubspot",
    "title": "HubSpot Integration",
    "category": "Integration page",
    "purpose": "Remove implementation concerns for prospective customers already using HubSpot.",
    "reviewed": true,
    "observed": "The page explains the HubSpot connection, CRM data access and the contact property used for identity matching.",
    "relevance": "It is highly relevant to buyers checking whether AttributeIQ works with their existing marketing stack.",
    "evidence": "The explanation of read-only access and initial property creation provides useful implementation detail.",
    "conversion": "Help buyers understand the setup requirements before they begin a trial.",
    "changes": [
      "Summarise the HubSpot and GA4 setup workflow near the opening section.",
      "Show an example linking a website interaction to a CRM deal.",
      "Explain the permissions, historical data limitations and required subscription.",
      "Link directly to the relevant implementation documentation."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/top-cometly-alternatives",
    "title": "Cometly Alternatives",
    "category": "Commercial blog",
    "purpose": "Attract buyers comparing alternatives to Cometly.",
    "reviewed": true,
    "observed": "The article already contains a five-platform comparison table, a summary and individual product explanations.",
    "relevance": "Its strongest differentiation is the contrast between advertising-focused attribution and B2B content-to-revenue measurement.",
    "evidence": "The comparison contains vendor pricing and capability claims that should be checked against current primary sources.",
    "conversion": "The article should qualify buyers whose priority is content attribution rather than unsupported advertising integrations.",
    "changes": [
      "Retain the existing comparison table and sharpen its evaluation criteria.",
      "Make the distinction between content-led attribution and advertising attribution more prominent.",
      "Refresh competitor pricing and feature claims using dated vendor sources.",
      "Place a relevant content-attribution product example near the AttributeIQ recommendation and free trial CTA."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/top-ruler-analytics-alternatives",
    "title": "Ruler Analytics Alternatives",
    "category": "Commercial blog",
    "purpose": "Attract buyers seeking an alternative to traditional lead and call attribution.",
    "reviewed": true,
    "observed": "The article already distinguishes Ruler's call and form tracking focus from AttributeIQ's content-to-pipeline positioning.",
    "relevance": "The comparison is especially relevant to B2B SaaS teams operating primarily through GA4 and HubSpot.",
    "evidence": "The article includes specific vendor prices and implementation claims requiring periodic verification.",
    "conversion": "Use a trial CTA that reflects the content-to-revenue use case rather than generic attribution needs.",
    "changes": [
      "Introduce a decision matrix distinguishing call tracking from content and revenue attribution.",
      "Clarify which switching scenarios make AttributeIQ a suitable alternative.",
      "Verify vendor pricing, integrations and migration requirements.",
      "Demonstrate a practical GA4-to-HubSpot attribution workflow."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/best-pipeline-attribution-software",
    "title": "Pipeline Attribution Software",
    "category": "Commercial blog",
    "purpose": "Attract marketing and revenue teams evaluating pipeline attribution tools.",
    "reviewed": true,
    "observed": "The article compares six platforms using stack requirements, setup time and pricing.",
    "relevance": "Its evaluation criteria align with buyers who need to connect marketing activity to CRM opportunities.",
    "evidence": "The comparison groups platforms with different technical requirements and reporting capabilities. These differences need careful substantiation.",
    "conversion": "Show prospective customers how AttributeIQ's pipeline report can answer a specific commercial question.",
    "changes": [
      "Distinguish sourced pipeline, influenced pipeline and allocated attribution credit.",
      "Label the AttributeIQ plan required for CRM-connected pipeline reporting.",
      "Verify competitor setup-time and pricing claims.",
      "Include a practical example explaining how a marketing interaction appears in a qualified opportunity."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/best-content-marketing-roi-tools",
    "title": "Content Marketing ROI Tools",
    "category": "Commercial blog",
    "purpose": "Attract content leaders looking to demonstrate commercial return from content investment.",
    "reviewed": true,
    "observed": "The article compares ROI measurement platforms alongside broader content operations and engagement tools.",
    "relevance": "Readers evaluating content ROI need to distinguish financial return from engagement and influenced pipeline.",
    "evidence": "The comparison describes different ROI methods. Check whether each platform truly measures attributed revenue, cost or only engagement.",
    "conversion": "Offer readers a practical route from estimating content ROI to measuring it within AttributeIQ.",
    "changes": [
      "Differentiate engagement analytics, influenced pipeline and financial ROI.",
      "Include a worked example using content costs and attributed revenue.",
      "Link to the existing content ROI calculator and explain how it complements the product.",
      "Verify that the stated product cost inputs and ROI calculations match current capabilities."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/best-content-attribution-software",
    "title": "Content Attribution Software Comparison",
    "category": "Commercial blog",
    "purpose": "Help B2B marketers compare tools for measuring individual content assets.",
    "reviewed": true,
    "observed": "The article compares six platforms and includes a summary of which product best serves different content measurement needs.",
    "relevance": "The comparison mixes revenue attribution, editorial analytics, engagement and sales enablement tools. These categories should remain explicit.",
    "evidence": "The comparison lists AttributeIQ from £89 while content-to-revenue reporting requires the Pro plan.",
    "conversion": "Explain which plan buyers need before they proceed to a free trial.",
    "changes": [
      "Separate content engagement tools from CRM-connected attribution platforms.",
      "Clarify the Starter and Pro capability differences in the comparison table.",
      "Demonstrate how a single article appears in a real or clearly labelled illustrative buyer journey.",
      "Link the article to the dedicated content attribution product page."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/top-buyer-intent-tracking-tools",
    "title": "Buyer Intent Tracking Tools",
    "category": "Commercial blog",
    "purpose": "Help marketing teams compare first-party and third-party intent data platforms.",
    "reviewed": true,
    "observed": "The article already groups vendors into first-party, second-party and third-party intent categories.",
    "relevance": "This structure is useful because buyers looking for website behaviour tracking have different needs from buyers looking for market-wide research signals.",
    "evidence": "Avoid broad privacy, identification or accuracy claims without explaining the underlying tracking method and limitations.",
    "conversion": "Show readers when AttributeIQ's first-party intent feature is the appropriate choice.",
    "changes": [
      "Retain the existing three-category comparison structure.",
      "Clarify what each intent source can identify and what it cannot.",
      "Verify contact identification and privacy-related claims.",
      "Add a first-party intent workflow connecting a website visit to a CRM contact and Slack alert."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/best-b2b-marketing-attribution-software",
    "title": "B2B Marketing Attribution Software",
    "category": "Commercial blog",
    "purpose": "Attract B2B marketing teams actively comparing attribution platforms.",
    "reviewed": true,
    "observed": "The article groups vendors into revenue attribution, paid media and advanced measurement categories.",
    "relevance": "The revenue attribution category is the strongest fit for AttributeIQ's commercial positioning.",
    "evidence": "The comparison currently associates CRM-connected revenue features with a starting price of £89. Clarify that these capabilities are available within Pro.",
    "conversion": "Help website visitors identify which category meets their requirements before presenting the product CTA.",
    "changes": [
      "Prioritise the B2B content-to-revenue evaluation criteria.",
      "Correct or qualify the starting-price presentation.",
      "Make supported and unsupported integrations explicit.",
      "Include a decision framework covering sales cycle, CRM requirements and available resources."
    ]
  },
  {
    "url": "https://attribute-iq.com/blog/top-digital-marketing-attribution-tools",
    "title": "Digital Marketing Attribution Tools",
    "category": "Commercial blog",
    "purpose": "Attract buyers comparing tools for measuring digital marketing contribution.",
    "reviewed": true,
    "observed": "The article compares six platforms and includes digital channels, attribution models and reporting capabilities.",
    "relevance": "The broad digital marketing category risks attracting buyers looking for advertising-specific attribution that AttributeIQ does not directly support.",
    "evidence": "The comparison references paid search and paid social. Distinguish GA4-recorded website activity from native advertising platform integrations.",
    "conversion": "Qualify content-led B2B teams before presenting the free trial CTA.",
    "changes": [
      "Explicitly distinguish website channel attribution from native advertising integrations.",
      "Strengthen content and organic search attribution examples.",
      "Verify vendor functionality, price and data requirements.",
      "Add a clear recommendation for B2B teams primarily interested in content-to-revenue measurement."
    ]
  }
];

type PageReview = typeof PAGE_REVIEWS[number];

type PriorityBrief = {
  page: ContentPage;
  keywords: typeof PRIORITIES;
  review: PageReview;
  hasData: boolean;
};

function findPage(url: string) {
  return (
    PAGES.find(p => p.url === url) ??
    PAGES.find(p => normalise(p.url) === normalise(url))
  );
}

const PRIORITY_PAGES: PriorityBrief[] = PAGE_REVIEWS.map(review => {

  const existing = findPage(review.url);

  const matchingKeywords = PRIORITIES.filter(
    keyword =>
      normalise(keyword.target) === normalise(review.url) &&
      keyword.metrics[1] === 0 &&
      keyword.metrics[4] >= 1 &&
      keyword.metrics[4] <= 10
  );

  const page: ContentPage = existing
    ? {
        ...existing,
        title: review.title,
        kind: review.category
      }
    : {
        url: review.url,
        title: review.title,
        kind: review.category,
        clicks: 0,
        previousClicks: 0,
        impressions: 0,
        previousImpressions: 0,
        ctr: null,
        previousCtr: null,
        position: null,
        previousPosition: null,
        rank: null,
        action: "Update",
        reason: "No matching record in the supplied Search Console export.",
        target: null,
        priority: "High"
      };

  return {
    page,
    keywords: matchingKeywords,
    review,
    hasData: Boolean(existing)
  };
});

const priorityRanks = new Map(
  PRIORITY_PAGES.map((item, index) => [
    item.page.url,
    index + 1
  ])
);

function decision(page: ContentPage) {
  if (REDIRECTED_PATHS.has(path(page.url))) {
    return "Redirected";
  }

  if (priorityRanks.has(page.url)) {
    return "Update";
  }

  const item = clusterRecommendation(page);

  if (item) {
    if (item.action === "Review merge") {
      return "Merge";
    }

    return "Update";
  }

  return page.action;
}

/* Group merge candidates by their recommended destination. */


const REDIRECTED_PATHS = new Set([
  "/blog/best-dreamdata-alternatives",
  "/blog/multi-touch-attribution-blog-roi",
  "/blog/best-marketing-attribution-software",
  "/blog/best-multi-channel-marketing-software",
  "/blog/top-buyer-intent-tools",
  "/blog/top-content-attribution-software",
  "/blog/top-marketing-attribution-tools",
  "/blog/top-digital-marketing-attribution-tools-for-b2b-marketing-and-revenue-teams"
]);

const BUYING_PILLAR =
  "https://attribute-iq.com/complete-guide-to-buying-multi-touch-attribution-software";

const BUYING_CLUSTER = [
  {
    slug: "multi-touch-attribution-software-rfp-questions",
    title: "RFP Questions",
    theme: "Vendor evaluation",
    action: "Retain & interlink",
    recommendation: "Retain the standalone RFP checklist for buyers evaluating vendors. Add a concise evaluation section to the buyer's guide and link readers to the detailed checklist."
  },
  {
    slug: "multi-touch-attribution-software-data-requirements",
    title: "Data Requirements",
    theme: "Technical requirements",
    action: "Retain & interlink",
    recommendation: "Retain the detailed explanation of data requirements. Summarise the essential requirements within the buyer's guide and link to the existing article for implementation detail."
  },
  {
    slug: "multi-touch-attribution-software-pricing",
    title: "Software Pricing",
    theme: "Pricing and costs",
    action: "Update",
    recommendation: "Retain the pricing article as a dedicated commercial resource. Refresh pricing information and explain total implementation costs, pricing models and additional expenditure."
  },
  {
    slug: "multi-touch-attribution-software-business-case",
    title: "Building a Business Case",
    theme: "Business case and ROI",
    action: "Review merge",
    recommendation: "Develop a comprehensive business case section within the buyer's guide, covering expected benefits, costs, stakeholder approval and measurement. Consolidate the standalone article if search intent and content overlap are confirmed."
  },
  {
    slug: "when-to-upgrade-to-multi-touch-attribution",
    title: "When to Upgrade",
    theme: "Business case and ROI",
    action: "Review merge",
    recommendation: "Incorporate the signs that a company has outgrown its existing attribution setup into the guide. Retain genuinely distinct material if the standalone article serves a different search intent."
  },
  {
    slug: "get-security-approval-for-multi-touch-attribution-software",
    title: "Security Approval",
    theme: "Technical requirements",
    action: "Review merge",
    recommendation: "Expand the buyer's guide with a security and procurement checklist covering data access, privacy and technical approval. Retain the standalone resource if it provides distinct implementation value."
  },
  {
    slug: "attribution-software-buy-or-build",
    title: "Buy vs Build",
    theme: "Vendor evaluation",
    action: "Retain & interlink",
    recommendation: "Retain the buy-versus-build comparison as a dedicated decision-making resource. Summarise the key trade-offs in the buyer's guide and link to the full comparison."
  },
  {
    slug: "is-b2b-attribution-software-worth-the-cost",
    title: "Is Attribution Software Worth the Cost?",
    theme: "Business case and ROI",
    action: "Review merge",
    recommendation: "Combine relevant ROI calculations, commercial considerations and examples with the business case section of the guide if they address the same buying question."
  },
  {
    slug: "b2b-attribution-software-cost",
    title: "B2B Attribution Software Cost",
    theme: "Pricing and costs",
    action: "Review overlap",
    recommendation: "Compare this article against the existing software pricing page. Retain distinct search intent where justified; otherwise consolidate unique pricing information into the stronger resource."
  }
];

const CLUSTER_PAGES = BUYING_CLUSTER.map(item => ({
  ...item,
  url: "https://attribute-iq.com/blog/" + item.slug,
  page: findPage(
    "https://attribute-iq.com/blog/" + item.slug
  )
}));

const CLUSTER_IMPRESSIONS = CLUSTER_PAGES.reduce(
  (total, item) => total + (item.page?.impressions ?? 0),
  0
);

const CLUSTER_CLICKS = CLUSTER_PAGES.reduce(
  (total, item) => total + (item.page?.clicks ?? 0),
  0
);

const PILLAR_SECTIONS = [
  "When should a business invest in attribution software?",
  "Building a commercial business case",
  "Data and integration requirements",
  "Essential features to evaluate",
  "Pricing models and total implementation costs",
  "Buying versus building attribution software",
  "Security and procurement approval",
  "RFP questions and vendor evaluation checklist",
  "Measuring ROI after implementation"
];

function clusterRecommendation(p: ContentPage) {
  return CLUSTER_PAGES.find(
    item => normalise(item.url) === normalise(p.url)
  );
}

function inventoryReason(p: ContentPage) {
  if (REDIRECTED_PATHS.has(path(p.url))) {
    return "Historical URL already redirected, as confirmed by AttributeIQ. Search Console figures relate to the reporting period.";
  }

  const item = clusterRecommendation(p);

  return item ? item.recommendation : p.reason;
}

function Metric({
  label,
  current,
  previous
}: {
  label: string;
  current: string;
  previous: string;
}) {
  return (
    <div className="ca-v3-metric">
      <span>{label}</span>
      <strong>{current}</strong>
      <small>Previously: {previous}</small>
    </div>
  );
}

function ActionBadge({ action }: { action: string }) {
  const tone = action.startsWith("Redirect")
    ? "redirect"
    : action.startsWith("Delete")
      ? "delete"
      : action.toLowerCase();

  return (
    <span className={"ca-action ca-" + tone}>
      {action}
    </span>
  );
}

export default function ContentAudit() {
  const [tab, setTab] = useState<Tab>("performance");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("priority");
  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");


  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = PAGES.filter(p =>
      (filter === "all" || decision(p) === filter) &&
      [
        p.url,
        p.title,
        p.kind,
        p.reason,
        decision(p)
      ].some(value => value.toLowerCase().includes(q))
    );

    if (sort === "priority") {
      result.sort((a, b) =>
        (priorityRanks.get(a.url) ?? Infinity) -
        (priorityRanks.get(b.url) ?? Infinity)
      );
    }

    if (sort === "impressions") {
      result.sort((a, b) => b.impressions - a.impressions);
    }

    if (sort === "clicks") {
      result.sort((a, b) => b.clicks - a.clicks);
    }

    if (sort === "position") {
      result.sort((a, b) =>
        (a.position ?? Infinity) - (b.position ?? Infinity)
      );
    }

    if (sort === "url") {
      result.sort((a, b) => a.url.localeCompare(b.url));
    }

    return result;
  }, [query, filter, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(rows.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const visible = rows.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const tabs = [
    {
      id: "performance" as Tab,
      label: "Content Performance",
      subtitle: `${PERFORMANCE_PAGES.length} URL records`,
      icon: Search,
      tooltip: "Search performance, priority optimisations and hub-and-spoke content opportunities."
    },
    {
      id: "priority" as Tab,
      label: "Page-Level Audit",
      subtitle: `${CRO_PAGES.length} detailed assessments`,
      icon: Target,
      tooltip: "Detailed page reviews, screenshot evidence and recommended improvements."
    }
  ];

  async function exportAudit() {
    setExporting(true);
    setError("");

    try {
      const workbook = new ExcelJS.Workbook();

      function formatSheet(sheet: ExcelJS.Worksheet) {
        sheet.views = [{ state: "frozen", ySplit: 1 }];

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

        sheet.columns.forEach(column => {
          column.width = 30;
        });
      }

      
      const priorities = workbook.addWorksheet("Page-level audit");
      priorities.addRow([
        "Rank", "Page", "Page URL", "Buyer intent", "Review items",
        "Impressions - current six months", "Impressions - previous six months",
        "Clicks - current six months", "Clicks - previous six months",
        "CTR - current six months", "CTR - previous six months",
        "Average position - current six months", "Average position - previous six months"
      ]);
      CRO_PAGES.forEach((review, i) => {
        const url = CRO_BASE + review.path;
        const p = findPage(url);
        priorities.addRow([
          i + 1, review.name, url, review.intent, review.findings.length,
          p?.impressions ?? null, p?.previousImpressions ?? null,
          p?.clicks ?? null, p?.previousClicks ?? null,
          p?.ctr ?? null, p?.previousCtr ?? null,
          p?.position ?? null, p?.previousPosition ?? null
        ]);
      });
      formatSheet(priorities);
      priorities.getColumn(3).width = 80;
      priorities.getColumn(4).width = 80;
      priorities.getColumn(10).numFmt = "0.00%";
      priorities.getColumn(11).numFmt = "0.00%";
      priorities.getColumn(12).numFmt = "0.00";
      priorities.getColumn(13).numFmt = "0.00";
      priorities.autoFilter = { from: {row: 1, column: 1}, to: {row: 1, column: 13} };

      const reviews = workbook.addWorksheet("Page review items");
      reviews.addRow([
        "Page", "Page URL", "Section", "Priority", "Screenshot evidence", "Capture date",
        "What needs improvement", "Recommended changes", "Suggested copy or questions",
        "Journey stages", "Experiments", "Additional recommendation", "Owner", "Success measure", "Test"
      ]);
      CRO_PAGES.forEach(review => review.findings.forEach(finding => {
        reviews.addRow([
          review.name, CRO_BASE + review.path, finding.title, finding.priority,
          "/images/attributeiq-cro/" + finding.evidence.image + ".jpg",
          finding.evidence.date ?? CRO_CAPTURE_DATE,
          finding.observation, finding.changes.join("\n"), finding.example ?? "",
          finding.journey?.map(stage => stage.name + ": " + stage.description).join("\n") ?? "",
          finding.experiments?.map(item => item.name + ": " + item.hypothesis + " | Measure: " + item.metric).join("\n") ?? "",
          finding.additionalRecommendation ?? "", finding.owner, finding.metric, finding.test
        ]);
      }));
      formatSheet(reviews);
      reviews.getColumn(2).width = 65;
      reviews.getColumn(5).width = 60;
      for (let i = 7; i <= 15; i++) reviews.getColumn(i).width = 75;
      for (let i = 2; i <= reviews.rowCount; i++) {
        const row = reviews.getRow(i);
        row.alignment = { vertical: "top", wrapText: true };
        row.height = 110;
      }
      reviews.autoFilter = { from: {row: 1, column: 1}, to: {row: 1, column: 15} };

      const cluster = workbook.addWorksheet("Content cluster");

      cluster.addRow([
        "Theme",
        "Article",
        "URL",
        "Impressions",
        "Clicks",
        "Average position",
        "Recommended action",
        "Recommendation",
        "Primary pillar"
      ]);

      CLUSTER_PAGES.forEach(item => {
        cluster.addRow([
          item.theme,
          item.title,
          item.url,
          item.page?.impressions ?? null,
          item.page?.clicks ?? null,
          item.page?.position ?? null,
          item.action,
          item.recommendation,
          BUYING_PILLAR
        ]);
      });

      formatSheet(cluster);
      cluster.getColumn(3).width = 85;
      cluster.getColumn(8).width = 100;
      cluster.getColumn(9).width = 85;

      const outline = workbook.addWorksheet("Buyer guide outline");

      outline.addRow(["Section", "Recommended coverage"]);

      PILLAR_SECTIONS.forEach((section, i) => {
        outline.addRow([i + 1, section]);
      });

      formatSheet(outline);
      outline.getColumn(2).width = 100;

      const inventory = workbook.addWorksheet("Full content inventory");

      inventory.addRow([
        "URL",
        "Page type",
        "Clicks - current 6m",
        "Clicks - previous 6m",
        "Impressions - current 6m",
        "Impressions - previous 6m",
        "CTR - current 6m",
        "CTR - previous 6m",
        "Avg position - current 6m",
        "Avg position - previous 6m",
        "Proposed decision",
        "Decision reason",
        "Proposed destination",
        "Priority rank"
      ]);

      PAGES.forEach(p => {
        const matched = PRIORITY_PAGES.find(
          item => item.page.url === p.url
        );

        inventory.addRow([
          p.url,
          p.kind,
          p.clicks,
          p.previousClicks,
          p.impressions,
          p.previousImpressions,
          p.ctr,
          p.previousCtr,
          p.position,
          p.previousPosition,
          decision(p),
          matched
            ? matched.keywords.map(k => k.recommendation).join("\n")
            : inventoryReason(p),
          p.target,
          priorityRanks.get(p.url) ?? null
        ]);
      });

      formatSheet(inventory);
      inventory.getColumn(1).width = 80;
      inventory.getColumn(12).width = 95;
      inventory.getColumn(13).width = 80;
      inventory.getColumn(7).numFmt = "0.00%";
      inventory.getColumn(8).numFmt = "0.00%";

      inventory.autoFilter = {
        from: { row: 1, column: 1 },
        to: { row: 1, column: 14 }
      };

      const method = workbook.addWorksheet("Methodology");

      method.addRows([
        ["Item", "Methodology"],
        [
          "Source",
          "Google Search Console Pages export, 19 December 2026. Last six months compared with previous six months."
        ],
        [
          "Priority selection",
          "Six detailed CRO page reviews: homepage, four product pages and pricing. Current and prior Search Console metrics are joined by page URL; unavailable values are left blank. The content inventory retains the existing commercial URL decision and priority mapping."
        ],
        [
          "Keyword mapping",
          "Recommended target URLs are proposed mappings, not confirmed query-to-page relationships."
        ],
        [
          "Consolidation",
          "The buying-journey cluster groups related articles around the existing buyer guide. Merge candidates require validation. Historical redirects are reported by AttributeIQ."
        ],
        [
          "Inventory",
          "All supplied GSC URL records, including URL variants."
        ],
        [
          "Keep",
          "Retain useful pages with sufficient business value or healthy performance."
        ],
        [
          "Update",
          "Improve pages with relevant search visibility and commercial opportunity."
        ],
        [
          "Merge",
          "Combine overlapping content only after confirming shared search intent."
        ],
        [
          "Redirect",
          "Redirect obsolete URLs to relevant replacements after validation."
        ],
        [
          "Delete",
          "Remove only when traffic, backlinks, content and business value have been checked."
        ]
      ]);

      formatSheet(method);
      method.getColumn(2).width = 110;

      const performance = workbook.addWorksheet("Content performance");
      performance.addRow(["Page URL", "Content type", "Priority optimisation", "Clicks - current", "Clicks - previous",
        "Impressions - current", "Impressions - previous", "CTR - current", "CTR - previous",
        "Average position - current", "Average position - previous", "Recommended action", "Recommended next step", "Suggested related page"]);
      PERFORMANCE_PAGES.forEach(p => performance.addRow([p.url, p.segment, p.priority ? "Yes" : "No", p.clicks, p.previousClicks,
        p.impressions, p.previousImpressions, p.ctr, p.previousCtr, p.position, p.previousPosition, p.action, p.recommendation,
        p.target ? "https://attribute-iq.com" + p.target : null]));
      formatSheet(performance);
      performance.getColumn(1).width = 85;
      performance.getColumn(8).numFmt = "0.00%";
      performance.getColumn(9).numFmt = "0.00%";
      performance.getColumn(13).width = 100;
      performance.getColumn(14).width = 85;
      performance.autoFilter = { from: {row: 1, column: 1}, to: {row: 1, column: 14} };
      method.addRow(["Content performance source", "Two user-supplied six-month comparison exports (56 historical URL records). Methodology comparison classified as educational; tools classified separately."]);
      method.addRow(["Priority optimisations", "Commercial optimisation candidates with at least 1,000 impressions, average position 20 or better, and CTR of 0.10% or below."]);
      method.addRow(["Content recommendations", "Proposed actions based on URL intent and search metrics. Confirm distinct search intent, live status, backlinks and business value before implementation. No-impression periods have blank CTR/position."]);
      const hubSheet = workbook.addWorksheet("Hub and spoke strategy");
      hubSheet.addRow(["Content hub", "Priority", "Proposed hub title", "Hub URL", "Hub status", "Rationale", "Spoke URL", "Spoke search intent", "Spoke content role", "Clicks", "Impressions", "Average position", "Hub outline", "Related pages to cross-link", "Implementation"]);
      CONTENT_HUBS.forEach(g => g.spokes.forEach(s => {
        const record=PERFORMANCE_PAGES.find(p=>p.url==="https://attribute-iq.com"+s.path);
        hubSheet.addRow([g.name,g.priority,g.title,"https://attribute-iq.com"+g.hubPath,g.hubStatus,g.rationale,"https://attribute-iq.com"+s.path,s.intent,s.role,
          record?.clicks??null,record?.impressions??null,record?.position??null,
          g.outline.join("\n"),g.related.map(p=>"https://attribute-iq.com"+p).join("\n"),g.steps.join("\n")]);
      }));
      formatSheet(hubSheet);
      [35,20,65,75,20,95,85,35,60,15,18,20,80,85,95].forEach((w,i)=>{hubSheet.getColumn(i+1).width=w;});
      hubSheet.eachRow((row,i)=>{if(i>1){row.alignment={vertical:"top",wrapText:true};row.height=130;}});
      hubSheet.autoFilter={from:{row:1,column:1},to:{row:1,column:15}};
      method.addRow(["Hub and spoke strategy","Six proposed central guides and independent supporting pages. New hub URLs are proposals; existing hub URLs retain their own search intent. Shared spokes may appear in more than one group. Historical cluster worksheets reflect the earlier audit, not the current hub strategy."]);
      const buffer = await workbook.xlsx.writeBuffer();

      const url = URL.createObjectURL(
        new Blob([new Uint8Array(buffer)], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        })
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = "AttributeIQ-content-audit.xlsx";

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
    <section
      id="content-audit"
      className="tb-page-section tb-pad ca-section"
    >
      <div className="tb-container ca-container">

        
        <div className="ca-summary">
          <p>
            We've reviewed <strong>AttributeIQ’s homepage, four core product pages and pricing page</strong> to identify where the content could better explain the product, answer buyers’ questions and support signups. We've also assessed search performance across existing content and identified priority optimisations and hub-and-spoke opportunities.
          </p>
        </div>


        <div className="ca-separator" />

        
      <nav
  className="ca-v3-tabs"
  aria-label="Content audit sections"
>
  {tabs.map(item => {
    const Icon = item.icon;

    return (
      <div className="ca-v3-tab-item" key={item.id}>

        <button
          type="button"
          aria-pressed={tab === item.id}
          className={`ca-v3-tab-button ${
            tab === item.id ? "is-active" : ""
          }`}
          onClick={() => setTab(item.id)}
        >
          <span className="ca-v3-tab-title">
            <Icon size={17} />
            {item.label}
          </span>

          <small>{item.subtitle}</small>
        </button>

        <div className="ca-v3-tooltip-wrap">

          <button
            type="button"
            className="ca-v3-info-button"
            aria-label={`About ${item.label}`}
            aria-describedby={`ca-tip-${item.id}`}
          >
            <Info size={15} />
          </button>

          <div
            className="ca-v3-tooltip"
            id={`ca-tip-${item.id}`}
            role="tooltip"
          >
            <strong>{item.label}</strong>
            <p>{item.tooltip}</p>
          </div>

        </div>

      </div>
    );
  })}
</nav>

        <div className="ca-v3-toolbar">
          <span>
            Last 6 months vs previous 6 months
          </span>

          <button
            className="ca-button"
            type="button"
            onClick={exportAudit}
            disabled={exporting}
          >
            <Download size={16} />
            {exporting ? "Preparing..." : "Export XLSX"}
          </button>
        </div>

        {error && <p role="alert">{error}</p>}

        {tab === "performance" && <ContentPerformance />}

        {tab === "priority" && (
          <ConversionAudit renderPageMetrics={(pagePath) => {
            const record = findPage(CRO_BASE + pagePath);
            return (
              <>
                <div className="ca-v3-metrics">
                  <Metric label="Impressions" current={record ? number(record.impressions) : "—"} previous={record ? number(record.previousImpressions) : "—"} />
                  <Metric label="Clicks" current={record ? number(record.clicks) : "—"} previous={record ? number(record.previousClicks) : "—"} />
                  <Metric label="Site CTR" current={record ? percent(record.ctr) : "—"} previous={record ? percent(record.previousCtr) : "—"} />
                  <Metric label="Avg. position" current={record ? position(record.position) : "—"} previous={record ? position(record.previousPosition) : "—"} />
                </div>
                {!record && <p className="gca-metrics-note">No matching page record was available in the supplied Search Console export.</p>}
              </>
            );
          }} />
        )}

        {tab === "consolidation" && (

          <div className="ca-cluster-workspace">

            <div className="ca-cluster-heading">

              <div className="ca-cluster-heading-top">
                <span className="ca-v3-eyebrow">
                  BUYING-JOURNEY CLUSTER
                </span>

                <span className="ca-cluster-priority">
                  High priority
                </span>
              </div>

              <h2>
                Multi-Touch Attribution Software Buyer’s Guide
              </h2>

              <p>
                AttributeIQ already has a dedicated buyer’s guide and
                nine related articles covering the same broader buying
                journey. Expand the existing guide into a comprehensive
                resource, consolidate overlapping material and retain
                articles that serve distinct buying needs.
              </p>

            </div>

            <div className="ca-cluster-metrics">

              <div>
                <span>Supporting articles</span>
                <strong>{CLUSTER_PAGES.length}</strong>
              </div>

              <div>
                <span>Combined impressions</span>
                <strong>{number(CLUSTER_IMPRESSIONS)}</strong>
              </div>

              <div>
                <span>Combined clicks</span>
                <strong>{number(CLUSTER_CLICKS)}</strong>
              </div>

              <div>
                <span>Existing pillar pages</span>
                <strong>1</strong>
              </div>

            </div>

            <div className="ca-cluster-pillar">

              <span>PRIMARY PILLAR PAGE</span>

              <h3>
                Complete Guide to Buying Multi-Touch Attribution Software
              </h3>

              <a
                href={BUYING_PILLAR}
                target="_blank"
                rel="noopener noreferrer"
              >
                {path(BUYING_PILLAR)}
                <ExternalLink size={13} />
              </a>

              <p>
                Expand and optimise the existing guide rather than
                creating a competing pillar page.
              </p>

            </div>

            <div className="ca-cluster-connector">
              <ArrowDown size={22} />
              <span>Supporting content</span>
            </div>

            <div className="ca-cluster-grid">

              {[
                "Business case and ROI",
                "Pricing and costs",
                "Technical requirements",
                "Vendor evaluation"
              ].map(theme => {

                const articles = CLUSTER_PAGES.filter(
                  item => item.theme === theme
                );

                return (
                  <article
                    className="ca-cluster-theme"
                    key={theme}
                  >

                    <div className="ca-cluster-theme-head">
                      <h3>{theme}</h3>
                      <span>
                        {articles.length} articles
                      </span>
                    </div>

                    {articles.map(item => (

                      <div
                        className="ca-cluster-article"
                        key={item.slug}
                      >

                        <div className="ca-cluster-article-head">

                          <strong>{item.title}</strong>

                          <span className={
                            "ca-cluster-action " +
                            (
                              item.action === "Retain & interlink"
                                ? "is-retain"
                                : item.action === "Update"
                                  ? "is-update"
                                  : "is-review"
                            )
                          }>
                            {item.action}
                          </span>

                        </div>

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {path(item.url)}
                          <ExternalLink size={12} />
                        </a>

                        {item.page ? (

                          <div className="ca-cluster-article-metrics">

                            <div>
                              <span>Impressions</span>
                              <strong>
                                {number(item.page.impressions)}
                              </strong>
                            </div>

                            <div>
                              <span>Clicks</span>
                              <strong>
                                {number(item.page.clicks)}
                              </strong>
                            </div>

                            <div>
                              <span>Avg. position</span>
                              <strong>
                                {position(item.page.position)}
                              </strong>
                            </div>

                          </div>

                        ) : (
                          <small>No matching page data in the export.</small>
                        )}

                        <p>{item.recommendation}</p>

                      </div>

                    ))}

                  </article>
                );
              })}

            </div>

            <div className="ca-cluster-guide">

              <div className="ca-cluster-guide-intro">

                <h3>Recommended buyer’s guide structure</h3>

                <p>
                  Develop the existing pillar into a central resource
                  for marketing and revenue teams evaluating attribution
                  software, from building a business case through to
                  vendor selection and implementation.
                </p>

              </div>

              <div className="ca-cluster-outline">

                {PILLAR_SECTIONS.map((section, i) => (
                  <div key={section}>

                    <span>
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <strong>{section}</strong>

                  </div>
                ))}

              </div>

            </div>

            <div className="ca-cluster-final-note">

              <strong>Before implementation</strong>

              <p>
                Review each article’s existing search visibility,
                backlinks and unique content before approving a merge.
                Retain standalone articles where they serve distinct
                buying questions. Previously redirected URLs are
                excluded from this consolidation plan.
              </p>

            </div>

          </div>
        )}

        {tab === "inventory" && (
          <>

            <div className="ca-controls">

              <label className="ca-search">
                <Search size={17} />

                <input
                  aria-label="Search content inventory"
                  placeholder="Search pages, URLs or decisions..."
                  value={query}
                  onChange={e => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                />
              </label>

              <label className="ca-select">
                <span>Action</span>

                <select
                  value={filter}
                  onChange={e => {
                    setFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All actions</option>

                  {ACTIONS.map(action => (
                    <option key={action} value={action}>
                      {action} ({
                        PAGES.filter(p => decision(p) === action).length
                      })
                    </option>
                  ))}
                </select>
              </label>

              <label className="ca-select">
                <span>Sort by</span>

                <select
                  value={sort}
                  onChange={e => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="priority">Recommended</option>
                  <option value="impressions">Impressions</option>
                  <option value="clicks">Clicks</option>
                  <option value="position">Average position</option>
                  <option value="url">URL A–Z</option>
                </select>
              </label>

            </div>

            <div className="ca-card">

              <div className="ca-table-top">
                <strong>{rows.length} matching URL records</strong>
              </div>

              <div className="ca-table-scroll" tabIndex={0}>

                <table>

                  <thead>
                    <tr>
                      <th>Page / URL</th>
                      <th>Clicks</th>
                      <th>Impressions</th>
                      <th>CTR</th>
                      <th>Avg. position</th>
                      <th>Recommended action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {visible.map(p => (
                      <tr key={p.url}>

                        <td className="ca-page">
                          <strong>{p.title}</strong>

                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {path(p.url)}
                            <ExternalLink size={12} />
                          </a>

                          <small>{p.kind}</small>
                        </td>

                        <td>
                          <div className="ca-metric">
                            <strong>{number(p.clicks)}</strong>
                            <small>vs {number(p.previousClicks)}</small>
                          </div>
                        </td>

                        <td>
                          <div className="ca-metric">
                            <strong>{number(p.impressions)}</strong>
                            <small>vs {number(p.previousImpressions)}</small>
                          </div>
                        </td>

                        <td>
                          <div className="ca-metric">
                            <strong>{percent(p.ctr)}</strong>
                            <small>vs {percent(p.previousCtr)}</small>
                          </div>
                        </td>

                        <td>
                          <div className="ca-metric">
                            <strong>{position(p.position)}</strong>
                            <small>vs {position(p.previousPosition)}</small>
                          </div>
                        </td>

                        <td className="ca-decision">

                          <ActionBadge action={decision(p)} />

                          {priorityRanks.has(p.url) ? (
                            <>
                              <p>Included in the priority optimisation plan.</p>

                              <button
                                type="button"
                                className="ca-v3-text-button"
                                onClick={() => {
                                  setSelected(priorityRanks.get(p.url)! - 1);
                                  setTab("priority");
                                }}
                              >
                                View recommendation
                                <ArrowRight size={13} />
                              </button>
                            </>
                          ) : (
                            <>
                              <p>{inventoryReason(p)}</p>

                              {p.target && (
                                <small>
                                  Proposed destination:{" "}
                                  <a
                                    href={p.target}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {path(p.target)}
                                  </a>
                                </small>
                              )}
                            </>
                          )}

                        </td>
                      </tr>
                    ))}

                    {!visible.length && (
                      <tr>
                        <td colSpan={6} className="ca-empty">
                          No pages match your current filters.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              </div>

              <div className="ca-pagination">

                <span>
                  {rows.length
                    ? `${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(
                        currentPage * PAGE_SIZE,
                        rows.length
                      )} of ${rows.length}`
                    : "0 records"}
                </span>

                <div>

                  <button
                    type="button"
                    className="ca-button"
                    disabled={currentPage === 1}
                    aria-label="Previous inventory page"
                    onClick={() => setPage(currentPage - 1)}
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <span>{currentPage} / {totalPages}</span>

                  <button
                    type="button"
                    className="ca-button"
                    disabled={currentPage === totalPages}
                    aria-label="Next inventory page"
                    onClick={() => setPage(currentPage + 1)}
                  >
                    <ChevronRight size={16} />
                  </button>

                </div>
              </div>
            </div>
          </>
        )}

      </div>
    </section>
  );
}
