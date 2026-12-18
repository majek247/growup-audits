export type CoverageSource = { name: string; url: string; type: string; title: string; observation: string };
type Coverage = { sources: CoverageSource[]; angle: string; checks: string[] };
const s = (name: string, url: string, type: string, title: string, observation: string): CoverageSource =>
  ({ name, url, type, title, observation });

/* Public web-search research, 18 Dec 2026. These are discovered pages, not
   measured Google rankings; no snippets, positions or competitor metrics are
   represented as verified. Keys match the exact shared GSC priority queries. */
export const COVERAGE: Record<string, Coverage> = {
  "cometly alternatives": {
    sources: [
      s("G2","https://www.g2.com/products/cometly/competitors/alternatives","Review hub","Cometly alternative directory","A product discovery and comparison listing."),
      s("Admira","https://www.getadmira.com/blog/cometly-alternatives","Vendor article","Comparison of Cometly alternatives","A vendor-authored alternative guide; assess its selection criteria."),
      s("Upstack Data","https://www.upstackdata.com/blog/cometly-alternatives","Vendor article","Cometly comparison guide","Another vendor-led comparison format to review.")
    ],
    angle:"Win B2B buyers with a comparison built around CRM-linked pipeline, not a generic list of tracking tools.",
    checks:["Compare how the pages organise alternatives by use case and price.","Check if the AttributeIQ page answers the distinction between ecommerce tracking and B2B attribution early.","Test a clearer title and snippet after confirming the actual ranking page."]
  },
  "ruler analytics alternatives": {
    sources:[
      s("G2","https://www.g2.com/products/ruler-analytics/competitors/alternatives","Review hub","Ruler Analytics alternatives","Review-led software shortlist."),
      s("Admira","https://www.getadmira.com/blog/ruler-analytics-alternatives","Vendor article","Ruler alternatives comparison","A competing solutions comparison."),
      s("About MarTech","https://aboutmartech.com/blog/ruler-analytics-alternatives/","Publisher","Closed-loop attribution alternatives","Editorial coverage focused on alternatives and attribution.")
    ],
    angle:"Make the choice between lead-source tracking and B2B pipeline attribution explicit.",
    checks:["Compare how alternative guides group tools by buyer needs.","Evaluate whether call tracking, form tracking and CRM reporting are fairly distinguished.","Make product limitations and the best-fit buyer clear."]
  },
  "buyer intent software": {
    sources:[
      s("HubSpot","https://www.hubspot.com/products/crm/intent?content_language=English","Product page","Buyer intent product","Feature-level positioning for identifying buying signals."),
      s("Software Advice","https://www.softwareadvice.com/buyer-intent/","Review hub","Buyer intent software directory","Category research and software evaluation."),
      s("Dun & Bradstreet","https://www.dnb.co.uk/products/buyer-intent-data.html","Product page","Buyer intent data offering","A data-provider approach to detecting commercial interest.")
    ],
    angle:"Demonstrate the exact signals AttributeIQ can surface and how marketing can use them alongside pipeline data.",
    checks:["Distinguish first-party engagement from third-party intent data.","Use real product screens and documented signal sources.","Do not imply data enrichment or alerts that have not been verified."]
  },
  "dreamdata alternatives": {
    sources:[
      s("G2","https://www.g2.com/products/dreamdata/competitors/alternatives","Review hub","Dreamdata alternative directory","Review-led evaluation of comparable products."),
      s("Ruler Analytics","https://www.ruleranalytics.com/blog/click-attribution/dreamdata-alternatives/","Vendor article","Dreamdata alternatives guide","A direct competitor’s comparison article."),
      s("Porter Metrics","https://portermetrics.com/en/compare/dreamdata-alternatives/","Vendor article","Dreamdata options and pricing","A pricing-oriented alternatives page.")
    ],
    angle:"Show when a leaner attribution setup is sufficient and when buyers genuinely need a more complex stack.",
    checks:["Compare the dimensions used in software lists.","Verify setup requirements, product scope and pricing evidence.","Add a clear buyer-fit decision framework."]
  },
  "hockeystack alternatives": {
    sources:[
      s("G2","https://www.g2.com/products/hockeystack/competitors/alternatives","Review hub","HockeyStack alternative directory","Product comparisons grounded in review coverage."),
      s("Capterra","https://www.capterra.com/p/227589/HockeyStack/alternatives/","Review hub","HockeyStack software alternatives","Category and competitor discovery."),
      s("Tomba","https://tomba.io/blog/hockeystack-alternatives","Vendor article","HockeyStack alternatives guide","A vendor-authored list competing for evaluation intent.")
    ],
    angle:"Show the trade-off between a broad GTM platform and a focused attribution product for B2B marketing teams.",
    checks:["Use a single target page for close singular and plural variants.","Compare feature fit and verified onboarding requirements.","Update comparison claims with dated evidence."]
  },
  "marketing attribution platform": {
    sources:[
      s("Attribution","https://www.attributionapp.com/solution-b2b","Product page","B2B attribution software","Dedicated commercial page for B2B measurement."),
      s("Factors","https://allfactors.com/marketing-attribution-tool/","Product page","Marketing attribution tool","Product-led ROI positioning."),
      s("adtribute","https://www.adtribute.io/","Product page","Marketing attribution and analytics platform","A competing product-level positioning page.")
    ],
    angle:"Make the core product page the clearest answer to how a B2B team connects marketing activity to pipeline.",
    checks:["Compare product promises and the proof accompanying them.","Show the workflow from data connection to pipeline reporting.","Add only integrations and attribution models supported by documentation."]
  },
  "hockeystack pricing": {
    sources:[
      s("HockeyStack","https://www.hockeystack.com/pricing","Vendor pricing","Official pricing information","Primary source to confirm current pricing arrangements."),
      s("G2","https://www.g2.com/products/hockeystack/pricing","Review hub","HockeyStack pricing overview","Third-party pricing context to cross-check against vendor information."),
      s("HockeyStack","https://www.hockeystack.com/smb","Vendor product","Small-business edition","Vendor coverage of a smaller-team product offer.")
    ],
    angle:"Answer the cost question without assuming a single price applies to every buyer.",
    checks:["Date-stamp official pricing evidence and distinguish packages.","Explain what is included and what requires a quote, if applicable.","Compare like-for-like use cases with AttributeIQ."]
  },
  "bizible pricing": {
    sources:[
      s("Adobe","https://business.adobe.com/content/dam/dx/us/en/resources/reports/the-total-economic-impact-of-bizible/the-total-economic-impact-of-bizible.pdf#page=6","Research report","Bizible economic impact study","Historical cost context; not a current universal price list."),
      s("G2","https://www.g2.com/products/adobe-marketo-measure-formerly-bizible/pricing","Review hub","Marketo Measure pricing overview","Third-party pricing evidence to verify."),
      s("Salesforce AppExchange","https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3000000B3KLuEAN&scrollTo=pricing-details&tab=e","Marketplace","Adobe Marketo Measure listing","Additional marketplace context on the product and pricing.")
    ],
    angle:"Clarify the relationship between Bizible and Marketo Measure and distinguish historical costs from current quotes.",
    checks:["Review the dates and assumptions in cost studies.","Use transparent ranges only when evidence supports them.","Include questions buyers can take into a vendor pricing conversation."]
  },
  "content marketing roi attribution software": {
    sources:[
      s("Parse.ly","https://www.parse.ly/content-conversions/","Product page","Content marketing ROI","A content-focused conversion and ROI product proposition."),
      s("InfiniGrow","https://infinigrow.com/product/attribution/","Product page","Marketing impact attribution","Product coverage of attributing marketing impact."),
      s("Adobe","https://business.adobe.com/products/marketo/marketing-automation","Product page","Marketo Measure","B2B measurement coverage including content impact.")
    ],
    angle:"Use a concrete content-to-qualified-pipeline reporting example, not vague engagement claims.",
    checks:["Differentiate content analytics from pipeline and revenue attribution.","Show a real content-level reporting workflow.","Validate model assumptions and explain what attributed credit measures."]
  },
  "b2b marketing attribution software": {
    sources:[
      s("Attribution","https://www.attributionapp.com/solution-b2b","Product page","B2B marketing attribution","A commercial product page aimed at B2B buyers."),
      s("Adobe","https://business.adobe.com/uk/products/marketo/marketo-measure.html","Product page","Marketo Measure","Enterprise B2B attribution product coverage."),
      s("Everclif","https://everclif.com/insights/marketing-attribution-software/","Publisher","B2B attribution software comparison","An editorial evaluation format to compare with the proposed buyer guide.")
    ],
    angle:"Build a shortlist for B2B buyers with a clear, evidence-backed comparison method.",
    checks:["Review the mix of product and comparison-page formats.","Define the selection criteria before comparing vendors.","Keep the guide distinct from the core feature page and cross-link them."]
  },
  "dreamdata vs hockeystack for b2b attribution": {
    sources:[
      s("HockeyStack","https://www.hockeystack.com/blog-posts/hockeystack-vs-dreamdata-marketing-attribution-comparison-guide","Vendor comparison","HockeyStack and Dreamdata comparison","Direct vendor-authored comparison of the two platforms."),
      s("HockeyStack","https://www.hockeystack.com/blog-posts/dreamdata-vs-hockeystack-two-approaches-to-b2b-web-tracking","Vendor comparison","B2B web tracking comparison","A narrower comparison focusing on tracking."),
      s("Dreamdata","https://dreamdata.io/b2b-attribution","Product page","Dreamdata B2B attribution","Primary product documentation to balance competitor-authored claims.")
    ],
    angle:"Give buyers a balanced side-by-side decision rather than repeating a single vendor’s narrative.",
    checks:["Use both vendors’ current public product information.","Compare data inputs, attribution models and buyer fit.","Label commercial claims and uncertainties transparently."]
  },
  "revenue attribution software": {
    sources:[
      s("Usermaven","https://usermaven.com/blog/revenue-attribution-tools","Vendor article","Revenue attribution tools guide","A comparison format for evaluating revenue measurement software."),
      s("Attribution","https://www.attributionapp.com/solution-b2b","Product page","B2B attribution platform","Commercial coverage of the pipeline-to-revenue measurement use case."),
      s("DATALYR","https://www.datalyr.com/platform/revenue-attribution","Product page","Revenue attribution feature","A focused revenue attribution proposition.")
    ],
    angle:"Compare revenue reporting capabilities through the lens of B2B deals and long buying journeys.",
    checks:["Separate B2B deal attribution from ecommerce order attribution.","Document CRM connectivity and supported revenue models.","Add a practical buyer decision framework."]
  },
  "multi channel attribution vendors": {
    sources:[
      s("Windsor.ai","https://windsor.ai/best-marketing-attribution-software-vendors","Vendor article","Attribution vendor comparison","A vendor comparison covering different measurement approaches."),
      s("Dreamdata","https://dreamdata.io/channel-attribution","Product page","Channel attribution","Feature-level coverage of channel performance and revenue."),
      s("Zigpoll","https://www.zigpoll.com/content/best-multitouch-attribution-vendors","Vendor article","Multi-touch attribution vendors","Another software-evaluation format to review.")
    ],
    angle:"Compare which channels and data sources each vendor actually handles in a B2B setup.",
    checks:["Separate channel coverage from attribution model coverage.","Verify integrations and offline data handling.","Explain which gaps require manual data work."]
  },
  "board ready reporting": {
    sources:[
      s("Octoboard","https://www.octoboard.com/marketing-reporting-tool","Product page","Marketing reporting tool","An automated reporting proposition with marketing data integrations."),
      s("Swydo","https://www.swydo.com/features/reporting/","Product page","Automated online reporting","Product coverage of automated reporting workflows."),
      s("HockeyStack","https://www.hockeystack.com/resources/templates/dave-gerhardts-cmo-dashboard","Template","CMO dashboard template","A concrete executive-facing dashboard example.")
    ],
    angle:"Show a pipeline and revenue-focused board report rather than a generic collection of marketing charts.",
    checks:["Compare the promised reporting audience and deliverable.","Use a real dashboard or an explicitly labelled example.","Explain the source and definition of each commercial metric."]
  },
  "bizible alternatives": {
    sources:[
      s("G2","https://www.g2.com/products/adobe-marketo-measure-formerly-bizible/competitors/alternatives","Review hub","Marketo Measure alternatives","A review-led listing for the legacy Bizible product."),
      s("About MarTech","https://aboutmartech.com/blog/best-bizible-alternatives/","Publisher","Bizible alternatives for B2B teams","A B2B-focused software comparison."),
      s("Spectacle","https://www.spectaclehq.com/blog/bizizble-alternative-modern-options-b2b-marketing-attribution-analytics","Vendor article","Modern Bizible alternatives","A competing attribution-alternatives guide.")
    ],
    angle:"Help buyers assess replacements based on their CRM, migration path and reporting requirements.",
    checks:["Confirm current product naming and platform coverage.","Address migration and implementation questions.","Avoid presenting unverified feature or pricing differences as facts."]
  },
  "what is the best calibermind alternative for b2b marketing attribution?": {
    sources:[
      s("G2","https://www.g2.com/products/calibermind/competitors/alternatives","Review hub","CaliberMind alternative directory","Review-led discovery of comparable products."),
      s("GTM Tech Index","https://gtmtechindex.com/vendors/calibermind","Publisher","CaliberMind capabilities and pricing","A vendor profile to cross-check for product context."),
      s("GTM Folio","https://gtmfolio.com/software/calibermind","Publisher","CaliberMind overview and alternatives","An evaluation profile covering the vendor and competing choices.")
    ],
    angle:"Answer the practical question of which alternative suits a B2B team, rather than claiming one winner for everyone.",
    checks:["Establish the original buyer’s requirements.","Compare verified data and reporting capabilities.","Keep the long-form question and shorter alternative variants on one target page."]
  },
  "pipeline attribution software": {
    sources:[
      s("Attribution","https://www.attributionapp.com/multi-touch-attribution-software/","Product page","Multi-touch attribution software","A product proposition built around attribution models."),
      s("Rampmetrics","https://rampmetrics.com/solutions/marketing-attribution","Product page","Marketing attribution software","Commercial coverage of marketing attribution."),
      s("PureSEM","https://puresem.com/software/pipeline-attribution","Product page","Marketing attribution for B2B pipeline","Focused pipeline-oriented product positioning.")
    ],
    angle:"Make sourced versus influenced pipeline understandable and show how buyers can inspect the underlying deal evidence.",
    checks:["Compare pipeline-specific versus general attribution positioning.","Explain the definition of sourced and influenced pipeline.","Add a verified example of how a report is generated."]
  },
  "dreamdata pricing": {
    sources:[
      s("Dreamdata","https://dreamdata.io/pricing","Vendor pricing","Official Dreamdata pricing","Primary vendor source for current pricing and package information."),
      s("G2","https://www.g2.com/products/dreamdata/pricing","Review hub","Dreamdata pricing overview","Third-party pricing context requiring independent confirmation.")
    ],
    angle:"Give buyers a dated, clear total-cost comparison with explicit assumptions and uncertainty.",
    checks:["Check official package and pricing changes before publishing.","Distinguish advertised prices from quote-only costs.","Show how different implementation requirements affect the comparison."]
  },
  "lead attribution software for marketing": {
    sources:[
      s("Dreamdata","https://dreamdata.io/lead-attribution","Product page","Lead attribution platform","Dedicated product coverage for lead attribution."),
      s("LeadSources.io","https://leadsources.io/lead-attribution-software","Product page","Lead attribution software","A directly relevant category landing page."),
      s("Nutshell","https://www.nutshell.com/marketing/lead-attribution","Product page","CRM lead attribution","CRM-native lead-source positioning.")
    ],
    angle:"Compare lead-source capabilities with the ability to connect leads to opportunities and revenue.",
    checks:["Distinguish lead capture, source tracking and multi-touch attribution.","Compare CRM compatibility and data requirements.","Use an actual lead-to-deal reporting example."]
  },
  "ga4 multi touch attribution": {
    sources:[
      s("Google Analytics Help","https://support.google.com/analytics/answer/10597962?hl=en-AU","Official documentation","Select attribution settings","Primary reference for GA4 attribution configuration."),
      s("Search Engine Journal","https://www.searchenginejournal.com/practical-guide-multi-touch-attribution/471022/","Publisher","Practical multi-touch attribution guide","Educational coverage of multi-touch attribution using analytics."),
      s("Piped Out","https://www.pipedout.com/resources/ga4-bringing-back-ua-multitouch-attribution","Technical guide","GA4 and BigQuery attribution","Technical implementation-oriented coverage.")
    ],
    angle:"Explain what GA4 attribution can measure and where CRM-linked deal or pipeline reporting adds a different view.",
    checks:["Verify GA4 settings and model availability against official documentation.","Distinguish key-event attribution from CRM opportunity attribution.","Provide a reproducible reporting workflow rather than unsupported accuracy claims."]
  }
};
