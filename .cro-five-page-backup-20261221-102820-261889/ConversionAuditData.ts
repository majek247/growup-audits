export type Priority = "High" | "Medium";
export type Evidence = { image: string; label: string; alt: string; point?: [number, number]; extra?: string; date?: string };
export type Finding = {
  id: string; title: string; priority: Priority; evidence: Evidence;
  observation: string; barrier: string; changes: string[]; example?: string; strengths?: string[]; experiments?: {name:string; hypothesis:string; metric:string}[];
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
        "id": "home-hero",
        "title": "Hero section",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "home",
          "label": "Homepage · headline, trial offer and product preview",
          "alt": "AttributeIQ homepage showing the content attribution headline, free trial and interactive demo buttons"
        },
        "strengths": [
          "The headline differentiates AttributeIQ through content-to-deal visibility instead of leading with generic analytics terminology.",
          "The 14-day trial is prominent; the no-card message and ungated demo offer two sensible paths for buyers at different stages.",
          "The animated journey gives buyers a concrete example of the product’s output."
        ],
        "observation": "The headline communicates the benefit, but the first screen does not explicitly identify B2B teams, the GA4 setup required, or what someone can achieve within their trial. The case study is in a separate banner rather than near the decision to sign up.",
        "barrier": "A buyer can understand the proposition without knowing whether their own data is ready or whether they need HubSpot to see revenue. That uncertainty can postpone a trial.",
        "changes": [
          "Keep the existing headline and primary trial button. Test adding a short line identifying B2B marketing teams and the first task they can complete using their own GA4 data.",
          "Clarify the distinction between GA4 conversion journeys and HubSpot-connected revenue journeys without implying that every user gets CRM reporting immediately.",
          "Bring a verified result from the existing $4.7M influenced-pipeline case study close to the CTA, linking to the methodology. Label the animated journey as an example.",
          "Retain the interactive demo as a secondary action; verify that the primary trial CTA leads to a predictable setup experience."
        ],
        "example": "Connect GA4 to see which pages appear in converting journeys. Connect HubSpot to explore pipeline and revenue attribution on eligible plans.",
        "owner": "Product marketing & growth",
        "metric": "Homepage visitor → completed signup; activated trials",
        "test": "Compare the revised trial explanation against the existing hero. Track signup completion and GA4 connection, not only CTA clicks."
      },
      {
        "id": "home-demo",
        "title": "Interactive product demo",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-home-demo",
          "label": "Homepage · interactive demo and Journey Explorer",
          "alt": "Four product tabs, example £89K deal journey, feature details and a founder quote",
          "date": "21 December 2026"
        },
        "strengths": [
          "Four selectable workflows allow prospects to explore the platform before sharing any details.",
          "The £89K example makes the relationship between content, conversion events and deal outcomes tangible.",
          "The existing feature link supports buyers who want more detail."
        ],
        "observation": "The section asks visitors to click through ‘mockups’ and directs Journey Explorer users to a feature page. There is no clearly visible trial invitation beside the demonstrated journey. The founder quote explains the rationale, but does not provide independent customer validation.",
        "barrier": "Visitors who have just found the workflow they need may continue browsing instead of starting a trial with their own data.",
        "changes": [
          "Introduce the preview as sample data and give each tab a specific task, such as locating the first content interaction before a conversion or reviewing attributed revenue.",
          "Add a contextual trial CTA after the active preview while keeping the existing feature link. Change the trial message with the selected workflow, not the underlying signup route.",
          "Label example deal amounts and identities as illustrative. Clarify CRM requirements for revenue workflows and qualify identity-resolution claims.",
          "Where permission and evidence exist, add one relevant customer result or case-study link next to the founder explanation."
        ],
        "example": "Explore the journey behind one of your own conversions. Start your free trial.",
        "owner": "Product marketing & frontend",
        "metric": "Demo-engaged visitors → completed signups",
        "test": "Record active demo tab, meaningful interaction and subsequent trial completion. Compare the contextual CTA against the existing experience and monitor feature-page exploration."
      },
      {
        "id": "home-process",
        "title": "How attribution works",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-home-process",
          "label": "Homepage · how attribution works (opening steps)",
          "alt": "Technical explanation showing GA4 BigQuery export and identity resolution",
          "date": "21 December 2026"
        },
        "strengths": [
          "The five-step explanation makes data sourcing, identity matching, CRM linkage, journey reconstruction and modelling visible.",
          "Technical buyers can see how the platform goes beyond a conventional dashboard."
        ],
        "observation": "The section moves directly into detailed technical explanations and code-style illustrations. Buyers must work through five steps before understanding which actions they need to take themselves. The copy also makes broad identity-persistence claims without spelling out their conditions.",
        "barrier": "A CMO may interpret the technical depth as implementation complexity, even where the initial account connection is relatively straightforward.",
        "changes": [
          "Add a short buyer-facing setup summary ahead of the five steps: what the customer connects, what AttributeIQ handles, and what is needed for CRM revenue reporting.",
          "Keep the technical explanation intact for evaluators, but clarify where historical data availability and identity matching depend on configuration, consent and available identifiers.",
          "Distinguish the first data sync from the time needed to observe enough conversions for useful patterns. Link to the implementation documentation.",
          "Add a trial invitation at the end of the explanation so a buyer who understands the method can move directly into setup."
        ],
        "example": "Connect GA4 first. Add HubSpot for eligible revenue workflows. AttributeIQ reconstructs journeys from the data available to it.",
        "owner": "Product & product marketing",
        "metric": "Setup-information visitors → completed signups and GA4 activation",
        "test": "Track engagement with the setup explanation and signup completion. Review onboarding feedback for misunderstandings about technical requirements."
      },
      {
        "id": "home-pricing",
        "title": "Pricing and plan comparison",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-home-home-pricing",
          "label": "Homepage · Starter, Pro and Agency plans",
          "alt": "Monthly pricing cards showing £89, £149 and £299 with free trial buttons",
          "date": "21 December 2026"
        },
        "strengths": [
          "Prices are visible without a sales conversation. Each plan includes the same prominent 14-day trial offer.",
          "The feature lists and monthly/annual toggle support self-service evaluation.",
          "The Pro card visually highlights the revenue-attribution offering."
        ],
        "observation": "Starter and Pro are positioned partly around team size and maturity. The more important difference is whether a buyer needs website conversion attribution or CRM-linked revenue reporting. The section does not clearly explain the trial-to-paid transition.",
        "barrier": "Small B2B teams with HubSpot may assume Starter is sufficient, while other buyers may hesitate because they do not know what happens to access or their data at the end of 14 days.",
        "changes": [
          "Rewrite plan descriptions around reporting outcomes: GA4 conversion journeys, CRM-linked revenue reporting, and management of multiple client accounts.",
          "Make HubSpot and other confirmed prerequisites clear before the relevant trial action.",
          "Explain when a subscription is selected, what happens when the trial ends, and how retained settings or data are handled. Confirm billing and retention rules first.",
          "Preserve plan and billing preference across signup where appropriate, without implying that clicking a trial button starts a paid subscription."
        ],
        "owner": "Pricing & product marketing",
        "metric": "Pricing-section visitors → completed signups; paid conversion",
        "test": "Track pricing card, cadence and selected plan through signup; compare trial completion and activation, with mismatched-plan requests as a guardrail."
      },
      {
        "id": "home-security",
        "title": "Security and data privacy",
        "priority": "Medium",
        "phase": 1,
        "evidence": {
          "image": "cro-home-security",
          "label": "Homepage · security and compliance",
          "alt": "Security section with Google Cloud and Supabase certification references, Google OAuth and security documentation link",
          "date": "21 December 2026"
        },
        "strengths": [
          "The section acknowledges the sensitivity of marketing and CRM data before the final signup decision.",
          "It attributes SOC 2 and ISO certification to infrastructure providers and links to detailed security documentation."
        ],
        "observation": "The badges provide reassurance at a high level, but the immediate questions for a prospective user are what Google permissions will be requested, how data is stored and what happens if access is revoked.",
        "barrier": "A buyer with the authority to access GA4 or CRM data can still abandon signup if they cannot explain the requested access to their security or engineering team.",
        "changes": [
          "Add a short, verified explanation of the actual permissions required, how data is used, and how a customer can revoke access or request deletion.",
          "Keep infrastructure providers’ certifications distinct from any certifications held by AttributeIQ itself. Avoid unsupported guarantees about privacy or compliance.",
          "Surface the security link at the public onboarding entry and beside Google authentication, rather than relying on visitors to remember this section.",
          "Make the security documentation easy to share internally without requiring an account."
        ],
        "owner": "Engineering & product",
        "metric": "Authentication starts → completed signups; security-related support questions",
        "test": "Review actual OAuth permissions against the published explanation. Compare authentication completion and collect qualitative feedback from buyers."
      },
      {
        "id": "home-faq",
        "title": "Frequently asked questions",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-home-faq",
          "label": "Homepage · implementation FAQ",
          "alt": "FAQ categories and expanded answer discussing setup time, sync and conversion volume",
          "date": "21 December 2026"
        },
        "strengths": [
          "The existing FAQ addresses meaningful setup concerns instead of relying on generic marketing questions.",
          "Its implementation answer distinguishes a roughly 15-minute connection, first data within 24 hours and a longer observation period that depends on conversion volume."
        ],
        "observation": "Some of the strongest answers to trial objections are buried near the bottom, inside a long FAQ response. The visible implementation tab makes important answers about other topics dependent on a further interaction.",
        "barrier": "A visitor may leave before learning whether their stack is supported or whether the 14-day trial is sufficient for their data volume.",
        "changes": [
          "Bring a short summary of the verified setup and first-sync expectations into the hero and trial entry. Retain the longer FAQ answer for context.",
          "Keep the detailed distinction between initial data availability and reliable attribution patterns. Do not imply that every account will obtain meaningful revenue findings within 14 days.",
          "Make trial-specific questions easy to locate: what can I test without HubSpot, what happens after 14 days, and what data will be available? Verify the answers against actual product behaviour.",
          "Place the trial CTA next to the relevant answers or immediately after the FAQ."
        ],
        "owner": "Product marketing & customer success",
        "metric": "FAQ visitors → completed signup; onboarding support requests",
        "test": "Track FAQ interactions and trial completion; check whether common pre-signup questions decline after the changes."
      },
      {
        "id": "home-closing",
        "title": "Closing call to action",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-home-closing",
          "label": "Homepage · final free-trial invitation",
          "alt": "Closing CTA with Try 14 Days for Free and See How It Works buttons",
          "date": "21 December 2026"
        },
        "strengths": [
          "The final section recaps the product’s purpose and repeats the free-trial invitation after buyers have seen the demo, plans and security details.",
          "The no-credit-card reassurance remains present."
        ],
        "observation": "The headline restates the general promise, but does not tell a buyer what their first practical task will be. The secondary ‘See How It Works’ link goes to documentation rather than the already available interactive demo.",
        "barrier": "At the end of the page, visitors have enough context to act. A vague next step or unexpected documentation destination can introduce a further detour.",
        "changes": [
          "Test an outcome-led closing heading that asks the buyer to use their own data, while retaining the established 14-day free-trial button.",
          "Use a single clear secondary path: label the documentation link ‘Read setup instructions’ or link back to the existing interactive demo if that is the intended destination.",
          "Repeat the verified first-step requirement and no-card message. Keep signup routing consistent with the hero and navigation."
        ],
        "example": "See which content appears in your converting customer journeys. Start your 14-day free trial.",
        "owner": "Growth & frontend",
        "metric": "Closing CTA visitors → completed signup",
        "test": "Measure final-section impressions, CTA clicks and completed signups. Compare outcome-led wording with the existing closing section."
      },
      {
        "id": "home-overall",
        "title": "Overall recommendations & CRO experiments",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cookies",
          "label": "First visit · cookie consent interruption",
          "alt": "Cookie consent modal covers and blurs the homepage",
          "extra": "onboarding"
        },
        "strengths": [
          "AttributeIQ already has a self-service trial, ungated feature previews, transparent pricing, detailed FAQs and an existing case study.",
          "The public onboarding page provides a useful branded setup introduction that can be reused across trial entry points."
        ],
        "observation": "The principal opportunity is to connect the existing page content into a coherent trial journey. The first-visit consent modal obscures the product, and a previously reviewed navigation trial button opened Google authentication directly rather than explaining the setup first.",
        "barrier": "The biggest risk is losing an interested buyer between evaluating the product and connecting their data. A homepage redesign alone will not resolve that if signup entry, permissions and onboarding remain unclear.",
        "changes": [
          "Replace the blocking consent presentation with a compact, non-obscuring option that keeps accept, reject and preferences equally accessible and respects consent before optional tracking.",
          "Align trial CTAs with the existing branded onboarding introduction, preserving landing-page and campaign source. Check actual Google permissions and all CTA routes before changing them.",
          "Add a concise first-use checklist next to trial entry: account requirements, GA4 connection, first available journey and optional eligible CRM connection.",
          "Reuse verified customer evidence close to the trial decision. Do not invent customer logos, quotes or revenue claims.",
          "Instrument the funnel from homepage visit through trial CTA, authentication, account creation and first successful data connection. Prioritise completed signups; assess activation and paid conversion as quality measures."
        ],
        "experiments": [
          {
            "name": "Trial entry and consent",
            "hypothesis": "A non-obscuring consent prompt plus a predictable branded signup entry will reduce avoidable abandonment.",
            "metric": "Completed signups per eligible homepage visitor; consent choice parity"
          },
          {
            "name": "First-use messaging",
            "hypothesis": "Explaining the first meaningful task and setup requirements near the hero will increase qualified trial starts.",
            "metric": "Completed signups and GA4 activation"
          },
          {
            "name": "Contextual demo CTA",
            "hypothesis": "A workflow-specific invitation after an interactive product preview will convert more engaged evaluators.",
            "metric": "Completed signups among demo-engaged visitors"
          },
          {
            "name": "Customer evidence near trial",
            "hypothesis": "A verified case-study finding beside the CTA will increase confidence before authorising data access.",
            "metric": "Trial completion and data connection"
          }
        ],
        "owner": "Growth, product & engineering",
        "metric": "Homepage completed signups, activation and paid conversion",
        "test": "Establish baseline counts and traffic by device/source. Fix verified signup defects first; test one meaningful hypothesis at a time. If volume is insufficient for a reliable A/B test, use usability sessions and comparable cohorts without claiming causal lift."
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
