import { useId, useState } from 'react';
import ExcelJS from 'exceljs';
import './Roadmap.css';
 

type WorkType = 'Content' | 'Evidence' | 'Measurement' | 'Technical' | 'Authority' | 'Strategy';

type Page = {
  id: string;
  title: string;
  action: 'Create' | 'Improve';
  score: number;
  brief: string;
  evidence: string[];
  ready: string;
};

type Task = {
  id: string;
  title: string;
  subtitle: string;
  owner: string;
  timing: string;
  type: WorkType;
  priority: 'High' | 'Medium' | 'Low';
  pages: string[];
  why: string;
  needs: string[];
  ready: string;
};

type Phase = {
  days: string;
  title: string;
  summary: string;
  heading: string;
  tasks: Task[];
};

// Proposed production capacity: 10 page briefs; 9 new pages and 1 existing-page update.
// Scores below are the supplied planning scores, not measured performance.
export const ROADMAP_PAGES: Page[] = [
  {
    "id": "BO-01",
    "title": "Best B2B marketing attribution software",
    "action": "Create",
    "score": 84,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "ALT-01",
    "title": "HockeyStack alternatives",
    "action": "Create",
    "score": 85,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "ALT-02",
    "title": "Dreamdata alternatives",
    "action": "Create",
    "score": 85,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "PR-07",
    "title": "Marketing attribution software pricing",
    "action": "Create",
    "score": 83,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "VS-01",
    "title": "AttributeIQ vs HockeyStack",
    "action": "Create",
    "score": 76,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "BO-12",
    "title": "Best SEO attribution tools",
    "action": "Create",
    "score": 82,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "JB-01",
    "title": "How to track SEO revenue",
    "action": "Create",
    "score": 85,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "PR-09",
    "title": "Marketing attribution ROI calculator",
    "action": "Create",
    "score": 81,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "FT-05",
    "title": "HubSpot marketing attribution integration",
    "action": "Improve",
    "score": 83,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  },
  {
    "id": "BO-05",
    "title": "Best content attribution software",
    "action": "Create",
    "score": 82,
    "brief": "Use the corresponding Keyword Priorities and Content Opportunities briefs to validate search intent and prepare this page.",
    "evidence": [
      "Validated keyword and competitor research",
      "Approved product and commercial information",
      "Relevant supporting evidence and internal links"
    ],
    "ready": "The page has passed editorial, product, SEO and conversion-tracking checks."
  }
];

export const TASK_HEADINGS: Record<string, { why: string; needs: string; ready?: string }> = {
  "01": {
    "why": "Approve SEO investment and commercial priorities",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "02": {
    "why": "Establish the commercial performance baseline",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "03": {
    "why": "Resolve high-priority technical SEO findings",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "04": {
    "why": "Validate commercial keyword and content opportunities",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "05": {
    "why": "Prepare the ten commercial content briefs",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "06": {
    "why": "Publish the first four commercial priorities",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "07": {
    "why": "Publish the next three commercial priorities",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "08": {
    "why": "Improve existing content and conversion routes",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "09": {
    "why": "Launch backlink prospect research and outreach",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "10": {
    "why": "Review early search and commercial performance",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "11": {
    "why": "Deliver the final three commercial priorities",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "12": {
    "why": "Distribute commercial content and original research",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "13": {
    "why": "Retest AI search visibility",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "14": {
    "why": "Validate technical fixes and commercial performance",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  },
  "15": {
    "why": "Approve the next-quarter SEO investment plan",
    "needs": "Delivery requirements",
    "ready": "Acceptance criteria"
  }
};

export const ROADMAP_PHASES: Phase[] = [
  {
    "days": "DAYS 1–30",
    "title": "Resolve and prepare",
    "summary": "Approve investment, address technical issues and prepare priority content.",
    "heading": "Days 1–30: approve, resolve and prepare",
    "tasks": [
      {
        "id": "01",
        "title": "Approve SEO investment and commercial priorities",
        "subtitle": "Budget allocation and implementation ownership",
        "owner": "CMO + SEO lead",
        "timing": "Week 1",
        "type": "Strategy",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Review the executive summary with marketing leadership. Validate the proposed budget reallocation and agree which commercial outcomes the programme should support.",
        "needs": [
          "Review the existing SEO expenditure and qualified demo baseline.",
          "Validate the illustrative £5,400 budget reallocation against actual resources and costs.",
          "Agree the approved budget, implementation scope and responsible teams."
        ],
        "ready": "The quarterly budget, commercial objectives and implementation responsibilities are approved."
      },
      {
        "id": "02",
        "title": "Establish the commercial performance baseline",
        "subtitle": "Organic traffic, qualified demos, pipeline and AI visibility",
        "owner": "Analytics + RevOps",
        "timing": "Week 1",
        "type": "Measurement",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Establish a reliable starting point before implementation. Ensure organic search activity can be assessed alongside qualified conversion and CRM performance data.",
        "needs": [
          "Validate GA4, Google Search Console and CRM reporting.",
          "Confirm demo and trial events and their qualification criteria.",
          "Record the existing organic pipeline and revenue baseline.",
          "Run and document the ten AI buying questions across the four platforms."
        ],
        "ready": "Starting figures and measurement definitions are documented and approved."
      },
      {
        "id": "03",
        "title": "Resolve high-priority technical SEO findings",
        "subtitle": "DEV-001 to DEV-004",
        "owner": "Development + SEO",
        "timing": "Weeks 1–3",
        "type": "Technical",
        "priority": "High",
        "pages": [],
        "why": "Validate and resolve technical issues that could prevent commercial pages from being accessed, crawled, rendered or indexed.",
        "needs": [
          "Investigate integration page indexing exclusions.",
          "Restore or appropriately redirect affected product pages.",
          "Correct conflicting canonical signals on comparison pages.",
          "Resolve missing rendered content on commercial solution pages.",
          "Retest affected URLs against the technical audit acceptance criteria."
        ],
        "ready": "Verified critical issues are resolved or assigned an approved remediation plan."
      },
      {
        "id": "04",
        "title": "Validate commercial keyword and content opportunities",
        "subtitle": "Keyword research and content audit decisions",
        "owner": "SEO + Product",
        "timing": "Weeks 2–3",
        "type": "Evidence",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Replace illustrative keyword metrics and competitor assumptions with validated research before committing production resources.",
        "needs": [
          "Verify commercial keyword demand, difficulty and search intent.",
          "Check existing page coverage to prevent keyword cannibalisation.",
          "Validate the ten proposed commercial content opportunities.",
          "Review the existing content inventory and confirm proposed content actions."
        ],
        "ready": "Research evidence supports each approved create, improve or consolidation decision."
      },
      {
        "id": "05",
        "title": "Prepare the ten commercial content briefs",
        "subtitle": "Nine proposed new assets and one existing-page improvement",
        "owner": "Content + Product",
        "timing": "Weeks 3–4",
        "type": "Content",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Turn the validated keyword research and content recommendations into production-ready briefs with clear commercial objectives.",
        "needs": [
          "Approve working titles, search intent and page formats.",
          "Gather current product, pricing and competitor evidence.",
          "Define internal links, conversion actions and approval requirements.",
          "Assign writers, reviewers and publishing deadlines."
        ],
        "ready": "The ten approved briefs contain sufficient evidence and instructions for production."
      }
    ]
  },
  {
    "days": "DAYS 31–60",
    "title": "Publish and improve",
    "summary": "Launch commercial content, improve existing pages and begin authority building.",
    "heading": "Days 31–60: publish, optimise and build authority",
    "tasks": [
      {
        "id": "06",
        "title": "Publish the first four commercial priorities",
        "subtitle": "BO-01, ALT-01, ALT-02 and PR-07",
        "owner": "Content + SEO",
        "timing": "Weeks 5–6",
        "type": "Content",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07"
        ],
        "why": "Prioritise software evaluation, competitor alternatives and pricing content that supports buyers actively considering attribution platforms.",
        "needs": [
          "Produce and review the first four approved assets.",
          "Verify competitor claims and public pricing information.",
          "Add relevant product links and appropriate demo or trial actions.",
          "Complete editorial and technical publishing checks."
        ],
        "ready": "Four approved assets are published and their tracking and internal links have been tested."
      },
      {
        "id": "07",
        "title": "Publish the next three commercial priorities",
        "subtitle": "VS-01, BO-12 and JB-01",
        "owner": "Content + SEO",
        "timing": "Weeks 6–8",
        "type": "Content",
        "priority": "High",
        "pages": [
          "VS-01",
          "BO-12",
          "JB-01"
        ],
        "why": "Expand commercial coverage around vendor evaluation and the measurement of organic search revenue.",
        "needs": [
          "Publish the verified product comparison.",
          "Publish the SEO attribution tools comparison.",
          "Publish the SEO revenue tracking workflow guide.",
          "Prepare the final three priority assets for review."
        ],
        "ready": "Seven priority assets are live and the final three are ready for approval."
      },
      {
        "id": "08",
        "title": "Improve existing content and conversion routes",
        "subtitle": "Updates, consolidation and conversion improvements",
        "owner": "SEO + Content + Development",
        "timing": "Weeks 5–8",
        "type": "Content",
        "priority": "High",
        "pages": [],
        "why": "Improve the commercial usefulness of existing content before increasing publication volume.",
        "needs": [
          "Update priority informational and commercial pages.",
          "Consolidate confirmed overlapping content where appropriate.",
          "Improve links from informational content to relevant product pages.",
          "Test priority demo and trial conversion routes."
        ],
        "ready": "Approved content changes are implemented and conversion paths function correctly."
      },
      {
        "id": "09",
        "title": "Launch backlink prospect research and outreach",
        "subtitle": "Editorial, partnership and software discovery opportunities",
        "owner": "Digital PR + Partnerships",
        "timing": "Weeks 6–8",
        "type": "Authority",
        "priority": "Medium",
        "pages": [],
        "why": "Validate the backlink prospect register and begin pursuing relevant, evidence-led acquisition opportunities.",
        "needs": [
          "Confirm which candidate domains represent genuine backlink opportunities.",
          "Review editorial requirements and partner listing eligibility.",
          "Define original research and integration outreach assets.",
          "Assign prospects, responsibilities and follow-up dates."
        ],
        "ready": "The validated prospect register and initial outreach activities are documented."
      },
      {
        "id": "10",
        "title": "Review early search and commercial performance",
        "subtitle": "Indexing, engagement and conversion tracking",
        "owner": "Analytics + SEO",
        "timing": "Weeks 7–8",
        "type": "Measurement",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01"
        ],
        "why": "Identify early technical, search visibility and conversion issues while the first seven priority assets are still being evaluated.",
        "needs": [
          "Check indexability and monitor indexing outcomes.",
          "Review relevant search impressions and organic visits.",
          "Validate conversion events and CRM attribution.",
          "Record early findings without overstating short-term performance."
        ],
        "ready": "Early performance observations and any corrective actions are documented."
      }
    ]
  },
  {
    "days": "DAYS 61–90",
    "title": "Distribute and evaluate",
    "summary": "Complete content priorities, strengthen authority and review commercial contribution.",
    "heading": "Days 61–90: complete, distribute and evaluate",
    "tasks": [
      {
        "id": "11",
        "title": "Deliver the final three commercial priorities",
        "subtitle": "PR-09, FT-05 and BO-05",
        "owner": "Content + Product",
        "timing": "Weeks 9–10",
        "type": "Content",
        "priority": "High",
        "pages": [
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Complete the remaining commercial opportunities, including the pricing calculator, integration improvement and content attribution comparison.",
        "needs": [
          "Publish the approved ROI calculator with documented assumptions.",
          "Improve existing HubSpot integration coverage.",
          "Publish the content attribution software comparison.",
          "Verify links, calculator functionality and conversion events."
        ],
        "ready": "The agreed ten priority assets have passed publishing and measurement checks."
      },
      {
        "id": "12",
        "title": "Distribute commercial content and original research",
        "subtitle": "Editorial outreach, software discovery and sales enablement",
        "owner": "Digital PR + Sales",
        "timing": "Weeks 9–12",
        "type": "Authority",
        "priority": "Medium",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Extend the usefulness of the published content beyond organic search through relevant outreach, partner collaboration and sales activities.",
        "needs": [
          "Distribute authorised, evidence-led research to relevant publications.",
          "Review progress on confirmed partner and directory opportunities.",
          "Share approved comparison and pricing resources with Sales.",
          "Record outreach outcomes and any earned links."
        ],
        "ready": "Distribution activities, outreach outcomes and sales feedback are documented."
      },
      {
        "id": "13",
        "title": "Retest AI search visibility",
        "subtitle": "Ten buying questions across four platforms",
        "owner": "SEO + Analytics",
        "timing": "Weeks 11–12",
        "type": "Measurement",
        "priority": "Medium",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Repeat the original AI search assessment using consistent test conditions where possible. Identify changes in mentions, recommendations and cited sources without treating variable responses as guaranteed trends.",
        "needs": [
          "Repeat the same ten buyer questions across the assessed platforms.",
          "Log platform, model, date, geography and full responses.",
          "Compare brand mentions and citations with the validated baseline.",
          "Record limitations and differences in test conditions."
        ],
        "ready": "A documented comparison distinguishes observed changes from uncertainty and response variability."
      },
      {
        "id": "14",
        "title": "Validate technical fixes and commercial performance",
        "subtitle": "Technical remediation, demos, pipeline and expenditure",
        "owner": "Analytics + Development",
        "timing": "Weeks 12–13",
        "type": "Technical",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Review the implementation against the original technical register and commercial performance baseline. Separate completed work from measurable results and outcomes requiring longer observation.",
        "needs": [
          "Retest priority technical findings against their acceptance criteria.",
          "Compare commercial-page traffic and qualified conversions with the baseline.",
          "Review actual SEO expenditure and CRM pipeline contribution.",
          "Document unresolved issues and data limitations."
        ],
        "ready": "Technical outcomes and commercial performance findings are documented with supporting evidence."
      },
      {
        "id": "15",
        "title": "Approve the next-quarter SEO investment plan",
        "subtitle": "Roadmap review and budget allocation",
        "owner": "CMO + SEO lead",
        "timing": "Days 85–90",
        "type": "Strategy",
        "priority": "High",
        "pages": [
          "BO-01",
          "ALT-01",
          "ALT-02",
          "PR-07",
          "VS-01",
          "BO-12",
          "JB-01",
          "PR-09",
          "FT-05",
          "BO-05"
        ],
        "why": "Use the evidence collected during implementation to determine which activities should be continued, reduced, improved or commissioned next.",
        "needs": [
          "Review delivered work against the approved quarterly scope.",
          "Identify the strongest commercial opportunities and unresolved risks.",
          "Review budget allocation using actual performance and resource requirements.",
          "Agree the next-quarter deliverables, owners and timelines."
        ],
        "ready": "The next-quarter implementation plan and investment priorities are approved."
      }
    ]
  }
];

function Icon({ kind }: { kind: WorkType | 'Download' | 'Flag' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === 'Download' ? (
        <>
          <path d="M12 3v12m-4-4 4 4 4-4" />
          <path d="M4 16v5h16v-5" />
        </>
      ) : kind === 'Flag' ? (
        <>
          <path d="M5 22V3m0 1c5-5 9 5 15 0l-3 6 3 5c-6 5-10-5-15 0" />
        </>
      ) : kind === 'Measurement' ? (
        <>
          <path d="M4 20v-6h4v6zm6 0V8h4v12zm6 0V3h4v17z" />
        </>
      ) : kind === 'Evidence' ? (
        <>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
        </>
      ) : (
        <>
          <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h5" />
        </>
      )}
    </svg>
  );
}





async function downloadRoadmap() {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = 'GrowUp';
  workbook.title = 'AttributeIQ | 90-Day SEO Implementation Roadmap';

  const C = {
    navy: '011522',
    teal: '167273',
    mint: 'F3F9F5',
    white: 'FFFFFF',
    text: '011522'
  };

  // Preserve existing wording, only replace em dashes.
  const clean = (value: string) =>
    value.replace(/\u2014/g, ':');

  type CellValue = string | number;

  function addSheet(
    name: string,
    title: string,
    headers: string[],
    widths: number[],
    data: CellValue[][],
    rowHeight = 65
  ) {
    const sheet = workbook.addWorksheet(name, {
      views: [{ state: 'frozen', ySplit: 4 }]
    });

    sheet.columns = widths.map(width => ({ width }));

    const totalColumns = headers.length;

    sheet.mergeCells(1, 1, 1, totalColumns);

    const titleCell = sheet.getCell(1, 1);
    titleCell.value = title;
    titleCell.font = {
      name: 'Aptos',
      size: 18,
      bold: true,
      color: { argb: C.white }
    };
    titleCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: C.navy }
    };
    titleCell.alignment = {
      vertical: 'middle',
      indent: 1
    };
    sheet.getRow(1).height = 46;

    sheet.mergeCells(2, 1, 2, totalColumns);
    sheet.getCell(2, 1).value =
      'GROWUP / ATTRIBUTEIQ / ILLUSTRATIVE 90-DAY ROADMAP';

    sheet.getCell(2, 1).font = {
      name: 'Aptos',
      size: 10,
      bold: true,
      color: { argb: C.teal }
    };

    sheet.getRow(2).height = 30;

    const heading = sheet.getRow(4);
    heading.values = headers;
    heading.height = 34;

    heading.eachCell(cell => {
      cell.font = {
        name: 'Aptos',
        size: 10,
        bold: true,
        color: { argb: C.white }
      };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: C.teal }
      };
      cell.alignment = {
        vertical: 'middle',
        wrapText: true,
        indent: 1
      };
    });

    data.forEach((values, index) => {
      const row = sheet.addRow(
        values.map(v =>
          typeof v === 'string' ? clean(v) : v
        )
      );

      row.height = rowHeight;

      row.eachCell(cell => {
        cell.font = {
          name: 'Aptos',
          size: 10,
          color: { argb: C.text }
        };

        cell.alignment = {
          vertical: 'top',
          wrapText: true,
          indent: 1
        };

        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: {
            argb: index % 2 === 0 ? C.white : C.mint
          }
        };
      });
    });

    sheet.autoFilter = {
      from: { row: 4, column: 1 },
      to: {
        row: 4 + data.length,
        column: totalColumns
      }
    };

    return sheet;
  }

  // 01. OVERVIEW
  // Use the phase names and summaries from the website.
  addSheet(
    'Overview',
    '90-Day SEO Implementation Roadmap | Overview',
    ['Phase', 'Period', 'Focus', 'Tasks'],
    [35, 22, 75, 14],
    ROADMAP_PHASES.map((phase, index) => [
      `0${index + 1} / ${phase.title}`,
      phase.days,
      phase.summary,
      phase.tasks.length
    ]),
    55
  );

  // 02. ROADMAP
  // One row per task, with exact task names and owners.
  const roadmapSheet = addSheet(
    'Roadmap',
    '90-Day SEO Implementation Roadmap | Roadmap',
    [
      'Order',
      'Phase',
      'Deliverable',
      'Suggested Owner',
      'Timing',
      'Status',
      'Priority'
    ],
    [12, 22, 75, 28, 22, 22, 18],
    ROADMAP_PHASES.flatMap(phase =>
      phase.tasks.map(task => [
        task.id,
        phase.days,
        task.title,
        task.owner,
        task.timing,
        'Not started',
        task.priority
      ])
    ),
    48
  );

  // Editable status dropdown.
  for (let row = 5; row <= roadmapSheet.rowCount; row++) {
    roadmapSheet.getCell(`F${row}`).dataValidation = {
      type: 'list',
      allowBlank: false,
      formulae: [
        '"Not started,In progress,In review,Completed,Blocked"'
      ]
    };
  }

  // 03. PRIORITY PAGES
  // Only the existing page names, actions and scores.
  // No additional content directions or invented briefs.
  addSheet(
    'Priority Pages',
    '90-Day SEO Implementation Roadmap | Priority Pages',
    [
      'Priority',
      'Target Page',
      'Action',
      'Planning Score'
    ],
    [15, 80, 22, 22],
    ROADMAP_PAGES.map((page, index) => [
      index + 1,
      page.title,
      page.action,
      page.score
    ]),
    48
  );

  // 04. DELIVERY REQUIREMENTS
  // Use exact wording from the interactive roadmap.
  addSheet(
    'Delivery Requirements',
    '90-Day SEO Implementation Roadmap | Delivery Requirements',
    [
      'Order',
      'Phase',
      'Deliverable',
      'Section Heading',
      'Description',
      'Requirements Heading',
      'Requirements',
      'Acceptance Criteria'
    ],
    [12, 20, 60, 60, 100, 45, 110, 90],
    ROADMAP_PHASES.flatMap(phase =>
      phase.tasks.map(task => {
        const headings = TASK_HEADINGS[task.id];

        return [
          task.id,
          phase.days,
          task.title,
          headings?.why ?? 'Why this matters',
          task.why,
          headings?.needs ?? 'Delivery requirements',
          task.needs.join('\n'),
          task.ready
        ];
      })
    ),
    145
  );


  // Download XLSX.
  const buffer = await workbook.xlsx.writeBuffer();


  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'AttributeIQ-Sample-90-Day-SEO-Roadmap.xlsx';

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}



/** Insert into the existing AttributeIQ page shell; the sidebar is intentionally not duplicated. */
export default function Roadmap({ id = 'roadmap' }: { id?: string }) {
  const uid = useId();
  const [phaseIndex, setPhaseIndex] = useState(0);

  const [selectedId, setSelectedId] = useState('01');


  const phase = ROADMAP_PHASES[phaseIndex];
  const visibleTasks = phase.tasks;
  const selected =
    visibleTasks.find((task) => task.id === selectedId) ?? visibleTasks[0];


  const selectedHeadings = selected
    ? TASK_HEADINGS[selected.id]
    : undefined;

  function changePhase(index: number) {
    setPhaseIndex(index);
    setSelectedId(ROADMAP_PHASES[index].tasks[0].id);
  }

  return (
    <section
      className="tb-page-section tb-pad rm-section"
      id={id}
      aria-labelledby={`${uid}-heading`}
    >
      <div className="tb-container rm-container">
        <header className="rm-intro">
          <div>
            <span className="rm-eyebrow">07 / 90-DAY ROADMAP</span>
            <h2 id={`${uid}-heading`}>What to prioritise over the next 90 days.</h2>
            <p>
An illustrative 90-day implementation plan bringing together the commercial, technical SEO, content, backlink and AI visibility recommendations, with defined deliverables, suggested owners and implementation timelines.
            </p>
          </div>
          <button type="button" className="rm-download" onClick={downloadRoadmap}>
            <Icon kind="Download" />
            Download Excel plan<span className="rm-sr"> as XLSX</span>
          </button>
        </header>

  

        <div className="rm-phases" role="group" aria-label="Choose a roadmap phase">
          {ROADMAP_PHASES.map((item, index) => (
            <button
              type="button"
              key={item.days}
              className={`rm-phase${phaseIndex === index ? ' is-active' : ''}`}
              aria-pressed={phaseIndex === index}
              aria-controls={`${uid}-workspace`}
              onClick={() => changePhase(index)}
            >
              <span className="rm-eyebrow">
                0{index + 1} · {item.days}
              </span>
              <strong>{item.title}</strong>
              <span>{item.summary}</span>
            </button>
          ))}
        </div>

        <div className="rm-workspace" id={`${uid}-workspace`}>
          <div className="rm-list-card">
            <div className="rm-list-heading">
              <h3>{phase.heading}</h3>
              <span className="rm-badge">{visibleTasks.length} tasks</span>
            </div>

            <div className="rm-table-labels" aria-hidden="true">
              <span>Order</span>
              <span>Deliverable</span>
              <span>Suggested owner</span>
              <span>Timing</span>
            </div>
            <div className="rm-task-list" role="group" aria-label="Select a task">
              {visibleTasks.length === 0 ? (
                <p className="rm-empty">No tasks in this phase.</p>
              ) : (
                visibleTasks.map((task) => (
                  <button
                    type="button"
                    className={`rm-task${task.id === selected?.id ? ' is-active' : ''}`}
                    key={task.id}
                    onClick={() => {
                      setSelectedId(task.id);
                    }}
                    aria-pressed={task.id === selected?.id}
                    aria-controls={`${uid}-detail`}
                  >
                    <span className="rm-order">{task.id}</span>
                    <span className="rm-task-main">
                      <Icon kind={task.type} />
                    
            
<span>
  <strong>{task.title}</strong>
</span>



                    </span>
                    <span className="rm-owner">
                      <span className="rm-sr">Suggested owner: </span>
                      {task.owner}
                    </span>
                    <span className="rm-timing">{task.timing}</span>
                  </button>
                ))
              )}
            </div>
          </div>

          <aside
            className="rm-detail"
            id={`${uid}-detail`}
            aria-label="Selected task details"
            aria-live="polite"
          >
            {selected ? (
              <>
                <span className="rm-eyebrow">
                  {selected.id} /{' '}
                  {selected.type === 'Content'
                    ? 'CONTENT DELIVERY'
                    : selected.type.toUpperCase()}
                </span>
                <h3>{selected.title}</h3>



<div className="rm-tags">
  <span>{selected.timing}</span>
  <span>{selected.priority} priority</span>
</div>



                <h4>{selectedHeadings?.why ?? 'Why this matters'}</h4>
                <p style={{ color: '#011522' }}>{selected.why}</p>

                <h4>{selectedHeadings?.needs ?? 'Delivery requirements'}</h4>
                <ul className="rm-needs">
                  {selected.needs.map((need) => (
                    <li key={need} style={{ color: '#011522' }}>
                      {need}
                    </li>
                  ))}
                </ul>

                <h4>{selectedHeadings?.ready ?? 'Acceptance criteria'}</h4>
                <p style={{ color: '#011522' }}>
                  {selected.ready}
                </p>

              </>
            ) : (
              <p className="rm-empty">
                Choose a work type with tasks to view the delivery brief.
              </p>
            )}
          </aside>
        </div>


      </div>
    </section>
  );
}