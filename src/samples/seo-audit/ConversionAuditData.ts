export type Priority = "High" | "Medium";
export type Evidence = { image: string; label: string; alt: string; point?: [number, number]; extra?: string };
export type Finding = {
  id: string; title: string; priority: Priority; evidence: Evidence;
  observation: string; barrier: string; changes: string[]; example?: string;
  owner: string; metric: string; test: string; phase: 1 | 2 | 3;
};
export type ReviewPage = {
  name: string; path: string; intent: string; objective: string; findings: Finding[];
};
export const BASE = "https://attribute-iq.com";
export const CAPTURE_DATE = "20 December 2026";
export const pages: ReviewPage[] = [
  {
    name: "Homepage", path: "/", intent: "B2B marketing leaders evaluating whether AttributeIQ fits their existing reporting stack.",
    objective: "Start a free trial with a clear understanding of the product and its setup.",
    findings: [
      {
        id: "home-cookie", title: "Remove the interruption before buyers see the product", priority: "High", phase: 1,
        evidence: { image: "cookies", label: "First visit · cookie consent", alt: "Large cookie consent modal covering and blurring the homepage", point: [71, 62] },
        observation: "On a fresh visit, the cookie prompt appeared over the entire homepage. The headline, interactive demo and free-trial button were completely obscured until a consent choice was made.",
        barrier: "A first-time visitor has to deal with a privacy decision before discovering what AttributeIQ does. This adds friction at the exact point when an organic visitor is deciding whether to stay.",
        changes: [
          "Replace the blocking modal with a compact, non-obscuring consent presentation. Keep accept, reject and preference options equally accessible; do not load optional tracking before consent.",
          "Keep the homepage value proposition and trial CTA usable while the visitor considers the consent choice.",
          "Check the experience on mobile as well as desktop. Measure whether visitors reach the product description and start a trial after making either consent choice."
        ], owner: "Engineering & growth", metric: "Homepage visitor-to-completed-signup rate", test: "Compare the non-blocking experience against the existing one, with consent choice and device segmented where measurement is permitted."
      },
      {
        id: "home-auth", title: "Make the transition into Google authentication predictable", priority: "High", phase: 1,
        evidence: { image: "google", label: "Header free-trial button · authentication", alt: "Google sign-in screen for continuing to AttributeIQ", point: [50, 38], extra: "onboarding" },
        observation: "The header’s Start Free Trial button opened Google authentication directly in the reviewed session. The public /onboarding route, by contrast, already contains a branded explanation and a five-step setup indicator.",
        barrier: "A buyer who has never used AttributeIQ may not expect to authenticate with Google immediately. They have not yet been told which account to use, why access is needed or what they will do after signing in.",
        changes: [
          "Align public signup entry points with the existing branded onboarding introduction, preserving source-page and campaign context. Verify the route for each CTA before changing it.",
          "Explain the Google account requirement beside the trial CTA: use an account with access to the GA4 property you intend to connect.",
          "On the existing onboarding screen, keep the no-card trial reassurance visible and explain the next setup steps in plain language. Link to the security documentation near authentication.",
          "Review the real OAuth scopes with engineering and describe exactly what users are authorising. Do not claim narrower permissions than the product requests."
        ], example: "Start your 14-day free trial. Use the Google account connected to your GA4 property. No credit card required.", owner: "Product & engineering", metric: "Signup starts → completed signups", test: "Check all public signup CTAs, including the navigation button, and measure successful account creation after authentication. No test account was created in this review."
      },
      {
        id: "home-value", title: "Give visitors a reason to use their own data", priority: "High", phase: 2,
        evidence: { image: "home", label: "Homepage · hero and trial offer", alt: "Homepage content attribution headline, trial and interactive demo buttons", point: [39, 65] },
        observation: "The headline communicates a clear content-attribution benefit and the hero has both a trial and interactive demo. The supporting reassurance says users can test all features without a credit card, but does not describe the first meaningful result they can expect.",
        barrier: "A marketing leader may understand the product but still postpone trying it because they do not know how much setup is involved or what can be learned during 14 days.",
        changes: [
          "Keep the existing headline and primary CTA. Replace one of the generic reassurance lines with a concise description of the first workflow: connect GA4 and explore content’s role in conversions.",
          "Bring forward the setup information from the existing FAQ. Distinguish the initial sync from the time needed to collect enough conversion data for reliable patterns.",
          "Explain that linking closed-won revenue requires the appropriate CRM connection and plan. Do not promise instant revenue attribution to GA4-only users."
        ], example: "Connect your GA4 property and see which pages appear in converting journeys. Link HubSpot to investigate revenue attribution.", owner: "Product marketing", metric: "Homepage completed signups and GA4 activation rate", test: "Test the outcome-led trial reassurance against the current wording. Compare activated trials as well as signup volume."
      },
      {
        id: "home-proof", title: "Put the existing customer evidence to work", priority: "Medium", phase: 2,
        evidence: { image: "home", label: "Homepage · customer case study banner", alt: "Case study banner reporting $4.7M influenced pipeline above the navigation", point: [47, 2.5] },
        observation: "The top banner advertises a $4.7M influenced pipeline case study. The main hero does not repeat the evidence or connect that case study to what a visitor can test in AttributeIQ.",
        barrier: "For an unfamiliar B2B attribution vendor, buyers may need proof that the software works with a real marketing dataset before authorising access to their own.",
        changes: [
          "Reuse a concise, verified finding from the existing case study close to the trial CTA, with a link to the full evidence. Make it clear that the amount is influenced pipeline, not revenue generated by the product.",
          "On the case study, test a contextual return to the trial journey after the methodology and result, rather than relying on the navigation CTA alone.",
          "Avoid adding unsupported logos, claims or invented customer quotes."
        ], owner: "Product marketing & content", metric: "Case-study-assisted trial signups", test: "Track case-study visits, return-to-trial clicks and completed trials; avoid attributing causality to the case-study touch alone."
      }
    ]
  },
  {
    name: "Multi-Touch Attribution", path: "/features/multi-touch-attribution-software", intent: "Marketers comparing GA4 reporting with dedicated B2B attribution products.",
    objective: "Help buyers investigate content and channel contribution using their own data.",
    findings: [
      {
        id: "mta-positioning", title: "Explain what buyers gain beyond their existing GA4 reports", priority: "High", phase: 2,
        evidence: { image: "attribution", label: "Multi-touch attribution · hero", alt: "Attribution hero comparing first-touch, last-touch and multi-touch for a £48,200 example deal", point: [28, 52] },
        observation: "The hero compares three attribution approaches using a £48,200 example. It establishes the limitation of single-touch measurement, but the copy does not explicitly explain why a team already using GA4 would need AttributeIQ.",
        barrier: "A buyer may agree with the methodology and still see no reason to sign up for another tool. The distinction needs to be about the workflows they cannot easily perform in standard reports.",
        changes: [
          "Add a concise explanation beneath the existing headline: inspect individual page-level journeys, compare attribution views, and connect eligible CRM deals to marketing interactions.",
          "Separate GA4 conversion attribution from CRM-linked revenue reporting. Explain what the user can test without HubSpot and what requires the revenue workflow.",
          "Use the example to explain why credit depends on the selected model. Avoid describing model-assigned credit as proof of incremental revenue."
        ], example: "See the content behind each conversion, then connect HubSpot to investigate which marketing interactions preceded your closed-won deals.", owner: "SEO & product marketing", metric: "Attribution landing-page signup rate", test: "Compare trial signups from organic entrances before and after; segment by branded and non-branded acquisition where available."
      },
      {
        id: "mta-demo", title: "Turn walkthrough engagement into a trial", priority: "High", phase: 2,
        evidence: { image: "attribution-demo", label: "Interactive attribution dashboard", alt: "Working example dashboard with pages/channels tabs and a small free-trial link above it", point: [90, 29] },
        observation: "The working dashboard lets visitors switch between pages and channels, filter by journey role and inspect conversion paths. A text-style Start your free trial link is already present above the dashboard.",
        barrier: "The link competes with the demonstration and appears before visitors have discovered its value. A person who has just explored a row has a more concrete reason to try the real product than someone just arriving at this section.",
        changes: [
          "Retain the existing link but give the trial action greater visibility directly after the interactive dashboard, using the same button style as the hero.",
          "Use context-specific wording once someone has explored the sample: repeat this analysis with your GA4 property.",
          "Label the sample dataset as illustrative; keep the demo usable without requiring a signup. Do not interrupt exploration with another modal."
        ], example: "Explore the pages and channels behind your own conversions. Start your free trial.", owner: "Product marketing & frontend", metric: "Walkthrough-engaged visitors → completed signups", test: "Record demo tab changes and row expansions, then compare completed signup rates for engaged visitors before and after the CTA change."
      },
      {
        id: "mta-setup", title: "Answer data and implementation questions before signup", priority: "High", phase: 1,
        evidence: { image: "attribution", label: "Attribution example and trial CTA", alt: "Hero with deal-based attribution illustration and free trial button", point: [12, 65] },
        observation: "The page’s technical process and FAQ already explain GA4 event export to BigQuery, CRM eligibility and first-report availability. Those details sit later in the page, while the hero emphasises a deal-level revenue example.",
        barrier: "An interested buyer may leave to investigate prerequisites, especially if their GA4 export is new or they do not use HubSpot. A 14-day trial is less compelling when data availability is uncertain.",
        changes: [
          "Near the first CTA, link to the relevant setup explanation and state the actual dependencies: GA4, BigQuery export and HubSpot for CRM revenue where applicable.",
          "Explain what historical data is available based on the export connection, not a generic promise of 12 months of immediately available history.",
          "Set a realistic first-use milestone: connect the property, select conversions and inspect available journeys. Confirm product timing before publishing any guarantee."
        ], owner: "Product & documentation", metric: "Signup completion and first successful data connection", test: "Track the connection step and support questions about BigQuery and historical data; compare activation for new attribution-page cohorts."
      }
    ]
  },
  {
    name: "Buyer Intent Tracking", path: "/features/buyer-intent-software", intent: "Demand generation and sales teams evaluating actionable first-party signals.",
    objective: "Start a trial and configure a useful buying-signal rule.",
    findings: [
      {
        id: "intent-identity", title: "Clarify which visitors can actually be identified", priority: "High", phase: 1,
        evidence: { image: "intent", label: "Buyer intent · named contacts and alerts", alt: "Hero showing named contacts and Slack-style alerts about pricing and comparison page activity", point: [76, 36] },
        observation: "The hero shows a stream of named contacts and says alerts trigger when target accounts exhibit buying behaviours. The page also describes connecting anonymous historical activity to a recognised contact after conversion.",
        barrier: "Buyers evaluating visitor-identification tools could infer that every new anonymous visitor can be identified by name. An expectation the product cannot satisfy could produce low-quality signups and poor activation.",
        changes: [
          "State the distinction between anonymous website activity and contacts who can be matched through the supported identity workflow.",
          "Describe what must happen before a named-contact alert becomes available, and which HubSpot and Slack connections are required.",
          "Explain supported alert timing separately from CRM synchronisation. Validate the precise product behaviour and avoid absolute identification claims."
        ], owner: "Product marketing & product", metric: "Qualified signups and active buyer-intent trials", test: "Review the exact identity and alert rules with engineering; track mismatched-expectation support requests and rule activation."
      },
      {
        id: "intent-workflow", title: "Make the first trial task an actual buying signal", priority: "High", phase: 2,
        evidence: { image: "intent", label: "Buyer intent · example Slack alerts", alt: "Examples of repeat pricing visits, competitor research and inactivity alerts", point: [78, 30] },
        observation: "The illustrative alerts are specific enough to demonstrate value: repeat pricing visits, competitor comparison activity and inactivity. The trial CTA is generic and does not give the prospective user a first task.",
        barrier: "A demand generation leader needs to know what they could observe in their own pipeline, not just that alerts exist.",
        changes: [
          "Use the repeat pricing-page visit as the first supported example a user can configure during the trial.",
          "Explain which contacts and events are eligible; show the conditions in words, such as a known contact returning to pricing within a chosen period if supported.",
          "Direct the user into the existing setup journey with the buyer-intent use case carried through, if technically feasible. Avoid promising alerts before data and contacts are available."
        ], example: "Start a free trial and configure your first pricing-page buying signal.", owner: "Product & growth", metric: "Trials creating an intent rule", test: "Record rule creation and first eligible alert separately from signup. Review trial quality rather than only button clicks."
      },
      {
        id: "intent-cta", title: "Restore the no-credit-card reassurance at the first CTA", priority: "Medium", phase: 2,
        evidence: { image: "intent", label: "Buyer intent · first trial button", alt: "Trial and pricing buttons without the trial reassurance found on other feature pages", point: [19, 63] },
        observation: "The buyer-intent hero shows Start 14-Day Free Trial and See Pricing Details, but lacks the two reassurance lines visible on the journey and board reporting pages.",
        barrier: "Without knowing whether payment details are required, an interested visitor may take the pricing detour rather than begin a trial.",
        changes: [
          "Add the existing verified trial reassurance directly below the trial button: test all features; no credit card required.",
          "Keep pricing secondary for visitors who want to evaluate cost, and explain the relevant ongoing plan without suggesting the trial is a paid commitment.",
          "Use consistent CTA naming across the feature pages and check that the button leads to the intended onboarding flow."
        ], owner: "Frontend & product marketing", metric: "Buyer-intent hero completed signups", test: "Compare hero CTA starts, pricing detours and trial completions before and after; monitor paid conversion as a guardrail."
      }
    ]
  },
  {
    name: "Journey Explorer", path: "/features/journey-explorer", intent: "Marketers looking to understand the individual paths behind conversions and deals.",
    objective: "Encourage buyers to explore a conversion journey using their own data.",
    findings: [
      {
        id: "journey-task", title: "Turn the journey example into a reason to try", priority: "High", phase: 2,
        evidence: { image: "journey", label: "Journey Explorer · example closed-won deal", alt: "Journey example showing page visits, demo request and £63,400 closed-won deal", point: [76, 76] },
        observation: "The page shows a concrete chronological path from a first blog visit to a £63,400 closed-won example. The hero headline describes tracking influence, but does not invite the buyer to inspect an equivalent journey from their own business.",
        barrier: "A buyer can understand the demonstration without feeling an immediate reason to create an account.",
        changes: [
          "Keep the timeline and explain a specific trial task directly next to it: choose an existing conversion and investigate the pages preceding it.",
          "For eligible HubSpot-connected users, explain how to move from a conversion journey to the relevant CRM deal.",
          "Use careful language: interactions observed before conversion are not automatically proof that those interactions caused it."
        ], example: "Explore the interactions behind one of your own conversions. Connect GA4 to get started.", owner: "Product marketing", metric: "Journey Explorer completed signups", test: "Measure signup and first opened real journey for visitors entering this page; compare with the prior version."
      },
      {
        id: "journey-plans", title: "Distinguish conversion journeys from revenue journeys", priority: "High", phase: 1,
        evidence: { image: "journey", label: "Journey Explorer · example and pricing CTA", alt: "Journey timeline with CRM milestones beside an option to view pricing", point: [28, 68] },
        observation: "The first illustration includes a demo request, presentation, contract sent and closed-won deal. It is an example of CRM-linked journeys, but the hero does not identify the integration requirements.",
        barrier: "A GA4-only buyer may expect to view CRM deal milestones without connecting a CRM; a HubSpot buyer may not know which plan enables them.",
        changes: [
          "Add a short distinction near the trial button: GA4 conversion journeys versus eligible HubSpot-connected deal journeys.",
          "Link to the relevant plan and integration explanation rather than making the buyer search the entire site.",
          "Confirm exactly which journey milestones are available under each plan and when CRM data is refreshed."
        ], owner: "Product marketing & product", metric: "Activated trials by relevant integration", test: "Check new users' selected use cases versus actual connections; review exits to pricing and subsequent signup completion."
      },
      {
        id: "journey-demo", title: "Let engaged journey viewers continue directly into trial", priority: "Medium", phase: 2,
        evidence: { image: "journey", label: "Journey Explorer · existing entry CTAs", alt: "Hero gives pricing and trial CTAs beside an example customer journey", point: [11, 68] },
        observation: "The page already offers a trial and pricing at entry and an interactive explorer farther down. The main CTA does not refer to the journey task the buyer is evaluating.",
        barrier: "A visitor who spends time examining the journey may leave after satisfying their curiosity rather than move to onboarding.",
        changes: [
          "Audit the existing CTA immediately following the interactive explorer; make it a prominent, contextual invitation to explore the buyer’s own journeys.",
          "Label the example data clearly and keep the interactive experience available without signup.",
          "If the relevant section already has a CTA, improve that action rather than duplicate it."
        ], example: "Explore your own customer journeys — start your free trial.", owner: "Frontend & growth", metric: "Explorer-engaged visitors → completed signups", test: "Track meaningful interaction with the existing explorer, contextual CTA clicks and completed signups."
      }
    ]
  },
  {
    name: "Board Reporting", path: "/features/board-ready-reporting", intent: "CMOs and marketing leaders who need to report defensible pipeline and revenue figures.",
    objective: "Start a trial to evaluate reporting with the correct data connections.",
    findings: [
      {
        id: "board-deliverable", title: "Make a first board report the reason to try", priority: "High", phase: 2,
        evidence: { image: "board", label: "Board reporting · sample executive deck", alt: "Hero showing sample quarterly pipeline and revenue reporting alongside trial buttons", point: [76, 30] },
        observation: "The hero presents a sample board slide with £2.4M qualified pipeline, £847K closed revenue and an executive summary. It sells the outcome, but the generic trial CTA does not explain the first report a buyer could produce.",
        barrier: "A marketing leader may want to see a report using their own numbers before paying for the software, and may be unsure whether the trial allows that.",
        changes: [
          "Connect the existing trial invitation to preparing a first report using available data. Verify trial export access and eligibility before promising it.",
          "Mention the existing PowerPoint export capability and the ongoing Pro plan in the appropriate place.",
          "State the required CRM and GA4 setup, plus any limitations on historic reporting."
        ], example: "Connect your marketing and CRM data to evaluate your first board report during the trial.", owner: "Product marketing", metric: "Board-reporting landing-page activated trials", test: "Track report generation as the first product milestone, separately from account creation."
      },
      {
        id: "board-evidence", title: "Answer the CFO’s likely accuracy question", priority: "High", phase: 2,
        evidence: { image: "board", label: "Board deck · revenue and deal metrics", alt: "Sample report including closed revenue, average deal size and top account", point: [83, 43] },
        observation: "The page says leadership can verify automated board reports in minutes. The initial example shows summary figures, but doesn't explain at the point of evaluation how the numbers reconcile to CRM records.",
        barrier: "Marketing leaders are unlikely to introduce a reporting tool to their board until they understand the underlying data, attribution model and what numbers can be independently checked.",
        changes: [
          "Explain in plain language which numbers originate from CRM deal values versus attribution calculations.",
          "Show buyers where to check a sampled opportunity, confirm its value, and compare it with the attributed report before using it in a board pack.",
          "Ensure the sample metrics are identified as illustrative and explain how to treat missing or unmatched data."
        ], owner: "Product & product marketing", metric: "Board trial → first verified report", test: "Measure report generation plus a validated report-view/export event if supported; collect implementation feedback about reconciliation."
      },
      {
        id: "board-demo", title: "Connect the existing report preview to a trial decision", priority: "Medium", phase: 2,
        evidence: { image: "board", label: "Board reporting · first product demonstration", alt: "A sample board-ready slide with executive summary and free trial button", point: [12, 65] },
        observation: "The page includes an example deck and a fuller interactive report experience. Its entry action is the same generic free-trial CTA used elsewhere.",
        barrier: "The point at which a prospect can see the report they want is an opportunity to invite them to produce their own, without asking them to return to the top of the page.",
        changes: [
          "Review the CTA after the existing interactive deck and make it specific to generating a report using a connected account.",
          "Do not add a downloadable lead magnet that diverts the buyer away from signup. Keep the sample available for evaluation.",
          "Carry the board-reporting source into onboarding so first-use guidance can point the user toward the correct feature when eligible."
        ], example: "Start your free trial and evaluate reporting with your own data.", owner: "Growth & frontend", metric: "Report-preview engagement → completed signups", test: "Measure interactions with the preview and eventual trial completion, without forcing signup to view the example."
      }
    ]
  },
  {
    name: "Pricing", path: "/pricing", intent: "Buyers deciding which subscription fits their use case and whether to try the product.",
    objective: "Help customers select the appropriate plan and complete onboarding without uncertainty.",
    findings: [
      {
        id: "pricing-fit", title: "Differentiate plans by what customers can measure", priority: "High", phase: 1,
        evidence: { image: "pricing", label: "Pricing · Starter, Pro and Agency", alt: "Pricing cards showing £89 Starter, £149 Pro and £299 Agency monthly prices", point: [50, 76] },
        observation: "The plan cards show clear prices, but Starter is introduced as a plan for smaller teams and Pro as a plan for teams that have outgrown basic attribution. The more important functional distinction is GA4 conversion attribution versus CRM revenue attribution.",
        barrier: "A small B2B company using HubSpot could select Starter based on company size and later discover that it needs Pro. Buyers should be able to choose based on the reporting outcome, not organisational maturity.",
        changes: [
          "Rewrite the first sentence on each existing plan card to describe the principal job it supports.",
          "Starter: identify content and channels in website conversion journeys using GA4. Pro: connect marketing journeys to HubSpot pipeline and revenue. Agency: manage reporting across eligible client accounts.",
          "Keep the existing feature comparison and prices. Explain the real dependency and limits on each plan; ensure the trial offer matches the product."
        ], owner: "Product marketing & pricing", metric: "Pricing visitor-to-completed-signup rate", test: "Track selected plan, completed signup, activation and later paid plan choice; verify that fewer users enter a mismatched plan."
      },
      {
        id: "pricing-trial", title: "Make the end of the free trial unambiguous", priority: "High", phase: 1,
        evidence: { image: "pricing", label: "Pricing · trial reassurance", alt: "All three plans show a 14-day free trial with no credit card required", point: [50, 94] },
        observation: "Every plan advertises the same 14-day trial with access to all features and no credit card. The card area does not explain what happens when the trial ends or whether a plan choice is required before signup.",
        barrier: "Buyers may hesitate when the software will access their marketing data but the subscription transition, eligibility and data retention are unclear.",
        changes: [
          "Add a concise, verified explanation near the common trial offer describing whether a plan is selected now or later, when billing begins, and what happens to access if no subscription is purchased.",
          "Explain whether settings and connected data survive the trial-to-paid transition, including any actual retention policy. Verify these rules before publishing.",
          "Retain the no-credit-card reassurance. Ensure the monthly/annual toggle communicates billing cadence and total annual cost correctly."
        ], owner: "Product & billing", metric: "Pricing-page completed signups; paid conversion guardrail", test: "Measure signup completion and trial-to-paid conversion together; review billing support questions."
      },
      {
        id: "pricing-route", title: "Preserve the buyer’s plan and source through onboarding", priority: "High", phase: 1,
        evidence: { image: "pricing", label: "Pricing · plan trial CTAs", alt: "Identical Try 14 days for free buttons across all three plan cards", point: [50, 90], extra: "onboarding" },
        observation: "Each pricing card uses the same trial button text. The public onboarding entry begins with Google connection rather than displaying plan selection. Whether plan information persists after authentication was not tested.",
        barrier: "If plan context is lost, someone who has already made a purchase decision may be asked to repeat it. Even where trial access is identical, the original plan preference is useful for onboarding and follow-up.",
        changes: [
          "Verify whether the current plan buttons pass plan, billing cadence and source context through the signup flow. Correct any loss of this context across OAuth.",
          "If the trial is genuinely plan-agnostic, explain this transparently and retain the buyer’s preference without creating a billing commitment.",
          "Instrument a completed signup only after account creation succeeds, and count activation separately when the first required data connection is verified."
        ], owner: "Engineering & growth", metric: "Plan CTA → completed signup and activation", test: "Run a controlled QA test for each plan and cadence. Check return from OAuth, stored source/plan and deduplicated conversion events."
      }
    ]
  }
];
export const allFindings = pages.flatMap((page, pageIndex) => page.findings.map((finding, findingIndex) => ({ page, pageIndex, finding, findingIndex })));
