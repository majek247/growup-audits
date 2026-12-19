export type Cell = string | number;

export type IssueGroup = {
  id: string;
  label: string;
  tab: string;
  sheet: string;
  description: string;
  recommendation: string;
  columns: string[];
  rows: Cell[][] | null;
};

// The URL strings below come from the supplied 125-URL AttributeIQ sitemap.
// Every issue assignment, metadata value, heading count and crawl date is
// deliberately illustrative; none has been verified via a site crawl.
const headingColumns = ["URL", "H1 count", "H2 count", "H3 count", "H4 count", "H1 text", "Status"];
const titleColumns = ["URL", "Page title", "Title length", "Status"];
const metaColumns = ["URL", "Meta description", "Description length", "Status"];
const crawlColumns = ["URL", "Last crawled"];

const missingTitles: Cell[][] = [
  ["https://attribute-iq.com/docs/getting-started/event-valuation", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/support/dashboard-issues", "", 0, "Missing"],
];

const longTitles: Cell[][] = [
  ["https://attribute-iq.com/complete-guide-to-buying-multi-touch-attribution-software", "The Complete Guide to Buying Multi-Touch Attribution Software | AttributeIQ", 75, "Too long"],
  ["https://attribute-iq.com/features/multi-touch-attribution-software", "Multi-Touch Attribution Software for B2B Marketing Teams | AttributeIQ", 70, "Too long"],
  ["https://attribute-iq.com/features/content-attribution-software", "Content Attribution Software for Measuring Revenue and Pipeline | AttributeIQ", 77, "Too long"],
  ["https://attribute-iq.com/tools/marketing-report-board-meeting-template", "Marketing Report Template for Your Next Board Meeting | AttributeIQ", 67, "Too long"],
  ["https://attribute-iq.com/blog/hubspot-marketing-attribution-alternatives", "Best HubSpot Marketing Attribution Alternatives for B2B Teams | AttributeIQ", 75, "Too long"],
  ["https://attribute-iq.com/blog/affordable-hockeystack-alternatives", "Affordable HockeyStack Alternatives for B2B Marketing Teams | AttributeIQ", 73, "Too long"],
  ["https://attribute-iq.com/blog/best-b2b-marketing-attribution-software", "Best B2B Marketing Attribution Software for Revenue Teams | AttributeIQ", 71, "Too long"],
  ["https://attribute-iq.com/blog/multi-touch-attribution-software-rfp-questions", "Multi-Touch Attribution Software RFP Questions for Your Vendor Shortlist", 72, "Too long"],
  ["https://attribute-iq.com/blog/get-security-approval-for-multi-touch-attribution-software", "How to Get Security Approval for Multi-Touch Attribution Software | AttributeIQ", 79, "Too long"],
  ["https://attribute-iq.com/blog/how-to-build-a-defensible-marketing-attribution-report", "How to Build a Defensible Marketing Attribution Report | AttributeIQ", 68, "Too long"],
  ["https://attribute-iq.com/blog/most-affordable-b2b-marketing-attribution-software", "Most Affordable B2B Marketing Attribution Software for Lean Teams | AttributeIQ", 79, "Too long"],
  ["https://attribute-iq.com/blog/multi-touch-attribution-content-marketing-roi", "How Multi-Touch Attribution Helps You Measure Content Marketing ROI | AttributeIQ", 81, "Too long"],
];

const missingMeta: Cell[][] = [
  ["https://attribute-iq.com/docs/getting-started/understanding-events", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/getting-started/utm-builder", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/getting-started/url-exclusions", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/getting-started/event-valuation", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/getting-started/team-access", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/getting-started/slack-notifications", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/how-it-works/journey-patterns", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/pipeline-intelligence/deal-tracker", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/pipeline-intelligence/goals-pacing", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/plans/upgrading", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/roi/sharing-with-team", "", 0, "Missing"],
  ["https://attribute-iq.com/docs/compare/vs-rockerbox", "", 0, "Missing"],
  ["https://attribute-iq.com/tools/content-roi-defensibility-tool", "", 0, "Missing"],
  ["https://attribute-iq.com/blog/client-reporting-for-seo-agencies", "", 0, "Missing"],
];

const longMeta: Cell[][] = [
  ["https://attribute-iq.com/features/board-ready-reporting", "Build board-ready marketing reports with AttributeIQ. Track how campaigns, content and channels contribute to qualified pipeline, connect marketing activity to revenue and share the findings with your leadership team.", 217, "Too long"],
  ["https://attribute-iq.com/integrations/hubspot", "Connect HubSpot to AttributeIQ to combine your CRM deal data and marketing touchpoints, understand which channels influence revenue, and make more informed decisions about where to invest your marketing budget.", 210, "Too long"],
  ["https://attribute-iq.com/tools/attribution-roi-calculator", "Estimate the potential return on your attribution investment with our free ROI calculator. Compare software costs, marketing expenditure and pipeline assumptions to help your team plan a more informed business case.", 215, "Too long"],
  ["https://attribute-iq.com/blog/best-content-marketing-roi-tools", "Compare tools for measuring content marketing ROI, including how each platform connects content engagement with pipeline, reports on revenue contribution and helps B2B teams explain the value of their content investment.", 220, "Too long"],
  ["https://attribute-iq.com/blog/multi-touch-attribution-software-pricing", "Understand how multi-touch attribution software is priced, what is usually included in different packages, and which cost factors B2B marketing teams should consider before choosing a platform for revenue reporting.", 215, "Too long"],
  ["https://attribute-iq.com/blog/ga4-hubspot-integration", "Learn how to connect GA4 and HubSpot, combine website activity with CRM data, and use the information to better understand the relationship between marketing interactions, qualified opportunities and closed-won revenue.", 219, "Too long"],
];

const missingH1: Cell[][] = [
  ["https://attribute-iq.com/tools/content-roi-defensibility-tool", 0, 4, 8, 0, "Missing", "No H1"],
  ["https://attribute-iq.com/docs/roi/sharing-with-team", 0, 2, 3, 0, "Missing", "No H1"],
  ["https://attribute-iq.com/docs/getting-started/team-access", 0, 3, 4, 0, "Missing", "No H1"],
];

const multipleH1: Cell[][] = [
  ["https://attribute-iq.com/features/journey-explorer", 2, 5, 9, 0, "Journey Explorer | Explore your customer journeys", "Multiple H1s"],
  ["https://attribute-iq.com/tools/attribution-roi-calculator", 2, 4, 6, 1, "Attribution ROI Calculator | Calculate your attribution ROI", "Multiple H1s"],
  ["https://attribute-iq.com/blog/how-to-automate-marketing-board-reports", 2, 6, 8, 0, "How to automate marketing board reports | Automating your reporting workflow", "Multiple H1s"],
  ["https://attribute-iq.com/docs/pipeline-intelligence/board-summary", 2, 3, 4, 0, "Board summary | Your board summary", "Multiple H1s"],
];

const notIndexed: Cell[][] = [
  ["https://attribute-iq.com/docs/how-it-works/journey-patterns", "2026-11-24"],
  ["https://attribute-iq.com/docs/pipeline-intelligence/goals-pacing", "2026-11-23"],
  ["https://attribute-iq.com/docs/roi/what-good-attribution-unlocks", "2026-11-22"],
  ["https://attribute-iq.com/docs/compare/vs-spreadsheets-compare", "2026-11-21"],
  ["https://attribute-iq.com/docs/compare/vs-rockerbox", "2026-11-20"],
  ["https://attribute-iq.com/docs/integrations/claude-mcp", "2026-11-19"],
  ["https://attribute-iq.com/tools/content-roi-defensibility-tool", "2026-11-18"],
  ["https://attribute-iq.com/blog/attribution-software-buy-or-build", "2026-11-17"],
  ["https://attribute-iq.com/blog/client-reporting-for-seo-agencies", "2026-11-16"],
];

const notFound: Cell[][] = [
  ["https://attribute-iq.com/docs/support/bigquery-issues", "2026-11-20"],
  ["https://attribute-iq.com/docs/support/contacting-support", "2026-11-19"],
];

export const ISSUE_GROUPS: IssueGroup[] = [
  {
    id: "missing-title", label: "Page Titles Missing", tab: "Missing titles", sheet: "Missing Titles",
    description: "URLs with no HTML title element or an empty title. Review indexable pages and add descriptive, unique titles.",
    recommendation: "Review the affected URLs, prioritise pages with commercial value and write descriptive titles that help searchers understand what each page offers.",
    columns: titleColumns, rows: missingTitles
  },
  {
    id: "long-title", label: "Page Titles > 60 chars", tab: "Long titles", sheet: "Too Long Title",
    description: "Title text longer than 60 characters. This is a review threshold, not a fixed Google limit or a ranking penalty.",
    recommendation: "Shorten titles where necessary, ensuring the most important keywords and product benefits remain visible to potential customers browsing the search results.",
    columns: titleColumns, rows: longTitles
  },
  {
    id: "missing-meta", label: "Meta Description  Missing", tab: "Missing meta", sheet: "Missing Meta",
    description: "URLs without a populated meta description. Search engines may generate their own snippets.",
    recommendation: "Address missing meta descriptions across priority landing pages first, particularly those targeting buyers actively researching and comparing attribution software.",
    columns: metaColumns, rows: missingMeta
  },
  {
    id: "long-meta", label: "Meta Desc > 155 chars", tab: "Long meta", sheet: "Too Long Meta",
    description: "Meta descriptions exceeding the 155-character review threshold. Display length varies by query and device.",
    recommendation: "Shorten descriptions where needed, keeping the key product benefits, competitive advantages and information that helps buyers decide whether to click.",
    columns: metaColumns, rows: longMeta
  },
  {
    id: "missing-h1", label: "H1 Missing", tab: "Missing H1", sheet: "Missing H1",
    description: "URLs with no H1 detected. Check the rendered HTML and whether the page needs a descriptive main heading.",
    recommendation: "Review the affected pages and add a descriptive H1 that clearly communicates the main topic and aligns with the target keyword.",
    columns: headingColumns, rows: missingH1
  },
  {
    id: "multiple-h1", label: "Multiple H1s", tab: "Multiple H1s", sheet: "Multiple H1s",
    description: "URLs with more than one H1. Multiple H1s are not automatically an SEO error; review the heading structure for clarity.",
    recommendation: "Retain one descriptive H1 per page and use H2s and H3s for supporting sections to establish a clear content structure.",
    columns: headingColumns, rows: multipleH1
  },
  {
    id: "not-indexed", label: "Crawled, Not Indexed", tab: "Not indexed", sheet: "Crawled, Not Indexed",
    description: "URLs reported as crawled but not indexed. This may be expected for low-value or duplicate pages.",
    recommendation: "Prioritise commercially important pages and investigate why Google hasn’t indexed them, reviewing content quality, duplicate pages and links from other pages.",
    columns: crawlColumns, rows: notIndexed
  },
  {
    id: "404", label: "Error 404", tab: "404 errors", sheet: "404, Not Found",
    description: "URLs reported as not found. A 404 can be intentional; investigate internal links and pages that should remain available.",
    recommendation: "Check whether these pages were removed intentionally. Restore those still useful to customers and redirect visitors where a relevant replacement exists.",
    columns: crawlColumns, rows: notFound
  }
];

export const SAMPLE_NOTE = "This sample uses actual URL strings from the supplied 125-URL AttributeIQ sitemap. All issue assignments, page metadata, heading counts and crawl dates are illustrative, not verified by a live crawl or Google Search Console. Counts are example issue records; URLs can appear in more than one category.";
