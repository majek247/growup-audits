import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import './ContentOpportunities.css';
import ContentPerformance from './ContentPerformance';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Theme = 'Alternatives' | 'Best of' | 'Pricing' | 'Feature' | 'Comparison' | 'Jobs to be done';
type Fmt =
  | 'Review hub'
  | 'Vendor page'
  | 'Vendor blog'
  | 'Publisher'
  | 'Forum'
  | 'Analyst'
  | 'Broker';
type Five = [number, number, number, number, number];
type Wave = 1 | 2 | 3;

type Serp = {
  d: string;
  t: string;
  f: Fmt;
  w?: string;
  description?: string;
  date?: string;
};
type Angle = { name: string; hook: string; format: string; proof: string };
type Kw = {
  id: string;
  theme: Theme;
  kind: string;
  action: 'Create' | 'Improve';
  order: number;
  wave: Wave;
  keyword: string;
  asset: string;
  vol: number;
  diff: number;
  score: number;
  intent: string;
  why: string;
  serp: Serp[];
  says: [string, number][];
  gaps: string[];
  angles: Angle[];
  blueprint: string[];
  paa: string[];
  card: { top: Five; attributeiq: Five };
};



/* ------------------------------------------------------------------ */
/* Keyword data                                                        */
/*                                                                     */
/* IMPORTANT: every SERP row, theme count and scorecard below is an    */
/* ILLUSTRATIVE SAMPLE showing how a live review is reported. Replace  */
/* with logged observations (query, country, date, ranking URL, page   */
/* evidence) before calling anything a verified gap.                   */
/* ------------------------------------------------------------------ */

const s = (d: string, t: string, f: Fmt, w?: string): Serp => ({ d, t, f, w });

const KW: Kw[] = [
  {
    "id": "BO-01",
    "theme": "Best of",
    "kind": "Ranked list",
    "action": "Create",
    "order": 1,
    "wave": 1,
    "keyword": "best b2b marketing attribution software",
    "asset": "Best b2b marketing attribution software",
    "vol": 390,
    "diff": 48,
    "score": 84,
    "intent": "Commercial investigation",
    "why": "Publish a transparent comparison of B2B marketing attribution platforms using criteria such as CRM integration, attribution models, journey visibility, pricing and implementation requirements.",
    "serp": [
      {
        "d": "g2.com",
        "t": "Research candidate: Software category comparison",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Vendor-led product comparison",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: B2B attribution platform",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "capterra.com",
        "t": "Research candidate: Software reviews and evaluation",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hubspot.com",
        "t": "Research candidate: Marketing attribution guidance",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Help buyers establish a shortlist based on their actual reporting requirements."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Help buyers establish a shortlist based on their actual reporting requirements.",
        "format": "Ranked list",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "ALT-01",
    "theme": "Alternatives",
    "kind": "Alternatives page",
    "action": "Create",
    "order": 2,
    "wave": 1,
    "keyword": "hockeystack alternatives",
    "asset": "Hockeystack alternatives",
    "vol": 320,
    "diff": 39,
    "score": 85,
    "intent": "Commercial investigation",
    "why": "Create a fair alternatives guide comparing platform capabilities, pricing transparency, implementation requirements and suitability for B2B marketing teams. Validate every competitor claim before publication.",
    "serp": [
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Product capabilities",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Software alternatives",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: Alternative attribution approach",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "capterra.com",
        "t": "Research candidate: Customer evaluation",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "factors.ai",
        "t": "Research candidate: Alternative marketing analytics approach",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Organise alternatives around the reasons buyers might consider switching."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Organise alternatives around the reasons buyers might consider switching.",
        "format": "Alternatives page",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "ALT-02",
    "theme": "Alternatives",
    "kind": "Alternatives page",
    "action": "Create",
    "order": 3,
    "wave": 1,
    "keyword": "dreamdata alternatives",
    "asset": "Dreamdata alternatives",
    "vol": 260,
    "diff": 35,
    "score": 85,
    "intent": "Commercial investigation",
    "why": "Compare alternative attribution platforms across CRM connectivity, data availability, reporting depth, implementation and cost. Explain which buyer requirements each option could meet.",
    "serp": [
      {
        "d": "dreamdata.io",
        "t": "Research candidate: Product overview",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Alternatives and reviews",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Attribution platform",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "ruleranalytics.com",
        "t": "Research candidate: Marketing attribution workflow",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "capterra.com",
        "t": "Research candidate: Software evaluation",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Provide a practical decision framework rather than a generic list of competitors."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Provide a practical decision framework rather than a generic list of competitors.",
        "format": "Alternatives page",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "PR-07",
    "theme": "Pricing",
    "kind": "Pricing guide",
    "action": "Create",
    "order": 4,
    "wave": 1,
    "keyword": "marketing attribution software pricing",
    "asset": "Marketing attribution software pricing",
    "vol": 170,
    "diff": 32,
    "score": 83,
    "intent": "Commercial investigation",
    "why": "Develop a pricing guide explaining subscription models, implementation requirements, data limits and ongoing reporting costs. Use dated, verified public pricing and clearly mark unavailable information.",
    "serp": [
      {
        "d": "attribute-iq.com",
        "t": "Research candidate: Public pricing structure",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: Vendor pricing research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Vendor pricing research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "ruleranalytics.com",
        "t": "Research candidate: Pricing model research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Buyer cost considerations",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Show buyers how to evaluate the total cost of attribution software before requesting quotes."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Show buyers how to evaluate the total cost of attribution software before requesting quotes.",
        "format": "Pricing guide",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "VS-01",
    "theme": "Comparison",
    "kind": "Comparison page",
    "action": "Create",
    "order": 5,
    "wave": 2,
    "keyword": "attributeiq vs hockeystack",
    "asset": "Attributeiq vs hockeystack",
    "vol": 20,
    "diff": 12,
    "score": 76,
    "intent": "Commercial investigation",
    "why": "Produce a sourced side-by-side comparison covering attribution models, integrations, journey analysis, reporting, pricing and implementation. Avoid unsupported product superiority claims.",
    "serp": [
      {
        "d": "attribute-iq.com",
        "t": "Research candidate: AttributeIQ product capabilities",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Competitor product capabilities",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Independent review research",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "capterra.com",
        "t": "Research candidate: Customer evaluation research",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hubspot.com",
        "t": "Research candidate: CRM reporting requirements",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Give buyers a clear framework for comparing the two products against their requirements."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Give buyers a clear framework for comparing the two products against their requirements.",
        "format": "Comparison page",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "BO-12",
    "theme": "Best of",
    "kind": "Ranked list",
    "action": "Create",
    "order": 6,
    "wave": 2,
    "keyword": "best seo attribution tools",
    "asset": "Best seo attribution tools",
    "vol": 90,
    "diff": 24,
    "score": 82,
    "intent": "Commercial investigation",
    "why": "Compare tools that help SEO teams connect organic search visits with conversions, CRM opportunities and revenue. Distinguish traffic measurement from revenue attribution.",
    "serp": [
      {
        "d": "developers.google.com",
        "t": "Research candidate: Search measurement documentation",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "support.google.com",
        "t": "Research candidate: Analytics attribution documentation",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "ruleranalytics.com",
        "t": "Research candidate: Revenue attribution approach",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: B2B attribution approach",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Software discovery",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Focus on commercial contribution rather than another list of rank-tracking tools."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Focus on commercial contribution rather than another list of rank-tracking tools.",
        "format": "Ranked list",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "JB-01",
    "theme": "Jobs to be done",
    "kind": "Workflow guide",
    "action": "Create",
    "order": 7,
    "wave": 2,
    "keyword": "how to track seo revenue",
    "asset": "How to track seo revenue",
    "vol": 210,
    "diff": 31,
    "score": 85,
    "intent": "Commercial investigation",
    "why": "Develop a step-by-step guide covering organic landing pages, conversion events, contact matching, opportunity creation and closed-won revenue. Explain sourced and influenced revenue separately.",
    "serp": [
      {
        "d": "support.google.com",
        "t": "Research candidate: GA4 measurement documentation",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hubspot.com",
        "t": "Research candidate: CRM reporting guidance",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "ruleranalytics.com",
        "t": "Research candidate: Revenue reporting research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: Attribution methodology research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "attribute-iq.com",
        "t": "Research candidate: Product workflow research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Give SEO leaders a repeatable framework for measuring commercial performance."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Give SEO leaders a repeatable framework for measuring commercial performance.",
        "format": "Workflow guide",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "PR-09",
    "theme": "Pricing",
    "kind": "Calculator",
    "action": "Create",
    "order": 8,
    "wave": 3,
    "keyword": "marketing attribution roi calculator",
    "asset": "Marketing attribution roi calculator",
    "vol": 70,
    "diff": 20,
    "score": 81,
    "intent": "Commercial investigation",
    "why": "Build an editable calculator that models subscription costs, implementation costs, reporting hours saved and potential budget-reallocation benefits. Clearly distinguish scenario assumptions from observed results.",
    "serp": [
      {
        "d": "hubspot.com",
        "t": "Research candidate: Marketing ROI framework research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "attribute-iq.com",
        "t": "Research candidate: Software investment assumptions",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Software cost considerations",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "capterra.com",
        "t": "Research candidate: Buyer implementation considerations",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "ruleranalytics.com",
        "t": "Research candidate: Revenue measurement research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Help marketing leaders evaluate an attribution investment without promising guaranteed returns."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Help marketing leaders evaluate an attribution investment without promising guaranteed returns.",
        "format": "Calculator",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "FT-05",
    "theme": "Feature",
    "kind": "Integration page",
    "action": "Improve",
    "order": 9,
    "wave": 3,
    "keyword": "hubspot marketing attribution integration",
    "asset": "Hubspot marketing attribution integration",
    "vol": 140,
    "diff": 31,
    "score": 83,
    "intent": "Commercial investigation",
    "why": "Review the existing HubSpot integration page and strengthen its explanation of data connections, contact matching, deal reporting, setup requirements and known limitations using verified documentation.",
    "serp": [
      {
        "d": "hubspot.com",
        "t": "Research candidate: CRM and reporting capabilities",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "attribute-iq.com",
        "t": "Research candidate: Existing integration coverage",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: Integration approach research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Integration approach research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "ruleranalytics.com",
        "t": "Research candidate: CRM-connected reporting research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Answer technical implementation questions before prospects need to contact sales."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Answer technical implementation questions before prospects need to contact sales.",
        "format": "Integration page",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  },
  {
    "id": "BO-05",
    "theme": "Best of",
    "kind": "Ranked list",
    "action": "Create",
    "order": 10,
    "wave": 3,
    "keyword": "best content attribution software",
    "asset": "Best content attribution software",
    "vol": 110,
    "diff": 28,
    "score": 82,
    "intent": "Commercial investigation",
    "why": "Create a comparison of software that helps teams understand which content appears throughout buying journeys and contributes to pipeline. Evaluate reporting granularity, CRM integration and attribution methodology.",
    "serp": [
      {
        "d": "attribute-iq.com",
        "t": "Research candidate: Content-level attribution approach",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hubspot.com",
        "t": "Research candidate: Content reporting research",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "hockeystack.com",
        "t": "Research candidate: Marketing analytics capabilities",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "dreamdata.io",
        "t": "Research candidate: Customer journey measurement",
        "f": "Vendor page",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      },
      {
        "d": "g2.com",
        "t": "Research candidate: Software evaluation criteria",
        "f": "Review hub",
        "description": "Example source to investigate. Ranking position and page coverage have not been verified."
      }
    ],
    "says": [
      [
        "Assess whether competing pages answer the buyer’s primary question.",
        5
      ],
      [
        "Review the depth of product evidence, comparisons and implementation guidance.",
        4
      ],
      [
        "Identify whether existing content helps buyers make an informed commercial decision.",
        3
      ]
    ],
    "gaps": [
      "Help content marketing teams evaluate tools beyond basic engagement reporting."
    ],
    "angles": [
      {
        "name": "Evidence-led content",
        "hook": "Help content marketing teams evaluate tools beyond basic engagement reporting.",
        "format": "Ranked list",
        "proof": "Verified product documentation, transparent criteria and relevant examples"
      }
    ],
    "blueprint": [
      "Answer the primary search question",
      "Explain the relevant buying and evaluation criteria",
      "Provide verified examples and practical recommendations",
      "Include the appropriate next step"
    ],
    "paa": [
      "What should buyers evaluate?",
      "What evidence supports the recommendation?",
      "What are the relevant costs and implementation requirements?"
    ],
    "card": {
      "top": [
        0,
        0,
        0,
        0,
        0
      ],
      "attributeiq": [
        0,
        0,
        0,
        0,
        0
      ]
    }
  }
];

/* ------------------------------------------------------------------ */
/* Derived values and helpers                                          */
/* ------------------------------------------------------------------ */


function getResultUrl(value: string): URL | null {
  const input = value.trim();

  if (!input) return null;

  try {
    const normalised = input.startsWith('//')
      ? `https:${input}`
      : /^[a-z][a-z\d+.-]*:/i.test(input)
        ? input
        : `https://${input}`;

    const url = new URL(normalised);

    if (!['http:', 'https:'].includes(url.protocol)) return null;
    if (!url.hostname.includes('.')) return null;

    return url;
  } catch {
    return null;
  }
}

const SITE_NAMES: Record<string, string> = {
  "attribute-iq.com": "AttributeIQ",
  "hockeystack.com": "HockeyStack",
  "dreamdata.io": "Dreamdata",
  "factors.ai": "Factors.ai",
  "ruleranalytics.com": "Ruler Analytics",
  "g2.com": "G2",
  "capterra.com": "Capterra",
  "hubspot.com": "HubSpot",
  "support.google.com": "Google",
  "developers.google.com": "Google Developers"
};

function siteName(value: string): string {
  const url = getResultUrl(value);
  if (!url) return value;

  const hostname = url.hostname.replace(/^www\./, '');

  return SITE_NAMES[hostname] ?? hostname;
}

function resultBreadcrumb(value: string): string {
  const url = getResultUrl(value);
  if (!url) return value;

  const segments = url.pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });

  return [
    `${url.protocol}//${url.hostname}`,
    ...segments,
  ].join(' › ');
}



/* Favicon cache: hostname -> working source URL, or null if every source failed */
const faviconCache = new Map<string, string | null>();
const faviconPending = new Map<string, Promise<string | null>>();

function loadFavicon(hostname: string, origin: string): Promise<string | null> {
  if (faviconCache.has(hostname)) {
    return Promise.resolve(faviconCache.get(hostname) ?? null);
  }

  const existing = faviconPending.get(hostname);
  if (existing) return existing;

  const sources = [
    `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`,
    `${origin}/favicon.ico`,
  ];

  const promise = new Promise<string | null>((resolve) => {
    let index = 0;

    const tryNext = () => {
      if (index >= sources.length) {
        faviconCache.set(hostname, null);
        resolve(null);
        return;
      }

      const src = sources[index++];
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        faviconCache.set(hostname, src);
        resolve(src);
      };
      img.onerror = tryNext;
      img.src = src;
    };

    tryNext();
  });

  faviconPending.set(hostname, promise);
  return promise;
}

/* Preload every favicon once, as soon as this module loads */
if (typeof window !== 'undefined') {
  KW.forEach((keyword) =>
    keyword.serp.forEach((result) => {
      const url = getResultUrl(result.d);
      if (url) void loadFavicon(url.hostname, url.origin);
    }),
  );
}

function ResultFavicon({ value }: { value: string }) {
  const url = getResultUrl(value);
  const hostname = url?.hostname ?? '';
  const origin = url?.origin ?? '';

  // undefined = still loading, null = failed, string = ready
  const [source, setSource] = useState<string | null | undefined>(() =>
    hostname ? faviconCache.get(hostname) : null,
  );

  useEffect(() => {
    if (!hostname) return;

    if (faviconCache.has(hostname)) {
      setSource(faviconCache.get(hostname) ?? null);
      return;
    }

    let alive = true;
    loadFavicon(hostname, origin).then((result) => {
      if (alive) setSource(result);
    });

    return () => {
      alive = false;
    };
  }, [hostname, origin]);

  return (
    <span className="co-serp-fav" aria-hidden="true">
      {source ? (
        <img
          src={source}
          alt=""
          width={20}
          height={20}
          decoding="async"
          referrerPolicy="no-referrer"
        />
      ) : source === null ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z" />
        </svg>
      ) : null}
    </span>
  );
}


const diffLabel = (value: number) =>
  value < 30 ? 'Low' : value < 45 ? 'Moderate' : 'Hard';

type DetailSection = 'landscape' | 'direction';

export default function CompetitorOpportunities() {
  const [selectedId, setSelectedId] = useState('BO-01');
  const [activeSection, setActiveSection] =
    useState<DetailSection>('landscape');

  const listRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
 

  const rows = [...KW].sort((a, b) => a.order - b.order);
  const selectedIndex = Math.max(
    0,
    rows.findIndex((row) => row.id === selectedId),
  );

  const selected = rows[selectedIndex];

  const topResults = [...selected.says]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([text]) => text);

  function pick(id: string, scrollToDetail = false) {
    setSelectedId(id);
    setActiveSection('landscape');

    if (scrollToDetail) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  }

  function onListKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    event.preventDefault();

    const nextIndex =
      selectedIndex + (event.key === 'ArrowDown' ? 1 : -1);
    const next = rows[nextIndex];

    if (!next) return;

    pick(next.id);

    requestAnimationFrame(() => {
      listRef.current
        ?.querySelector<HTMLButtonElement>(
          `[data-id="${next.id}"]`,
        )
        ?.focus();
    });
  }

 

  return (
    <section
      className="tb-page-section tb-pad co-section"
      id="content"
    >
      <div className="tb-container">
        <header className="co-intro">
          <div className="co-intro-top">
            <div className="co-eyebrow">
          05 <span>/</span> COMPETITOR ANALYSIS
          
            </div>
          </div>

      <h2>Understand who you’re competing against across priority commercial searches.</h2>
          <p className="co-intro-copy">
         Explore the competitive landscape across ten priority searches for AttributeIQ, with illustrative search results, competitor research and recommendations for developing more competitive content.
        
        
          </p>
    </header>


<div className="ga-panel-heading">
  <span className="ga-kicker">
    COMPETITIVE SEARCH LANDSCAPE
  </span>

<h2>Commercial Search Competitor Analysis</h2>
  <p>
Explore the competitive landscape across ten priority commercial searches, with page-level research and recommendations to help AttributeIQ compete more effectively.
 
  </p>
</div>

<div className="co-workspace">
          <aside className="co-list-card">
            <div className="co-list-head">
              <h3>Priority searches</h3>
              <span>{rows.length} searches</span>
            </div>

            <div
              className="co-list"
              ref={listRef}
              onKeyDown={onListKey}
              role="group"
              aria-label="Priority searches. Use arrow keys to navigate."
            >
              {rows.map((keyword) => (
                <button
                  key={keyword.id}
                  data-id={keyword.id}
                  type="button"
                  className={`co-item${
                    selected.id === keyword.id ? ' active' : ''
                  }`}
                  aria-pressed={selected.id === keyword.id}
                  onClick={() =>
                    pick(
                      keyword.id,
                      window.matchMedia('(max-width: 900px)').matches,
                    )
                  }
                >
                  <span className="co-item-n">
                    {String(keyword.order).padStart(2, '0')}
                  </span>

<span className="co-item-main">
  <strong>{keyword.keyword}</strong>
</span>



      <span
  className="co-item-score"
  aria-label={`Opportunity score ${keyword.score} out of 100`}
  style={{ display: 'inline-flex', alignItems: 'baseline', gap: '2px' }}
>
  <b>{keyword.score}</b>
  <small style={{ fontSize: '0.75em', marginLeft: '1px' }}>/100</small>
</span>


                </button>
              ))}
            </div>
          </aside>

          <div className="co-detail" ref={detailRef}>
             <div className="co-detail-top">
              <span className="co-detail-meta">
                {String(selected.order).padStart(2, '0')} OF{' '}
                {rows.length} <span>/</span> {selected.theme}
              </span>
            </div>

            <h3 className="co-query-title">{selected.keyword}</h3>

            
            <div className="co-metrics">
              <div>
                <span>Sample volume</span>
                <strong>
                  {selected.vol}
                  <small>/mo</small>
                </strong>
              </div>

              <div>
                <span>Sample difficulty</span>
                <strong>
                  {selected.diff}
                  <small>/100</small>
                  <em>{diffLabel(selected.diff)}</em>
                </strong>
              </div>

              <div>
                <span>Opportunity</span>
                <strong>
                  {selected.score}
                  <small>/100</small>
                </strong>
              </div>
            </div>



            <nav
              className="co-section-nav"
              role="tablist"
              aria-label="Opportunity sections"
            >
              {(
                [
                  ['landscape', 'Search Landscape'],
                  ['direction', 'Content Direction'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`co-tab-${id}`}
                  aria-selected={activeSection === id}
                  aria-controls={`co-panel-${id}`}
                  className={activeSection === id ? 'active' : ''}
                  onClick={() => setActiveSection(id)}
                >
                  {label}
                </button>
              ))}
            </nav>

                    {activeSection === 'landscape' && (
              <div
                className="co-panel"
                role="tabpanel"
                id="co-panel-landscape"
                aria-labelledby="co-tab-landscape"
              >
                <div className="co-serp">


<div className="co-serp-bar">
  <img
    className="co-google-logo"
    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
    alt="Google"
    width="92"
    height="30"
    loading="lazy"
    decoding="async"
  />

  <div className="co-serp-search">
    <span>{selected.keyword}</span>

    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  </div>
</div>
                  <div className="co-serp-tabs" aria-hidden="true">
                    <span className="on">All</span>
                    <span>Images</span>
                    <span>News</span>
                    <span>Videos</span>
                  </div>

                  <p className="ga-data-note">Illustrative search landscape. These are research candidates, not verified Google rankings or search result snippets.</p>
<ol className="co-serp-list">
                    {selected.serp.slice(0, 5).map((result, index) => (
                      <li
                        className="co-serp-item"
                        key={`${result.d}-${result.t}`}
                      >
                        <span className="co-serp-rank">{index + 1}</span>

                        <div className="co-serp-body">
                          <div className="co-serp-site">
 
<ResultFavicon value={result.d} />

<span className="co-serp-site-text">
  <strong>{siteName(result.d)}</strong>

  <small title={resultBreadcrumb(result.d)}>
    {resultBreadcrumb(result.d)}
  </small>
</span>

                            <span className="co-serp-type">{result.f}</span>
                          </div>
<h4 className="co-serp-title">
  {/^https?:\/\//i.test(result.d) && getResultUrl(result.d) ? (
    <a
      href={getResultUrl(result.d)!.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${result.t} (opens in a new tab)`}
    >
      {result.t}
    </a>
  ) : (
    result.t
  )}
</h4>
{result.description && (
  <p className="co-serp-description">
    {result.date && (
      <span className="co-serp-date">
        {result.date} —{' '}
      </span>
    )}
    {result.description}
  </p>
)}


                        </div>
                      </li>
                    ))}



                  </ol>
                </div>
              </div>
            )}


            {activeSection === 'direction' && (
              <div
                className="co-panel"
                role="tabpanel"
                id="co-panel-direction"
                aria-labelledby="co-tab-direction"
              >
                <div className="co-section-heading">
                  <h4>What to investigate in competing content</h4>
                </div>

                <div className="co-value-grid">
                  {topResults.map((text, index) => (
                    <article className="co-value" key={text}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h5>{text}</h5>
                      </div>
                    </article>
                  ))}
                </div>

                <article className="co-lead">
                  <span className="co-lead-label">The opportunity</span>

                  <h4>{selected.gaps[0]}</h4>

                  <p>{selected.why}</p>
                </article>


              
              </div>
            )}


          </div>
        </div>

        <footer className="co-footer">
          <div className="co-pager">
            <button
              type="button"
              disabled={selectedIndex === 0}
              onClick={() =>
                pick(rows[selectedIndex - 1].id, true)
              }
            >
              <span aria-hidden="true">←</span> Previous
            </button>

            <span aria-live="polite">
              {selectedIndex + 1} / {rows.length}
            </span>

            <button
              type="button"
              disabled={selectedIndex === rows.length - 1}
              onClick={() =>
                pick(rows[selectedIndex + 1].id, true)
              }
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}