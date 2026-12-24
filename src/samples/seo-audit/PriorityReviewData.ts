import { pages as corePages, type Finding, type ReviewPage } from "./ConversionAuditData";

export type PriorityReviewFinding = Omit<Finding, "evidence"> & {
  evidence?: Finding["evidence"];
  evidenceNote?: string;
};
export type PriorityReviewPage = Omit<ReviewPage, "findings"> & {
  findings: PriorityReviewFinding[];
};

type Article = {
  path: string; name: string; intent: string; objective: string;
  search: string; title: string; description: string;
  assessment: string; observed?: boolean; comparison: string[];
  conversion: string; links: string[]; copy: string;
};

const articles: Article[] = [
  {
    path: "/blog/top-cometly-alternatives", name: "Cometly Alternatives",
    intent: "Marketing teams considering switching from Cometly and evaluating alternative attribution platforms.",
    objective: "Help suitable B2B buyers compare alternatives and evaluate AttributeIQ.",
    search: "15,258 impressions and just two clicks at an average position of 6.49. This is the largest search opportunity in the supplied article shortlist. Examine the actual queries and competing results before changing the title or description.",
    title: "Best Cometly Alternatives for B2B Marketing Teams",
    description: "Compare Cometly alternatives by attribution capabilities, pricing, integrations and suitability for B2B marketing teams.",
    observed: true,
    assessment: "The earlier content review identified an existing five-platform comparison table and individual product explanations. The distinction between advertising-focused attribution and B2B content-to-revenue measurement could be made more prominent.",
    comparison: ["Retain the comparison table; differentiate paid-media tracking, content attribution and CRM-connected revenue reporting.", "Verify current prices, supported integrations and migration requirements using vendor documentation.", "Add an explicit best-fit and limitations column so the shortlist helps readers decide whether to switch."],
    conversion: "A buyer replacing Cometly needs to know whether existing advertising workflows can be retained or whether a different measurement approach is appropriate.",
    links: ["Show a verified GA4-to-HubSpot content attribution workflow.", "Link to the relevant product feature and pricing pages beside the AttributeIQ entry.", "Use a contextual trial CTA for buyers whose main requirement is content-to-revenue attribution."],
    copy: "Need to see which content contributes to pipeline? Explore how AttributeIQ connects website activity with CRM deal data."
  },
  {
    path: "/blog/top-digital-marketing-attribution-tools", name: "Digital Marketing Attribution Tools",
    intent: "Buyers comparing attribution tools across organic search, content, paid channels and other digital campaigns.",
    objective: "Qualify content-led B2B buyers without promising unsupported advertising functionality.",
    search: "11,417 impressions generated three clicks (0.03% CTR), with an average position of 20.35. Analyse query-level positions and intent before deciding whether ranking improvements or a more relevant search snippet should come first.",
    title: "Best Digital Marketing Attribution Tools: Features & Comparisons",
    description: "Compare digital marketing attribution tools by channel coverage, attribution models, CRM integrations and reporting capabilities.",
    observed: true,
    assessment: "The earlier review identified six platforms, with coverage of digital channels, attribution models and reporting. References to paid search and paid social need to distinguish GA4-recorded website activity from native advertising integrations.",
    comparison: ["Separate native ad-platform integrations from website traffic recorded through GA4.", "Add clear source, reporting and integration requirements for each product.", "Include organic search and content examples for B2B teams with long sales cycles."],
    conversion: "Readers with paid-media-first requirements should be able to distinguish them from buyers seeking content-to-revenue reporting.",
    links: ["Add a labelled example of a content visit appearing in a buyer journey.", "Link to the multi-touch attribution feature and the broader B2B attribution software comparison.", "Explain the relevant plan and data connections before inviting readers to trial the product."],
    copy: "If your priority is understanding how organic search and content influence B2B revenue, see how AttributeIQ connects website activity with CRM deals."
  },
  {
    path: "/blog/best-multi-channel-attribution-software", name: "Multi-Channel Attribution Software",
    intent: "B2B marketers evaluating software to connect interactions across multiple acquisition channels.",
    objective: "Help readers distinguish channel coverage, data requirements and attribution methodology.",
    search: "9,064 impressions produced two clicks at an average position of 16.81. Review the queries driving visibility to separate software evaluation from educational multi-channel attribution searches.",
    title: "Best Multi-Channel Attribution Software for B2B Teams",
    description: "Compare multi-channel attribution software by data sources, supported models, CRM integrations and pipeline reporting.",
    assessment: "The URL and search performance suggest a software comparison opportunity. The current article and vendor claims have not been independently reviewed here.",
    comparison: ["Check the existing shortlist against buyers' requirements for organic, paid, email and CRM data.", "Separate channel coverage from the attribution models used to assign credit.", "Verify data connectors, setup requirements, pricing and unsupported channels before publication."],
    conversion: "A prospective customer needs to determine whether their own marketing stack can produce a usable cross-channel report.",
    links: ["Use a clearly labelled journey spanning multiple website acquisition sources and a CRM opportunity.", "Link to the multi-touch software comparison and explain how multi-channel coverage differs from multi-touch credit allocation.", "Link to integration documentation and the appropriate pricing plan."],
    copy: "Compare the channels you can measure, the data you need to connect and the attribution models available before choosing a platform."
  },
  {
    path: "/blog/top-buyer-intent-tracking-tools", name: "Buyer Intent Tracking Tools",
    intent: "Marketing and sales teams comparing first-party website behaviour tracking and external intent data platforms.",
    objective: "Help readers select the appropriate type of intent tracking and assess product fit.",
    search: "8,370 impressions, three clicks and an average position of 9.58 indicate existing visibility with limited organic traffic. Compare snippets for queries about first-party intent and buyer intent software.",
    title: "Best Buyer Intent Tracking Tools: First-Party & Third-Party Data",
    description: "Compare buyer intent tracking tools by data source, identification capabilities, CRM integrations and sales workflows.",
    observed: true,
    assessment: "The earlier review found that vendors were already grouped into first-, second- and third-party intent categories. The comparison needs to explain what each source can identify, including limitations around contact identity.",
    comparison: ["Keep the three-category structure and state typical buying use cases for each.", "Distinguish known CRM contacts from anonymous visitors and account-level signals.", "Verify privacy, identification, integrations and accuracy claims against vendor evidence."],
    conversion: "Help first-party intent buyers understand the specific workflow from website behaviour to a marketing or sales action.",
    links: ["Show a verified known-contact website visit leading to a configurable notification.", "Verify identity requirements and available notification channels.", "Link to the buyer intent product feature and pricing near the relevant comparison entry."],
    copy: "Looking to identify high-intent activity from existing contacts? Explore how first-party website signals can inform your sales follow-up."
  },
  {
    path: "/blog/best-b2b-marketing-attribution-software", name: "B2B Marketing Attribution Software",
    intent: "B2B marketing leaders shortlisting software to measure marketing's contribution to pipeline and revenue.",
    objective: "Improve discovery and help buyers choose a platform suited to their reporting stack.",
    search: "7,556 impressions, two clicks and an average position of 12.26. The earlier AI visibility audit also found AttributeIQ absent from the broad B2B software question. Review search intent and frequently cited competitors alongside organic performance.",
    title: "Best B2B Marketing Attribution Software: Pricing & Features",
    description: "Compare B2B marketing attribution software by pricing, data requirements, attribution models and pipeline reporting capabilities.",
    observed: true,
    assessment: "The earlier review found revenue attribution, paid media and advanced measurement categories. It also flagged a starting-price claim that could imply CRM-connected revenue reporting was included in the entry plan. Verify current plans before revising.",
    comparison: ["Compare vendors using CRM requirements, channel coverage, models, implementation effort and pricing.", "Identify the minimum plan required for CRM-connected reporting and distinguish it from entry pricing.", "Explain which platform suits different B2B sales cycles and reporting needs."],
    conversion: "Readers should understand whether the product fits their reporting stack and what they can validate during a trial.",
    links: ["Include verified product screenshots or clearly labelled illustrative reporting examples.", "Link to the GA4/HubSpot setup information, multi-touch feature and pricing page.", "Position the trial CTA beside the verified product fit explanation."],
    copy: "Choosing attribution software for a B2B sales cycle? Compare which tools can connect marketing touchpoints to CRM opportunities and revenue."
  },
  {
    path: "/blog/top-revenue-attribution-platforms", name: "Revenue Attribution Platforms",
    intent: "Marketing and revenue operations teams comparing tools that connect marketing interactions to closed-won revenue.",
    objective: "Help buyers assess revenue reporting methods and CRM data requirements.",
    search: "6,891 impressions generated three clicks at an average position of 10.51. Identify which queries relate to revenue attribution platforms rather than generic attribution definitions.",
    title: "Best Revenue Attribution Platforms for B2B Marketing",
    description: "Compare revenue attribution platforms by CRM connectivity, revenue reporting, attribution models and pricing.",
    assessment: "Search data and URL intent support a focused revenue attribution comparison. The current article contents and screenshots have not been verified for this assessment.",
    comparison: ["Check whether each vendor reports closed-won revenue, influenced pipeline or both.", "Compare CRM integrations, revenue credit allocation, data history and reporting exports.", "Use verified pricing and explicitly distinguish attribution estimates from causal revenue impact."],
    conversion: "Buyers need to see how a reported revenue figure can be traced back to deal records.",
    links: ["Add a verified revenue reporting example showing the underlying deal and associated marketing touchpoints.", "Link to multi-touch attribution and board reporting product pages.", "Explain the required CRM connection and subscription before a trial CTA."],
    copy: "Compare how each platform connects marketing activity to CRM deals and assigns credit to closed-won revenue."
  },
  {
    path: "/blog/best-content-marketing-roi-tools", name: "Content Marketing ROI Tools",
    intent: "Content marketing leaders comparing tools for measuring the return on content investment.",
    objective: "Distinguish financial ROI measurement from traffic, engagement and influenced pipeline.",
    search: "6,574 impressions, zero clicks and average position 7.93. Investigate the exact queries and SERP formats to determine why existing visibility is not producing visits.",
    title: "Best Content Marketing ROI Tools for B2B Teams",
    description: "Compare tools for measuring content performance, influenced pipeline, attributed revenue and content marketing ROI.",
    observed: true,
    assessment: "The earlier article review found ROI measurement platforms alongside content operations and engagement tools. These categories need clearer differentiation, particularly where a tool reports engagement rather than financial return.",
    comparison: ["Separate engagement measurement, pipeline influence and financial ROI tools.", "Add a worked example showing attributed revenue and content production costs, with assumptions disclosed.", "Verify whether each product supports the necessary cost and revenue data."],
    conversion: "Give readers a practical route from estimating content ROI to evaluating software that measures content contribution.",
    links: ["Connect the article to the content ROI calculator and explain the difference between estimated and observed values.", "Link to relevant content attribution and reporting capabilities.", "Show the plan and data requirements for measuring revenue before presenting a CTA."],
    copy: "Move beyond pageviews and engagement. Compare tools that help you estimate content ROI or connect content interactions to actual CRM revenue."
  },
  {
    path: "/blog/best-multi-touch-attribution-tools", name: "Multi-Touch Attribution Tools",
    intent: "Buyers evaluating software that allocates attribution credit across multiple buyer interactions.",
    objective: "Improve the commercial comparison and distinguish product evaluation from educational guides.",
    search: "Impressions increased from 898 to 5,304, while average position declined from 25.51 to 37.58 and clicks remained at zero. This calls for deeper query and content analysis, not a snippet-only fix. AttributeIQ was also absent from the corresponding AI software question.",
    title: "Best Multi-Touch Attribution Tools for B2B Marketing",
    description: "Compare multi-touch attribution tools by supported models, integrations, setup requirements, pricing and reporting.",
    assessment: "The supplied search data shows growing exposure but weaker aggregate positioning. The article's current shortlist and product claims have not been verified in this review.",
    comparison: ["Review SERPs and the existing article against commercial multi-touch attribution software intent.", "Compare supported models, CRM and analytics connections, reporting outputs and limitations using primary sources.", "Link to the multi-touch attribution buying guide and methodology pages while keeping this shortlist focused on vendor evaluation."],
    conversion: "A buyer needs to see how competing attribution models affect reporting for a real B2B journey.",
    links: ["Show a verified or explicitly illustrative example of the same journey under supported models.", "Link to the multi-touch attribution product page and pricing.", "Identify the data and plan necessary to test the workflow before inviting readers to start a trial."],
    copy: "Compare multi-touch attribution platforms by the models they support, the data they need and how they report marketing's contribution to pipeline."
  },
  {
    path: "/blog/best-pipeline-attribution-software", name: "Pipeline Attribution Software",
    intent: "Marketing and revenue operations leaders evaluating tools that connect marketing activity to qualified pipeline.",
    objective: "Turn improving search visibility into qualified visits and relevant product evaluation.",
    search: "Impressions rose from 158 to 4,202 and average position improved from 24.22 to 9.38, but clicks remained at zero. Check commercial query positions, result snippets and competing pages before updating.",
    title: "Best Pipeline Attribution Software for B2B Teams",
    description: "Compare pipeline attribution software by CRM integration, pipeline reporting, attribution models, pricing and setup requirements.",
    observed: true,
    assessment: "The prior content review identified a six-platform comparison covering stack requirements, setup time and pricing. The differences between sourced pipeline, influenced pipeline and allocated credit need clearer treatment.",
    comparison: ["Define sourced pipeline, influenced pipeline and model-allocated credit before comparing vendors.", "Verify setup-time and pricing claims using dated vendor sources.", "Add comparison criteria for opportunity-stage data, CRM connectivity and reporting limitations."],
    conversion: "Show revenue teams how a marketing interaction can be associated with an opportunity without overstating causality.",
    links: ["Provide a verified or clearly labelled illustrative opportunity journey.", "Link to the relevant reporting feature, CRM integration and pricing details.", "State the plan requirement for CRM-connected pipeline reporting before the trial CTA."],
    copy: "See how marketing touchpoints connect to qualified opportunities, and compare the data requirements of each pipeline attribution platform."
  }
];

function buildArticle(a: Article): PriorityReviewPage {
  const evidenceNote = a.observed
    ? "Supplied Google Search Console data and earlier public-content assessment. No article screenshot supplied; verify the current page before publishing changes."
    : "Supplied Google Search Console data and URL intent only. Live content and screenshots have not been verified; recommendations are proposed checks.";
  const base = { evidenceNote, owner: "SEO & Content", barrier: "Commercial search visibility is not consistently generating visits.", phase: 1 as const };
  return {
    name: a.name, path: a.path, intent: a.intent, objective: a.objective,
    findings: [
      { ...base, id: a.path+"-search", title: "Search performance & search intent", priority: "High", observation: a.search,
        changes: ["Review the page's leading Google Search Console queries and their individual positions.", "Compare the current title, description and opening section against the search results for the main commercial queries.", "Test a clearer search title and description if they accurately reflect the updated article."],
        example: "Suggested title: "+a.title+"\n\nMeta description: "+a.description,
        metric: "Organic clicks, CTR and positions for priority commercial queries", test: "Compare query-level performance before and after the update using comparable periods." },
      { ...base, id: a.path+"-comparison", title: "Comparison structure & product evidence", priority: "High", observation: a.assessment,
        changes: a.comparison, metric: "Commercial query visibility and completeness of verified comparison criteria",
        test: "Review the live article against the proposed criteria and check all vendor claims against current documentation." },
      { ...base, id: a.path+"-conversion", title: "Product positioning & conversion opportunities", priority: "Medium", phase: 2, observation: a.conversion,
        changes: a.links, example: a.copy, metric: "Relevant feature-page visits and trial signups where measurable",
        test: "Track contextual feature and pricing clicks alongside trial completion, not just CTA clicks." }
    ]
  };
}

export const PRIORITY_ARTICLE_PATHS = articles.map(a => a.path);
export const PRIORITY_REVIEW_PAGES: PriorityReviewPage[] = [...corePages, ...articles.map(buildArticle)];

export type PriorityPageType = "Homepage" | "Product pages" | "Pricing" | "Commercial articles";

export function priorityPageType(path: string): PriorityPageType {
  if (path === "/") return "Homepage";
  if (path === "/pricing") return "Pricing";
  if (path.startsWith("/blog/")) return "Commercial articles";
  return "Product pages";
}
