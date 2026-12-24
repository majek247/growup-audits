export type HubSpoke = {path:string;intent:string;role:string};
export type ContentHub = {
  id:string;name:string;title:string;hubPath:string;hubStatus:"New hub"|"Existing hub";
  priority:"High priority"|"Medium priority";rationale:string;spokes:HubSpoke[];
  outline:string[];related:string[];steps:string[];
};
export const CONTENT_HUBS: ContentHub[] = [
  {
    "id": "dreamdata",
    "name": "Dreamdata Buying Guide",
    "title": "Dreamdata Alternatives, Pricing & Competitor Comparisons",
    "hubPath": "/blog/dreamdata-buying-guide",
    "hubStatus": "New hub",
    "priority": "High priority",
    "rationale": "Five existing Dreamdata articles generated 5,618 impressions and five clicks in the last six months. Buyers are researching alternatives, total ownership costs and specific competitor comparisons. Create one navigational buying guide that introduces those decisions and routes readers to detailed standalone articles rather than combining all five into a single URL.",
    "spokes": [
      {
        "path": "/blog/best-dreamdata-alternatives",
        "intent": "General alternatives",
        "role": "Full vendor shortlist and suitability by use case"
      },
      {
        "path": "/blog/affordable-dreamdata-alternatives",
        "intent": "Affordable alternatives",
        "role": "Budget shortlist with entry pricing and cost limitations"
      },
      {
        "path": "/blog/dreamdata-roi-cost-analysis",
        "intent": "Pricing and ROI",
        "role": "Total ownership cost, implementation and ROI scenarios"
      },
      {
        "path": "/blog/dreamdata-vs-hockeystack",
        "intent": "Dreamdata vs HockeyStack",
        "role": "Dedicated two-vendor feature and implementation comparison"
      },
      {
        "path": "/blog/dreamdata-vs-bizible",
        "intent": "Dreamdata vs Bizible",
        "role": "Dedicated comparison for buyers evaluating both platforms"
      }
    ],
    "outline": [
      "Brief overview of Dreamdata and buyer fit",
      "Summary of pricing, implementation costs and ROI considerations",
      "Alternatives overview with a link to the full general and affordable shortlists",
      "Short comparison summaries linking to the full HockeyStack and Bizible comparisons"
    ],
    "related": [
      "/blog/best-b2b-marketing-attribution-software",
      "/blog/b2b-attribution-software-cost"
    ],
    "steps": [
      "Publish a central guide with one concise section and a prominent link to each spoke.",
      "Differentiate the general and affordability alternatives articles using their target queries and comparison criteria.",
      "Update each spoke with a contextual link back to the guide and relevant sibling pages.",
      "Track hub discovery and the individual query sets, clicks and impressions of all five spokes."
    ]
  },
  {
    "id": "hockeystack",
    "name": "HockeyStack Buying Guide",
    "title": "HockeyStack Pricing, Alternatives & Competitor Comparisons",
    "hubPath": "/blog/hockeystack-buying-guide",
    "hubStatus": "New hub",
    "priority": "High priority",
    "rationale": "The HockeyStack pricing, cost-and-value and affordable alternatives articles together received 2,738 impressions and ten clicks. They support different stages of assessing HockeyStack. A buying guide can bring the decisions together while leaving detailed cost analysis and vendor comparisons available separately.",
    "spokes": [
      {
        "path": "/blog/hockeystack-pricing-breakdown",
        "intent": "Pricing",
        "role": "Available plans, pricing disclosures and what is included"
      },
      {
        "path": "/blog/hockeystack-cost-value",
        "intent": "Cost versus value",
        "role": "Implementation cost, ROI scenarios and buyer suitability"
      },
      {
        "path": "/blog/affordable-hockeystack-alternatives",
        "intent": "Affordable alternatives",
        "role": "Lower-cost options and differences in capabilities"
      }
    ],
    "outline": [
      "Who HockeyStack is designed for",
      "Summary of plans and implementation costs",
      "How to evaluate ROI and purchase value",
      "Alternatives shortlist and links to detailed comparisons"
    ],
    "related": [
      "/blog/dreamdata-vs-hockeystack",
      "/blog/b2b-attribution-software-cost"
    ],
    "steps": [
      "Create a buying guide that summarises the three existing articles and links to them.",
      "Give the pricing and value articles distinct questions and examples.",
      "Cross-link the Dreamdata comparison from the hub without duplicating its full content.",
      "Monitor query overlap and performance across the hub and individual spokes."
    ]
  },
  {
    "id": "b2b-cost",
    "name": "B2B Attribution Software Costs",
    "title": "B2B Marketing Attribution Software Pricing: Costs and ROI Explained",
    "hubPath": "/blog/b2b-attribution-software-cost",
    "hubStatus": "Existing hub",
    "priority": "High priority",
    "rationale": "The broad cost guide already appeared at average position 8.64 with 376 impressions and one click. Use it as the central resource for understanding attribution software costs, then provide dedicated articles on affordability, multi-touch pricing and whether software is worth the investment.",
    "spokes": [
      {
        "path": "/blog/is-b2b-attribution-software-worth-the-cost",
        "intent": "Purchase value",
        "role": "ROI assessment and decision criteria"
      },
      {
        "path": "/blog/multi-touch-attribution-software-pricing",
        "intent": "Multi-touch pricing",
        "role": "Pricing structures and requirements specific to multi-touch software"
      },
      {
        "path": "/blog/most-affordable-b2b-marketing-attribution-software",
        "intent": "Affordable software",
        "role": "Vendor comparisons for budget-conscious B2B teams"
      },
      {
        "path": "/tools/attribution-roi-calculator",
        "intent": "ROI calculation",
        "role": "Interactive calculator with documented assumptions"
      }
    ],
    "outline": [
      "Common software pricing structures and sourced examples",
      "Licence, integration, onboarding and ongoing ownership costs",
      "Summary of ROI evaluation with links to the detailed guide and calculator",
      "Budget considerations and links to the affordability and multi-touch pricing spokes"
    ],
    "related": [
      "/blog/best-b2b-marketing-attribution-software"
    ],
    "steps": [
      "Expand the existing cost guide into a navigational pricing hub without changing its URL.",
      "Assign a distinct search intent to each cost-related spoke.",
      "Add reciprocal links from every spoke, including the calculator.",
      "Track pricing-related search visibility, tool usage and qualified next steps."
    ]
  },
  {
    "id": "bizible",
    "name": "Bizible Buying Guide",
    "title": "Bizible Pricing, ROI & Alternatives: A Buyer's Guide",
    "hubPath": "/blog/bizible-buying-guide",
    "hubStatus": "New hub",
    "priority": "Medium priority",
    "rationale": "The pricing and worth-it articles address different purchase questions, while the alternatives and Dreamdata comparison support vendor selection. Give buyers a single entry point into those resources without removing the standalone pages.",
    "spokes": [
      {
        "path": "/blog/bizible-pricing-breakdown",
        "intent": "Pricing",
        "role": "Current pricing disclosures and cost components"
      },
      {
        "path": "/blog/is-bizible-worth-it",
        "intent": "Purchase value",
        "role": "Suitable buyer profiles, limitations and cost versus value"
      },
      {
        "path": "/blog/affordable-bizible-alternatives",
        "intent": "Affordable alternatives",
        "role": "Lower-cost vendors and migration considerations"
      },
      {
        "path": "/blog/dreamdata-vs-bizible",
        "intent": "Dreamdata vs Bizible",
        "role": "Direct comparison of product capabilities and implementation"
      }
    ],
    "outline": [
      "Verify current product naming and availability",
      "Summarise pricing and implementation requirements",
      "Explain how to evaluate cost versus value",
      "Introduce alternatives and link to the detailed vendor comparison"
    ],
    "related": [
      "/blog/b2b-attribution-software-cost"
    ],
    "steps": [
      "Create an overview guide with links to all four standalone articles.",
      "Keep current product and pricing claims sourced and dated.",
      "Differentiate price, value and alternative queries across the spokes.",
      "Add reciprocal links and monitor search visibility for each specific buyer question."
    ]
  },
  {
    "id": "attribution-models",
    "name": "Multi-Touch Attribution Explained",
    "title": "What Is Multi-Touch Attribution? Models, Examples and Limitations",
    "hubPath": "/what-is-multi-touch-attribution",
    "hubStatus": "Existing hub",
    "priority": "Medium priority",
    "rationale": "The definition page received 278 impressions and the last-click comparison received 762 impressions, with no clicks from either. Build depth around attribution methodology rather than forcing a definition and comparison into the same article. Give buyers clear routes from introductory education into more specific technical questions.",
    "spokes": [
      {
        "path": "/blog/multi-touch-vs-last-click-attribution",
        "intent": "Model comparison",
        "role": "Side-by-side explanation of multi-touch and last-click models"
      }
    ],
    "outline": [
      "A plain-English definition with an example B2B buyer journey",
      "An overview of attribution models and how credit is allocated",
      "Measurement limitations, data requirements and links to the detailed model comparison",
      "Further learning and a route to software evaluation"
    ],
    "related": [
      "/blog/best-multi-touch-attribution-tools",
      "/blog/evaluate-multi-touch-attribution-software",
      "/complete-guide-to-buying-multi-touch-attribution-software"
    ],
    "steps": [
      "Expand the existing definition into a foundational guide with worked examples.",
      "Keep the model comparison as a standalone article, with deeper examples and distinct search intent.",
      "Place contextual links between the guide and comparison.",
      "Review performance for educational queries and add new methodology spokes only after validating demand."
    ]
  },
  {
    "id": "buying-guide",
    "name": "Multi-Touch Attribution Buying Guide",
    "title": "How to Choose Multi-Touch Attribution Software: Evaluation and Buying Guide",
    "hubPath": "/complete-guide-to-buying-multi-touch-attribution-software",
    "hubStatus": "Existing hub",
    "priority": "Medium priority",
    "rationale": "The evaluation and upgrade-readiness articles recorded 586 impressions and one click combined. The existing buying guide provides a natural entry point for more specialised articles covering procurement, readiness, pricing and implementation. Its own metrics are not included in this 56-record export.",
    "spokes": [
      {
        "path": "/blog/evaluate-multi-touch-attribution-software",
        "intent": "Vendor evaluation",
        "role": "Detailed evaluation scorecard and supplier selection criteria"
      },
      {
        "path": "/blog/when-to-upgrade-to-multi-touch-attribution",
        "intent": "Buying readiness",
        "role": "Signals that a team needs a more advanced attribution setup"
      },
      {
        "path": "/blog/multi-touch-attribution-software-rfp-questions",
        "intent": "RFP",
        "role": "Detailed request-for-proposal checklist"
      },
      {
        "path": "/blog/attribution-software-buy-or-build",
        "intent": "Buy versus build",
        "role": "Decision framework for internal development versus vendor purchase"
      },
      {
        "path": "/blog/multi-touch-attribution-software-pricing",
        "intent": "Pricing",
        "role": "Multi-touch-specific licence and implementation costs"
      },
      {
        "path": "/blog/multi-touch-attribution-software-data-requirements",
        "intent": "Data requirements",
        "role": "Technical and data prerequisites"
      },
      {
        "path": "/blog/multi-touch-attribution-software-business-case",
        "intent": "Business case",
        "role": "Stakeholder approval and financial justification"
      },
      {
        "path": "/blog/get-security-approval-for-multi-touch-attribution-software",
        "intent": "Security approval",
        "role": "Security and procurement considerations"
      }
    ],
    "outline": [
      "Readiness criteria and typical buying scenarios",
      "Overview of data, integration and security requirements",
      "Vendor evaluation and procurement process",
      "Budget, ROI and buy-versus-build decisions with links to detailed resources"
    ],
    "related": [
      "/what-is-multi-touch-attribution",
      "/blog/best-multi-touch-attribution-tools"
    ],
    "steps": [
      "Review the existing guide and create sections corresponding to every specialised spoke.",
      "Keep the RFP, data requirements, pricing and other decision resources independently accessible.",
      "Add reciprocal links and contextual links between neighbouring buying stages.",
      "Monitor query ownership across the hub and spokes, and refresh the guide as buyer questions evolve."
    ]
  }
];

export const findContentHub = (url: string) => CONTENT_HUBS.find(g => g.hubPath === new URL(url).pathname || g.spokes.some(s => s.path === new URL(url).pathname));
