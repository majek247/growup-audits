import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import ExcelJS from 'exceljs';
import './AiVisibility.css';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type PlatformKey = 'chatgpt' | 'gemini' | 'perplexity' | 'aio';
type Status = 'recommended' | 'listed' | 'passing' | 'absent';
type Priority = 'High' | 'Medium' | 'Low';
type Stage =
  | 'Vendor shortlist'
  | 'Switching'
  | 'Head-to-head'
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
  pos?: [number, number]; // [AttributeIQ's position, number of vendors named]
  said?: string; // what the AI said about AttributeIQ (only when AttributeIQ appears)
  also?: string[]; // other vendors named in the same answer
  cited?: string; // AttributeIQ URL cited as a source, if any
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
  'Head-to-head',
  'Pricing',
  'Feature fit',
];

const STATUS_LABEL: Record<Status, string> = {
  recommended: 'Recommended',
  listed: 'Named',
  passing: 'Passing mention',
  absent: 'Not mentioned',
};

const MOVE_TYPES: { type: MoveType; blurb: string }[] = [
  {
    type: 'Backlinks',
    blurb: 'Earn links to the new assets from sources AI tools already trust.',
  },
  {
    type: 'Digital PR',
    blurb: 'Original data and commentary placed in relevant marketing and technology publications.',
  },
  {
    type: 'Partners',
    blurb:
      'Integration listings and co-published guides with relevant CRM and marketing technology partners.',
  },
  {
    type: 'Reviews',
    blurb: 'Verifiable customer reviews and profiles on third-party software sites.',
  },
  {
    type: 'Community',
    blurb:
      'Substantive, disclosed answers where practitioners ask these questions.',
  },
  {
    type: 'Expert content',
    blurb: 'Checklists and frameworks contributed to credible publications.',
  },
];

/* ------------------------------------------------------------------ */
/* Prompt data                                                         */
/*                                                                     */
/* IMPORTANT: every `results` entry below is an ILLUSTRATIVE SAMPLE     */
/* showing how a live audit is reported. Replace with logged            */
/* observations (platform, date, geography, cited sources) before       */
/* drawing any conclusion.                                              */
/* ------------------------------------------------------------------ */

const NO: Result = { s: 'absent' };


const RAW: Omit<Prompt, 'id'>[] = [
  {
    "stage": "Vendor shortlist",
    "buyer": "CMO / VP of Marketing",
    "keywords": [
      "BO-01"
    ],
    "prompt": "I lead marketing at a B2B SaaS company. We need to understand which channels and content contribute to qualified pipeline and revenue. What are the best B2B marketing attribution platforms to evaluate?",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating B2B marketing attribution and pipeline reporting. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      },
      {
        "s": "recommended",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating B2B marketing attribution and pipeline reporting. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          2,
          4
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for B2B marketing attribution and pipeline reporting and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Publish a comprehensive B2B marketing attribution software comparison.",
        "text": "Compare products using verified CRM integrations, attribution models, journey reporting, implementation requirements and pricing.",
        "ref": "Keyword Priorities / BO-01"
      }
    ],
    "moves": [
      {
        "type": "Reviews",
        "title": "Improve independent software evaluation coverage.",
        "text": "Investigate relevant software categories and submit accurate product information supported by genuine customer evidence."
      }
    ]
  },
  {
    "stage": "Switching",
    "buyer": "CMO / VP of Marketing",
    "keywords": [
      "ALT-01"
    ],
    "prompt": "We're evaluating alternatives to HockeyStack because we want clearer attribution reporting and manageable implementation costs. Which B2B marketing attribution tools should we consider?",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "absent"
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating HockeyStack alternatives. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for HockeyStack alternatives and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Publish the planned HockeyStack alternatives guide.",
        "text": "Use verified product capabilities and dated pricing information. Explain where different platforms fit different requirements.",
        "ref": "Keyword Priorities / ALT-01"
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Earn consideration in independent alternatives guides.",
        "text": "Approach relevant publishers with documented capabilities and transparent evaluation criteria."
      }
    ]
  },
  {
    "stage": "Switching",
    "buyer": "Demand Generation",
    "keywords": [
      "ALT-02"
    ],
    "prompt": "Our B2B marketing team is comparing alternatives to Dreamdata. We need multi-touch attribution, customer journey reporting and HubSpot connectivity. What other tools should we evaluate?",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "passing",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating CRM-connected attribution and customer journey reporting. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case."
      },
      {
        "s": "absent"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for CRM-connected attribution and customer journey reporting and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Create the planned Dreamdata alternatives page.",
        "text": "Compare data connections, reporting granularity, implementation and pricing using current, verifiable product evidence.",
        "ref": "Keyword Priorities / ALT-02"
      }
    ],
    "moves": [
      {
        "type": "Reviews",
        "title": "Strengthen relevant software review profiles.",
        "text": "Provide accurate product descriptions and encourage genuine reviews describing specific attribution workflows."
      }
    ]
  },
  {
    "stage": "Pricing",
    "buyer": "Revenue Operations",
    "keywords": [
      "PR-07"
    ],
    "prompt": "We're budgeting for marketing attribution software for a B2B SaaS company. How much does marketing attribution software typically cost, and what should we include in our budget?",
    "results": [
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Marketing attribution pricing and implementation cost. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      },
      {
        "s": "absent"
      },
      {
        "s": "recommended",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Marketing attribution pricing and implementation cost. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          2,
          4
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Marketing attribution pricing and implementation cost. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for Marketing attribution pricing and implementation cost and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Create a transparent marketing attribution pricing guide.",
        "text": "Explain subscription pricing, implementation requirements, data limits and internal resource costs using verified commercial information.",
        "ref": "Keyword Priorities / PR-07"
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Establish a consistent public pricing reference.",
        "text": "Keep pricing explanations aligned across the product website, relevant directories and independently maintained buying guides."
      }
    ]
  },
  {
    "stage": "Head-to-head",
    "buyer": "CMO / VP of Marketing",
    "keywords": [
      "VS-01"
    ],
    "prompt": "How does AttributeIQ compare with HockeyStack for B2B marketing attribution? I'm particularly interested in CRM integrations, customer journeys, reporting capabilities and total cost.",
    "results": [
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating AttributeIQ product comparison and evaluation. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating AttributeIQ product comparison and evaluation. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      },
      {
        "s": "recommended",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating AttributeIQ product comparison and evaluation. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          2,
          4
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for AttributeIQ product comparison and evaluation and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Publish a sourced AttributeIQ vs HockeyStack comparison.",
        "text": "Compare verified product capabilities, implementation requirements, integration support and publicly available pricing without unsupported superiority claims.",
        "ref": "Keyword Priorities / VS-01"
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Strengthen independently verifiable comparison evidence.",
        "text": "Make product documentation, pricing information and relevant customer examples easy for buyers and publishers to reference."
      }
    ]
  },
  {
    "stage": "Vendor shortlist",
    "buyer": "SEO & Content",
    "keywords": [
      "BO-12"
    ],
    "prompt": "What are the best SEO attribution tools for B2B SaaS companies? I want to track how organic search visits contribute to qualified demos, sales opportunities and closed-won revenue.",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "absent"
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating SEO revenue and pipeline attribution. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for SEO revenue and pipeline attribution and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Publish a comparison of SEO attribution tools.",
        "text": "Distinguish organic traffic measurement from CRM-connected revenue attribution, using transparent evaluation criteria.",
        "ref": "Keyword Priorities / BO-12"
      }
    ],
    "moves": [
      {
        "type": "Digital PR",
        "title": "Develop original organic search attribution research.",
        "text": "Share appropriately anonymised and authorised research that helps marketing teams understand the commercial contribution of organic search."
      }
    ]
  },
  {
    "stage": "Feature fit",
    "buyer": "SEO & Content",
    "keywords": [
      "JB-01"
    ],
    "prompt": "I'm responsible for SEO at a B2B software company. How can I track which organic landing pages contribute to pipeline and revenue when customers visit multiple times before converting?",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "passing",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Organic landing pages and customer journey attribution. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case."
      },
      {
        "s": "recommended",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Organic landing pages and customer journey attribution. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          2,
          4
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for Organic landing pages and customer journey attribution and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Publish a practical guide to tracking SEO revenue.",
        "text": "Explain website events, contact matching, CRM opportunities, attribution models and the difference between sourced and influenced revenue.",
        "ref": "Keyword Priorities / JB-01"
      }
    ],
    "moves": [
      {
        "type": "Expert content",
        "title": "Distribute practical SEO measurement guidance.",
        "text": "Contribute useful, evidence-led measurement resources to relevant SEO and B2B marketing publications."
      }
    ]
  },
  {
    "stage": "Pricing",
    "buyer": "Revenue Operations",
    "keywords": [
      "PR-09"
    ],
    "prompt": "How can I calculate the ROI of investing in marketing attribution software? I need to justify the investment to our finance team without assuming unrealistic revenue increases.",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "absent"
      },
      {
        "s": "absent"
      },
      {
        "s": "absent"
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for Marketing attribution investment modelling and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Build the planned marketing attribution ROI calculator.",
        "text": "Model subscription costs, implementation costs, reporting hours saved and possible budget-reallocation benefits using editable assumptions.",
        "ref": "Keyword Priorities / PR-09"
      }
    ],
    "moves": [
      {
        "type": "Backlinks",
        "title": "Distribute the calculator as a useful planning resource.",
        "text": "Approach relevant finance and marketing publications that cover marketing measurement and investment evaluation."
      }
    ]
  },
  {
    "stage": "Feature fit",
    "buyer": "Marketing Operations",
    "keywords": [
      "FT-05"
    ],
    "prompt": "We use HubSpot as our CRM and GA4 for website analytics. Which attribution platforms can help us connect website activity with contacts, deals and revenue?",
    "results": [
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating HubSpot and GA4 attribution integration. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      },
      {
        "s": "absent"
      },
      {
        "s": "recommended",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating HubSpot and GA4 attribution integration. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          2,
          4
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating HubSpot and GA4 attribution integration. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for HubSpot and GA4 attribution integration and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Improve",
        "title": "Improve the existing HubSpot integration coverage.",
        "text": "Document supported data connections, setup requirements, contact matching, deal reporting and product limitations using verified technical information.",
        "ref": "Keyword Priorities / FT-05"
      }
    ],
    "moves": [
      {
        "type": "Partners",
        "title": "Investigate relevant integration directory opportunities.",
        "text": "Review partner programme and marketplace eligibility and publish accurate integration documentation where appropriate."
      }
    ]
  },
  {
    "stage": "Vendor shortlist",
    "buyer": "SEO & Content",
    "keywords": [
      "BO-05"
    ],
    "prompt": "What is the best content attribution software for B2B marketing teams that want to understand which blog posts, landing pages and other content influence sales pipeline?",
    "results": [
      {
        "s": "absent"
      },
      {
        "s": "listed",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Content-level attribution and influenced pipeline. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          4,
          5
        ]
      },
      {
        "s": "recommended",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Content-level attribution and influenced pipeline. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case.",
        "pos": [
          2,
          4
        ],
        "cited": "attribute-iq.com"
      },
      {
        "s": "passing",
        "said": "Illustrative excerpt: AttributeIQ could be considered by B2B marketing teams evaluating Content-level attribution and influenced pipeline. This is a constructed example, not a recorded platform response.",
        "also": [
          "Dreamdata",
          "HockeyStack",
          "Factors.ai"
        ],
        "gap": "Investigate whether publicly accessible product evidence sufficiently supports this use case."
      }
    ],
    "priority": "High",
    "why": "Investigate AttributeIQ's visibility for Content-level attribution and influenced pipeline and validate whether relevant product documentation, commercial content and independent evidence could improve its ability to appear in relevant AI responses.",
    "fix": [
      {
        "action": "Create",
        "title": "Create the planned content attribution software comparison.",
        "text": "Compare reporting granularity, supported CRM connections, attribution methodologies and journey-level content visibility.",
        "ref": "Keyword Priorities / BO-05"
      }
    ],
    "moves": [
      {
        "type": "Digital PR",
        "title": "Publish useful content attribution benchmark research.",
        "text": "Use appropriately anonymised and authorised data, disclose methodology and distribute findings to relevant marketing publications."
      }
    ]
  }
];

const PROMPTS: Prompt[] = RAW.map((p, i) => ({
  ...p,
  id: `P${String(i + 1).padStart(2, '0')}`,
}));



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
      status: STATUS_LABEL[r.s],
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
const HEDGED = CELLS.filter((r) => r.gap).length;

const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
 



async function exportXlsx() {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = 'GrowUp';
  workbook.title = 'AttributeIQ | AI Search Visibility & Authority';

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
    'AttributeIQ | AI Search Visibility & Authority',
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
    'GROWUP / ATTRIBUTEIQ / ILLUSTRATIVE AI VISIBILITY',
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
      'AttributeIQ’s presence',
      'Position',
      'Source'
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
    section(currentRow, 'ANSWER EVIDENCE');
    currentRow++;

    const evidence = prompt.results
      .map((result, i) => ({
        ...result,
        platform: PLATFORMS[i].name
      }))
      .filter(result => result.s !== 'absent');

    if (evidence.length === 0) {
      cellBlock(
        currentRow, 1, 8,
        'No AttributeIQ mentions in this sample.',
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
          result.said ?? 'No sample excerpt recorded.',
          85
        );
        currentRow++;

        if (result.also?.length) {
          detail(
            currentRow,
            'Also named',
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
    'Illustrative research sample. AI platform responses require dated, independently logged verification before use as live findings.',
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

  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'AttributeIQ-Sample-AI-Search-Visibility.xlsx';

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
  const [prio, setPrio] = useState<'all' | Priority>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('P06');
  const listRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pi = plat === 'all' ? -1 : PLATFORMS.findIndex((x) => x.key === plat);
    return PROMPTS.filter((p) => {
      if (stage !== 'All' && p.stage !== stage) return false;
      if (prio !== 'all' && p.priority !== prio) return false;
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
  }, [stage, vis, plat, prio, query]);

  const selIndex = Math.max(
    0,
    rows.findIndex((r) => r.id === selectedId),
  );
  const sel: Prompt | undefined = rows[selIndex];

  const filtersActive =
    stage !== 'All' ||
    vis !== 'all' ||
    plat !== 'all' ||
    prio !== 'all' ||
    query !== '';

  const reset = () => {
    setStage('All');
    setVis('all');
    setPlat('all');
    setPrio('all');
    setQuery('');
  };

  const pick = (id: string) => {
    setSelectedId(id);
    if (typeof window !== 'undefined' && window.innerWidth <= 1100) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jump = (id: string) => {
    reset();
    setSelectedId(id);
    workRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
  const stageCover = STAGES.map((s) => {
    const all = PROMPTS.filter((p) => p.stage === s);
    return { s, total: all.length, hit: all.filter(appears).length };
  });


  const hits = sel ? sel.results.filter((r) => r.s !== 'absent').length : 0;
  const citedHits = sel ? sel.results.filter((r) => r.cited).length : 0;

  return (
    <section className="tb-page-section tb-pad av-section" id="ai-visibility">
      <div className="tb-container">

<header className="av-intro">
  <div className="av-intro-top">
    <span className="av-eyebrow">
      06 / AI SEARCH VISIBILITY &amp; AUTHORITY
    </span>
  </div>

  <h2>Where AttributeIQ stands across AI search results and recommendations.</h2>

  <p>
This illustrative assessment extends the same ten priority searches across four AI platforms. Explore example brand mentions, recommendation positions, source citations and opportunities to improve AttributeIQ's visibility. Platform results are constructed samples, not recorded AI responses.
  </p>
</header>
    


{/* ---------- Overview ---------- */}
<div className="av-summary">
  <div className="av-summary-item">
    <strong>{Math.round((VISIBLE / TOTAL) * 100)}%</strong>
    <div>
      <h3>
        Prompt coverage
        <span className="av-tooltip-trigger" data-tooltip="Percentage of the 10 buyer prompts where AttributeIQ is mentioned on at least one AI platform.">i</span>
      </h3>
      <p>{VISIBLE} of {TOTAL} prompts</p>
    </div>
  </div>

  <div className="av-summary-item">
    <strong>{TOP_PICKS}</strong>
    <div>
      <h3>
        Recommendations
        <span className="av-tooltip-trigger" data-tooltip="Total number of times AttributeIQ was explicitly recommended as a top choice across all 40 AI answers.">i</span>
      </h3>
      <p>Across {CELLS.length} sample answers</p>
    </div>
  </div>

  <div className="av-summary-item">
    <strong>{CITED}</strong>
    <div>
      <h3>
        Source citations
        <span className="av-tooltip-trigger" data-tooltip="Number of times an AI platform cited a AttributeIQ URL (e.g., attribute-iq.com) as the source for its answer.">i</span>
      </h3>
      <p>Across {CELLS.length} sample answers</p>
    </div>
  </div>

  <div className="av-summary-item">
    <strong>{TOTAL - VISIBLE}</strong>
    <div>
      <h3>
        Uncovered prompts
        <span className="av-tooltip-trigger" data-tooltip="The number of priority prompts where AttributeIQ is completely absent across all four AI platforms.">i</span>
      </h3>
      <p>No appearance on any platform</p>
    </div>
  </div>
</div>

<div className="av-platform-summary">
  <strong>Platform coverage</strong>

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
                placeholder="Search prompts, buyers or keyword IDs…"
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
              onChange={(v) => setPlat(v as 'all' | PlatformKey)}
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
<div className="av-table-wrap">
  <table className="av-platform-table">
    <caption className="av-sr">
      Illustrative visibility results for the selected buyer prompt.
    </caption>

    <thead>
      <tr>
        <th scope="col">Platform</th>
        <th scope="col">AttributeIQ’s presence</th>
        <th scope="col">Position</th>
        <th scope="col">Sample source</th>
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
              <span className="av-source-url">
                {result.cited}
              </span>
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
      Appears on {hits} of {PLATFORMS.length} platforms
      {' · '}
      Cited on {citedHits}
    </p>
  </div>
)}



{activeTab === 'evidence' && (
  <div className="av-panel">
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
              <blockquote>
                <Highlight text={result.said} />
              </blockquote>
            ) : (
              <p className="av-evidence-missing">
                No sample excerpt recorded.
              </p>
            )}

            {result.also && result.also.length > 0 && (
              <div className="av-also">
                <span>Also named</span>
                <p>{result.also.join(' · ')}</p>
              </div>
            )}

            {result.gap && (
              <p className="av-gap">
                <strong>Research question</strong>
                {result.gap}
              </p>
            )}
          </article>
        );
      })}

      {hits === 0 && (
        <div className="av-no-evidence">
          <strong>No AttributeIQ mentions in this sample.</strong>
 
        </div>
      )}
    </div>
  </div>
)}


      {activeTab === 'plan' && (
        <div className="av-panel">
          <div className="av-improvement">
            <strong>What to improve</strong>
            <p>{sel.why}</p>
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
        <code className="av-fix-ref">
          {f.ref}
        </code>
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