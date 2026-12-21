export type Priority = "High" | "Medium";
export type Evidence = { image: string; label: string; alt: string; point?: [number, number]; extra?: string; date?: string };
export type Finding = {
  journey?: { name: string; description: string }[];
  additionalRecommendation?: string;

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
        "observation": "The headline communicates what AttributeIQ tracks, but it doesn’t clearly explain what a marketing team gains from having this information. The supporting copy is quite dense, while the free trial button gives visitors little indication of what they’ll be able to see or achieve after signing up. The animated deal journey would also benefit from being accompanied by real customer evidence.",
        "barrier": "A buyer can understand the proposition without knowing whether their own data is ready or whether they need HubSpot to see revenue. That uncertainty can postpone a trial.",
       
     "changes": [
  "Lead with the commercial benefit of knowing which content and campaigns contribute to pipeline and revenue.",
  "Simplify the supporting copy and explain how GA4 and HubSpot are used.",
  "Replace “Try 14 Days for Free” with “Start your free trial” and retain the interactive demo as the secondary CTA.",
  "Add a verified customer result near the trial button to build confidence before signup."
],

        "example": "See which content and campaigns contribute to your revenue.\n\nConnect GA4 and HubSpot to understand what your buyers engage with before becoming customers.\n\nCTA: Start your free trial\n\n14 days free · No credit card required.",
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
        "observation": "The interactive demo helps visitors understand what AttributeIQ looks like in practice. However, the headline is broad, and the supporting copy doesn’t give visitors a compelling reason to explore each feature. More importantly, there is no clear invitation to try the platform with their own data after exploring the demo.",
        "barrier": "Visitors who have just found the workflow they need may continue browsing instead of starting a trial with their own data.",
        "changes": [
          "Replace the headline with a clearer invitation to explore the product.",
          "Explain how each feature can be used in practice, such as identifying which blog posts appear in closed-won deals or spotting prospects revisiting pricing pages.",
          "Increase the text contrast of inactive demo tabs and give each tab a visible clickable area.",
          "Add a “Start your free trial” button next to the existing feature exploration link across all four demos, with the 14-day trial and no-credit-card messaging directly underneath."
        ],
       "example": "See what AttributeIQ can tell you about your marketing performance.\n\nFrom tracking buyer journeys to reporting on revenue, explore how AttributeIQ works through the interactive demos below.\n\nCTA: Try it with your own data",
       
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
        "observation": "The five-step breakdown helps explain where AttributeIQ’s attribution data comes from. However, the section reads more like technical documentation than a homepage designed for marketing leaders. The code snippets and technical terminology explain how the platform processes data without making it clear what customers need to do themselves.",
        "barrier": "A CMO may interpret the technical depth as implementation complexity, even where the initial account connection is relatively straightforward.",
        "changes": [
          "Replace the headline with “How to get AttributeIQ up and running.”",
          "Replace the code snippets with a simple, step-by-step visual walkthrough showing how users connect their GA4 property to AttributeIQ, integrate HubSpot and begin tracking customer journeys and revenue.",
          "Highlight the estimated setup time and how soon users can expect to see their first attribution results."
        ],
        "example": "How to get AttributeIQ up and running\n\nExplore each step, from connecting your GA4 property and HubSpot account to tracking marketing’s contribution to revenue.",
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
        "observation": "The pricing is transparent, and the three plans cater to different types of customers. However, the plan descriptions don’t adequately explain the circumstances under which someone should choose Starter over Pro. The most important difference, tracking website conversions versus attributing revenue to marketing, is buried within the feature lists.",
        "barrier": "Small B2B teams with HubSpot may assume Starter is sufficient, while other buyers may hesitate because they do not know what happens to access or their data at the end of 14 days.",
        "changes": [
          "Replace the headline with one that helps visitors identify the right plan for their needs.",
          "Make HubSpot-connected revenue attribution a prominent selling point of the Pro plan.",
          "Rewrite each plan description around what customers want to achieve rather than their team size.",
          "Add a short explanation of which plan customers can access during the free trial."
        ],
        "owner": "Pricing & product marketing",
        "metric": "Pricing-section visitors → completed signups; paid conversion",
        "test": "Track pricing card, cadence and selected plan through signup; compare trial completion and activation, with mismatched-plan requests as a guardrail.",
        "example": "Choose the right attribution plan for your business\n\nStarter: Understand which pages and channels contribute to website conversions.\n\nPro: Connect marketing activity to pipeline and revenue in HubSpot.\n\nAgency: Manage attribution and reporting across multiple client accounts."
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
        "observation": "The security badges help establish credibility, but the section focuses more on the infrastructure providers than on how AttributeIQ protects customer data. Before connecting GA4 and HubSpot, marketing teams will want to understand what information the platform accesses, where it is stored and who can access it.",
        "barrier": "A buyer with the authority to access GA4 or CRM data can still abandon signup if they cannot explain the requested access to their security or engineering team.",
        "changes": [
          "Replace the headline with one focused on how customer data is protected.",
          "Add a short explanation of the information AttributeIQ collects from GA4 and HubSpot.",
          "Explain where customer data is hosted and what happens when an integration is disconnected.",
          "Retain the security badges, but clearly distinguish infrastructure provider credentials from AttributeIQ’s own security controls."
        ],
        "owner": "Engineering & product",
        "metric": "Authentication starts → completed signups; security-related support questions",
        "test": "Review actual OAuth permissions against the published explanation. Compare authentication completion and collect qualitative feedback from buyers.",
        "example": "How we protect your marketing and customer data\n\nUnderstand what data AttributeIQ accesses, how it is stored and how we protect the information connected to your account."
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
        "observation": "The FAQs cover several relevant questions about implementation and attribution accuracy. However, they dedicate more attention to technical scenarios than to the immediate concerns someone might have before starting a free trial. Basic questions about trial access, setup requirements and subscription commitments are not immediately visible.",
        "barrier": "A visitor may leave before learning whether their stack is supported or whether the 14-day trial is sufficient for their data volume.",
        "changes": [
          "Introduce a “Free Trial & Pricing” category and make it the default tab.",
          "Explain which features customers can access during the trial and what happens when it expires.",
          "Clarify whether HubSpot, BigQuery or developer support is required to get started.",
          "Add a free trial button below the FAQs to give visitors a clear next step."
        ],
        "owner": "Product marketing & customer success",
        "metric": "FAQ visitors → completed signup; onboarding support requests",
        "test": "Track FAQ interactions and trial completion; check whether common pre-signup questions decline after the changes.",
        "example": "What’s included in the 14-day free trial?\nDo I need HubSpot to use AttributeIQ?\nDo I need a developer to set up AttributeIQ?\nHow soon can I see my first attribution report?\nWhat happens when my free trial ends?"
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
        "observation": "The final CTA reinforces AttributeIQ’s core value and gives visitors another opportunity to start a free trial. However, the “See How It Works” button directs visitors to the documentation page rather than the interactive product demo. This creates an unnecessary detour for visitors who want to explore the product before signing up.",
        "barrier": "At the end of the page, visitors have enough context to act. A vague next step or unexpected documentation destination can introduce a further detour.",
        "changes": [
          "Redirect “See How It Works” to the interactive demo section immediately after the hero.",
          "Rename the secondary CTA to “View interactive demo” for consistency with the hero section.",
          "Standardise the primary CTA to “Start your free trial.”",
          "Replace the headline with a more direct, action-oriented message."
        ],
        "example": "Find out which marketing activities contribute to your revenue\n\nConnect your GA4 and HubSpot data to understand the marketing activity behind your deals.\n\nPrimary CTA: Start your free trial\n\nSecondary CTA: View interactive demo",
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
        "observation": "Rather than optimising individual homepage sections in isolation, I would focus on improving the journey from someone's first visit to their first meaningful experience with AttributeIQ.",
        "barrier": "The biggest risk is losing an interested buyer between evaluating the product and connecting their data. A homepage redesign alone will not resolve that if signup entry, permissions and onboarding remain unclear.",
        "changes": [],
        "experiments": [
          {
            "name": "Product understanding",
            "hypothesis": "Test a clearer, commercially focused hero message.",
            "metric": "Hero CTA click rate"
          },
          {
            "name": "Product evaluation",
            "hypothesis": "Introduce guided demos based on practical marketing use cases.",
            "metric": "Demo engagement and subsequent signups"
          },
          {
            "name": "Trial consideration",
            "hypothesis": "Explain trial access, setup time and data requirements near the CTA.",
            "metric": "Signup initiation rate"
          },
          {
            "name": "Trial signup",
            "hypothesis": "Review the registration process and test removing unnecessary fields or steps.",
            "metric": "Signup completion rate"
          },
          {
            "name": "Product activation",
            "hypothesis": "Introduce a guided onboarding checklist based on the customer’s intended use case.",
            "metric": "First-report completion rate"
          },
          {
            "name": "Paid conversion",
            "hypothesis": "Test onboarding emails based on completed and outstanding setup actions.",
            "metric": "Trial-to-paid conversion rate"
          }
        ],
        "owner": "Growth, product & engineering",
        "metric": "Homepage completed signups, activation and paid conversion",
        "test": "Establish baseline counts and traffic by device/source. Fix verified signup defects first; test one meaningful hypothesis at a time. If volume is insufficient for a reliable A/B test, use usability sessions and comparable cohorts without claiming causal lift.",
        "journey": [
          {
            "name": "Product understanding",
            "description": "Understand what AttributeIQ does and why it matters."
          },
          {
            "name": "Product evaluation",
            "description": "Explore the features, pricing and customer evidence."
          },
          {
            "name": "Trial signup",
            "description": "Create an account without unnecessary friction."
          },
          {
            "name": "Product activation",
            "description": "Connect data and view a meaningful attribution report."
          },
          {
            "name": "Paid subscription",
            "description": "Identify enough ongoing value to become a customer."
          }
        ],
        "additionalRecommendation": "Assess whether the 14-day trial gives customers sufficient time to evaluate the product, particularly businesses with limited conversion volume or no existing historical BigQuery data. A trial that expires before users experience meaningful value could undermine improvements made to the homepage."
      }
    ]
  },
  {
    name: "Multi-Touch Attribution", path: "/features/multi-touch-attribution-software", intent: "B2B marketers looking to understand which marketing activities contribute to pipeline and revenue.",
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
        "observation": "Visitors searching for multi-touch attribution software are likely already familiar with the concept and are evaluating potential providers. However, the hero spends more time explaining the benefits of multi-touch attribution than selling AttributeIQ itself. The headline lacks product differentiation, while the visual teaches visitors how attribution models differ rather than showing what they can actually achieve using the software.",
        "barrier": "A prospect who is uncertain about plan fit, required data or the first useful result is less likely to begin a trial.",
        "changes": [
          "Rewrite the headline to highlight AttributeIQ’s ability to connect individual pages, channels and campaigns to pipeline and revenue.",
          "Use the supporting copy to explain how the platform works with GA4 and HubSpot.",
          "Replace the attribution model comparison with an actual product screenshot showing revenue attribution by page or channel.",
          "Move the existing attribution model comparison further down the page and introduce verified customer evidence near the trial CTA."
        ],
        "owner": "Product marketing",
        "metric": "Landing-page visitor → completed signup; GA4 connection",
        "test": "Compare a readiness-focused hero against the current version; monitor CRM connection and plan-fit queries.",
        "example": "Multi-touch attribution for B2B marketing teams\n\nConnect GA4 and HubSpot to see which pages, campaigns and channels contribute to pipeline and revenue, down to individual deals.\n\nPrimary CTA: Start your free trial\n\nSecondary CTA: View interactive demo"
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
        "observation": "Given that this section immediately follows the hero, the priority should be demonstrating the software in action. Instead, visitors are presented with another explanation of single-touch versus multi-touch attribution, accompanied by a fictional conversation between a CMO and CFO. The scenario feels oversimplified, occupies considerable space and delays access to the interactive product demo.  ",
        "barrier": "Inconsistent figures undermine trust precisely when a buyer is evaluating whether the product can support executive decisions.",
        "changes": [
          "Remove the fictional CMO and CFO conversation and present a wider, interactive version of attributeiq’s multi-touch attribution dashboard, similar to the homepage demo but dedicated to this feature.",
          "Use a white background to create visual separation from the dark hero section and improve dashboard readability.",
          "Allow visitors to explore page-level and channel-level attribution, apply filters and open individual customer journeys using clearly labelled sample data.",
          "Position a “Start your free trial” button directly below the interactive dashboard."
        ],
        "owner": "Product marketing & finance",
        "metric": "Comparison-engaged visitors → completed signups",
        "test": "Track section exposure, trial initiation and completion; check revised numbers and claims with product before release.",
        "example": "Explore AttributeIQ’s multi-touch attribution dashboard\n\nSwitch between pages and channels, compare attribution results and explore the customer journeys behind each conversion.\n\nCTA: Start your free trial"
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
        "observation": "With the proposed interactive product demo positioned immediately after the hero, this section would become redundant. Retaining two demonstrations of the same feature would unnecessarily extend the page without introducing additional value to visitors evaluating the software.",
        "barrier": "A visitor may experiment with filters without understanding what the same report could reveal about their own site.",
        "changes": [
          "Remove this section once the redesigned interactive demo is implemented.",
          "Incorporate any useful functionality from the existing demo into the new version.",
          "Update all interactive demo CTA links to point to the new section directly below the hero."
        ],
        "owner": "Product & growth",
        "metric": "Walkthrough engagement → completed signups",
        "test": "Track tab selection, filter use and downstream signup; test a contextual CTA against the current position."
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
        "observation": "The Journey Explorer is already accessible through the proposed interactive demo, making a separate demonstration unnecessary. At this stage, visitors will have seen what the software does and how they can use it. The next logical step is to explain what getting started involves, which integrations are required and how quickly they can expect to see attribution data from their own accounts.",
        "barrier": "Buyers need to know whether their current tracking stack can reproduce this workflow before committing to signup.",
        "changes": [
          "Remove the standalone Journey Explorer section and retain its functionality within the main interactive demo.",
          "Replace this section with a practical, step-by-step setup walkthrough showing how to connect GA4, configure HubSpot and access attribution reports.",
          "Use screenshots of the actual onboarding process to demonstrate what each step involves.",
          "Highlight the estimated setup time, account permissions, technical requirements and expected availability of initial data.",
          "Include a free trial CTA immediately after the setup walkthrough."
        ],
        "owner": "Product marketing & onboarding",
        "metric": "Deal-example viewers → signup; first journey viewed",
        "test": "Review signup interviews and measure first meaningful journey view among visitors who engage with the section.",
        "example": "Getting started with multi-touch attribution\n\nHere’s what’s involved in connecting your existing marketing and sales data to AttributeIQ.\n\nStep 1: Connect your GA4 property\n\nStep 2: Connect HubSpot and configure deal matching\n\nStep 3: Explore your attribution reports\n\nCTA: Start your free trial"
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
        "observation": "The section repeats benefits already demonstrated through the hero and proposed interactive demo. It also relies on hypothetical scenarios and broad marketing claims rather than evidence of how customers have used AttributeIQ to improve their reporting and decision-making.",
        "barrier": "Unqualified claims can create scepticism and attract users expecting outcomes the product cannot guarantee.",
        "changes": [
          "Remove the existing four-benefit section and replace it with a featured customer case study.",
          "Present the customer’s original attribution challenge, how they implemented AttributeIQ and what they discovered.",
          "Include verified performance data and actual product screenshots from the case study, where available.",
          "Add a link to the full case study alongside a free trial CTA."
        ],
        "owner": "Product marketing",
        "metric": "Benefit-section visitors → completed signups; qualified activations",
        "test": "Compare evidence-led versus benefit-led copy; review trial feedback for mismatched expectations.",
        "example": "How marketing teams use AttributeIQ in practice\n\nSee how businesses use multi-touch attribution to understand their marketing performance and inform budget decisions."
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
        "observation": "The technical process has already been addressed through the proposed setup walkthrough and interactive demo. Repeating how AttributeIQ collects, processes and analyses data adds unnecessary length to the page. At this stage, visitors who have explored the product and reviewed customer evidence are more likely to want to understand pricing, available plans and which subscription meets their attribution requirements.",
        "barrier": "Buyers may postpone signup if they cannot assess the work needed from marketing operations or engineering.",
        "changes": [
          "Remove the existing process section and replace it with the pricing section from the homepage.",
          "Display the Starter, Pro and Agency plans alongside their monthly and annual pricing.",
          "Clearly distinguish between website conversion attribution available on Starter and HubSpot-connected revenue attribution available on Pro.",
          "Explain which features customers can access during the 14-day free trial.",
          "Include a free trial CTA within each pricing card and a link to the full feature comparison."
        ],
        "owner": "Product & onboarding",
        "metric": "Completed signup → GA4 connected; first report viewed",
        "test": "Measure onboarding drop-off by connection step and record time to first available report.",
        "example": "Choose the right multi-touch attribution plan for your business\n\nCompare pricing and features based on your reporting requirements, data integrations and the number of accounts you manage."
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
        "observation": "The FAQs focus heavily on educating visitors about multi-touch attribution rather than helping them evaluate AttributeIQ as a software provider. Questions about attribution models and marketing mix modelling are better suited to informational articles. At this stage, visitors are more likely to have specific concerns about product compatibility, reporting accuracy, subscription plans and trial requirements.",
        "barrier": "Buyers can abandon the earlier trial CTA before reaching the conditions that answer their objections.",
        "changes": [
          "Reduce the number of introductory questions about multi-touch attribution and move them to relevant educational articles.",
          "Prioritise product-specific questions that help visitors determine whether AttributeIQ meets their reporting requirements.",
          "Address potential limitations around historical data, unmatched contacts and attribution accuracy.",
          "Include questions about pricing, CRM compatibility and what customers can achieve during the free trial."
        ],
        "owner": "Product marketing & product",
        "metric": "FAQ-engaged visitors → signup; setup-support questions",
        "test": "Log FAQ opens and link clicks; measure signup completion and changes in readiness-related support.",
        "example": "What does AttributeIQ offer that GA4 attribution reporting doesn’t?\nWhich attribution models does AttributeIQ support?\nCan I use AttributeIQ without a HubSpot account?\nCan I access my historical GA4 data?\nHow does AttributeIQ handle unmatched customer journeys?\nWhich subscription includes revenue attribution?\nHow soon can I see my first attribution report?\nWhat can I realistically achieve during my 14-day free trial?"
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
        "observation": "The final CTA repeats the benefits of multi-touch attribution rather than giving visitors a compelling reason to try AttributeIQ. After exploring the product demo, setup requirements and proposed pricing section, visitors should be encouraged to connect their accounts and begin collecting attribution data.",
        "barrier": "The last decision point is a chance to turn interest into an actual product evaluation.",
        "changes": [
          "Replace the abstract headline with a direct invitation to try the software.",
          "Focus the supporting copy on connecting existing accounts and beginning to track customer journeys, without implying immediate access to historical attribution data.",
          "Standardise the primary CTA to “Start your free trial.”",
          "Redirect the secondary CTA to the interactive demo section rather than taking visitors to a separate pricing page."
        ],
        "owner": "Growth",
        "metric": "Final CTA visitors → completed signup",
        "test": "Track final CTA separately from the hero; compare signup and activation rates.",
        "example": "Start tracking what contributes to your pipeline and revenue\n\nConnect your GA4 and HubSpot accounts and begin tracking how pages, campaigns and channels contribute to revenue\n\nPrimary CTA: Start your free trial\n\nSecondary CTA: View interactive demo"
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
        "observation": "The Slack preview shows a recognisable sales workflow and gives the hero a practical focus. Some wording could nevertheless imply that AttributeIQ observes competitor research outside the customer’s own website. Clarify that signals come from tracked first-party activity and available contact matches, distinguish alert timing from HubSpot refresh intervals, and explain the supported CRM and plan before a visitor starts a trial.",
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
        "observation": "The contrast between an unprepared sales conversation and one informed by engagement makes the feature easy to understand. The example should not imply that observing those visits guarantees a successful conversation or sale. Show how the information helps reps prepare useful follow-up material without confronting prospects with their browsing history, then give buyers an opportunity to configure a comparable alert.",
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
        "observation": "The interactive contact list is a strong way to demonstrate what a sales team could see. The headline about identifying every anonymous visitor goes further than the matching process can support. Explain which visitors can be linked to known contacts, what remains anonymous and why. Then invite someone exploring the sample contacts to see what coverage their own website can provide.",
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
        "observation": "The example rules make the alerts feel applicable to a real sales process. Before a buyer connects Slack, however, they need to understand how the rules are configured, when CRM information is refreshed and how unwanted repeat alerts can be managed. A supported first-rule template and test notification would make the trial more useful than simply promising real-time alerts.",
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
        "observation": "Shared engagement context and timely follow-up are credible reasons for a revenue team to evaluate the product. The benefits are less convincing when they imply stronger sales outcomes without supporting evidence. Distinguish observed activity from inferred buying intent and make the trial about finding out whether the team’s own contacts produce signals worth acting on.",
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
        "observation": "The four-step workflow explains how identification, journey capture, CRM synchronisation and alerting fit together. The practical requirements deserve more attention: the necessary tracking configuration, HubSpot access and optional Slack permissions. Buyers also need to know that the first useful alert depends on qualifying activity and available matches, rather than assuming that every visit can be identified as soon as they sign up.",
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
        "observation": "The FAQ answers the distinction between first-party and third-party intent and explains supported integrations and pricing. These are important buying criteria, not just questions for the bottom of the page. Put the HubSpot and eligible-plan requirements beside the trial offer, and make sure contact limits and alert timing reflect the actual subscription and product behaviour.",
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
        "observation": "The closing headline addresses a legitimate concern about setup time, but starting to track intent within a day is not the same as receiving a useful live buying signal. The latter depends on configuration and qualifying activity. A clearer first task would be to connect the supported CRM, configure one rule and test delivery where the product supports it.",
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
        "observation": "The sample £63,400 journey helps buyers understand the level of detail AttributeIQ can provide. What is less obvious is whether their own GA4 data can produce that journey, or whether the deal example requires HubSpot. Explain the difference near the trial CTA and let interested buyers jump directly to the existing interactive walkthrough rather than expecting them to commit before exploring it.",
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
        "observation": "The CEO conversation is a useful way to explain why journey-level evidence matters for content planning. The hypothetical decision to double case-study expenditure, however, goes beyond what the observed touches establish. Make the distinction between content appearing in successful deals and content causing additional revenue, and connect the example to a practical trial task or documented customer evidence.",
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
        "observation": "The contact selector and anonymous example are valuable because visitors can see distinct journeys rather than a static dashboard. The 47 conversions and other aggregate figures need context, and the preview could guide buyers towards a useful comparison. After someone has explored a known and anonymous journey, offer a direct route to evaluate their own data, with export and matching conditions clearly explained.",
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
        "observation": "Group-level patterns give marketing leaders a reason to look beyond individual deals. The displayed counts and revenue values are harder to interpret without a defined reporting period, eligible population and explanation of any overlap between patterns. Before encouraging buyers to use this report for planning, clarify what the numbers represent and invite them to examine recurring patterns in their own journeys.",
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
        "observation": "The use cases connect journeys to relevant decisions around content, sales and expansion. Some of the illustrated future revenue figures, including £180K and £94K, risk creating expectations that the underlying observations cannot substantiate. Make those scenarios unmistakably illustrative, or remove unsupported projections, and use the existing trial invitation to encourage a concrete journey review.",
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
        "observation": "The workflow provides useful technical context about GA4 capture, HubSpot matching and journey assembly. For a buyer contemplating a trial, it needs a clearer distinction between connecting an account and obtaining a meaningful historical journey. Explain which events were collected, how identifiers are matched and what cannot be reconstructed, so buyers can judge whether their own tracking is ready.",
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
        "observation": "The FAQ covers GA4-only use, CRM integration and attribution windows, which are important when comparing products. A visitor could still reach signup without seeing those qualifications. Bring the essential information forward, distinguish the time to connect accounts from time to useful data, and explain historical coverage without implying that any example lookback period is guaranteed.",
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
        "observation": "The closing CTA offers a free trial with clear pricing access and no card requirement. What would make it more compelling is a practical outcome that follows naturally from the page: opening a conversion journey and inspecting the pages that preceded it. Explain what data is needed for that first task, particularly when someone wants to trace a closed deal rather than a website conversion.",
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
        "observation": "The board-deck preview immediately gives marketing leaders something concrete to evaluate, and the trial offer is visible. The hero does not establish which data sources make the showcased report possible or distinguish quick deck generation from a proper finance review. Explain the GA4 and HubSpot requirements and editable PPTX output, then let buyers explore the existing sample before deciding to connect their own data.",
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
        "observation": "The manual-versus-automated comparison reflects a familiar reporting problem: pulling figures from several systems and reconciling them before a board meeting. Marking the generated report as approved or an exact CRM match implies that automation has resolved issues that may still need human review. A review-ready report, with clear handling of discrepancies and incomplete data, is a more credible reason to try the product.",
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
        "observation": "The interactive deck is one of the strongest evaluation tools on this page because it shows the actual reporting format. Starting on the cover slide delays the more useful commercial information, and there is no obvious trial invitation after exploring the deck. Direct attention to the KPI or channel slide first, explain the sample export and make generating a report with connected data the natural next step.",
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
        "observation": "The £142K example helps explain how a board figure can be traced to a deal journey. The difficulty is that the same complete trail cannot be assumed for every opportunity, and the deal value is not necessarily the amount attributable to marketing. Clarify the data coverage and revenue definitions so a prospective user can judge whether the output will hold up in a finance conversation.",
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
        "observation": "The four benefits address real concerns around reporting time, team alignment and budget defence. The sample ratios of 59x, 38x and 27x, alongside an exact reconciliation and rapid export, need clearer context. Influenced revenue relative to spend is not necessarily incremental ROI. Distinguish illustrative outputs from verified results so buyers can evaluate the reporting tool without being asked to accept unsupported performance claims.",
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
        "observation": "The reporting workflow explains how connected data becomes a deck and acknowledges that the report can be reviewed and edited. The customer still needs to understand reporting period, source refresh timing, currency, deal stages and missing-data treatment. Those details determine whether the output fits their existing reporting process, so make them part of the initial setup expectations rather than leaving them to discovery during the trial.",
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
        "observation": "The FAQ answers practical questions about reporting KPIs, supported CRMs and data freshness. Its most commercially important answers are buried late in the page, while references to cause-and-effect and rapid setup need qualification. Bring the HubSpot and reporting eligibility requirements forward and explain that journey evidence supports attribution analysis, while the resulting board report still requires appropriate review.",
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
        "observation": "The final section gives the CMO another straightforward route into the trial, with pricing still accessible. Rather than repeating the general promise of defensible marketing impact, it could give visitors a tangible first deliverable: the draft of their next board report. Set expectations around the connected data needed to generate it and make clear that the report remains subject to review.",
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
        "observation": "Publishing prices without a sales conversation makes the product easier to evaluate. The billing promise could be clearer, particularly the meaning of “Cancel anytime” for annual versus monthly subscriptions. Give buyers a short indication of which plan fits their reporting needs and bring the confirmed no-card trial terms into view before they start comparing prices.",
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
        "observation": "The £89, £149 and £299 monthly plans are easy to compare at first glance. The more important decision, however, is which reporting capabilities a buyer needs, not simply how large their team is. Make GA4-only and HubSpot-connected revenue reporting more explicit, and explain beside each trial button that no immediate payment is required, consistent with the existing FAQ.",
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
        "observation": "The annual toggle makes it easy to see monthly-equivalent prices and potential savings. A buyer evaluating an annual commitment also needs to know the full amount that would be charged, when payment is due and how renewal and cancellation work. Display verified annual totals alongside the equivalents while making clear that starting a free trial is not the same as selecting a paid subscription.",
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
        "observation": "The detailed table is helpful once buyers are narrowing down a plan, but a long list of features makes it harder to understand the practical differences. Organise the comparison around reporting outcomes and prerequisites. Once someone has worked through the table, give them an immediate opportunity to start a trial instead of requiring them to return to the pricing cards.",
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
        "observation": "The FAQ contains some of the strongest reassurance on the page: all features are available for 14 days, no card is required and a paid subscription is opt-in. That information should appear beside the pricing cards, not only in a late-stage answer. A final trial action after the FAQs would also let buyers act immediately once their remaining questions have been resolved.",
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
      }
    ]
  }
];
export const allFindings = pages.flatMap((page, pageIndex) => page.findings.map((finding, findingIndex) => ({ page, pageIndex, finding, findingIndex })));
