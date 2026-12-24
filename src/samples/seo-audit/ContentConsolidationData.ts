export type ConsolidationGroup = {
  id: string;
  name: string;
  title: string;
  target: string;
  priority: "High priority" | "Medium priority";
  rationale: string;
  sources: string[];
  outline: string[];
  supporting: string[];
  steps: string[];
};

export const CONSOLIDATION_GROUPS: ConsolidationGroup[] = [
  {
    id: "dreamdata",
    name: "Dreamdata Alternatives",
    title: "Best Dreamdata Alternatives for B2B Marketing Teams",
    target: "/blog/affordable-dreamdata-alternatives",
    priority: "High priority",
    rationale: "The affordable Dreamdata alternatives article registered 2,086 impressions and one click, compared with 29 impressions and no clicks for the best alternatives article. Both slugs suggest vendor-switching intent. Use the stronger existing URL as the provisional destination if the articles compete for the same queries; check whether affordability warrants a distinctly useful page before merging.",
    sources: ["/blog/affordable-dreamdata-alternatives", "/blog/best-dreamdata-alternatives"],
    outline: ["A concise shortlist with verified starting prices and ideal customer profiles", "Feature, CRM integration and implementation comparisons", "A dedicated section on affordable alternatives and total cost", "A decision framework for teams migrating from Dreamdata"],
    supporting: ["/blog/dreamdata-roi-cost-analysis", "/blog/dreamdata-vs-hockeystack", "/blog/dreamdata-vs-bizible"],
    steps: ["Compare query-level overlap and the actual vendor lists.", "Bring unique comparisons and verified pricing into the chosen destination.", "Redirect the redundant article only if the combined page meets its intent; update internal links and sitemap.", "Monitor clicks, impressions and queries for both original URLs and the destination after publication."]
  },
  {
    id: "hockeystack",
    name: "HockeyStack Pricing & Value",
    title: "HockeyStack Pricing: Plans, Implementation Costs and ROI",
    target: "/blog/hockeystack-pricing-breakdown",
    priority: "High priority",
    rationale: "The pricing breakdown received 830 impressions and two clicks; the cost-and-value article received 447 impressions and one click. These topics are likely to overlap for buyers assessing HockeyStack's total cost. A single guide can cover pricing, setup and the purchase decision if the query and content review confirms that they satisfy the same intent.",
    sources: ["/blog/hockeystack-pricing-breakdown", "/blog/hockeystack-cost-value"],
    outline: ["Verified pricing, availability and plan differences", "Implementation, integration and ongoing costs", "A worked ROI scenario with labelled assumptions", "When HockeyStack may be a good fit and when to consider alternatives"],
    supporting: ["/blog/affordable-hockeystack-alternatives", "/blog/dreamdata-vs-hockeystack"],
    steps: ["Review actual coverage and query overlap for both cost articles.", "Combine unique cost and ROI information without inventing unavailable prices.", "Retain the provisional pricing URL if supported by canonical, backlink and query evidence.", "Redirect only the confirmed duplicate and review search performance after publication."]
  },
  {
    id: "b2b-cost",
    name: "B2B Attribution Software Costs",
    title: "B2B Marketing Attribution Software Pricing: Costs and ROI Explained",
    target: "/blog/b2b-attribution-software-cost",
    priority: "High priority",
    rationale: "The broad cost guide received 376 impressions and one click at average position 8.64. The worth-the-cost article received 125 impressions and no clicks at position 10.32. Both address the financial evaluation of attribution software. Review whether a single guide can answer pricing and value questions without losing distinct search intent.",
    sources: ["/blog/b2b-attribution-software-cost", "/blog/is-b2b-attribution-software-worth-the-cost"],
    outline: ["Typical pricing structures, with sourced examples", "Implementation, data and maintenance costs", "How to evaluate ROI using pipeline and revenue inputs", "Budgeting checklist and links to relevant comparison articles"],
    supporting: ["/blog/multi-touch-attribution-software-pricing", "/blog/most-affordable-b2b-marketing-attribution-software", "/tools/attribution-roi-calculator"],
    steps: ["Check query overlap and distinct buyer questions before deciding to merge.", "Retain unique ROI calculations and limitations from the worth-the-cost article.", "Keep the multi-touch pricing and affordability comparison separate where their intent differs.", "Publish on the verified destination, redirect only redundant content and monitor the combined query set."]
  },
  {
    id: "bizible",
    name: "Bizible Pricing & Purchase Decision",
    title: "Bizible Pricing: Costs, Capabilities and Is It Worth It?",
    target: "/blog/bizible-pricing-breakdown",
    priority: "Medium priority",
    rationale: "The pricing breakdown recorded 570 impressions and no clicks, while the worth-it article recorded 245 impressions and one click. A shared pricing and value guide may give buyers a more complete answer, but a review-led search intent could justify maintaining the articles separately.",
    sources: ["/blog/bizible-pricing-breakdown", "/blog/is-bizible-worth-it"],
    outline: ["Current pricing information and what is not publicly disclosed", "Product capabilities and implementation requirements", "Cost versus value for different B2B teams", "Decision criteria and alternatives for buyers comparing products"],
    supporting: ["/blog/affordable-bizible-alternatives", "/blog/dreamdata-vs-bizible"],
    steps: ["Check whether pricing and review queries materially overlap.", "Verify product naming, current pricing and capabilities using reliable sources.", "Combine genuinely redundant material into the chosen URL; preserve distinct review intent if needed.", "Update links and track the original search queries after implementation."]
  },
  {
    id: "attribution-models",
    name: "Multi-Touch Attribution Explained",
    title: "What Is Multi-Touch Attribution? Models, Examples and Last-Click Comparisons",
    target: "/what-is-multi-touch-attribution",
    priority: "Medium priority",
    rationale: "The definition page received 278 impressions at average position 81.52, and the multi-touch versus last-click article received 762 impressions at position 65.33. Neither generated clicks. Consider consolidating overlapping explanations into a substantially improved educational guide. The comparison should remain independent if it serves a distinct query set.",
    sources: ["/what-is-multi-touch-attribution", "/blog/multi-touch-vs-last-click-attribution"],
    outline: ["A plain-English definition and an example B2B buyer journey", "How first-touch, last-click and multi-touch models allocate credit", "Side-by-side comparison using the same worked example", "Data requirements, limitations and links to software evaluation resources"],
    supporting: ["/blog/best-multi-touch-attribution-tools", "/blog/evaluate-multi-touch-attribution-software"],
    steps: ["Inspect the two articles and compare definition versus comparison queries.", "Expand the educational guide with original worked examples and model limitations.", "Retain a dedicated comparison if it fulfils distinct search intent; otherwise merge and redirect.", "Link the resulting content to commercially relevant product and software comparison pages."]
  },
  {
    id: "buying-guide",
    name: "Multi-Touch Attribution Buying Guide",
    title: "How to Choose Multi-Touch Attribution Software: Evaluation and Buying Guide",
    target: "/complete-guide-to-buying-multi-touch-attribution-software",
    priority: "Medium priority",
    rationale: "The evaluation article registered 534 impressions and no clicks; the upgrade-readiness article recorded 52 impressions and one click. Both address the stages before choosing software. Integrate repeated evaluation and readiness guidance into the existing buying guide where the intent overlaps. The destination is recorded in the previous audit but is not included in these 56 performance records.",
    sources: ["/complete-guide-to-buying-multi-touch-attribution-software", "/blog/evaluate-multi-touch-attribution-software", "/blog/when-to-upgrade-to-multi-touch-attribution"],
    outline: ["Signs a team is ready to move beyond basic attribution", "Data and integration prerequisites", "A vendor evaluation rubric and implementation checklist", "Links to detailed RFP questions, pricing and buy-versus-build decisions"],
    supporting: ["/blog/multi-touch-attribution-software-rfp-questions", "/blog/attribution-software-buy-or-build", "/blog/multi-touch-attribution-software-pricing"],
    steps: ["Compare the existing guide with evaluation and upgrade articles, including current query and backlink data for the destination.", "Move only duplicated material into a coherent buying guide; retain useful standalone subtopics where intent differs.", "Link the RFP, buy-versus-build and pricing resources from the guide rather than merging them automatically.", "Redirect only pages confirmed to be redundant and monitor the topic across all retained URLs."]
  }
];

export const findConsolidation = (url: string) =>
  CONSOLIDATION_GROUPS.find(group => group.sources.includes(new URL(url).pathname));
