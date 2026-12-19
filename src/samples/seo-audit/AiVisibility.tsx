import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import ExcelJS from 'exceljs';
import { PREVIOUS_PRIORITY_RESEARCH } from './KeywordAuditData';
import './AiVisibility.css';
import './KeywordPriorities.css';
import './AiVisibilityAudit.css';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type PlatformKey = 'chatgpt' | 'gemini' | 'perplexity' | 'aio';
type Status = 'recommended' | 'listed' | 'passing' | 'absent';
type Priority = 'High' | 'Medium' | 'Low';
type Stage =
  | 'Vendor shortlist'
  | 'Switching'
  | 'Pricing'
  | 'Feature fit';
type MoveType =
  | 'Backlinks'
  | 'Digital PR'
  | 'Partners'
  | 'Reviews'
  | 'Community'
  | 'Expert content';

type Result = {
  s: Status;
  pos?: [number, number]; // [illustrative position, number of vendors named]
  said?: string; // simulated direct answer excerpt, not a captured response
  also?: string[]; // other vendors named in the same answer
  cited?: string; // hypothetical AttributeIQ citation, not captured
  gap?: string; // what is thin or missing in that answer
};


type Fix = {
  action: 'Create' | 'Improve';
  title: string;
  text: string;
  ref?: string;
};



type Move = { type: MoveType; title: string; text: string };
type Prompt = {
  id: string;
  stage: Stage;
  buyer: string;
  keywords: string[];
  prompt: string;
  // Order matches PLATFORMS: ChatGPT, Gemini, Perplexity, AI Overviews
  results: [Result, Result, Result, Result];
  priority: Priority;
  why: string;
  fix: Fix[];
  moves: Move[];
};

/* ------------------------------------------------------------------ */
/* Reference data                                                      */
/* ------------------------------------------------------------------ */

const PLATFORMS: { key: PlatformKey; name: string; short: string }[] = [
  { key: 'chatgpt', name: 'ChatGPT', short: 'GPT' },
  { key: 'gemini', name: 'Gemini', short: 'GEM' },
  { key: 'perplexity', name: 'Perplexity', short: 'PPX' },
  { key: 'aio', name: 'AI Overviews', short: 'AIO' },
];


const LOGO_DEV_PUBLIC_KEY = 'pk_KnI5jJk1QmKibGPEWPdFjw';

const PLATFORM_LOGO_DOMAINS: Record<PlatformKey, string> = {
  chatgpt: 'chatgpt.com',
  gemini: 'gemini.google.com',
  perplexity: 'perplexity.ai',
  aio: 'google.com',
};

function PlatformLogo({
  platform,
}: {
  platform: PlatformKey;
}) {
  const [failed, setFailed] = useState(false);

  const domain = PLATFORM_LOGO_DOMAINS[platform];
  const label = PLATFORMS.find((item) => item.key === platform);

  const src =
    `https://img.logo.dev/${domain}` +
    `?token=${encodeURIComponent(LOGO_DEV_PUBLIC_KEY)}` +
    '&size=48&format=png&retina=true&theme=light&fallback=404';

  return (
    <span className="av-platform-logo" aria-hidden="true">
      {failed ? (
        <span className="av-logo-fallback">
          {label?.short}
        </span>
      ) : (
        <img
          src={src}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}


const STAGES: Stage[] = [
  'Vendor shortlist',
  'Switching',
  'Pricing',
  'Feature fit',
];

const STATUS_LABEL: Record<Status, string> = {
  recommended: 'Recommended',
  listed: 'Named',
  passing: 'Passing mention',
  absent: 'Not mentioned',
};

/* ------------------------------------------------------------------ */
/* Prompt data                                                         */
/*                                                                     */
/* IMPORTANT: every `results` entry below is an ILLUSTRATIVE SAMPLE     */
/* showing how a live audit is reported. Replace with logged            */
/* observations (platform, date, geography, cited sources) before       */
/* drawing any conclusion.                                              */
/* ------------------------------------------------------------------ */

const RAW: (Omit<Prompt, "id" | "keywords"> & { keyword: string })[] = [
  {
    "keyword": "cometly alternatives",
    "stage": "Switching",
    "buyer": "Head of Demand Generation",
    "prompt": "What are the best Cometly alternatives for B2B SaaS teams that need to connect paid and organic marketing to qualified pipeline, not just conversions?",
    "why": "This is the first priority because it has 13,515 measured search impressions and zero clicks in the supplied Search Console period. A buyer asking an AI tool wants a credible shortlist and evidence of pipeline attribution, so an undifferentiated alternatives list is unlikely to help them decide.",
    "priority": "High",
    "results": [
      {
        "s": "listed",
        "gap": "Demonstrate how marketing interactions are joined to opportunities and revenue.",
        "also": [
          "HockeyStack",
          "Dreamdata",
          "Ruler Analytics"
        ],
        "pos": [
          3,
          6
        ],
        "said": "AttributeIQ is another option to evaluate if your focus is B2B marketing attribution rather than ecommerce ad performance. Check how it connects marketing touchpoints with qualified opportunities in your CRM."
      },
      {
        "s": "absent",
        "gap": "Differentiate B2B pipeline measurement from ecommerce conversion tracking.",
        "also": [
          "HockeyStack",
          "Triple Whale",
          "Ruler Analytics"
        ]
      },
      {
        "s": "recommended",
        "gap": "Substantiate the product fit with a dated comparison and documented workflow.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Ruler Analytics"
        ],
        "pos": [
          2,
          5
        ],
        "said": "For a B2B SaaS team looking to connect paid and organic marketing to pipeline, I’d shortlist AttributeIQ alongside Dreamdata and HockeyStack. Confirm that it supports your CRM and the attribution models you need before making a decision.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Check whether the comparison page is discoverable and answers the criteria independently.",
        "also": [
          "HockeyStack",
          "Ruler Analytics"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Cometly alternatives comparison",
        "text": "Place a concise buyer-fit answer above the fold. Compare CRM connectivity, touchpoint capture, reporting scope, setup requirements and pricing transparency using dated primary sources.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "A verified CRM-to-pipeline walkthrough",
        "text": "Show one end-to-end example linking an ad click and organic visit to a qualified opportunity, with anonymised data and limitations."
      }
    ],
    "moves": [
      {
        "type": "Reviews",
        "title": "Independent vendor evaluation",
        "text": "Ask relevant software reviewers to assess AttributeIQ using the same evaluation criteria as other tools. Invite authentic customer feedback; never condition it on positive reviews."
      },
      {
        "type": "Expert content",
        "title": "Comparison methodology",
        "text": "Offer a reusable B2B attribution evaluation checklist to demand generation communities and editors."
      }
    ]
  },
  {
    "keyword": "ruler analytics alternatives",
    "stage": "Switching",
    "buyer": "Marketing Operations Lead",
    "prompt": "Which Ruler Analytics alternatives work well for B2B teams using a CRM to track individual leads, touchpoints and closed-won revenue?",
    "why": "The search already averaged position 3.58 with 908 impressions and no clicks. The priority is to answer the lead-to-revenue workflow clearly and distinguish which buyer requirements AttributeIQ can genuinely meet.",
    "priority": "High",
    "results": [
      {
        "s": "absent",
        "gap": "Show how attributed leads become qualified opportunities rather than stopping at form fills.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "WhatConverts"
        ]
      },
      {
        "s": "listed",
        "gap": "State supported integrations and any limitations.",
        "also": [
          "HockeyStack",
          "Dreamdata",
          "WhatConverts"
        ],
        "pos": [
          4,
          5
        ],
        "said": "AttributeIQ is worth exploring if your main objective is to understand which marketing channels contribute to B2B pipeline and revenue. Before switching from Ruler Analytics, confirm its CRM integrations and how it handles offline conversions."
      },
      {
        "s": "passing",
        "gap": "Explain how the product differs for CRM-based revenue tracking.",
        "also": [
          "Dreamdata",
          "HockeyStack"
        ],
        "said": "AttributeIQ also publishes a comparison of Ruler Analytics alternatives, which may be useful when building your initial shortlist.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Make selection criteria explicit and verify product claims.",
        "also": [
          "WhatConverts",
          "Dreamdata"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Ruler Analytics alternatives guide",
        "text": "Add an evidence-based table covering lead identity, CRM matching, attribution models, offline conversion support, implementation effort and buyer fit. Mark unknown capabilities as such.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Lead-to-closed-won reporting example",
        "text": "Document a sample lead becoming an opportunity and closed-won deal; clarify what happens when identifiers or tracking consent are missing."
      }
    ],
    "moves": [
      {
        "type": "Partners",
        "title": "CRM implementation partners",
        "text": "Explore a co-authored integration walkthrough with an eligible CRM specialist, using tested configuration steps."
      },
      {
        "type": "Community",
        "title": "Marketing operations troubleshooting",
        "text": "Share a useful checklist for attribution gaps in CRM handoffs through approved practitioner discussions."
      }
    ]
  },
  {
    "keyword": "buyer intent software",
    "stage": "Feature fit",
    "buyer": "Head of Growth",
    "prompt": "What buyer intent software should a B2B SaaS team use to identify accounts showing purchase intent and connect those signals to marketing and sales activity?",
    "why": "The commercial objective is to earn a shortlist position for account-level intent, not simply to be named as an analytics tool. The product page must distinguish observed first-party behaviour from inferred or third-party intent signals.",
    "priority": "High",
    "results": [
      {
        "s": "absent",
        "gap": "Show whether the product identifies accounts, individuals or both, and how signals are collected.",
        "also": [
          "6sense",
          "Demandbase",
          "Factors.ai"
        ]
      },
      {
        "s": "absent",
        "gap": "Avoid implying access to third-party signals unless documented.",
        "also": [
          "6sense",
          "Demandbase",
          "Leadfeeder"
        ]
      },
      {
        "s": "absent",
        "gap": "Demonstrate signal freshness, account matching and onward workflow.",
        "also": [
          "Factors.ai",
          "Demandbase"
        ]
      },
      {
        "s": "absent",
        "gap": "Explain buyer fit relative to dedicated intent-data platforms.",
        "also": [
          "6sense",
          "Demandbase"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Buyer intent software product page",
        "text": "Include an annotated product view, supported signal types, account identification method, CRM actions, privacy considerations and known limitations.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "From intent signal to qualified account",
        "text": "Show a realistic account prioritisation workflow with examples of both high-intent and low-intent activity; avoid implying intent guarantees a purchase."
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Intent signal evaluation framework",
        "text": "Publish a comparison of first-party and third-party intent signals with a practical evaluation checklist."
      },
      {
        "type": "Community",
        "title": "Demand generation practitioner workshop",
        "text": "Offer a workshop on validating intent signals against sales outcomes rather than treating them as qualified leads."
      }
    ]
  },
  {
    "keyword": "dreamdata alternatives",
    "stage": "Switching",
    "buyer": "VP Marketing",
    "prompt": "What Dreamdata alternatives should a B2B SaaS marketing team evaluate if it wants reliable revenue attribution, manageable setup and transparent total cost?",
    "why": "Buyers switching from an established platform need a migration decision, not a cheaper-is-better claim. Demonstrating setup effort, data reconciliation and evidence of reports is more valuable than adding more vendor names.",
    "priority": "High",
    "results": [
      {
        "s": "listed",
        "gap": "Add documented onboarding and data-mapping requirements.",
        "also": [
          "HockeyStack",
          "CaliberMind",
          "Ruler Analytics"
        ],
        "pos": [
          5,
          6
        ],
        "said": "AttributeIQ is another B2B attribution platform to consider, particularly if you are evaluating how marketing contributes to pipeline and revenue. Request a demo to understand its implementation process and reporting capabilities."
      },
      {
        "s": "absent",
        "gap": "Clarify product scope with verifiable proof.",
        "also": [
          "HockeyStack",
          "CaliberMind"
        ]
      },
      {
        "s": "listed",
        "gap": "Distinguish published pricing from quote-based costs.",
        "also": [
          "HockeyStack",
          "Ruler Analytics",
          "CaliberMind"
        ],
        "pos": [
          3,
          5
        ],
        "said": "For a team comparing Dreamdata with other attribution platforms, AttributeIQ is worth including in the evaluation. Ask for a detailed breakdown of onboarding, integrations and ongoing costs, rather than comparing subscription prices alone.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Add transparent comparison methodology and last-updated dates.",
        "also": [
          "HockeyStack",
          "Ruler Analytics"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Dreamdata alternatives guide",
        "text": "Compare data sources, attribution models, integrations, implementation assumptions and quote-based pricing where public prices are unavailable.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Migration readiness checklist",
        "text": "Cover historical data retention, event naming, CRM field mapping, tracking continuity and reconciliation of reports before cutover."
      }
    ],
    "moves": [
      {
        "type": "Digital PR",
        "title": "Migration case study",
        "text": "With customer consent, document a real attribution implementation or migration and its verified outcomes, including what did not transfer."
      },
      {
        "type": "Reviews",
        "title": "Authentic onboarding feedback",
        "text": "Invite existing customers to describe actual setup requirements and reporting workflows in independent reviews."
      }
    ]
  },
  {
    "keyword": "hockeystack alternatives",
    "stage": "Switching",
    "buyer": "VP Growth",
    "prompt": "Which HockeyStack alternatives are worth evaluating for B2B SaaS revenue attribution and marketing reporting, especially if a team wants to understand its implementation effort?",
    "why": "A buyer assessing HockeyStack alternatives often compares reporting scope, integrations and implementation effort. AttributeIQ needs to prove the use cases it supports instead of relying on broad assertions of feature parity.",
    "priority": "High",
    "results": [
      {
        "s": "absent",
        "gap": "Document which marketing and revenue reporting use cases the product supports.",
        "also": [
          "Dreamdata",
          "CaliberMind",
          "Factors.ai"
        ]
      },
      {
        "s": "passing",
        "gap": "Separate native features from integrations or planned capabilities.",
        "also": [
          "Dreamdata",
          "CaliberMind"
        ],
        "said": "You could also explore AttributeIQ if your primary requirement is B2B marketing attribution, although I’d check its reporting features against your specific requirements."
      },
      {
        "s": "listed",
        "gap": "Show actual prerequisites and steps rather than an unsupported implementation time.",
        "also": [
          "Dreamdata",
          "Factors.ai",
          "Ruler Analytics"
        ],
        "pos": [
          4,
          6
        ],
        "said": "AttributeIQ is a potential alternative to HockeyStack for B2B marketing teams focused on revenue attribution. Compare the available data sources, CRM integrations and reporting workflows, and ask to see an actual implementation before deciding.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Clarify product differentiation in concise, independently checkable text.",
        "also": [
          "Dreamdata",
          "CaliberMind"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "HockeyStack alternatives guide",
        "text": "Use one primary guide for plural and singular variants. Compare supported workflows, event capture, data sources and reporting capabilities with primary evidence.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Implementation scope and readiness guide",
        "text": "Show the steps, role ownership and prerequisites for a representative integration; publish timing only when backed by a real implementation."
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Revenue reporting evaluation checklist",
        "text": "Contribute the practical checklist to RevOps or marketing operations publications."
      },
      {
        "type": "Reviews",
        "title": "Workflow-specific buyer evidence",
        "text": "Request authentic reviews discussing data integrations, deployment and reporting usability."
      }
    ]
  },
  {
    "keyword": "marketing attribution platform",
    "stage": "Vendor shortlist",
    "buyer": "CMO",
    "prompt": "Which marketing attribution platforms help B2B marketing leaders understand which channels contribute to pipeline and revenue, rather than relying on last-click reports?",
    "why": "This is a core category opportunity. AI answers should be able to explain what AttributeIQ does, which teams it fits, how it calculates attribution and what its outputs mean. Category clarity matters more than publishing another glossary article.",
    "priority": "High",
    "results": [
      {
        "s": "listed",
        "gap": "Define supported models and reporting outputs.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "CaliberMind"
        ],
        "pos": [
          5,
          7
        ],
        "said": "AttributeIQ is another platform to evaluate if your team wants to understand marketing’s contribution to B2B pipeline and revenue. Look closely at its supported attribution models and how it connects to your CRM."
      },
      {
        "s": "absent",
        "gap": "Clarify product category and applicable buyer requirements.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Adobe Marketo Measure"
        ]
      },
      {
        "s": "passing",
        "gap": "Add a worked example connecting channel touches to pipeline.",
        "also": [
          "Dreamdata",
          "Ruler Analytics"
        ],
        "said": "AttributeIQ describes a multi-touch attribution offering for marketing teams. Check the product documentation to determine whether it supports the channel and revenue reporting you need.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Improve discoverability and independent category coverage.",
        "also": [
          "HockeyStack",
          "Dreamdata"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Multi-touch attribution product page",
        "text": "Give a direct description of product fit, supported models, data sources, integration requirements and what reports can and cannot establish.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Sample pipeline attribution report",
        "text": "Provide a reproducible example showing touchpoints, credit allocation and CRM outcomes, including assumptions and non-causal interpretation."
      }
    ],
    "moves": [
      {
        "type": "Reviews",
        "title": "Consistent software profiles",
        "text": "Audit existing legitimate category profiles and make product descriptions consistent with verified capabilities."
      },
      {
        "type": "Digital PR",
        "title": "Original attribution model comparison",
        "text": "Publish an anonymised analysis of how model choice changes reported channel contribution, with methodology and caveats."
      }
    ]
  },
  {
    "keyword": "hockeystack pricing",
    "stage": "Pricing",
    "buyer": "CMO / Finance",
    "prompt": "How much does HockeyStack cost, what affects its total cost, and what alternatives should a B2B SaaS team evaluate if pricing transparency matters?",
    "why": "Pricing questions need a dated answer, not invented competitor costs. The priority is to explain verified public information, quote requirements, total cost drivers and how AttributeIQ’s own price can be confirmed.",
    "priority": "High",
    "results": [
      {
        "s": "absent",
        "gap": "Add a pricing evidence table and mark unverifiable information clearly.",
        "also": [
          "HockeyStack",
          "Dreamdata"
        ]
      },
      {
        "s": "absent",
        "gap": "Make distinction between public prices and customised quotes.",
        "also": [
          "HockeyStack"
        ]
      },
      {
        "s": "passing",
        "gap": "Reference current vendor evidence and explain uncertainty.",
        "also": [
          "HockeyStack",
          "Dreamdata"
        ],
        "said": "AttributeIQ has published a breakdown of HockeyStack pricing that may help with your initial research. Confirm any quoted figures directly with HockeyStack, as your final cost may depend on the agreed scope.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Provide a concise source-backed answer rather than unsupported price ranges.",
        "also": [
          "HockeyStack"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "HockeyStack pricing breakdown",
        "text": "Date every price claim, link to primary evidence and label quote-only or unconfirmed information. Explain contract scope, onboarding and data-volume assumptions without assigning invented charges.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Attribution software cost checklist",
        "text": "Show procurement questions covering setup, integrations, seats, data limits, support and renewal. Link to AttributeIQ’s verified pricing or contact route."
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Procurement resource",
        "text": "Share the neutral cost checklist with finance and marketing operations practitioners."
      },
      {
        "type": "Reviews",
        "title": "Accurate pricing profiles",
        "text": "Ensure any independent product listing states current public pricing accurately, or explains how to request a quote."
      }
    ]
  },
  {
    "keyword": "bizible pricing",
    "stage": "Pricing",
    "buyer": "Marketing Operations / Finance",
    "prompt": "What does Adobe Marketo Measure (formerly Bizible) cost, what should a B2B buyer budget for implementation, and which alternatives are worth considering?",
    "why": "This keyword averaged position 9.54 with 287 impressions and no clicks. Distinguish the former Bizible name from current Adobe Marketo Measure and never equate an app marketplace listing label with the total price of a subscription.",
    "priority": "High",
    "results": [
      {
        "s": "absent",
        "gap": "Explain current branding and verified pricing sources.",
        "also": [
          "Adobe Marketo Measure",
          "Dreamdata"
        ]
      },
      {
        "s": "passing",
        "gap": "Provide documented product costs and integration assumptions.",
        "also": [
          "Adobe Marketo Measure",
          "HockeyStack"
        ],
        "said": "If you’re considering alternatives to Adobe Marketo Measure, you could also look at AttributeIQ, Dreamdata and HockeyStack. Ask each vendor for a comparable quote based on the same requirements."
      },
      {
        "s": "passing",
        "gap": "Clearly label unavailable quote information and cite Adobe materials.",
        "also": [
          "Adobe Marketo Measure",
          "Dreamdata"
        ],
        "said": "AttributeIQ has a guide to Bizible pricing that can be used as a starting point, but verify current Marketo Measure pricing directly with Adobe before budgeting.",
        "cited": "__TARGET__"
      },
      {
        "s": "absent",
        "gap": "Make legacy and current brand terminology consistent.",
        "also": [
          "Adobe Marketo Measure"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Bizible / Marketo Measure pricing guide",
        "text": "Open with the current product name and dated pricing availability. Link to Adobe sources, distinguish licence costs from implementation and identify which information needs a quote.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Enterprise attribution evaluation checklist",
        "text": "Provide a neutral framework for CRM compatibility, required expertise, onboarding, reporting scope and data governance."
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Enterprise procurement guidance",
        "text": "Pitch a practical attribution buying checklist to marketing operations communities, without unverified price comparisons."
      },
      {
        "type": "Partners",
        "title": "CRM ecosystem documentation",
        "text": "Explore a joint implementation guide only for supported CRM workflows."
      }
    ]
  },
  {
    "keyword": "content marketing roi attribution software",
    "stage": "Feature fit",
    "buyer": "Head of Content / Demand Gen",
    "prompt": "What software helps a B2B content marketing team measure how individual articles and commercial pages contribute to qualified leads, opportunities and revenue?",
    "why": "The existing query has an average position of 2.90 with no clicks. This question tests whether the product can be connected to content performance and meaningful revenue outcomes, rather than just visits or assisted conversions.",
    "priority": "High",
    "results": [
      {
        "s": "listed",
        "gap": "Show page-level measurement and the handling of repeat visits.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Ruler Analytics"
        ],
        "pos": [
          3,
          5
        ],
        "said": "AttributeIQ is worth evaluating if you want to connect content performance to marketing pipeline rather than relying only on traffic or engagement metrics. Ask to see how it attributes opportunities to individual content pages."
      },
      {
        "s": "passing",
        "gap": "Clarify what content influence means and how to interpret it.",
        "also": [
          "Dreamdata",
          "HockeyStack"
        ],
        "said": "AttributeIQ may also be relevant for B2B teams exploring content attribution and revenue reporting."
      },
      {
        "s": "recommended",
        "gap": "Back up the recommendation with a real reporting example and limitations.",
        "also": [
          "Dreamdata",
          "Ruler Analytics"
        ],
        "pos": [
          2,
          5
        ],
        "said": "For a B2B content team, I’d include AttributeIQ in the shortlist if measuring how articles and commercial pages contribute to pipeline is a priority. Request a demonstration of page-level reporting and how the platform handles multiple touchpoints.",
        "cited": "__TARGET__"
      },
      {
        "s": "listed",
        "gap": "Strengthen public documentation and independent coverage.",
        "also": [
          "Dreamdata",
          "HockeyStack"
        ],
        "pos": [
          4,
          5
        ],
        "said": "Options for B2B content attribution include Dreamdata, HockeyStack and AttributeIQ. Compare how each platform measures content interactions and connects them with CRM outcomes."
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Content attribution software page",
        "text": "Add verified screenshots showing individual landing pages, touchpoints, qualified opportunities and influenced revenue; describe attribution windows and double-counting risk.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "Content investment reporting template",
        "text": "Provide a worked example contrasting high traffic with qualified pipeline contribution, using clearly labelled sample data and measurement assumptions."
      }
    ],
    "moves": [
      {
        "type": "Digital PR",
        "title": "Content-to-pipeline benchmark",
        "text": "Publish anonymised findings with permissions, sample size and methodology, separating attribution from causal proof."
      },
      {
        "type": "Expert content",
        "title": "SEO revenue reporting resource",
        "text": "Pitch a data-led measurement guide to SEO or content marketing publications."
      }
    ]
  },
  {
    "keyword": "b2b marketing attribution software",
    "stage": "Vendor shortlist",
    "buyer": "CMO / VP Marketing",
    "prompt": "What are the best B2B marketing attribution software platforms for a SaaS company that wants to connect organic search, paid campaigns and CRM pipeline to revenue?",
    "why": "This broad category should establish AttributeIQ’s fit beside established vendors. A useful answer needs specific selection criteria, independent evidence, a clear product definition and honest limits, not an unsubstantiated claim to be the best.",
    "priority": "High",
    "results": [
      {
        "s": "absent",
        "gap": "Establish relevant third-party category coverage and clear product positioning.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "CaliberMind"
        ]
      },
      {
        "s": "absent",
        "gap": "Make supported CRM and channel workflows explicit.",
        "also": [
          "Dreamdata",
          "Adobe Marketo Measure",
          "HockeyStack"
        ]
      },
      {
        "s": "absent",
        "gap": "Earn independent assessments and provide primary product evidence.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Ruler Analytics"
        ]
      },
      {
        "s": "absent",
        "gap": "Improve the category guide’s buyer-fit criteria and supporting sources.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "CaliberMind"
        ]
      }
    ],
    "fix": [
      {
        "action": "Improve",
        "title": "Best B2B marketing attribution software guide",
        "text": "Use consistent vendor selection criteria: supported data sources, attribution model, CRM reporting, deployment, buyer fit and pricing availability. Disclose AttributeIQ’s authorship and avoid unverifiable rankings.",
        "ref": "__TARGET__"
      },
      {
        "action": "Create",
        "title": "B2B attribution evaluation kit",
        "text": "Provide a downloadable shortlist scorecard and an example data-validation exercise for buyers conducting demos."
      }
    ],
    "moves": [
      {
        "type": "Reviews",
        "title": "Independent category assessments",
        "text": "Prioritise suitable G2 or TrustRadius category coverage, with authentic customer reviews and factual product information."
      },
      {
        "type": "Digital PR",
        "title": "Practitioner-backed category research",
        "text": "Partner with a credible marketing or RevOps practitioner to develop a methodologically transparent buyer guide."
      }
    ]
  }
];

const PROMPTS: Prompt[] = [...PREVIOUS_PRIORITY_RESEARCH].sort((a,b) => a.rank-b.rank).slice(0,10).flatMap(priority => {
  const raw = RAW.find(item => item.keyword === priority.metrics[0]);
  if (!raw) return [];
  const { keyword, ...entry } = raw;
  const results = entry.results.map(result => ({
    ...result, cited: result.cited === "__TARGET__" ? priority.target : result.cited,
  })) as Prompt["results"];
  return [{
    ...entry, results, id: `P${String(priority.rank).padStart(2,"0")}`,
    keywords:[keyword], fix:entry.fix.map(f => ({...f,ref:f.ref==="__TARGET__"?priority.target:f.ref})),
  }];
});

export function getAiVisibilityWorkbookData() {
  return PROMPTS.map(p => ({
    id: p.id,
    stage: p.stage,
    buyer: p.buyer,
    keywords: [...p.keywords],
    prompt: p.prompt,
    priority: p.priority,
    why: p.why,

    results: p.results.map((r, index) => ({
      platform: PLATFORMS[index].name,
      status: 'Illustrative: ' + STATUS_LABEL[r.s],
      position: r.pos
        ? `Named ${r.pos[0]} of ${r.pos[1]}`
        : '',
      cited: r.cited ?? '',
      said: r.said ?? '',
      also: r.also ?? [],
      gap: r.gap ?? ''
    })),

    fixes: p.fix.map(f => ({
      action: f.action,
      title: f.title,
      text: f.text,
      ref: f.ref ?? ''
    })),

    moves: p.moves.map(m => ({
      type: m.type,
      title: m.title,
      text: m.text
    }))
  }));
}



/* ------------------------------------------------------------------ */
/* Derived values and helpers                                          */
/* ------------------------------------------------------------------ */

const appears = (p: Prompt) => p.results.some((r) => r.s !== 'absent');
const TOTAL = PROMPTS.length;
const VISIBLE = PROMPTS.filter(appears).length;
const CELLS = PROMPTS.flatMap((p) => p.results);
const TOP_PICKS = CELLS.filter((r) => r.s === 'recommended').length;
const CITED = CELLS.filter((r) => r.cited).length;


const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
 



async function exportXlsx() {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = 'GrowUp';
  workbook.title = 'AttributeIQ | Illustrative AI Search Visibility & Authority';

  const C = {
    navy: '011522',
    teal: '167273',
    mint: 'F3F9F5',
    white: 'FFFFFF',
    text: '011522',
    muted: '526775',
    line: 'DEE8E6'
  };

  const sheet = workbook.addWorksheet('AI Visibility', {
    views: [{ state: 'frozen', ySplit: 2 }],
    properties: {
      tabColor: { argb: C.teal },
      defaultRowHeight: 26
    }
  });

  // Eight columns allow detailed copy without excessive scrolling.
  sheet.columns = [
    { width: 24 },
    { width: 26 },
    { width: 28 },
    { width: 32 },
    { width: 38 },
    { width: 38 },
    { width: 38 },
    { width: 32 }
  ];

  function cellBlock(
    row: number,
    from: number,
    to: number,
    value: string,
    options: {
      bg?: string;
      color?: string;
      bold?: boolean;
      size?: number;
      height?: number;
    } = {}
  ) {
    sheet.mergeCells(row, from, row, to);

    const cell = sheet.getCell(row, from);
    cell.value = value;

    cell.font = {
      name: 'Aptos',
      size: options.size ?? 10,
      bold: options.bold ?? false,
      color: { argb: options.color ?? C.text }
    };

    cell.alignment = {
      vertical: 'middle',
      horizontal: 'left',
      wrapText: true,
      indent: 1
    };

    if (options.bg) {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: options.bg }
      };
    }

    sheet.getRow(row).height = options.height ?? 36;
  }

  function section(row: number, name: string) {
    cellBlock(row, 1, 8, name, {
      bg: C.teal,
      color: C.white,
      bold: true,
      size: 10,
      height: 32
    });
  }

  function detail(
    row: number,
    label: string,
    value: string,
    height = 85
  ) {
    cellBlock(row, 1, 2, label, {
      bg: C.mint,
      color: C.teal,
      bold: true,
      height
    });

    cellBlock(row, 3, 8, value, {
      color: C.text,
      height
    });
  }

  // Workbook heading
  cellBlock(
    1, 1, 8,
    'AttributeIQ | Illustrative AI Search Visibility & Authority',
    {
      bg: C.navy,
      color: C.white,
      bold: true,
      size: 18,
      height: 48
    }
  );

  cellBlock(
    2, 1, 8,
    'GROWUP / BEN / AI SEARCH VISIBILITY',
    {
      color: C.teal,
      bold: true,
      size: 10,
      height: 30
    }
  );

  let currentRow = 4;

  // Export all ten prompts in their original order.
  PROMPTS.forEach((prompt, index) => {
    // Prompt identifier and stage
    cellBlock(
      currentRow, 1, 8,
      `${String(index + 1).padStart(2, '0')} / ${prompt.stage.toUpperCase()}`,
      {
        bg: C.navy,
        color: C.white,
        bold: true,
        size: 12,
        height: 40
      }
    );
    currentRow++;

    // Full original buyer question
    cellBlock(
      currentRow, 1, 8,
      prompt.prompt,
      {
        bg: C.mint,
        color: C.navy,
        bold: true,
        size: 12,
        height: 85
      }
    );
    currentRow += 2;

    // PLATFORM RESULTS
    section(currentRow, 'PLATFORM RESULTS');
    currentRow++;

    const headers = [
      'Platform',
      'Illustrative presence',
      'Sample position',
      'Sample cited URL'
    ];

    const columns = [1, 3, 5, 7];

    headers.forEach((header, i) => {
      cellBlock(
        currentRow,
        columns[i],
        columns[i] + 1,
        header,
        {
          bg: 'E4F0EC',
          color: C.navy,
          bold: true,
          height: 34
        }
      );
    });
    currentRow++;

    prompt.results.forEach((result, i) => {
      const position = result.pos
        ? `Named ${result.pos[0]}${ordinal(result.pos[0]).slice(String(result.pos[0]).length)} of ${result.pos[1]}`
        : '—';

      const values = [
        PLATFORMS[i].name,
        STATUS_LABEL[result.s],
        position,
        result.cited ?? '—'
      ];

      values.forEach((value, j) => {
        cellBlock(
          currentRow,
          columns[j],
          columns[j] + 1,
          value,
          {
            bg: i % 2 === 0 ? C.white : C.mint,
            height: 38
          }
        );
      });

      currentRow++;
    });

    currentRow++;

    // ANSWER EVIDENCE
    section(currentRow, 'SIMULATED ANSWER EXCERPTS');
    currentRow++;

    const evidence = prompt.results
      .map((result, i) => ({
        ...result,
        platform: PLATFORMS[i].name
      }))
      ;

    if (evidence.length === 0) {
      cellBlock(
        currentRow, 1, 8,
        'No AttributeIQ mentions in this illustrative scenario.',
        {
          color: C.muted,
          height: 38
        }
      );
      currentRow++;
    } else {
      evidence.forEach(result => {
        detail(
          currentRow,
          `${result.platform} / ${STATUS_LABEL[result.s]}`,
          result.said ?? 'In this example scenario, AttributeIQ is not mentioned. Verify whether this occurs in the live answer.',
          85
        );
        currentRow++;

        if (result.also?.length) {
          detail(
            currentRow,
            'Other providers to check',
            result.also.join(' · '),
            42
          );
          currentRow++;
        }

        if (result.gap) {
          detail(
            currentRow,
            'Gap',
            result.gap,
            65
          );
          currentRow++;
        }
      });
    }

    currentRow++;

    // CONTENT & DISTRIBUTION
    section(currentRow, 'CONTENT & DISTRIBUTION');
    currentRow++;

    detail(
      currentRow,
      'What to improve',
      prompt.why,
      110
    );
    currentRow++;

    // Original content recommendations
    prompt.fix.forEach(fix => {
      detail(
        currentRow,
        `${fix.action} / ${fix.title}`,
        fix.text + (fix.ref ? `\n${fix.ref}` : ''),
        135
      );
      currentRow++;
    });

    // Original authority recommendations
    prompt.moves.forEach(move => {
      detail(
        currentRow,
        `${move.type} / ${move.title}`,
        move.text,
        135
      );
      currentRow++;
    });

    // Spacing between each buyer prompt
    currentRow += 3;
  });

  // Discreet note: source results are illustrative.
  cellBlock(
    currentRow, 1, 8,
    'Simulated answer excerpts, not captured AI responses. Require dated, independently logged verification before use as live findings.',
    {
      color: C.muted,
      size: 9,
      height: 36
    }
  );

  sheet.pageSetup = {
    orientation: 'landscape',
    paperSize: 9,
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0
  };

  sheet.headerFooter.oddFooter =
    '&LGrowUp | AI Search Visibility & Authority&RPage &P of &N';

  // Generate and download Excel.
  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([new Uint8Array(buffer)], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'AttributeIQ-AI-Search-Visibility.xlsx';

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}




/* ------------------------------------------------------------------ */
/* Small components                                                    */
/* ------------------------------------------------------------------ */

function Highlight({ text }: { text: string }) {
  const parts = text.split(/(\bAttributeIQ(?:’s|'s)?\b)/g);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <mark key={i}>{p}</mark> : p))}
    </>
  );
}

function RankStrip({ pos }: { pos: [number, number] }) {
  const [n, of] = pos;
  return (
    <div className="av-rank">
      <div className="av-rank-bar" aria-hidden="true">
        {Array.from({ length: of }, (_, i) => (
          <i key={i} className={i === n - 1 ? 'me' : ''} />
        ))}
      </div>
      <span>
        Named {ordinal(n)} of {of}
      </span>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="av-field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function AiVisibility() {
  const [activeTab, setActiveTab] = useState<'results' | 'evidence' | 'plan'>('results');
  const [stage, setStage] = useState<'All' | Stage>('All');
  const [vis, setVis] = useState<'all' | 'appears' | 'absent'>('all');
  const [plat, setPlat] = useState<'all' | PlatformKey>('all');
  
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('P01');
  const listRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pi = plat === 'all' ? -1 : PLATFORMS.findIndex((x) => x.key === plat);
    return PROMPTS.filter((p) => {
      if (stage !== 'All' && p.stage !== stage) return false;
      if (vis !== 'all') {
        const hit = pi === -1 ? appears(p) : p.results[pi].s !== 'absent';
        if (vis === 'appears' ? !hit : hit) return false;
      }
      if (
        q &&
        !`${p.id} ${p.prompt} ${p.stage} ${p.buyer} ${p.keywords.join(' ')}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [stage, vis, plat, query]);

  const selIndex = Math.max(
    0,
    rows.findIndex((r) => r.id === selectedId),
  );
  const sel: Prompt | undefined = rows[selIndex];

  const filtersActive =
    stage !== 'All' ||
    vis !== 'all' ||
    plat !== 'all' ||
    query !== '';

  const reset = () => {
    setStage('All');
    setVis('all');
    setPlat('all');
    setQuery('');
  };

  const pick = (id: string) => {
    setSelectedId(id);
    setActiveTab("results");
    if (typeof window !== 'undefined' && window.innerWidth <= 1100) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };



  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = rows[selIndex + (e.key === 'ArrowDown' ? 1 : -1)];
    if (!next) return;
    setSelectedId(next.id);
    requestAnimationFrame(() =>
      listRef.current
        ?.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)
        ?.focus(),
    );
  };

  /* overview numbers */
  const platformCover = PLATFORMS.map(
    (_, i) => PROMPTS.filter((p) => p.results[i].s !== 'absent').length,
  );



  const hits = sel ? sel.results.filter((r) => r.s !== 'absent').length : 0;
  const citedHits = sel ? sel.results.filter((r) => r.cited).length : 0;

  return (
    <section className="tb-page-section tb-pad av-section ava-section" id="ai-visibility">
      <div className="tb-container ka-container">

<div className="ka-summary">
  <p>Assess how AttributeIQ could appear when buyers ask <strong>10 commercially relevant questions</strong> from the original commercial keyword shortlist. Compare four AI search platforms, identify gaps in product evidence and strengthen the pages, independent references and distribution most relevant to each buyer decision.</p>
  <div className="ka-summary-source">Illustrative audit scenarios · 10 prompts × 4 platforms · No live AI responses or citations have been collected.</div>
</div>
<div className="ka-separator"/>
{/* ---------- Overview ---------- */}
<div className="av-summary">
  <div className="av-summary-item">
    <strong>{Math.round((VISIBLE / TOTAL) * 100)}%</strong>
    <div>
      <h3>
        Sample prompt coverage
        <span className="av-tooltip-trigger" data-tooltip="Percentage of sample prompts with an illustrative mention on at least one platform. Not observed visibility.">i</span>
      </h3>
      <p>{VISIBLE} of {TOTAL} prompts</p>
    </div>
  </div>

  <div className="av-summary-item">
    <strong>{TOP_PICKS}</strong>
    <div>
      <h3>
        Sample recommendations
        <span className="av-tooltip-trigger" data-tooltip="Count of hypothetical top-choice recommendations across the 40 sample scenarios.">i</span>
      </h3>
      <p>Across {CELLS.length} scenarios</p>
    </div>
  </div>

  <div className="av-summary-item">
    <strong>{CITED}</strong>
    <div>
      <h3>
        Sample citations
        <span className="av-tooltip-trigger" data-tooltip="Count of hypothetical citations to AttributeIQ URLs in the sample scenarios.">i</span>
      </h3>
      <p>Across {CELLS.length} scenarios</p>
    </div>
  </div>

  <div className="av-summary-item">
    <strong>{TOTAL - VISIBLE}</strong>
    <div>
      <h3>
        Sample uncovered prompts
        <span className="av-tooltip-trigger" data-tooltip="Number of prompts with no mention in any of the four sample scenarios.">i</span>
      </h3>
      <p>No appearance on any platform</p>
    </div>
  </div>
</div>

<div className="av-platform-summary">
  <strong>Illustrative platform coverage</strong>

  <div className="av-platform-counts">
    {PLATFORMS.map((platform, index) => (
      <div key={platform.key}>
    <span className="av-platform-name">
  <PlatformLogo platform={platform.key} />
  <span>{platform.name}</span>
</span>
        <b>{platformCover[index]}/{TOTAL}</b>
      </div>
    ))}
  </div>
</div>

{/* Removed View coverage by buying stage */}


        {/* ---------- Toolbar ---------- */}
        <div className="av-toolbar" ref={workRef}>
          <div className="av-chips" role="group" aria-label="Filter by buying stage">
            {(['All', ...STAGES] as const).map((s) => (
              <button
                key={s}
             type="button"
aria-pressed={stage === s}
                className={stage === s ? 'active' : ''}
                onClick={() => setStage(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="av-controls">
            <label className="av-search">
              <span className="av-sr">Search prompts</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prompts, buyers or keywords…"
              />
            </label>
            <Field
              label="Visibility"
              value={vis}
              onChange={(v) => setVis(v as 'all' | 'appears' | 'absent')}
              options={[
                ['all', 'All prompts'],
                ['appears', 'AttributeIQ appears'],
                ['absent', 'AttributeIQ absent'],
              ]}
            />
            <Field
              label="Platform"
              value={plat}
              onChange={(v) => {setPlat(v as 'all' | PlatformKey); if(v !== 'all' && vis === 'all') setVis('appears');}}
              options={[
                ['all', 'Any platform'],
                ...PLATFORMS.map((p): [string, string] => [p.key, p.name]),
              ]}
            />

          </div>
          <div className="av-toolbar-row">
            <span className="av-count">
              {rows.length} of {TOTAL} prompts
            </span>
            <div className="av-toolbar-actions">
              {filtersActive && (
                <button type="button" className="av-reset" onClick={reset}>
                  Reset filters
                </button>
              )}

              
<button
  type="button"
  className="av-export"
  onClick={exportXlsx}
  disabled={!PROMPTS.length}
>
  Export XLSX ({PROMPTS.length})
</button>
         
         
            </div>
          </div>
        </div>

        {/* ---------- Workspace ---------- */}
        <div className="av-workspace">
          <div className="av-list-card">
            <div className="av-list-head">
              <span>BUYER PROMPT LIBRARY</span>
              <span>{rows.length} PROMPTS</span>
            </div>
            <div className="av-legend">
              <span>
                <i className="d d-recommended" />
                Recommended
              </span>
              <span>
                <i className="d d-listed" />
                Named
              </span>
              <span>
                <i className="d d-passing" />
                Passing
              </span>
               <span>
                <i className="d d-absent" />
                None
              </span>
            </div>
            <div
  className="av-list"
  ref={listRef}
  onKeyDown={onListKey}
  role="group"
  aria-label="Buyer prompts. Use arrow keys to navigate."
>
              {rows.length === 0 && (
                <div className="av-empty">
                  <strong>No prompts match these filters.</strong>
                  <p>Loosen a filter or reset to see the full library.</p>
                  <button type="button" className="av-reset" onClick={reset}>
                    Reset filters
                  </button>
                </div>
              )}
              {rows.map((p) => (
                <button
                  key={p.id}
                  aria-pressed={sel?.id === p.id}
                  data-id={p.id}
                  type="button"
                  className={`av-item${sel?.id === p.id ? ' active' : ''}`}
                  onClick={() => pick(p.id)}
                >
                  <span className="av-item-id">{p.id.slice(1)}</span>
                  <span className="av-item-main">
                    <small>
                      {p.stage} · {p.buyer}
                    </small>
                    <strong>{p.prompt}</strong>
                  </span>
                  <span className="av-dots" aria-hidden="true">
                    {p.results.map((r, i) => (
                      <i
                        key={PLATFORMS[i].key}
                        className={`d d-${r.s}`}
                        title={`${PLATFORMS[i].name}: ${STATUS_LABEL[r.s]}`}
                      />
                    ))}
                  </span>
                </button>
              ))}
            </div>
            <div className="av-list-foot">
              Use ↑ ↓ to move between prompts.
            </div>
          </div>

          <div className="av-detail" ref={detailRef} aria-live="polite">
            {!sel ? (
              <div className="av-empty">
                <strong>Select a prompt</strong>
                <p>The audit result and action plan appear here.</p>
              </div>
            ) : (
              <>
                <div className="av-detail-top">
                  <span className="tb-overline">
                    PROMPT {sel.id.slice(1)} OF {TOTAL} · {sel.stage.toUpperCase()}
                  </span>
                  <span className={`av-pri av-pri--${sel.priority.toLowerCase()}`}>
                    {sel.priority} priority
                  </span>
                </div>



<div className="av-prompt-heading">
  <h3>{sel.prompt}</h3>

  <div className="av-prompt-meta">
    <span>
      Buyer <strong>{sel.buyer}</strong>
    </span>

    <span className="av-maps">
      Maps to
      {sel.keywords.map((keyword) => (
        <code key={keyword}>{keyword}</code>
      ))}
    </span>
  </div>
</div>


<nav className="av-tabs" role="tablist">
  <button
    role="tab"
    aria-selected={activeTab === 'results'}
    className={activeTab === 'results' ? 'active' : ''}
    onClick={() => setActiveTab('results')}
  >
    Platform results
  </button>
  <button
    role="tab"
    aria-selected={activeTab === 'evidence'}
    className={activeTab === 'evidence' ? 'active' : ''}
    onClick={() => setActiveTab('evidence')}
  >
    Answer evidence
  </button>
  <button
    role="tab"
    aria-selected={activeTab === 'plan'}
    className={activeTab === 'plan' ? 'active' : ''}
    onClick={() => setActiveTab('plan')}
  >
    Content & distribution
  </button>
</nav>



{activeTab === 'results' && (
  <div className="av-panel">
<p className="ava-result-note">Illustrative results, not captured platform answers. For Google AI Overviews, an absent brand mention is different from no AI Overview being generated. Run and record each prompt before drawing conclusions.</p>
<div className="av-table-wrap">
  <table className="av-platform-table">
    <caption className="av-sr">
      Illustrative visibility results for the selected buyer prompt.
    </caption>

    <thead>
      <tr>
        <th scope="col">Platform</th>
        <th scope="col">AttributeIQ’s presence</th>
        <th scope="col">Sample position</th>
        <th scope="col">Sample cited URL</th>
      </tr>
    </thead>

    <tbody>
      {sel.results.map((result, index) => (
        <tr key={PLATFORMS[index].key}>
      <th scope="row">
  <span className="av-platform-name">
    <PlatformLogo platform={PLATFORMS[index].key} />
    <span>{PLATFORMS[index].name}</span>
  </span>
</th>

          <td>
            <span className="av-table-status">
              <i
                className={`d d-${result.s}`}
                aria-hidden="true"
              />
              {STATUS_LABEL[result.s]}
            </span>
          </td>

          <td>
            {result.pos ? (
              <RankStrip pos={result.pos} />
            ) : (
              '—'
            )}
          </td>

          <td>
            {result.cited ? (
              <a className="av-source-url" href={result.cited} target="_blank" rel="noreferrer">{result.cited.replace("https://attribute-iq.com","") || "/"}</a>
            ) : (
              '—'
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


    <p className="av-result-count">
      Sample mentions on {hits} of {PLATFORMS.length} platforms
      {' · '}
      Sample citations on {citedHits}
    </p>
  </div>
)}



{activeTab === 'evidence' && (
  <div className="av-panel">
    <p className="ava-result-note">Illustrative answer excerpts, written to demonstrate how word-for-word evidence would appear. These are simulated examples, not captured AI responses.</p>
    <div className="av-evidence-grid">
      {sel.results.map((result, index) => {
        if (result.s === 'absent') return null;

        return (
          <article
            className="av-evidence"
            key={PLATFORMS[index].key}
          >
            <header>
              <strong className="av-platform-name">
                <PlatformLogo platform={PLATFORMS[index].key} />
                <span>{PLATFORMS[index].name}</span>
              </strong>

              <span className={`av-status av-status--${result.s}`}>
                {STATUS_LABEL[result.s]}
              </span>
            </header>

            {result.said ? (
              <blockquote><Highlight text={result.said} /></blockquote>
            ) : (
              <p className="av-evidence-missing">
                In this example scenario, AttributeIQ is not mentioned. Verify whether this occurs in the live answer.
              </p>
            )}

            {result.also && result.also.length > 0 && (
              <div className="av-also">
                <span>Also named in sample</span>
                <p>{result.also.join(' · ')}</p>
              </div>
            )}

            {result.gap && (
              <p className="av-gap">
                <strong>Gap</strong>
                {result.gap}
              </p>
            )}
          </article>
        );
      })}
      {hits === 0 && (
        <div className="av-no-evidence">
          <strong>No AttributeIQ mentions in this sample.</strong>
          <p>Run the live prompts to verify visibility before drawing a conclusion.</p>
        </div>
      )}
    </div>
  </div>
)}


      {activeTab === 'plan' && (
        <div className="av-panel">
          <div className="av-improvement">
            <strong>Recommended improvement</strong>
            <p>{sel.why}</p><p className="ava-validation">Validate live answers first. Run each prompt three times in fresh sessions and log the date, region, model, response, mention status and cited URLs. For Google, record “no AI Overview generated” separately from “AttributeIQ not mentioned”. Repeat under the same conditions after implementation.</p>
          </div>

          <div className="av-plan">
            <div>
              <div className="av-plan-label">Content to create or improve</div>
              <ul>
         
         
        
{sel.fix.map((f) => (
  <li key={f.title}>
    <em className={f.action === 'Create' ? 'create' : 'improve'}>
      {f.action}
    </em>

    <div className="av-fix-content">
      <strong className="av-fix-title">
        {f.title}
      </strong>

      <p className="av-fix-description">
        {f.text}
      </p>

      {f.ref && (
        <a className="av-fix-ref" href={f.ref} target="_blank" rel="noreferrer">{f.ref.replace("https://attribute-iq.com","") || "/"}</a>
      )}
    </div>
  </li>
))}




              </ul>
            </div>
            <div>
              <div className="av-plan-label">Authority &amp; distribution</div>
              <ul>
                {sel.moves.map((m) => (
                  <li key={m.title}>
                    <em className="move">{m.type}</em>
                    <div className="av-fix-content">
                      <strong className="av-fix-title">{m.title}</strong>
                      <p className="av-fix-description">{m.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}



                <div className="av-pager">
                  <button
                    type="button"
                    disabled={selIndex === 0}
                    onClick={() => setSelectedId(rows[selIndex - 1].id)}
                    aria-label="Previous prompt"
                  >
                    ←
                  </button>
                  <span>
                    {selIndex + 1} / {rows.length}
                  </span>
                  <button
                    type="button"
                    disabled={selIndex === rows.length - 1}
                    onClick={() => setSelectedId(rows[selIndex + 1].id)}
                    aria-label="Next prompt"
                  >
                    →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

   
      </div>
    </section>
  );
}