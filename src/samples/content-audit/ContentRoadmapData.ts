type Initiative = {
  title: string;
  source: string;
  section: "content-audit";
  owner: string;
  timing: string;
  reason: string;
  tasks: string[];
  measure: string;
  done: string;
};
type Phase = { days: string; title: string; focus: string; goal: string; initiatives: Initiative[] };

export const phases: Phase[] = [
  {
    days: "Days 1–30", title: "Optimise priority commercial pages",
    focus: "Homepage, pricing and product feature pages.",
    goal: "Make it easier for buyers to understand the product, evaluate the right plan and start a trial.",
    initiatives: [
      {
        title: "Record page-level performance and conversion data", source: "Content Performance", section: "content-audit", owner: "SEO + Analytics", timing: "Week 1",
        reason: "The audit compares the last six months with the previous six months. Record the current figures for priority pages before changes are made so improvements can be evaluated against a consistent baseline.",
        tasks: ["Export clicks, impressions, CTR and average position for the 15 priority pages and their main commercial queries.", "Record organic landing-page visits, trial starts and completed signups where tracking is available.", "Keep a dated record of page changes and agree a monthly reporting format."],
        measure: "Page-level organic clicks, CTR, trial starts and completed signups where measurable.",
        done: "A documented baseline, verified conversion events and a monthly reporting template."
      },
      {
        title: "Update the homepage and pricing page", source: "Priority Optimisations", section: "content-audit", owner: "Product Marketing + Design", timing: "Weeks 1–3",
        reason: "The homepage and pricing page are key evaluation points. Buyers should be able to establish whether their GA4 and HubSpot setup is supported, which plan they require and what happens when they start a trial.",
        tasks: ["Clarify supported integrations and the first useful reporting outcome on the homepage.", "Add a plan-selection guide explaining page attribution versus CRM-connected revenue reporting.", "Verify subscription, trial and historical data details and test the signup path on desktop and mobile."],
        measure: "Homepage and pricing-page trial starts, completed signups and conversion rates.",
        done: "Both pages revised and published with verified product and pricing information."
      },
      {
        title: "Improve the four core product pages", source: "Priority Optimisations", section: "content-audit", owner: "Product Marketing + Content", timing: "Weeks 2–4",
        reason: "The four product pages reviewed cover multi-touch attribution, buyer intent tracking, Journey Explorer and board reporting. Each has specific recommendations for explaining the product and supporting trial signups.",
        tasks: ["Work through the detailed reviews for all four product pages, beginning with the high-priority changes.", "Add verified reporting examples, screenshots and explanations of supported attribution models and visitor identification.", "Clarify GA4 and HubSpot setup, required permissions, subscription requirements and links to implementation documentation."],
        measure: "Product-page organic clicks, visits to pricing and trial conversion where measured.",
        done: "Four product pages updated with approved messaging, verified product examples and a clear trial journey."
      },
    ],
  },
  {
    days: "Days 31–60", title: "Improve and consolidate existing content",
    focus: "Software comparisons, commercial articles and buying guides.",
    goal: "Capture existing search demand and make software evaluation content more useful.",
    initiatives: [
      {
        title: "Optimise software comparisons and alternatives articles", source: "Content Performance", section: "content-audit", owner: "SEO + Content", timing: "Weeks 5–7",
        reason: "AttributeIQ already has articles covering B2B marketing attribution software, content attribution tools, digital marketing attribution tools and competitor alternatives. Updating these pages is a more sensible starting point than commissioning overlapping comparisons.",
        tasks: ["Use query-to-page data to prioritise Cometly alternatives, Ruler Analytics alternatives and pipeline attribution software.", "Update evaluation criteria and verify vendor pricing, integrations and supported features in the priority comparisons.", "Clarify AttributeIQ's plan requirements and add relevant product examples and links to supporting feature pages."],
        measure: "Organic clicks, CTR and average position for priority comparison queries; trial signups from article landing pages where attributable.",
        done: "Priority articles updated, internally linked and added to monthly performance reporting."
      },
      {
        title: "Develop the multi-touch attribution buying guide", source: "Content Clusters & Consolidation", section: "content-audit", owner: "Content + Product Marketing", timing: "Weeks 5–7",
        reason: "The existing buying guide can help software buyers work through vendor selection, implementation, costs and the business case. Nine related articles provide supporting material that can make the guide more useful.",
        tasks: ["Expand the buying guide around evaluation criteria, data requirements, pricing models and expected implementation costs.", "Retain and interlink the RFP questions, data requirements and buy-versus-build articles where they serve distinct needs.", "Review the software pricing article and strengthen the explanation of total costs using verified information."],
        measure: "Organic clicks and query coverage for the buying guide and supporting articles; internal clicks to commercial pages where available.",
        done: "Buying guide updated and distinct supporting resources connected through contextual links."
      },
      {
        title: "Resolve overlapping content and update internal links", source: "Content Clusters & Consolidation", section: "content-audit", owner: "SEO + Content + Development", timing: "Weeks 6–8",
        reason: "The audit flags potential overlap across business case, upgrade, security approval and cost articles. These are review candidates, not confirmed duplication. Consolidation should be based on search intent and the value of each URL.",
        tasks: ["Compare query overlap, unique information, backlinks, organic traffic and conversions for the flagged pages.", "Merge useful content only when there is confirmed overlap and document the preferred URL for any approved redirect.", "Update affected internal links and sitemap entries and test redirect destinations and indexability."],
        measure: "Approved overlap decisions implemented, redirect checks and retained search visibility.",
        done: "A documented consolidation plan with approved changes implemented and all affected URLs checked."
      },
    ],
  },
  {
    days: "Days 61–90", title: "Review performance and remaining opportunities",
    focus: "Content results, outstanding URL decisions and next-quarter priorities.",
    goal: "Use evidence from the updated portfolio to decide where further investment makes sense.",
    initiatives: [
      {
        title: "Work through remaining commercial content recommendations", source: "Content Performance", section: "content-audit", owner: "SEO + Content", timing: "Weeks 9–10",
        reason: "The commercial inventory contains 129 URL records. Once the first group of priority pages has been improved, review the remaining recommendations in order of relevance to buyers and demonstrated search opportunity.",
        tasks: ["Filter the inventory by recommended action and commercial relevance; review remaining update candidates.", "Prioritise content marketing ROI and buyer intent articles using query intent, current search performance and product fit.", "Confirm whether an existing page can address any identified topic gap before proposing new content."],
        measure: "Approved updates published, remaining priority URL decisions and performance for targeted queries.",
        done: "Remaining high-value content decisions reviewed and an agreed list of updates completed or scheduled."
      },
      {
        title: "Review updated and consolidated pages", source: "Priority Optimisations", section: "content-audit", owner: "SEO + Analytics", timing: "Weeks 10–12",
        reason: "The effect of content changes should be assessed at page and query level, rather than relying on overall site traffic. Account for publication dates and the time search engines need to recrawl changes.",
        tasks: ["Compare updated pages against their recorded baseline using comparable periods and relevant queries.", "Check indexation, internal links and redirect outcomes for affected pages.", "Investigate any deterioration in clicks or CTR and identify pages that need more time or further improvements."],
        measure: "Organic clicks, impressions, CTR, average position and index status for affected URLs.",
        done: "A follow-up performance report documenting early results, outstanding issues and additional optimisation priorities."
      },
      {
        title: "Assess commercial performance and agree next-quarter priorities", source: "Content Performance", section: "content-audit", owner: "Marketing Lead + SEO + Analytics", timing: "Week 13",
        reason: "By the end of the 90 days, assess whether changes are bringing more relevant visitors to commercial pages and whether those visits are leading to product evaluations and signups, where attribution allows.",
        tasks: ["Review organic landing-page traffic, product-page journeys, trial signups and qualified leads where identifiable.", "Compare delivery against the agreed page-level and consolidation recommendations.", "Agree which existing pages, new topics or conversion improvements warrant further investment."],
        measure: "Qualified organic visits, trial signups, qualified leads where attributable and completed initiatives.",
        done: "A completed 90-day review and an agreed content plan with owners for the following quarter."
      },
    ],
  },
];
