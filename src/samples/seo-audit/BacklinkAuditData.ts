export type LinkChange = {
  domain: string; path: string; dr: number; target: string;
  anchor: string; date: string; type: "Follow" | "Nofollow";
  context: string; action: string;
};

// Demonstration only. Reserved .example domains and fictional metrics/dates
// prevent these rows being mistaken for measured AttributeIQ backlinks.
const changes = (
  rows: [string,string,number,string,string,string,"Follow"|"Nofollow",string,string][]
): LinkChange[] => rows.map(([domain,path,dr,target,anchor,date,type,context,action]) => ({
  domain, path, dr, target: "https://attribute-iq.com" + target, anchor, date, type, context, action
}));

export const GAINS = changes([
  ["b2b-growth-review.example","/guides/attribution-tools",76,"/blog/best-b2b-marketing-attribution-software","B2B attribution software","2026-12-12","Follow","Editorial comparison","Check referral engagement and offer updated product screenshots for future revisions."],
  ["revenue-ops-journal.example","/resources/pipeline-attribution",71,"/blog/best-pipeline-attribution-software","pipeline attribution platforms","2026-12-08","Follow","RevOps resource","Share a CRM-to-pipeline reporting example with the editor."],
  ["marketing-tech-directory.example","/software/attributeiq",67,"/","AttributeIQ","2026-12-03","Nofollow","Software directory","Verify product description, categories and demo link."],
  ["agency-analytics.example","/insights/seo-roi",64,"/blog/ga4-multi-touch-attribution","GA4 attribution guide","2026-11-26","Follow","Practitioner article","Offer a downloadable revenue reporting template."],
  ["saas-metrics-weekly.example","/newsletter/board-reporting",60,"/features/board-ready-reporting","board-ready reporting","2026-11-21","Follow","Newsletter resource","Offer a practical board reporting walkthrough."],
  ["crm-stack-guide.example","/tools/revenue-attribution",57,"/blog/top-revenue-attribution-platforms","revenue attribution tools","2026-11-14","Follow","Software roundup","Keep the listed integrations and feature claims accurate."],
  ["demandgen-lab.example","/guides/buyer-intent",54,"/features/buyer-intent-software","buyer intent software","2026-11-02","Follow","Buying guide","Provide a real buyer-intent workflow and limitations."],
  ["content-measurement.example","/articles/content-roi",52,"/features/content-attribution-software","content attribution","2026-10-24","Follow","Editorial mention","Offer an anonymised case study if permission is available."],
  ["saas-budget-guide.example","/software/hockeystack",48,"/blog/hockeystack-pricing-breakdown","HockeyStack pricing breakdown","2026-10-12","Follow","Pricing reference","Maintain dated, source-backed pricing information."],
  ["growth-stack-notes.example","/tools/cometly",43,"/blog/top-cometly-alternatives","Cometly alternatives","2026-09-29","Nofollow","Tool shortlist","Check the link and update the product evidence pack."],
]);

export const LOSSES = changes([
  ["marketing-leadership-review.example","/reports/attribution-stack",79,"/blog/best-b2b-marketing-attribution-software","marketing attribution tools","2026-12-15","Follow","Link removed during refresh","Check the refreshed article and offer an updated comparison with supporting evidence."],
  ["pipeline-community.example","/resources/revenue-tools",73,"/blog/best-pipeline-attribution-software","pipeline attribution","2026-12-09","Follow","Referring page unavailable","Confirm the status code; look for a replacement resource before contacting the editor."],
  ["analytics-practice.example","/guides/ga4-models",68,"/blog/ga4-multi-touch-attribution","GA4 multi-touch attribution","2026-12-02","Follow","Link replaced","Assess the replacement resource; provide a working example that adds missing detail."],
  ["saas-comparison-library.example","/dreamdata-alternatives",65,"/blog/affordable-dreamdata-alternatives","Dreamdata alternatives","2026-11-23","Follow","Link removed","Send a concise update if the revised page now offers stronger comparison evidence."],
  ["revops-toolkit.example","/templates/board-metrics",62,"/features/board-ready-reporting","board reporting software","2026-11-17","Follow","Referring page redirected","Inspect the final destination and ask for inclusion only if still relevant."],
  ["content-roi-review.example","/guides/measurement",58,"/features/content-attribution-software","content ROI software","2026-11-04","Follow","Link missing in latest crawl","Recheck the page and rendered HTML before outreach."],
  ["buyer-intent-digest.example","/recommendations/intent-data",54,"/features/buyer-intent-software","buyer intent platform","2026-10-28","Nofollow","Article archived","Find an active resource and assess whether the relationship is worth pursuing."],
  ["b2b-tool-picks.example","/alternatives/ruler",51,"/blog/top-ruler-analytics-alternatives","Ruler Analytics alternatives","2026-10-18","Follow","Link replaced","Verify current product details and provide neutral evaluation criteria."],
  ["marketing-stack-news.example","/tools/bizible",46,"/blog/affordable-bizible-alternatives","Bizible alternatives","2026-10-06","Follow","Broken referring URL","Find the relocated article and request a correction where appropriate."],
  ["growth-reporting-notes.example","/resources/reporting",42,"/","AttributeIQ","2026-09-24","Nofollow","Page removed","Low priority unless referral traffic or a useful relationship can be established."],
]);

export type Gap = {
  name: string; url: string; category: string; evidence: string;
  priority: "High" | "Medium"; asset: string; approach: string;
  owner: string; prerequisite: string;
};
export const GAPS: Gap[] = [
  {name:"HubSpot",url:"https://ecosystem.hubspot.com/marketplace/apps/apps-for-marketing-attribution",category:"Technology partner",evidence:"Public marketplace category for attribution tools.",priority:"High",asset:"HubSpot integration listing + CRM attribution guide",approach:"Confirm the integration meets marketplace requirements, then prepare a listing with verified setup instructions, screenshots and a customer workflow.",owner:"Product & partnerships",prerequisite:"Working integration, eligibility and review."},
  {name:"G2",url:"https://www.g2.com/categories/attribution/f/offline-attribution",category:"Software directory",evidence:"Attribution category includes Dreamdata and Adobe Marketo Measure.",priority:"High",asset:"AttributeIQ product profile",approach:"Review current category coverage, complete a factual profile and invite real customers to leave honest reviews under the platform rules.",owner:"Product marketing",prerequisite:"Confirm existing listing and category eligibility."},
  {name:"RevOps Co-op",url:"https://www.revopscoop.com/webinar-series/attribution-matters",category:"Community & events",evidence:"Attribution webinar featuring CaliberMind.",priority:"High",asset:"Live CRM-to-pipeline attribution workshop",approach:"Pitch an educational session showing how a RevOps team reconciles campaign, opportunity and revenue records. Offer a reusable measurement checklist for attendees.",owner:"Founder & RevOps",prerequisite:"Practical demo and credible examples."},
  {name:"MarTech",url:"https://martech.org/stop-looking-for-the-perfect-attribution-model/",category:"Editorial",evidence:"Published B2B attribution analysis.",priority:"High",asset:"Original attribution benchmark report",approach:"Collect anonymised campaign and pipeline data with consent. Pitch a non-promotional article on where common attribution models disagree, with a transparent methodology.",owner:"Research & digital PR",prerequisite:"Credible dataset, consent and editorial approval."},
  {name:"Search Engine Land",url:"https://searchengineland.com/guide/seo-reporting",category:"Editorial",evidence:"SEO reporting guide discusses revenue measurement.",priority:"High",asset:"SEO-to-revenue measurement case study",approach:"Prepare a practitioner-led example of connecting non-branded traffic to qualified opportunities, including limitations and a replicable reporting process.",owner:"SEO & digital PR",prerequisite:"Customer approval and data validation."},
  {name:"TrustRadius",url:"https://www.trustradius.com/categories/marketing-attribution",category:"Software directory",evidence:"Marketing attribution category includes Dreamdata.",priority:"High",asset:"Verified product profile",approach:"Check whether the product is already listed, complete relevant comparison attributes and request authentic customer feedback.",owner:"Product marketing",prerequisite:"Listing eligibility and customer participation."},
  {name:"Exit Five",url:"https://exitfive.com/podcast/",category:"Community & events",evidence:"Podcast for B2B marketing practitioners.",priority:"High",asset:"Founder discussion on pipeline measurement",approach:"Pitch a practical teardown of reporting trade-offs with a marketing leader. Share a template and real lessons rather than a sales presentation.",owner:"Founder & PR",prerequisite:"Host acceptance and credible practitioner story."},
  {name:"Capterra UK",url:"https://www.capterra.co.uk/directory/31081/marketing-attribution/software",category:"Software directory",evidence:"Dedicated marketing attribution software directory.",priority:"High",asset:"Marketing attribution category profile",approach:"Check whether a listing is already managed through a shared directory network. Submit verified pricing, features and buyer-fit details.",owner:"Product marketing",prerequisite:"Check listing duplication and platform requirements."},
  {name:"Zapier",url:"https://zapier.com/automations/marketing/marketing-analytics/marketing-attribution",category:"Technology partner",evidence:"Attribution automation hub references Cometly.",priority:"High",asset:"Attribution workflow templates",approach:"Assess whether a supported AttributeIQ connector exists. If eligible, build tested workflows for CRM events and campaign tracking before pursuing directory coverage.",owner:"Engineering & partnerships",prerequisite:"Supported connector and platform approval."},
  {name:"MarketingProfs",url:"https://www.marketingprofs.com/write-for-us/",category:"Editorial",evidence:"Publishes contributor guidelines for practical marketing articles.",priority:"High",asset:"B2B attribution implementation playbook",approach:"Submit a complete, non-promotional how-to article on reconciling CRM and analytics reports; include useful examples and follow editorial rules on links.",owner:"Content & PR",prerequisite:"Original article and editorial acceptance."},
];
