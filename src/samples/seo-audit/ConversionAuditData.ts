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
        "id": "mta-section-1",
        "title": "Hero section",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-mta-1",
          "label": "Multi-Touch Attribution · Hero section",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Hero section",
          "date": "21 December 2026"
        },
        "strengths": [
          "The headline names revenue attribution, not another analytics dashboard.",
          "The £48,200 example contrasts first, last and multi-touch credit; the walkthrough offers a lower-commitment route.",
          "The trial is visible above the fold with no card required."
        ],
        "observation": "The example demonstrates how credit allocation changes, but the hero does not distinguish GA4 conversion attribution from HubSpot-connected revenue attribution. A buyer may assume the revenue example is available immediately on any plan.",
        "barrier": "A prospect who is uncertain about plan fit, required data or the first useful result is less likely to begin a trial.",
        "changes": [
          "Keep the headline and trial CTA; add a one-line explanation of what buyers can see with GA4 alone and what requires HubSpot on an eligible plan.",
          "Label the £48,200 deal as sample data. Make clear that attribution credit is not proof of incremental revenue.",
          "Keep the interactive walkthrough as a secondary route, with a contextual trial invitation after it."
        ],
        "owner": "Product marketing",
        "metric": "Landing-page visitor → completed signup; GA4 connection",
        "test": "Compare a readiness-focused hero against the current version; monitor CRM connection and plan-fit queries.",
        "example": "Connect GA4 to explore conversion paths. Add HubSpot on an eligible plan to trace marketing interactions to pipeline and revenue."
      },
      {
        "id": "mta-section-2",
        "title": "Budget decision comparison",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-mta-2",
          "label": "Multi-Touch Attribution · Budget decision comparison",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Budget decision comparison",
          "date": "21 December 2026"
        },
        "strengths": [
          "The before-and-after scenario speaks to a CMO’s budget conversation.",
          "The organic contribution example explains why last-touch reporting can be incomplete."
        ],
        "observation": "The example shows £6,800 per month and £40,800 per year, which do not reconcile on a 12-month basis. The conversation also presents attributed revenue as sufficient evidence to change expenditure.",
        "barrier": "Inconsistent figures undermine trust precisely when a buyer is evaluating whether the product can support executive decisions.",
        "changes": [
          "Correct the arithmetic: £6,800 per month is £81,600 annually or £40,800 over six months. Label the entire scenario as illustrative.",
          "Explain that modelled attribution should inform budget review alongside spend, customer acquisition and incrementality evidence.",
          "Add a contextual trial CTA after the comparison and link to a verified customer example where available."
        ],
        "owner": "Product marketing & finance",
        "metric": "Comparison-engaged visitors → completed signups",
        "test": "Track section exposure, trial initiation and completion; check revised numbers and claims with product before release."
      },
      {
        "id": "mta-section-3",
        "title": "Interactive attribution walkthrough",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-mta-3",
          "label": "Multi-Touch Attribution · Interactive attribution walkthrough",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Interactive attribution walkthrough",
          "date": "21 December 2026"
        },
        "strengths": [
          "Page and channel tabs make the feature tangible.",
          "The example shows conversion counts and page-level contribution, giving buyers a usable preview."
        ],
        "observation": "Several metrics are presented at once, including 24 conversions and an average journey of 4.2 touches. The visitor is not told which row to inspect first or how the figures relate to attribution credit. The trial action sits before the interactive value moment.",
        "barrier": "A visitor may experiment with filters without understanding what the same report could reveal about their own site.",
        "changes": [
          "Give a short task: select the page view, inspect the pricing row, then compare its channel contribution.",
          "Explain the denominator and difference between visits, journeys containing a page and credited conversions. Label all sample figures.",
          "Place a trial invitation below the active report and preserve the chosen workflow through signup where feasible."
        ],
        "owner": "Product & growth",
        "metric": "Walkthrough engagement → completed signups",
        "test": "Track tab selection, filter use and downstream signup; test a contextual CTA against the current position.",
        "example": "Find out which pages appear in your own converting journeys. Start a free trial."
      },
      {
        "id": "mta-section-4",
        "title": "Journey intelligence and deal evidence",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-mta-4",
          "label": "Multi-Touch Attribution · Journey intelligence and deal evidence",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Journey intelligence and deal evidence",
          "date": "21 December 2026"
        },
        "strengths": [
          "The £63,400 example links product analysis to a recognisable deal timeline.",
          "Pre- and post-conversion events make the feature useful beyond a single acquisition touch."
        ],
        "observation": "The section uses a complete deal example but does not explain which events come from the CRM versus GA4 or what happens when contact matching is incomplete.",
        "barrier": "Buyers need to know whether their current tracking stack can reproduce this workflow before committing to signup.",
        "changes": [
          "Label the example and identify the sources of the website, conversion and CRM milestones.",
          "Show the conditions required to reproduce the example, including eligible CRM connection and available identifiers.",
          "Place the existing trial CTA after a concrete first task: open a converted journey and inspect its earlier touchpoints."
        ],
        "owner": "Product marketing & onboarding",
        "metric": "Deal-example viewers → signup; first journey viewed",
        "test": "Review signup interviews and measure first meaningful journey view among visitors who engage with the section."
      },
      {
        "id": "mta-section-5",
        "title": "Benefits for marketing and sales",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-mta-5",
          "label": "Multi-Touch Attribution · Benefits for marketing and sales",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Benefits for marketing and sales",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four use cases cover budget defence, attribution, sales context and deal progression.",
          "Specific examples are easier to understand than abstract feature claims."
        ],
        "observation": "Illustrative outcomes such as faster closes or £869K attribution may read as proven customer results. Observing touches alone cannot demonstrate that marketing caused a shorter sales cycle.",
        "barrier": "Unqualified claims can create scepticism and attract users expecting outcomes the product cannot guarantee.",
        "changes": [
          "Separate sample outputs from verified customer evidence; attach methodology to any real outcome.",
          "Frame the sales use case as better preparation, not a promise of faster deals. Encourage respectful use of observed engagement.",
          "Pair the most commercially relevant use case with a trial task and keep the existing CTA."
        ],
        "owner": "Product marketing",
        "metric": "Benefit-section visitors → completed signups; qualified activations",
        "test": "Compare evidence-led versus benefit-led copy; review trial feedback for mismatched expectations."
      },
      {
        "id": "mta-section-6",
        "title": "Attribution setup and methodology",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-mta-6",
          "label": "Multi-Touch Attribution · Attribution setup and methodology",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Attribution setup and methodology",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four-step workflow makes GA4 collection, reconstruction and attribution modelling visible.",
          "The methodology helps technically minded buyers evaluate the product."
        ],
        "observation": "The process describes what AttributeIQ does, but not exactly what the customer must configure. Initial sync and sufficient historical data are different milestones.",
        "barrier": "Buyers may postpone signup if they cannot assess the work needed from marketing operations or engineering.",
        "changes": [
          "Separate customer actions from automated processing: GA4 export, required access, CRM connection if needed, and first report.",
          "Confirm historical coverage, export availability, consent and identity limits; avoid promising reconstruction of events that were never collected.",
          "Provide setup documentation and a trial CTA at the end of the workflow."
        ],
        "owner": "Product & onboarding",
        "metric": "Completed signup → GA4 connected; first report viewed",
        "test": "Measure onboarding drop-off by connection step and record time to first available report."
      },
      {
        "id": "mta-section-7",
        "title": "Frequently asked questions",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-mta-7",
          "label": "Multi-Touch Attribution · Frequently asked questions",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Frequently asked questions",
          "date": "21 December 2026"
        },
        "strengths": [
          "The FAQs answer whether GA4 alone is sufficient and whether HubSpot is necessary.",
          "Setup timing and model explanations help evaluators understand the product."
        ],
        "observation": "Important readiness information appears only near the bottom. The discussion of GA4 sampling and attribution models needs qualification; models allocate credit rather than prove causation.",
        "barrier": "Buyers can abandon the earlier trial CTA before reaching the conditions that answer their objections.",
        "changes": [
          "Move the CRM and GA4 prerequisites into the hero and trial entry, while retaining full explanations here.",
          "Clarify which GA4 reports can be sampled and distinguish modelled credit from causal impact.",
          "Explain what “within 24 hours” refers to and that data availability depends on setup and source data. Add a trial action after the FAQ."
        ],
        "owner": "Product marketing & product",
        "metric": "FAQ-engaged visitors → signup; setup-support questions",
        "test": "Log FAQ opens and link clicks; measure signup completion and changes in readiness-related support."
      },
      {
        "id": "mta-section-8",
        "title": "Final trial CTA",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-mta-8",
          "label": "Multi-Touch Attribution · Final trial CTA",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page: Final trial CTA",
          "date": "21 December 2026"
        },
        "strengths": [
          "Trial and pricing actions are easy to identify.",
          "The no-card reassurance lowers perceived risk."
        ],
        "observation": "The final message repeats a broad promise of full-funnel clarity instead of telling the buyer what useful task to complete first.",
        "barrier": "The last decision point is a chance to turn interest into an actual product evaluation.",
        "changes": [
          "Keep the free trial offer and pricing link.",
          "Test a headline about tracing a first conversion journey, with optional CRM reporting explained.",
          "Repeat no-card reassurance and confirm what happens after 14 days."
        ],
        "owner": "Growth",
        "metric": "Final CTA visitors → completed signup",
        "test": "Track final CTA separately from the hero; compare signup and activation rates.",
        "example": "Trace the pages behind your first conversion. Try AttributeIQ free for 14 days."
      },
      {
        "id": "mta-section-9",
        "title": "Overall recommendations & experiments",
        "priority": "High",
        "phase": 3,
        "evidence": {
          "image": "cro-mta-1",
          "label": "Multi-Touch Attribution · existing page evidence for cross-section review",
          "alt": "Actual AttributeIQ Multi-Touch Attribution page preview",
          "date": "21 December 2026"
        },
        "strengths": [
          "The page already demonstrates attribution through several concrete workflows.",
          "Trial access, pricing and detailed methodology are present."
        ],
        "observation": "The biggest opportunity is to make the reporting example achievable for a buyer’s own stack while replacing illustrative commercial claims with clearly labelled, defensible evidence.",
        "barrier": "Buyers should be able to move from understanding the feature to seeing its value on their own data, without unexpected setup or pricing requirements.",
        "changes": [
          "Fix the incorrect budget figure and qualify revenue attribution claims before experimentation.",
          "Add a consistent GA4-versus-HubSpot readiness explanation and track the path from walkthrough to trial activation.",
          "Consider a short verified customer report excerpt and a guided first-use checklist, not a new generic feature video."
        ],
        "owner": "Growth, product marketing & product",
        "metric": "Completed signups per landing-page visitor; activated trials; paid conversion",
        "test": "Instrument the current funnel first. Run changes sequentially or use comparable source cohorts when volumes are too low for an A/B test. Review activation and paid conversion as guardrails; do not infer incremental uplift from CTA clicks alone.",
        "experiments": [
          {
            "name": "Data readiness beside the hero",
            "hypothesis": "Explaining the GA4 and CRM requirements will reduce uncertainty before trial.",
            "metric": "Completed signup and GA4 connection"
          },
          {
            "name": "Trial CTA after report interaction",
            "hypothesis": "A trial invitation after a buyer reviews a sample report will capture stronger intent.",
            "metric": "Walkthrough-engaged signups"
          },
          {
            "name": "Customer evidence near the budget comparison",
            "hypothesis": "A verified example with definitions will strengthen confidence without making causal claims.",
            "metric": "Signup rate and paid conversion"
          },
          {
            "name": "First-use onboarding task",
            "hypothesis": "A defined first report gives new users a reason to connect data.",
            "metric": "First conversion report viewed"
          }
        ]
      }
    ]
  },
  {
    name: "Buyer Intent Tracking", path: "/features/buyer-intent-software", intent: "Demand generation and sales teams evaluating actionable first-party signals.",
    objective: "Start a trial and configure a useful buying-signal rule.",
    findings: [
      {
        "id": "intent-section-1",
        "title": "Hero section",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-intent-1",
          "label": "Buyer Intent Tracking · Hero section",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Hero section",
          "date": "21 December 2026"
        },
        "strengths": [
          "The Slack alert preview gives buyers a recognisable first-party workflow.",
          "The headline connects buyer intent to pipeline prioritisation."
        ],
        "observation": "The language about competitor research can imply visibility outside a customer’s own website. “Real-time” is prominent while the later demo describes a six-hour HubSpot sync; CRM and plan requirements are not clear at the hero.",
        "barrier": "Buyers may start a trial expecting third-party intent or a different CRM, creating avoidable drop-off.",
        "changes": [
          "State clearly that the signals are drawn from tracked interactions on the customer’s own website and available contact matches.",
          "Explain alert timing separately from CRM sync; identify HubSpot and eligible plan requirements.",
          "Retain the trial CTA and add verified no-card and trial terms next to it."
        ],
        "owner": "Product marketing",
        "metric": "Landing-page visitor → signup; HubSpot connection",
        "test": "Compare a first-party-specific hero against current copy; monitor CRM-fit feedback.",
        "example": "Identify known HubSpot contacts revisiting high-intent pages and configure alerts for your sales team."
      },
      {
        "id": "intent-section-2",
        "title": "Sales call before-and-after example",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-intent-2",
          "label": "Buyer Intent Tracking · Sales call before-and-after example",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Sales call before-and-after example",
          "date": "21 December 2026"
        },
        "strengths": [
          "The two scenarios make sales preparation concrete.",
          "The pricing-page and case-study visits show why behavioural context can be useful."
        ],
        "observation": "The example links browsing signals to a successful sales conversation as if the outcome were caused by the tool. It also risks encouraging reps to reference personal browsing too directly.",
        "barrier": "Revenue teams need a trusted, appropriate way to use engagement rather than a promise of guaranteed pipeline.",
        "changes": [
          "Label the conversation as a hypothetical example. Show how a rep can prepare useful material without exposing individual browsing to the prospect.",
          "Where verified evidence exists, add a customer result with the period and measurement method.",
          "Offer a trial action to configure one alert for a high-intent page."
        ],
        "owner": "Sales enablement & product marketing",
        "metric": "Scenario viewers → signup; first alert configured",
        "test": "Measure CTA engagement and activation; review sales-team feedback on alert relevance."
      },
      {
        "id": "intent-section-3",
        "title": "Interactive contact activity demo",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-intent-3",
          "label": "Buyer Intent Tracking · Interactive contact activity demo",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Interactive contact activity demo",
          "date": "21 December 2026"
        },
        "strengths": [
          "The selectable contact list demonstrates activity history and CRM context.",
          "The preview makes the difference between a generic website metric and a contact-level signal visible."
        ],
        "observation": "The headline promises “every anonymous visitor” as a named contact, but identification depends on available matching data. Visitors cannot easily see a path from selecting a sample contact to evaluating their own data.",
        "barrier": "Overpromising identification creates trust problems and can attract buyers who expect unrestricted deanonymisation.",
        "changes": [
          "Replace the absolute headline with a claim about matched, known contacts. Explain what remains anonymous when no match exists.",
          "Add a guided task to select a contact, inspect the most recent pricing visit and compare it with CRM status. Label the sample data.",
          "Add a trial CTA immediately after the demo and state that actual coverage depends on identifiers, configuration and consent."
        ],
        "owner": "Product & growth",
        "metric": "Demo-engaged visitors → signup; first matched contact",
        "test": "Track contact selection and CTA completion; monitor matched contact coverage after onboarding.",
        "example": "Explore the engagement history of your known contacts."
      },
      {
        "id": "intent-section-4",
        "title": "Buying signal rules and alerts",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-intent-4",
          "label": "Buyer Intent Tracking · Buying signal rules and alerts",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Buying signal rules and alerts",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four examples make it easier to imagine alert rules for different deal stages.",
          "Slack delivery and CRM stages support practical sales prioritisation."
        ],
        "observation": "The rules show outcomes but do not establish what users need to configure, how often alerts fire, or which CRM data is refreshed on a schedule.",
        "barrier": "A buyer may worry about noisy alerts or assume a rule can trigger before the underlying contact status is available.",
        "changes": [
          "Turn existing examples into clearly labelled suggested rule templates, using only supported conditions.",
          "Explain CRM sync, event processing, Slack permissions, deduplication and frequency controls where supported.",
          "Offer a supported first-rule setup task and test notification after signup."
        ],
        "owner": "Product & sales operations",
        "metric": "Signup → first rule configured; first useful alert",
        "test": "Track rule creation and successful delivery; monitor alert noise, disables and repeat usage."
      },
      {
        "id": "intent-section-5",
        "title": "Revenue team benefits",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-intent-5",
          "label": "Buyer Intent Tracking · Revenue team benefits",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Revenue team benefits",
          "date": "21 December 2026"
        },
        "strengths": [
          "The benefits cover timely follow-up, shared context and sales preparation.",
          "The existing call-to-action appears near these use cases."
        ],
        "observation": "The page implies stronger sales outcomes without showing independently measured evidence or explaining how observed signals differ from inferred buying intent.",
        "barrier": "Buyers may distrust unverified claims, especially if the real goal is reliable sales prioritisation.",
        "changes": [
          "Separate observable engagement from inferred intent; avoid suggesting a visit guarantees purchase readiness.",
          "Use a verified example with clear scope and actual outcomes when available.",
          "Frame the trial around testing whether existing contacts produce useful signals for the revenue team."
        ],
        "owner": "Product marketing & sales",
        "metric": "Benefit-section visitors → signup; retained alert usage",
        "test": "Review activation and sales feedback, not only number of alerts generated."
      },
      {
        "id": "intent-section-6",
        "title": "How buyer intent tracking works",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-intent-6",
          "label": "Buyer Intent Tracking · How buyer intent tracking works",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: How buyer intent tracking works",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four-step process explains identification, capture, CRM sync and alert triggering.",
          "The sequence answers technical questions raised by the demo."
        ],
        "observation": "The description emphasises continuity of identity but does not surface the customer prerequisites or what happens when a visit is unmatched.",
        "barrier": "Users may enter a trial without access to HubSpot, the tracking setup or Slack permissions required for their chosen workflow.",
        "changes": [
          "Add a short readiness checklist for the supported tracking configuration, HubSpot and optional Slack permissions.",
          "State actual sync timing and distinguish setup duration from time to the first relevant signal.",
          "Explain unmatched contacts and show a supported test alert as the first success milestone."
        ],
        "owner": "Product & onboarding",
        "metric": "Signup → CRM connected → rule configured",
        "test": "Instrument each setup step and review where new users abandon the process."
      },
      {
        "id": "intent-section-7",
        "title": "Frequently asked questions",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-intent-7",
          "label": "Buyer Intent Tracking · Frequently asked questions",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Frequently asked questions",
          "date": "21 December 2026"
        },
        "strengths": [
          "First-party versus third-party intent and supported CRM are addressed.",
          "The FAQ provides plan and pricing context for sales teams."
        ],
        "observation": "The most important questions—HubSpot-only support and eligible plan pricing—are answered after multiple trial invitations. Unlimited-contact wording should match actual subscription limits.",
        "barrier": "A buyer who uses another CRM may sign up for the wrong workflow, while a qualified HubSpot user may not see the relevant plan.",
        "changes": [
          "Surface supported CRM and eligible plan information beside the first CTA.",
          "Confirm contact limits, alert timing and required permissions against current product settings.",
          "Keep the FAQ for detail and add a clear trial action after the last answer."
        ],
        "owner": "Product marketing & pricing",
        "metric": "FAQ visitors → completed signup; qualified activation",
        "test": "Track questions opened and CRM connection success; compare plan-fit support requests."
      },
      {
        "id": "intent-section-8",
        "title": "Final trial CTA",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-intent-8",
          "label": "Buyer Intent Tracking · Final trial CTA",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page: Final trial CTA",
          "date": "21 December 2026"
        },
        "strengths": [
          "The final section provides an explicit trial and pricing alternative.",
          "The setup-oriented headline speaks to time-to-value."
        ],
        "observation": "“Under a day” depends on setup, existing data and a qualifying event. The CTA does not say which first action the user should take.",
        "barrier": "A trial can feel unsuccessful if no real contact revisits a tracked page immediately.",
        "changes": [
          "Make the first task explicit: connect the supported CRM and configure one rule.",
          "Qualify timing; offer a test notification if supported rather than promising a live prospect signal.",
          "Repeat the no-card terms and relevant plan link."
        ],
        "owner": "Growth & onboarding",
        "metric": "Final CTA → completed signup; first rule configured",
        "test": "Track CTA source and rule creation; compare the percentage of trials reaching a test or live alert.",
        "example": "Set up your first buyer intent rule. Try AttributeIQ free for 14 days."
      },
      {
        "id": "intent-section-9",
        "title": "Overall recommendations & experiments",
        "priority": "High",
        "phase": 3,
        "evidence": {
          "image": "cro-intent-1",
          "label": "Buyer Intent Tracking · existing page evidence for cross-section review",
          "alt": "Actual AttributeIQ Buyer Intent Tracking page preview",
          "date": "21 December 2026"
        },
        "strengths": [
          "The page has a clear sales workflow and interactive examples.",
          "Alert rules provide a natural first-use goal."
        ],
        "observation": "The main improvement is to set accurate expectations about identification and supported systems, then guide prospects towards a useful first alert.",
        "barrier": "Buyers should be able to move from understanding the feature to seeing its value on their own data, without unexpected setup or pricing requirements.",
        "changes": [
          "Correct the “every anonymous visitor” claim and make HubSpot eligibility prominent.",
          "Add a supported rule template and onboarding checklist; measure meaningful alert configuration.",
          "Consider permissioned customer evidence on alert relevance, not unverified claims about deal outcomes."
        ],
        "owner": "Growth, product marketing & product",
        "metric": "Completed signups per landing-page visitor; activated trials; paid conversion",
        "test": "Instrument the current funnel first. Run changes sequentially or use comparable source cohorts when volumes are too low for an A/B test. Review activation and paid conversion as guardrails; do not infer incremental uplift from CTA clicks alone.",
        "experiments": [
          {
            "name": "First-party eligibility near hero",
            "hypothesis": "Qualified visitors will better understand whether the workflow fits their own site and CRM.",
            "metric": "Completed signups and HubSpot activation"
          },
          {
            "name": "Trial CTA below contact demo",
            "hypothesis": "The CTA follows a buyer’s discovery of the actual contact workflow.",
            "metric": "Demo-engaged signups"
          },
          {
            "name": "First-rule template",
            "hypothesis": "A specific supported rule reduces the effort required to evaluate alerts.",
            "metric": "First configured rule and test alert"
          },
          {
            "name": "Customer evidence",
            "hypothesis": "A verified alert use case may build trust in the practical workflow.",
            "metric": "Signup and trial-to-paid conversion"
          }
        ]
      }
    ]
  },
  {
    name: "Journey Explorer", path: "/features/journey-explorer", intent: "Marketers looking to understand the individual paths behind conversions and deals.",
    objective: "Encourage buyers to explore a conversion journey using their own data.",
    findings: [
      {
        "id": "journey-section-1",
        "title": "Hero section",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-journey-1",
          "label": "Journey Explorer · Hero section",
          "alt": "Actual AttributeIQ Journey Explorer page: Hero section",
          "date": "21 December 2026"
        },
        "strengths": [
          "The headline explains customer journey visibility across the buying process.",
          "The £63,400 deal timeline makes the output tangible; both free trial and pricing are accessible."
        ],
        "observation": "The hero does not clearly distinguish the journey that can be reconstructed with GA4 alone from the CRM-connected deal journey shown. A buyer cannot immediately explore this example.",
        "barrier": "Visitors might understand the value but remain unsure whether their data can produce a similar report.",
        "changes": [
          "Identify the GA4 conversion use case and eligibility for CRM-connected revenue journeys.",
          "Label the sample deal and explain that coverage depends on available tracking and matched identifiers.",
          "Test an ungated jump to the existing walkthrough as a secondary action while keeping pricing accessible in navigation."
        ],
        "owner": "Product marketing",
        "metric": "Landing-page visitor → completed signup; first journey viewed",
        "test": "Compare the current hero with explicit setup and demo direction; monitor GA4 activation.",
        "example": "Explore the pages and channels behind your own conversions. Connect HubSpot for eligible deal-level reporting."
      },
      {
        "id": "journey-section-2",
        "title": "Revenue decision before-and-after example",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-journey-2",
          "label": "Journey Explorer · Revenue decision before-and-after example",
          "alt": "Actual AttributeIQ Journey Explorer page: Revenue decision before-and-after example",
          "date": "21 December 2026"
        },
        "strengths": [
          "The CEO conversation translates technical journey data into a content investment decision.",
          "The before-and-after comparison explains the weakness of aggregated reports."
        ],
        "observation": "The hypothetical conversation suggests that journey matches justify doubling a case-study budget. It does not establish how many eligible opportunities were evaluated or whether the content caused additional revenue.",
        "barrier": "CMOs need evidence they can defend in a budget conversation, not a polished hypothetical presented as proof.",
        "changes": [
          "Label the conversation and figures as a sample scenario.",
          "Explain that observed case-study visits support further investigation, not a causal conclusion or a prescribed budget increase.",
          "Link to a verified customer measurement example and offer a trial action to inspect a converted journey."
        ],
        "owner": "Product marketing",
        "metric": "Scenario-engaged visitors → signup",
        "test": "Compare the original section with evidence-led copy; review whether visitors understand the difference between influence and attribution."
      },
      {
        "id": "journey-section-3",
        "title": "Interactive customer journey walkthrough",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-journey-3",
          "label": "Journey Explorer · Interactive customer journey walkthrough",
          "alt": "Actual AttributeIQ Journey Explorer page: Interactive customer journey walkthrough",
          "date": "21 December 2026"
        },
        "strengths": [
          "The preview includes several contacts, including an anonymous identifier.",
          "Journey counts, average touches and individual timelines let visitors explore both aggregate and deal-level views."
        ],
        "observation": "The 47 conversions, 31 of 47 journeys and 24-day figure are shown without a guided task. The export option and contact selection have no obvious contextual trial action.",
        "barrier": "A visitor may understand the demo but leave without discovering how to reproduce it with their own data.",
        "changes": [
          "Guide visitors to compare a known contact with the anonymous journey, explaining what can and cannot be matched.",
          "Label all sample data and define each metric, including date window and denominator.",
          "Add a trial CTA after the selected journey; explain export availability and eligible reporting plans."
        ],
        "owner": "Product & growth",
        "metric": "Demo engagement → signup; first journey viewed",
        "test": "Track contact selection, export interaction and signup completion; compare a contextual CTA with the current layout.",
        "example": "Find the touchpoints behind a conversion on your own website."
      },
      {
        "id": "journey-section-4",
        "title": "Customer journey pattern analysis",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-journey-4",
          "label": "Journey Explorer · Customer journey pattern analysis",
          "alt": "Actual AttributeIQ Journey Explorer page: Customer journey pattern analysis",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four patterns show how individual journeys can be grouped.",
          "The section gives marketing leaders a reason to examine more than one conversion."
        ],
        "observation": "The displayed journey counts and associated revenue do not establish the total cohort, date range or whether patterns overlap. Describing a pattern as strongest without a defined outcome may mislead.",
        "barrier": "A prospect needs to know the analysis is credible before using the product to inform investment decisions.",
        "changes": [
          "Define sample period, eligible journey population and whether categories overlap.",
          "Distinguish associated deal value from allocated revenue and compare patterns with relevant non-converting or open opportunities where supported.",
          "Add a CTA focused on exploring recurring patterns with the buyer’s own data."
        ],
        "owner": "Product analytics & marketing",
        "metric": "Pattern-section visitors → signup; first pattern report viewed",
        "test": "Measure interaction with definitions and subsequent activation; check report interpretation with trial users."
      },
      {
        "id": "journey-section-5",
        "title": "Benefits and commercial use cases",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-journey-5",
          "label": "Journey Explorer · Benefits and commercial use cases",
          "alt": "Actual AttributeIQ Journey Explorer page: Benefits and commercial use cases",
          "date": "21 December 2026"
        },
        "strengths": [
          "The benefits connect content, sales conversations and expansion opportunities.",
          "The existing free trial CTA is in a relevant decision-making section."
        ],
        "observation": "Illustrations suggest future revenue opportunities of £180K or £94K. The page does not provide enough evidence that these sums could actually be unlocked by observing journeys.",
        "barrier": "Unsupported estimates can weaken credibility and create inflated product expectations.",
        "changes": [
          "Label forecasts as illustrative scenarios or remove them where no documented methodology exists.",
          "Separate observed touchpoints, CRM-linked outcomes and inferred expansion opportunities.",
          "Use permissioned customer evidence and show an actionable first-use task beside the existing CTA."
        ],
        "owner": "Product marketing",
        "metric": "Benefits viewers → completed signup; activated trials",
        "test": "Review claims with product; compare signup rates and paid conversion for relevant cohorts."
      },
      {
        "id": "journey-section-6",
        "title": "Journey reconstruction workflow",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-journey-6",
          "label": "Journey Explorer · Journey reconstruction workflow",
          "alt": "Actual AttributeIQ Journey Explorer page: Journey reconstruction workflow",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four-step workflow covers GA4 capture, HubSpot matching, assembly and aggregation.",
          "Technical depth helps marketing operations evaluate data provenance."
        ],
        "observation": "The process implies broad session continuity without highlighting missing identifiers, historical export readiness or how long data collection takes.",
        "barrier": "Unclear requirements can delay the trial or lead buyers to expect history the product cannot retrieve.",
        "changes": [
          "Summarise customer actions before the four steps: check GA4 export, authorise access and connect HubSpot if needed.",
          "Explain match conditions, historical coverage and consent constraints; avoid “every session” claims.",
          "State the difference between data connection and enough observed journeys for meaningful pattern analysis. Link setup documentation."
        ],
        "owner": "Product & onboarding",
        "metric": "Signup → GA4 connected → first journey available",
        "test": "Measure first sync success, time to usable journey and reasons for incomplete matching."
      },
      {
        "id": "journey-section-7",
        "title": "Frequently asked questions",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-journey-7",
          "label": "Journey Explorer · Frequently asked questions",
          "alt": "Actual AttributeIQ Journey Explorer page: Frequently asked questions",
          "date": "21 December 2026"
        },
        "strengths": [
          "The FAQ describes GA4-only use, CRM support and buying-cycle considerations.",
          "The implementation questions address common self-service objections."
        ],
        "observation": "Setup time and example lookback windows can be interpreted as guaranteed availability. HubSpot-only support and plan eligibility are not prominent until late on the page.",
        "barrier": "Visitors may delay signup because they do not know whether their tracking history and CRM are suitable.",
        "changes": [
          "Surface GA4-only and HubSpot-connected capabilities beside the hero CTA.",
          "Clarify lookback configuration, historical coverage and required permissions; qualify the setup-time estimate.",
          "Add a concise trial CTA below the FAQs and link to the readiness documentation."
        ],
        "owner": "Product marketing & onboarding",
        "metric": "FAQ visitors → signup; successful setup",
        "test": "Track FAQ use and connection errors, segmented by GA4-only versus CRM workflows."
      },
      {
        "id": "journey-section-8",
        "title": "Final trial CTA",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-journey-8",
          "label": "Journey Explorer · Final trial CTA",
          "alt": "Actual AttributeIQ Journey Explorer page: Final trial CTA",
          "date": "21 December 2026"
        },
        "strengths": [
          "The closing section repeats a clear trial offer with no card required.",
          "Pricing remains available for buyers comparing plans."
        ],
        "observation": "The headline repeats the product promise but does not give the visitor one achievable next step.",
        "barrier": "A concrete first task can help transform the final scroll into a trial and meaningful activation.",
        "changes": [
          "Keep the existing primary and secondary actions.",
          "Test a first-use headline centred on tracing one converting journey.",
          "Clarify what data is required to see that journey and that deal-level revenue needs a supported CRM connection."
        ],
        "owner": "Growth",
        "metric": "Final CTA → completed signup; first journey viewed",
        "test": "Attribute signup source to the final CTA; monitor time to first viewed journey.",
        "example": "Find the pages that preceded your next conversion. Start your 14-day free trial."
      },
      {
        "id": "journey-section-9",
        "title": "Overall recommendations & experiments",
        "priority": "High",
        "phase": 3,
        "evidence": {
          "image": "cro-journey-1",
          "label": "Journey Explorer · existing page evidence for cross-section review",
          "alt": "Actual AttributeIQ Journey Explorer page preview",
          "date": "21 December 2026"
        },
        "strengths": [
          "The interactive preview and detailed workflow already support evaluation.",
          "Both GA4 and CRM-connected use cases are meaningful."
        ],
        "observation": "The strongest route to more useful signups is to make the first journey easy to reproduce, show limitations honestly, and remove claims that attribute causal impact to observed touchpoints.",
        "barrier": "Buyers should be able to move from understanding the feature to seeing its value on their own data, without unexpected setup or pricing requirements.",
        "changes": [
          "Prioritise data-readiness copy and a contextual trial CTA before adding further content.",
          "Consider a guided task across known and anonymous contacts and a concise first-journey onboarding checklist.",
          "Add one permissioned example showing how a real customer used journey evidence to make a decision."
        ],
        "owner": "Growth, product marketing & product",
        "metric": "Completed signups per landing-page visitor; activated trials; paid conversion",
        "test": "Instrument the current funnel first. Run changes sequentially or use comparable source cohorts when volumes are too low for an A/B test. Review activation and paid conversion as guardrails; do not infer incremental uplift from CTA clicks alone.",
        "experiments": [
          {
            "name": "GA4-versus-CRM readiness",
            "hypothesis": "Clear setup expectations reduce uncertainty for marketers using different data stacks.",
            "metric": "Completed signup and connection rate"
          },
          {
            "name": "Guided contact comparison",
            "hypothesis": "A short task helps prospects discover why journey reconstruction matters.",
            "metric": "Demo-to-signup rate"
          },
          {
            "name": "Trial prompt after pattern review",
            "hypothesis": "Visitors who inspect patterns are ready to evaluate their own data.",
            "metric": "Completed signup after pattern exposure"
          },
          {
            "name": "First-journey onboarding",
            "hypothesis": "A clear first-use outcome helps trials reach meaningful product value.",
            "metric": "First journey viewed and paid conversion"
          }
        ]
      }
    ]
  },
  {
    name: "Board Reporting", path: "/features/board-ready-reporting", intent: "CMOs and marketing leaders who need to report defensible pipeline and revenue figures.",
    objective: "Start a trial to evaluate reporting with the correct data connections.",
    findings: [
      {
        "id": "board-section-1",
        "title": "Hero section",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-board-1",
          "label": "Board Reporting · Hero section",
          "alt": "Actual AttributeIQ Board Reporting page: Hero section",
          "date": "21 December 2026"
        },
        "strengths": [
          "The headline addresses a recognisable CMO problem: defending revenue contribution at board level.",
          "The sample deck displays qualified pipeline, closed revenue and average deal size.",
          "The trial and pricing actions are visible with no card needed."
        ],
        "observation": "The hero does not state that the showcased deck depends on GA4 and HubSpot data on an eligible plan. It promises verification in minutes without separating generation from finance review.",
        "barrier": "A buyer with a different CRM, or without reporting-ready data, can start a trial expecting an immediately usable board deck.",
        "changes": [
          "Label the sample deck and show the required sources and supported plan beside the trial CTA.",
          "Clarify that the output is an editable PPTX and that reconciliation depends on the data available.",
          "Test a secondary jump to the existing deck preview while retaining pricing in navigation."
        ],
        "owner": "Product marketing",
        "metric": "Landing-page visitor → signup; CRM connection",
        "test": "Track signup and report activation; monitor plan and CRM eligibility concerns.",
        "example": "Connect GA4 and HubSpot to generate an editable board report from your available data."
      },
      {
        "id": "board-section-2",
        "title": "Manual versus automated reporting",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-board-2",
          "label": "Board Reporting · Manual versus automated reporting",
          "alt": "Actual AttributeIQ Board Reporting page: Manual versus automated reporting",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four-tab manual example is relatable to teams assembling reports.",
          "The automated example shows a useful contrast with fragmented reporting."
        ],
        "observation": "The generated deck is marked “Approved” and reports an exact CRM match. Automation cannot guarantee finance approval, clean input data or correct fiscal period definitions.",
        "barrier": "A CMO may question whether the tool respects their reporting controls or overstates reconciliation.",
        "changes": [
          "Label both views as illustrative. Replace automatic approval with a review-ready status unless an actual approval workflow exists.",
          "Explain how missing, unmatched or disputed records are handled; retain finance sign-off as a separate step.",
          "Provide a contextual trial action to preview a report using eligible connected sources."
        ],
        "owner": "Product marketing & product",
        "metric": "Comparison viewers → signup; first report generated",
        "test": "Compare trust-focused copy with current framing and monitor questions about reconciliation."
      },
      {
        "id": "board-section-3",
        "title": "Interactive board deck preview",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-board-3",
          "label": "Board Reporting · Interactive board deck preview",
          "alt": "Actual AttributeIQ Board Reporting page: Interactive board deck preview",
          "date": "21 December 2026"
        },
        "strengths": [
          "Four navigable slides show the report format and an export action.",
          "The preview lets buyers see the deliverable rather than merely read about it."
        ],
        "observation": "The initial cover slide is less commercially useful than the KPI, channel mix and top-content slides. The demo lacks a visible contextual trial invitation after exploration.",
        "barrier": "Visitors can leave with a sample deck without seeing why they should connect their own data.",
        "changes": [
          "Test defaulting to the KPI slide or give an explicit task to select it and inspect channel contribution.",
          "Label the sample deck, explain whether the existing export is a sample and clarify trial export eligibility.",
          "Place a trial CTA beside or below the deck after meaningful interaction."
        ],
        "owner": "Product & growth",
        "metric": "Deck engagement → completed signup; first report exported",
        "test": "Track slide selection, export interaction and subsequent signup; compare activation, not just preview clicks.",
        "example": "Generate a board report using your own connected data."
      },
      {
        "id": "board-section-4",
        "title": "Deal-level revenue evidence",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-board-4",
          "label": "Board Reporting · Deal-level revenue evidence",
          "alt": "Actual AttributeIQ Board Reporting page: Deal-level revenue evidence",
          "date": "21 December 2026"
        },
        "strengths": [
          "The £142K sample timeline gives the board summary supporting context.",
          "The section demonstrates why deal-level drill-down matters for executive questions."
        ],
        "observation": "The claim that every opportunity has a complete attribution trail depends on available matched data. The sample uses an observed journey but does not distinguish deal value from the amount allocated to marketing.",
        "barrier": "If these distinctions are missing, the buyer may expect a report that finance cannot reconcile or defend.",
        "changes": [
          "Label the sample scenario and explain what the £142K represents.",
          "Explain how CRM values and attributed contributions relate, including unmatched or incomplete journeys.",
          "Use the existing CTA to invite buyers to inspect one of their own eligible deals before preparing a deck."
        ],
        "owner": "Product marketing & analytics",
        "metric": "Deal-evidence viewers → signup; first deal reviewed",
        "test": "Evaluate signup and deal-view activation; verify metric terminology with product and finance."
      },
      {
        "id": "board-section-5",
        "title": "Board reporting benefits",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-board-5",
          "label": "Board Reporting · Board reporting benefits",
          "alt": "Actual AttributeIQ Board Reporting page: Board reporting benefits",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four benefits address reconciliation, team alignment, preparation time and spend justification.",
          "The existing trial CTA is positioned before the use cases."
        ],
        "observation": "Examples of exact reconciliation, a two-minute export and 59x, 38x and 27x returns can be mistaken for typical results. Influenced revenue divided by content spend is not necessarily incremental ROI.",
        "barrier": "Marketing leaders need defensible definitions, not attractive sample ratios that cannot support a board decision.",
        "changes": [
          "Label illustrative values and clarify the numerator, spend source and time period.",
          "Use measured customer examples for time savings only where evidence and permission exist.",
          "Distinguish influenced revenue and attributed credit from incremental return; add a first-report trial prompt after the benefits."
        ],
        "owner": "Product marketing & finance",
        "metric": "Benefits engagement → signup; report generation",
        "test": "Compare evidence-led copy with the current section and review metric interpretation with prospective users."
      },
      {
        "id": "board-section-6",
        "title": "Board reporting workflow",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-board-6",
          "label": "Board Reporting · Board reporting workflow",
          "alt": "Actual AttributeIQ Board Reporting page: Board reporting workflow",
          "date": "21 December 2026"
        },
        "strengths": [
          "The four steps explain sync, quarter aggregation, attribution and PPTX export.",
          "The workflow acknowledges review and editing before presenting."
        ],
        "observation": "The copy does not make the customer’s configuration work clear, including fiscal period, deal stages and currency. GA4 and CRM refresh intervals differ.",
        "barrier": "A buyer must understand whether they can produce a report that matches their executive reporting conventions.",
        "changes": [
          "Summarise required connections, reporting-period configuration and eligible plan before the steps.",
          "Clarify actual source refresh schedules, stage and currency handling, missing-data treatment and reporting definitions.",
          "Make review and edit before export an explicit first-use workflow; link supported setup instructions."
        ],
        "owner": "Product & onboarding",
        "metric": "Signup → connected sources → first report generated",
        "test": "Track prerequisite completion, report creation and discrepancies reported by users."
      },
      {
        "id": "board-section-7",
        "title": "Frequently asked questions",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-board-7",
          "label": "Board Reporting · Frequently asked questions",
          "alt": "Actual AttributeIQ Board Reporting page: Frequently asked questions",
          "date": "21 December 2026"
        },
        "strengths": [
          "The FAQ addresses board-level KPIs, CRM compatibility and data freshness.",
          "Setup timing and the distinction from dashboards are covered."
        ],
        "observation": "The FAQ claims “cause-and-effect” from journey evidence and suggests setup takes less than 15 minutes. HubSpot-only support and six-hour sync are important buyer qualifications that appear late.",
        "barrier": "A finance-conscious CMO may not trust a tool that overstates proof or hides the practical prerequisites.",
        "changes": [
          "Replace causal language with observed journeys and clearly defined attribution.",
          "Move HubSpot-only support, eligible plan and actual data refresh expectations near the hero and trial CTA.",
          "Clarify setup estimates versus report availability; link to the report review and export instructions."
        ],
        "owner": "Product marketing & product",
        "metric": "FAQ-engaged visitors → signup; first report available",
        "test": "Measure FAQ clicks, readiness support requests and report activation."
      },
      {
        "id": "board-section-8",
        "title": "Final trial CTA",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-board-8",
          "label": "Board Reporting · Final trial CTA",
          "alt": "Actual AttributeIQ Board Reporting page: Final trial CTA",
          "date": "21 December 2026"
        },
        "strengths": [
          "The closing section returns to the core board-level outcome.",
          "The free trial and pricing options remain clear."
        ],
        "observation": "The headline is a broad positioning statement rather than a specific first report that the prospect can try to generate.",
        "barrier": "At the end of a long product page, a concrete outcome can make the trial worth the effort.",
        "changes": [
          "Keep the trial and pricing actions.",
          "Test a final headline centred on generating the first draft marketing board report from connected data.",
          "Repeat no-card terms and identify the required sources and eligible subscription."
        ],
        "owner": "Growth",
        "metric": "Final CTA → completed signup; first board report generated",
        "test": "Track CTA location through signup and report generation.",
        "example": "Create the first draft of your next marketing board report."
      },
      {
        "id": "board-section-9",
        "title": "Overall recommendations & experiments",
        "priority": "High",
        "phase": 3,
        "evidence": {
          "image": "cro-board-1",
          "label": "Board Reporting · existing page evidence for cross-section review",
          "alt": "Actual AttributeIQ Board Reporting page preview",
          "date": "21 December 2026"
        },
        "strengths": [
          "The deck preview and deal-level evidence distinguish the offer from a conventional dashboard.",
          "The page speaks directly to an executive reporting problem."
        ],
        "observation": "The biggest conversion opportunity is to let prospects evaluate the deliverable quickly, with clear source and reconciliation requirements and no unsupported guarantees of approval or ROI.",
        "barrier": "Buyers should be able to move from understanding the feature to seeing its value on their own data, without unexpected setup or pricing requirements.",
        "changes": [
          "Prioritise CRM eligibility and reporting definitions before testing new messaging.",
          "Consider a clearly labelled sample report download and guided first-deck workflow using existing functionality.",
          "Add a verified customer example of report preparation or reconciliation where available."
        ],
        "owner": "Growth, product marketing & product",
        "metric": "Completed signups per landing-page visitor; activated trials; paid conversion",
        "test": "Instrument the current funnel first. Run changes sequentially or use comparable source cohorts when volumes are too low for an A/B test. Review activation and paid conversion as guardrails; do not infer incremental uplift from CTA clicks alone.",
        "experiments": [
          {
            "name": "Report prerequisites beside trial",
            "hypothesis": "Clear CRM, data and plan requirements should reduce wrong-fit trials.",
            "metric": "Completed signup and connected sources"
          },
          {
            "name": "KPI-first deck preview",
            "hypothesis": "Opening a commercially useful slide makes the deliverable easier to evaluate.",
            "metric": "Preview-to-signup rate"
          },
          {
            "name": "Contextual trial after deck",
            "hypothesis": "A buyer who has explored the report has a clearer reason to try it with their own data.",
            "metric": "Deck-engaged signups"
          },
          {
            "name": "First-report onboarding",
            "hypothesis": "A guided draft report reduces uncertainty about what to do after connecting sources.",
            "metric": "First report generated and exported"
          }
        ]
      }
    ]
  },
  {
    name: "Pricing", path: "/pricing", intent: "Buyers deciding which subscription fits their use case and whether to try the product.",
    objective: "Help customers select the appropriate plan and complete onboarding without uncertainty.",
    findings: [
      {
        "id": "pricing-section-1",
        "title": "Pricing hero and billing promise",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-pricing-1",
          "label": "Pricing · Pricing hero and billing promise",
          "alt": "Actual AttributeIQ Pricing page: Pricing hero and billing promise",
          "date": "21 December 2026"
        },
        "strengths": [
          "The headline differentiates from expensive enterprise attribution products.",
          "Pricing is public and no sales conversation is required to view plans."
        ],
        "observation": "“Cancel anytime” does not explain the treatment of an annual subscription versus monthly billing. The hero also misses the chance to distinguish conversion attribution from CRM-connected revenue attribution.",
        "barrier": "A buyer needs confidence about commercial commitment and product fit before starting a trial.",
        "changes": [
          "Clarify cancellation, renewal and any annual prepayment terms using confirmed billing policy.",
          "Add concise plan-selection cues by use case: GA4-only conversion reporting, CRM-linked revenue reporting, or multiple client accounts.",
          "Surface the confirmed 14-day, no-card trial terms before the pricing cards."
        ],
        "owner": "Pricing & product marketing",
        "metric": "Pricing visitors → completed signup; paid conversion",
        "test": "Compare a billing-clarity hero with current copy; track billing-related support questions.",
        "example": "Try every feature for 14 days. No credit card required; choose a paid plan only if you decide to continue."
      },
      {
        "id": "pricing-section-2",
        "title": "Monthly pricing cards",
        "priority": "High",
        "phase": 1,
        "evidence": {
          "image": "cro-pricing-2",
          "label": "Pricing · Monthly pricing cards",
          "alt": "Actual AttributeIQ Pricing page: Monthly pricing cards",
          "date": "21 December 2026"
        },
        "strengths": [
          "The £89, £149 and £299 monthly prices are clear.",
          "All three plans offer the same trial; the Pro plan visually stands out.",
          "Property limits and major feature differences are visible."
        ],
        "observation": "Descriptions emphasise team size, but a small B2B team that needs HubSpot revenue reporting may require Pro. The trial-to-paid transition is not explained beside the buttons.",
        "barrier": "Prospects may choose a plan that cannot meet their reporting needs or postpone signup to investigate restrictions.",
        "changes": [
          "Position plans around outcomes and make HubSpot-dependent features and property limits explicit.",
          "Add a concise “no card, choose a plan after your trial” line near the trial buttons, consistent with the FAQ.",
          "If supported, preserve plan preference through signup without implying an immediate paid commitment."
        ],
        "owner": "Pricing & growth",
        "metric": "Plan card → signup; activation and paid conversion by plan",
        "test": "Track plan click, cadence and currency through the signup funnel; monitor mismatched-plan support."
      },
      {
        "id": "pricing-section-3",
        "title": "Annual billing and currency selection",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-pricing-annual",
          "label": "Pricing · Annual billing and currency selection",
          "alt": "Actual AttributeIQ Pricing page: Annual billing and currency selection",
          "date": "21 December 2026"
        },
        "strengths": [
          "The toggle enables self-service comparison of pricing cadence.",
          "Annual pricing is displayed with a savings message."
        ],
        "observation": "The annual view displays monthly-equivalent prices (£71, £119 and £239 in GBP). Buyers need the actual annual amount charged, billing terms and renewal conditions, not only an equivalent rate.",
        "barrier": "Uncertainty around affordability and cancellation can cause a buyer to defer trial even though no payment is required at signup.",
        "changes": [
          "Display the verified annual total payable alongside the monthly equivalent, using actual checkout prices and rounding.",
          "Explain when the annual charge is due and how renewal and cancellation work; use the same terms in checkout.",
          "Preserve selected currency and cadence while making clear that the trial itself is free."
        ],
        "owner": "Pricing & engineering",
        "metric": "Annual-toggle users → signup; billing-related abandonment",
        "test": "Track currency and cadence selection, signup completion and later paid checkout; verify all displayed amounts against actual billing."
      },
      {
        "id": "pricing-section-4",
        "title": "Feature comparison table",
        "priority": "Medium",
        "phase": 2,
        "evidence": {
          "image": "cro-pricing-3",
          "label": "Pricing · Feature comparison table",
          "alt": "Actual AttributeIQ Pricing page: Feature comparison table",
          "date": "21 December 2026"
        },
        "strengths": [
          "The comparison table helps technical buyers check features before choosing a plan.",
          "It makes differences in property limits and reporting capabilities visible."
        ],
        "observation": "A long feature checklist requires buyers to translate a product term into a purchase decision. The page has no clearly visible trial action at the end of the comparison.",
        "barrier": "Buyers who finish evaluating the table may have to scroll back to the cards to start a trial.",
        "changes": [
          "Group features around conversion reporting, CRM revenue, buyer intent, board reporting and agency use.",
          "For terms that affect plan selection, define the reporting outcome and prerequisite; make plan labels easy to retain when scrolling.",
          "Add a trial CTA after the comparison and ensure the table works with keyboard navigation and on narrow screens."
        ],
        "owner": "Product marketing & frontend",
        "metric": "Comparison viewers → completed signup",
        "test": "Track comparison depth, relevant feature interactions and signup; test the end-of-table CTA."
      },
      {
        "id": "pricing-section-5",
        "title": "Pricing FAQs and final decision",
        "priority": "High",
        "phase": 2,
        "evidence": {
          "image": "cro-pricing-4",
          "label": "Pricing · Pricing FAQs and final decision",
          "alt": "Actual AttributeIQ Pricing page: Pricing FAQs and final decision",
          "date": "21 December 2026"
        },
        "strengths": [
          "The expanded FAQ explicitly explains no card, access to all features for 14 days and opt-in payment after the trial.",
          "Questions cover Starter versus Pro, annual commitment and HubSpot deal matching."
        ],
        "observation": "The most reassuring trial language is buried near the bottom; no clear final trial action follows the FAQs. Data retention after expiry is not explained in the captured answer.",
        "barrier": "A buyer who finally resolves payment and plan questions should be able to sign up without returning to the top.",
        "changes": [
          "Repeat the confirmed trial expiry and opt-in payment explanation next to the plan cards.",
          "Clarify any data/settings retention and reconnection policy only after confirming the actual product rules.",
          "Add a final trial CTA below the FAQ with the no-card reassurance and optional link to support."
        ],
        "owner": "Pricing & growth",
        "metric": "FAQ viewers → completed signup; paid conversion",
        "test": "Track FAQ opens and final CTA through signup; measure changes in billing and trial-expiry questions.",
        "example": "Start your free trial. No card required, and no automatic paid subscription."
      },
      {
        "id": "pricing-section-6",
        "title": "Overall recommendations & experiments",
        "priority": "High",
        "phase": 3,
        "evidence": {
          "image": "cro-pricing-2",
          "label": "Pricing · existing page evidence for cross-section review",
          "alt": "Actual AttributeIQ Pricing page preview",
          "date": "21 December 2026"
        },
        "strengths": [
          "Prices are public; all plans offer a self-service trial.",
          "The FAQ contains strong payment reassurance."
        ],
        "observation": "The pricing page should make the correct plan obvious, explain billing without ambiguity and provide a clear route into signup after each evaluation step.",
        "barrier": "Buyers should be able to move from understanding the feature to seeing its value on their own data, without unexpected setup or pricing requirements.",
        "changes": [
          "Prioritise plan differentiation by reporting needs and transparent annual billing before changing visual styling.",
          "Consider a lightweight plan recommendation based on GA4, HubSpot and number of properties—not a mandatory questionnaire.",
          "Repeat confirmed no-card terms near trial buttons and add a final action after the FAQs."
        ],
        "owner": "Growth, product marketing & product",
        "metric": "Completed signups per landing-page visitor; activated trials; paid conversion",
        "test": "Instrument the current funnel first. Run changes sequentially or use comparable source cohorts when volumes are too low for an A/B test. Review activation and paid conversion as guardrails; do not infer incremental uplift from CTA clicks alone.",
        "experiments": [
          {
            "name": "Outcome-led plan descriptions",
            "hypothesis": "Buyers can identify the correct reporting tier without translating feature names.",
            "metric": "Completed signup and plan-fit activation"
          },
          {
            "name": "Trial terms beside cards",
            "hypothesis": "No-card and opt-in payment reassurance reduces commitment concerns.",
            "metric": "Plan-card-to-signup rate"
          },
          {
            "name": "Annual total and renewal clarity",
            "hypothesis": "Showing the actual payable amount reduces uncertainty around annual subscriptions.",
            "metric": "Annual-toggle-to-signup and checkout completion"
          },
          {
            "name": "Trial CTA after comparison and FAQs",
            "hypothesis": "Buyers who have completed evaluation can act immediately.",
            "metric": "Comparison/FAQ-engaged signups"
          }
        ]
      }
    ]
  }
];
export const allFindings = pages.flatMap((page, pageIndex) => page.findings.map((finding, findingIndex) => ({ page, pageIndex, finding, findingIndex })));
