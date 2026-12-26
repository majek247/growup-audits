import { ARTICLE_ASSESSMENTS } from "./CommercialArticleAssessmentDetails";
import type { PriorityReviewPage, PriorityReviewFinding } from "./PriorityReviewData";

type Theme = {
  observation: string;
  changes: string[];
  example?: string;
  priority?: "High" | "Medium";
};
type Article = {
  path: string; name: string; intent: string; objective: string;
  themes: [Theme, Theme, Theme, Theme, Theme, Theme];
};

const themes = [
  { id:"search", title:"Search visibility & intent", owner:"SEO", metric:"Commercial query clicks, CTR and positions", test:"Compare matched query groups over comparable periods.", phase:1 },
  { id:"icp", title:"ICP relevance", owner:"Product Marketing", metric:"Qualified organic visits and trial signups", test:"Review fit against actual customer and sales-call evidence.", phase:1 },
  { id:"positioning", title:"Positioning & messaging", owner:"Content + Product Marketing", metric:"Product-page engagement and qualified trial signups", test:"Confirm every comparison claim against current product capabilities.", phase:1 },
  { id:"conversion", title:"Conversion elements", owner:"CRO + Content", metric:"Article-to-product clicks and trial completions", test:"Track CTA clicks and completed signups; test placement and wording.", phase:2 },
  { id:"internal", title:"Internal linking", owner:"SEO + Content", metric:"Contextual link clicks and relevant product-page visits", test:"Verify destinations and track clicks on in-article links.", phase:2 },
  { id:"external", title:"External links & credibility", owner:"Content", metric:"Verified comparison claims and source coverage", test:"Check source dates and primary documentation before publication.", phase:2 }
] as const;

const articles: Article[] = [
  {
    path:"/blog/top-cometly-alternatives", name:"Cometly Alternatives",
    intent:"B2B SaaS marketers considering a move away from Cometly.",
    objective:"Turn existing comparison visibility into visits from buyers suited to AttributeIQ.",
    themes:[
      {observation:"15,258 impressions and two clicks at position 6.49. The current title is relevant, but the query-to-click gap warrants a snippet and intent review.",changes:["Check the highest-impression queries and competing snippets; test a title that foregrounds pricing, features and buyer fit."],example:"5 Cometly Alternatives for B2B Teams: Pricing & Features"},
      {observation:"The table covers paid media, account-level analytics and content-to-revenue use cases. These buyers do not all need the same replacement.",changes:["Add a short decision guide for HubSpot/GA4 content-led teams versus paid-media-first teams."]},
      {observation:"AttributeIQ's entry differentiates content attribution, but the table can still leave readers unclear about native ad-platform coverage.",changes:["Specify supported data sources and who should choose a paid-media specialist instead."]},
      {observation:"The product section includes a rich reporting example. Buyers switching tools need a specific reason to test their own setup.",changes:["Pair the example with a trial CTA explaining what a GA4 and HubSpot connection can show."],example:"See which content influences your pipeline — try AttributeIQ with your own data."},
      {observation:"The switching comparison introduces multiple workflows. Readers need a direct route from the shortlist to the relevant product and pricing detail.",changes:["Add or reposition contextual links to multi-touch attribution, Journey Explorer and pricing beside the AttributeIQ comparison."],priority:"Medium"},
      {observation:"The table makes vendor pricing and feature claims, including a £149 AttributeIQ entry. The comparison needs dated supporting sources for these claims.",changes:["Link pricing and integration claims to official vendor pages; date the comparison and review all prices together."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/top-buyer-intent-tracking-tools", name:"Buyer Intent Tracking Tools",
    intent:"Marketing and sales leaders comparing website intent tracking and broader intent data.",
    objective:"Attract first-party intent buyers with the appropriate CRM and website traffic.",
    themes:[
      {observation:"8,370 impressions and three clicks at position 9.58. The headline covers all intent software, while the product is focused on on-site intent.",changes:["Review first-party intent and generic software queries separately; test a snippet highlighting the three intent categories."],example:"Best Buyer Intent Tracking Tools: First-Party, Second-Party & Third-Party"},
      {observation:"The comparison already groups tools by intent-data source. The known-contact and HubSpot requirement is explained later in the product section.",changes:["Move the known-contact requirement into the first-party comparison table and explain fit for teams with limited traffic."]},
      {observation:"The opening makes a strong privacy and confidence claim about first-party data. The product section also explains that person-level tracking requires known contacts.",changes:["Qualify the privacy and identification claims; distinguish CRM-contact signals from anonymous company-level identification."]},
      {observation:"A trial CTA and Slack-alert example already exist. The example includes a new visitor while the product description limits person-level intent to known contacts.",changes:["Reconcile the example with the stated identity requirements and make the first usable alert the CTA's focus."],example:"Connect HubSpot to see when known contacts return to high-intent pages."},
      {observation:"The pricing link is already present, but the choice between intent-data categories calls for a product-specific explanation.",changes:["Link the first-party entry to buyer intent tracking and the relevant HubSpot setup instructions; retain the existing pricing route."],priority:"Medium"},
      {observation:"The article gives specific setup times and prices across intent providers, and makes broad accuracy and privacy claims.",changes:["Verify pricing and setup estimates with vendor documentation; support or remove absolute accuracy and compliance claims."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/best-content-marketing-roi-tools", name:"Content Marketing ROI Tools",
    intent:"Content marketing leaders researching tools that help justify content investment.",
    objective:"Attract buyers seeking financial measurement rather than engagement metrics alone.",
    themes:[
      {observation:"6,574 impressions and no clicks at position 7.93. Review whether searchers want a software shortlist or a way to calculate content ROI.",changes:["Compare queries and snippets; signal that the article compares measurement methods, costs and data sources."],example:"Best Content Marketing ROI Tools for B2B Teams: Compared"},
      {observation:"The comparison combines revenue-oriented tools with enterprise content operations and engagement products.",changes:["Group the shortlist by financial ROI, engagement and content operations; identify which options fit lean B2B teams."]},
      {observation:"The table describes revenue influence alongside production and distribution costs. Influence alone does not establish incremental financial return.",changes:["Define influenced revenue, attributed revenue and ROI separately; add a transparent worked cost example."]},
      {observation:"The existing trial CTA uses a strong finance-proof claim and large example ROI figures without independently established customer outcomes.",changes:["Make the figures explicitly illustrative and frame the CTA around inspecting a content-to-deal report."],example:"See how your content appears in buyer journeys and CRM revenue reports."},
      {observation:"Readers evaluating ROI calculations have a different next step from buyers ready to compare platforms.",changes:["Direct measurement-first readers to the content ROI calculator and software-ready readers to content attribution and pricing."],priority:"Medium"},
      {observation:"The comparison lists detailed pricing, implementation timelines and financial-measurement capabilities for several vendors.",changes:["Cite current vendor documentation and distinguish verified cost-input capability from estimated or illustrative calculations."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/best-pipeline-attribution-software", name:"Pipeline Attribution Software",
    intent:"Marketing and RevOps leaders comparing platforms for tracking qualified pipeline.",
    objective:"Convert improving search visibility into relevant product evaluation.",
    themes:[
      {observation:"Impressions rose from 158 to 4,202 and average position improved from 24.22 to 9.38, but clicks remained at zero.",changes:["Inspect commercial query snippets and align the title with B2B pipeline reporting and CRM requirements."],example:"Best Pipeline Attribution Software for B2B Teams: Features & Pricing"},
      {observation:"The six-tool table covers CRM-native, paid-media and contact-level attribution products. Buyers need to know which approach suits their stack.",changes:["Separate HubSpot-led content attribution from paid-channel optimisation and Salesforce-native reporting."]},
      {observation:"The table lists £89 with CRM deal data, while the body distinguishes Pro-level qualified pipeline and revenue reporting.",changes:["Show the minimum verified plan for each CRM reporting capability; define sourced versus influenced pipeline."]},
      {observation:"The article already includes a deal journey and reporting visuals. The next step is to help a buyer validate their own qualified opportunity workflow.",changes:["Add a contextual CTA next to the example explaining the required CRM data and what the buyer can inspect."],example:"Connect your HubSpot data and see which marketing touchpoints appear in qualified opportunities."},
      {observation:"Journey Explorer and Board Summary links already support the report examples. Pricing and setup requirements should remain adjacent to the relevant buying decision.",changes:["Retain the feature links and add or reposition a contextual HubSpot setup link beside the plan explanation."],priority:"Medium"},
      {observation:"The shortlist includes specific setup times, enterprise cost estimates and a fastest/most-affordable claim in the summary.",changes:["Source the comparison criteria and prices from dated vendor references; qualify superlatives without comparative evidence."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/top-ruler-analytics-alternatives", name:"Ruler Analytics Alternatives",
    intent:"Teams replacing traditional lead or call attribution with software suited to B2B reporting.",
    objective:"Help digital-first B2B buyers evaluate AttributeIQ without misrepresenting other needs.",
    themes:[
      {observation:"2,270 impressions and two clicks at position 7.32. The existing headline is broad, despite the content's emphasis on measurement and product fit.",changes:["Check vendor-switching queries and test a clearer alternatives snippet that mentions integration and cost."],example:"5 Ruler Analytics Alternatives: Pricing, Features & B2B Fit"},
      {observation:"The opening distinguishes phone/form/chats from digital content attribution, but the shortlist spans B2B SaaS, lead-gen agencies and enterprise CRM teams.",changes:["Add a decision rule showing which alternative suits call-heavy buyers versus GA4 and HubSpot teams."]},
      {observation:"The £149 Pro entry is more specific than a generic starting price. The traffic-based-pricing and implementation comparisons still require current verification.",changes:["Explain what AttributeIQ replaces and what it does not; verify Ruler's charging model and migration claims."]},
      {observation:"The article already shows a product reporting example. A switching buyer also needs to know what data can be brought across or connected.",changes:["Add a brief migration/checklist CTA covering GA4 and HubSpot setup; avoid promising unsupported data migration."],example:"Evaluate your marketing journeys using the GA4 and HubSpot data you already have."},
      {observation:"The opening already includes a GA4/HubSpot reference and the product section links to Journey Explorer.",changes:["Retain those links and connect the comparison entry to multi-touch attribution and the relevant pricing plan."],priority:"Medium"},
      {observation:"The table compares subscription costs and implementation trade-offs across five different vendors.",changes:["Add or check dated primary pricing and integration sources; distinguish published prices from estimates."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/affordable-caliber-mind-alternatives", name:"Affordable CaliberMind Alternatives",
    intent:"Budget-conscious B2B marketing teams seeking a simpler alternative to an enterprise data platform.",
    objective:"Help readers distinguish lower total cost from the loss of enterprise CDP features.",
    themes:[
      {observation:"1,043 impressions and one click at position 9.07. Affordability is the primary search angle; the snippet should make the comparison's cost basis clear.",changes:["Review pricing and alternatives queries, then test a snippet that explains subscription and implementation costs."],example:"5 Affordable CaliberMind Alternatives: Pricing & Setup Compared"},
      {observation:"The opening contrasts enterprise CDP deployments with leaner alternatives, including paid media and account-intelligence products.",changes:["Add a filter for small B2B teams without dedicated RevOps; explain when a full CDP is still necessary."]},
      {observation:"The comparison highlights lower subscription prices, but products with narrower data capabilities are not direct enterprise CDP replacements.",changes:["Compare necessary features and total ownership cost alongside headline price; show where cheaper options have limitations."]},
      {observation:"The closing trial CTA invites buyers to connect GA4 and HubSpot. It could better address what a smaller team can validate during evaluation.",changes:["Place a short plan-and-setup checklist near the trial invitation; distinguish the trial from a full enterprise migration."],example:"Check whether a simpler GA4 and HubSpot setup meets your attribution needs."},
      {observation:"The article discusses pricing uncertainty and enterprise implementation effort in depth.",changes:["Link this discussion to the existing CaliberMind pricing/ROI article and the broader B2B attribution software cost guide."],priority:"Medium"},
      {observation:"The article includes G2 review links and a third-party entry-cost estimate. Review anecdotes and contract estimates are not equivalent to official pricing.",changes:["Retain the useful review citations; identify the procurement source and date, and confirm official quote-based pricing."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/best-b2b-marketing-attribution-software", name:"B2B Marketing Attribution Software",
    intent:"B2B marketing leaders shortlisting attribution platforms for their reporting requirements.",
    objective:"Help buyers choose a suitable platform before taking a product evaluation step.",
    themes:[
      {observation:"7,556 impressions and two clicks at position 12.26. The article has visibility, but its low CTR makes the search snippet a worthwhile test.",changes:["Review priority organic queries and competing search results; clarify the commercial shortlist and decision criteria."],example:"Best B2B Marketing Attribution Software: Pricing & Features"},
      {observation:"Revenue attribution, paid-media tools and advanced measurement platforms are already separated. The revenue category can make the ideal SaaS buyer easier to identify.",changes:["Add an at-a-glance decision guide for GA4/HubSpot, Salesforce, paid-media and complex enterprise stacks."]},
      {observation:"The first comparison table lists £89 next to multi-touch revenue, executive reporting and buyer intent features.",changes:["Separate entry-plan pricing from the verified plan required for CRM revenue, executive reporting and buyer intent."]},
      {observation:"An in-article trial CTA already exists, but buyers comparing multiple options need clearer requirements before they begin.",changes:["Show the necessary integrations and plan immediately beside the comparison CTA; avoid unqualified time-to-value promises."],example:"Evaluate multi-touch attribution using your own GA4 and HubSpot data."},
      {observation:"The categories introduce related multi-touch, pricing and revenue-attribution buying decisions.",changes:["Connect the category summaries to dedicated comparison and buying-guide pages, plus pricing or integration details."],priority:"Medium"},
      {observation:"The table gives specific enterprise cost estimates and setup periods and describes vendor features.",changes:["Add dated official pricing or documentation links; label custom-price estimates and disclose the comparison methodology."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/top-revenue-attribution-platforms", name:"Revenue Attribution Platforms",
    intent:"Marketing and RevOps teams comparing tools that connect marketing activities to closed-won revenue.",
    objective:"Help buyers evaluate revenue reporting, credit allocation and CRM compatibility.",
    themes:[
      {observation:"6,891 impressions and three clicks at position 10.51. The page is near the priority position range but captures very little traffic.",changes:["Inspect high-impression software queries; test a title and snippet focused on revenue attribution, models and CRM integrations."],example:"Best Revenue Attribution Platforms for B2B Teams: Compared"},
      {observation:"The six-tool table distinguishes content-led SaaS, account-level, Salesforce and enterprise data needs.",changes:["Add a decision matrix showing which tools fit a GA4/HubSpot team versus advanced enterprise reporting requirements."]},
      {observation:"The article uses closed-won revenue and revenue influence terminology together, which can obscure how credit is calculated.",changes:["Define associated revenue, influenced revenue and model-allocated credit; explain what the platform reports without presenting it as causal proof."]},
      {observation:"The existing trial block presents revenue figures and a rapid setup promise. Buyers need to understand the data behind the figures.",changes:["Label example figures and place a contextual trial CTA beside the report showing how deal records support the calculation."],example:"Explore how marketing touchpoints relate to closed-won deals in your CRM."},
      {observation:"The comparison introduces attribution models, data sources and board reporting use cases.",changes:["Link the model explanation to the multi-touch guide and the reporting workflow to Board Reporting and pricing."],priority:"Medium"},
      {observation:"The vendor table includes precise model lists, setup estimates and custom-price figures.",changes:["Cite dated vendor documentation for model support and pricing; label estimates and confirm equivalent plan comparisons."],priority:"Medium"}
    ]
  },
  {
    path:"/blog/best-content-attribution-software", name:"Content Attribution Software",
    intent:"B2B content and demand generation teams comparing page-level attribution platforms.",
    objective:"Improve discovery among buyers looking to connect individual content assets to deal outcomes.",
    themes:[
      {observation:"Impressions increased from 129 to 3,431 with one click. Average position declined slightly from 13.15 to 14.00.",changes:["Review search queries grouped by software evaluation versus content attribution definitions; refine the comparison's title and introduction."],example:"Best Content Attribution Software for B2B Teams: Pricing & Features"},
      {observation:"The shortlist spans revenue attribution, content engagement, publishing analytics and sales enablement.",changes:["Separate content-to-revenue buyers from engagement and editorial analytics buyers before presenting the platform table."]},
      {observation:"The table lists £89 alongside content-to-revenue reporting, while the later CTA refers to £149.",changes:["Make the verified plan requirement explicit and distinguish attributed content revenue from general content influence."]},
      {observation:"The article already includes a trial block with examples of content-related pipeline. The figures require clear context and buyers need to know what to expect.",changes:["Label the example data and align the CTA with viewing a page-level report using the buyer's own CRM data."],example:"See which articles, guides and case studies appear in your buyer journeys."},
      {observation:"The article covers page-level, account-level and engagement metrics; visitors may need more detail before evaluating a specific feature.",changes:["Add or reposition links to the content attribution product page, content ROI comparison and pricing next to the relevant sections."],priority:"Medium"},
      {observation:"The comparison includes detailed vendor price ranges, setup times and examples of reported content metrics.",changes:["Verify claims through dated primary vendor documentation and identify whether pricing is public, custom or estimated."],priority:"Medium"}
    ]
  }
];

// DETAILED_COMMERCIAL_EXPORT_V1
export const COMMERCIAL_ARTICLE_REVIEWS: PriorityReviewPage[] = articles.map(article => ({
  name: article.name, path: article.path, intent: article.intent, objective: article.objective,
  findings: article.themes.map((item, i): PriorityReviewFinding => {
    const theme = themes[i];
    const assessment = ARTICLE_ASSESSMENTS[article.path]?.[theme.id];
    return {
      id: article.path + "-" + theme.id, title: theme.title,
      priority: assessment?.priority ?? item.priority ?? "High",
      observation: assessment ? [
        assessment.summary,
        ...assessment.criteria.map(row => row.criterion + " (" + row.status + ") — " + row.location + ": " + row.evidence)
      ].join("\n") : item.observation,
      changes: assessment ? assessment.actions.map(action => action.priority + " — " + action.title + ": " + action.instruction) : item.changes,
      example: assessment?.example ?? item.example,
      owner: theme.owner, metric: assessment?.measure ?? theme.metric, test: theme.test, phase: theme.phase,
      barrier: assessment?.summary ?? ("An opportunity to improve " + theme.title.toLowerCase() + "."),
      evidenceNote: "Public article text reviewed on 26 December 2026, alongside supplied Google Search Console page data. The article observations are paraphrased; vendor claims, live interactions and conversion performance were not independently verified."
    };
  })
}));
