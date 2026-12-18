import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import ExcelJS from 'exceljs';
import './KeywordPriorities.css';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Priority = 'High' | 'Medium' | 'Low';
type Action = 'Create' | 'Improve' | 'Validate';
type GroupKey = 'best' | 'alt' | 'vs' | 'price' | 'jtbd' | 'feature';
type Format =
  | 'Ranked list'
  | 'Alternatives page'
  | 'Comparison page'
  | 'Pricing guide'
  | 'Calculator'
  | 'Reviews hub'
  | 'Workflow guide'
  | 'Playbook'
  | 'Template'
  | 'Integration page'
  | 'Product page';
type SortKey = 'recommended' | 'volume' | 'difficulty' | 'score' | 'original';
type DiffBand = 'easy' | 'moderate' | 'hard';

type Tuple = [
  keyword: string,
  title: string,
  format: Format,
  action: Action,
  priority: Priority,
  volume: number,
  kd: number,
  buyer: number,
  why: string,
];
type Kw = {
  id: string;
  order: number;
  group: GroupKey;
  keyword: string;
  title: string;
  format: Format;
  action: Action;
  priority: Priority;
  volume: number;
  kd: number;
  buyer: number;
  why: string;
  score: number;
};

/* ------------------------------------------------------------------ */
/* Reference data                                                      */
/* ------------------------------------------------------------------ */

const GROUP_ORDER: GroupKey[] = ['best', 'alt', 'vs', 'price', 'jtbd', 'feature'];




const GROUPS: Record<
  GroupKey,
  { code: string; label: string; blurb: string; intent: string; path: string; desc: string }
> = {
  best: {
    code: 'BO',
    label: 'Best of',
    blurb: 'Shortlist and listicle queries',
    intent: 'Commercial investigation',
    path: 'best',
    desc: 'Buyers use these searches to identify and shortlist potential providers. Visibility here puts AttributeIQ into consideration while vendor options are still being evaluated.',
  },
  alt: {
    code: 'ALT',
    label: 'Alternatives',
    blurb: 'Switch-intent queries',
    intent: 'Switch intent',
    path: 'alternatives',
    desc: "These searches come from buyers reconsidering an existing provider or exploring other options. They reveal switching priorities, frustrations, and gaps competitors haven't addressed.",
  },
  vs: {
    code: 'VS',
    label: 'Comparison (Vs)',
    blurb: 'Head-to-head evaluation',
    intent: 'Vendor evaluation',
    path: 'compare',
    desc: 'Buyers use these searches to test their preferred options against specific requirements. Clear comparisons can resolve objections around cost, implementation, and functionality.',
  },
  price: {
    code: 'PR',
    label: 'Pricing & reviews',
    blurb: 'Cost and proof queries',
    intent: 'Purchase planning',
    path: 'pricing',
    desc: 'These keywords address the financial and practical questions behind purchasing decisions, including total costs, contract commitments, service quality, and customer satisfaction.',
  },
  jtbd: {
    code: 'JB',
    label: 'Jobs to be done',
    blurb: 'Problem-led queries',
    intent: 'Problem and solution-aware',
    path: 'guides',
    desc: "Targets buyers researching solutions to specific operational challenges, from inefficient workflows to manual processes, before they've started evaluating products or vendors.",
  },
  feature: {
    code: 'FT',
    label: 'Feature based',
    blurb: 'Capability and integration queries',
    intent: 'Requirements check',
    path: 'features',
    desc: 'Covers searches where buyers know what functionality they need and are checking which products offer it, including integrations, configuration options, and limitations.',
  },
};


const BUYERS = [
  'CMO / VP of Marketing',
  'Demand Generation',
  'Marketing Operations',
  'Revenue Operations',
  'SEO & Content',
];

const PRIORITY_RANK: Record<Priority, number> = { High: 0, Medium: 1, Low: 2 };

/* ------------------------------------------------------------------ */
/* Keyword data. Volume and difficulty are illustrative estimates.      */
/* ------------------------------------------------------------------ */

const BEST: Tuple[] = [
  ['best b2b marketing attribution software', 'Best B2B marketing attribution software', 'Ranked list', 'Create', 'High', 390, 48, 0, 'Target buyers building a shortlist of attribution platforms.'],
  ['best multi touch attribution software', 'Best multi-touch attribution software for B2B teams', 'Ranked list', 'Create', 'High', 480, 54, 0, 'Core category opportunity with strong commercial relevance.'],
  ['best marketing attribution tools', 'Best marketing attribution tools compared', 'Ranked list', 'Create', 'High', 720, 60, 1, 'Compare tools using transparent evaluation criteria.'],
  ['best revenue attribution software', 'Best revenue attribution software for marketing teams', 'Ranked list', 'Create', 'High', 210, 42, 3, 'Focus on connecting marketing activity to revenue.'],
  ['best content attribution software', 'Best content attribution software for B2B marketers', 'Ranked list', 'Create', 'High', 110, 28, 4, 'Strong fit for content-level measurement.'],
  ['best demand generation attribution tools', 'Best attribution tools for demand generation', 'Ranked list', 'Create', 'Medium', 90, 31, 1, 'Address pipeline reporting and campaign performance.'],
  ['best hubspot attribution tools', 'Best attribution tools for HubSpot users', 'Ranked list', 'Create', 'High', 170, 35, 2, 'Focus on CRM-connected reporting and integration requirements.'],
  ['best marketing analytics software for b2b', 'Best marketing analytics software for B2B', 'Ranked list', 'Validate', 'Medium', 260, 49, 0, 'Validate category fit before targeting this broader search.'],
  ['best customer journey analytics software', 'Best customer journey analytics software', 'Ranked list', 'Create', 'Medium', 320, 51, 2, 'Compare journey visibility and reporting capabilities.'],
  ['best attribution software for saas', 'Best attribution software for SaaS companies', 'Ranked list', 'Create', 'High', 140, 33, 0, 'Target software businesses with longer B2B buying journeys.'],
  ['best marketing reporting tools for agencies', 'Best marketing reporting tools for agencies', 'Ranked list', 'Validate', 'Medium', 170, 41, 0, 'Evaluate fit with the agency product offering.'],
  ['best seo attribution tools', 'Best SEO attribution tools for B2B companies', 'Ranked list', 'Create', 'High', 90, 24, 4, 'Connect organic search activity to commercial outcomes.'],
  ['best pipeline attribution software', 'Best pipeline attribution software for B2B marketing', 'Ranked list', 'Create', 'High', 70, 22, 3, 'Direct pipeline-measurement use case.'],
];

const ALT: Tuple[] = [
  ['hockeystack alternatives', 'HockeyStack alternatives for B2B marketing teams', 'Alternatives page', 'Create', 'High', 320, 39, 0, 'Research current positioning before developing a fair comparison.'],
  ['dreamdata alternatives', 'Dreamdata alternatives for B2B attribution', 'Alternatives page', 'Create', 'High', 260, 35, 0, 'Address buyers evaluating alternative attribution platforms.'],
  ['factors ai alternatives', 'Factors.ai alternatives for B2B marketers', 'Alternatives page', 'Validate', 'Medium', 110, 28, 1, 'Validate competitive overlap and buyer demand.'],
  ['ruler analytics alternatives', 'Ruler Analytics alternatives', 'Alternatives page', 'Create', 'Medium', 210, 33, 2, 'Compare attribution workflows and supported integrations.'],
  ['attribution app alternatives', 'Attribution App alternatives', 'Alternatives page', 'Validate', 'Medium', 70, 23, 2, 'Verify current product capabilities and search intent.'],
  ['hubspot attribution alternatives', 'HubSpot attribution alternatives for B2B teams', 'Alternatives page', 'Create', 'High', 90, 25, 2, 'Explain when a dedicated attribution platform is useful.'],
  ['google analytics attribution alternatives', 'Google Analytics attribution alternatives', 'Alternatives page', 'Create', 'High', 140, 37, 2, 'Address limitations of standard channel reporting.'],
  ['bizible alternatives', 'Bizible alternatives for revenue attribution', 'Alternatives page', 'Validate', 'Medium', 170, 31, 0, 'Verify current product naming and buying intent.'],
  ['leadsrx alternatives', 'LeadsRx alternatives for marketing attribution', 'Alternatives page', 'Validate', 'Low', 70, 22, 0, 'Confirm commercial fit before production.'],
  ['windsor ai alternatives', 'Windsor.ai alternatives for attribution reporting', 'Alternatives page', 'Validate', 'Medium', 140, 34, 2, 'Validate overlap between reporting and attribution needs.'],
  ['supermetrics alternatives for attribution', 'Supermetrics alternatives for attribution reporting', 'Alternatives page', 'Validate', 'Medium', 90, 29, 2, 'Distinguish data integration from attribution modelling.'],
  ['marketing attribution spreadsheet alternatives', 'Alternatives to spreadsheet-based marketing attribution', 'Alternatives page', 'Create', 'High', 40, 15, 1, 'Target teams replacing manual attribution workflows.'],
  ['enterprise marketing attribution alternatives', 'Marketing attribution alternatives for growing B2B teams', 'Alternatives page', 'Create', 'Medium', 50, 20, 0, 'Address buyers looking for different implementation and pricing models.'],
];

const VS: Tuple[] = [
  ['attributeiq vs hockeystack', 'AttributeIQ vs HockeyStack', 'Comparison page', 'Create', 'High', 20, 12, 0, 'Use sourced feature and pricing comparisons.'],
  ['attributeiq vs dreamdata', 'AttributeIQ vs Dreamdata', 'Comparison page', 'Create', 'High', 20, 11, 0, 'Support active vendor evaluation with transparent criteria.'],
  ['attributeiq vs factors ai', 'AttributeIQ vs Factors.ai', 'Comparison page', 'Validate', 'Medium', 10, 10, 1, 'Validate whether prospects compare these products.'],
  ['attributeiq vs ruler analytics', 'AttributeIQ vs Ruler Analytics', 'Comparison page', 'Validate', 'Medium', 10, 9, 2, 'Research product overlap before producing a comparison.'],
  ['attributeiq vs hubspot attribution', 'AttributeIQ vs HubSpot attribution reporting', 'Comparison page', 'Create', 'High', 30, 15, 2, 'Explain complementary and overlapping workflows.'],
  ['hockeystack vs dreamdata', 'HockeyStack vs Dreamdata', 'Comparison page', 'Validate', 'Medium', 170, 30, 0, 'Produce only if AttributeIQ can add useful independent context.'],
  ['first touch vs last touch attribution', 'First-touch vs last-touch attribution', 'Comparison page', 'Create', 'High', 320, 37, 2, 'Explain how attribution decisions affect reporting.'],
  ['single touch vs multi touch attribution', 'Single-touch vs multi-touch attribution', 'Comparison page', 'Create', 'High', 210, 32, 1, 'Help buyers choose an appropriate measurement approach.'],
  ['marketing attribution vs marketing analytics', 'Marketing attribution vs marketing analytics', 'Comparison page', 'Create', 'Medium', 110, 25, 0, 'Clarify the difference between activity and commercial contribution.'],
  ['ga4 vs crm attribution', 'GA4 attribution vs CRM attribution', 'Comparison page', 'Create', 'High', 90, 23, 2, 'Explain how website and CRM data complement each other.'],
  ['marketing sourced vs influenced pipeline', 'Marketing-sourced vs marketing-influenced pipeline', 'Comparison page', 'Create', 'High', 170, 29, 3, 'Clarify reporting definitions for leadership teams.'],
  ['marketing attribution vs marketing mix modeling', 'Marketing attribution vs marketing mix modelling', 'Comparison page', 'Validate', 'Medium', 260, 43, 0, 'Explain methodological differences without overstating attribution.'],
  ['multi touch attribution vs last click', 'Multi-touch attribution vs last-click reporting', 'Comparison page', 'Create', 'High', 140, 28, 2, 'Demonstrate how different models distribute conversion credit.'],
];

const PRICE: Tuple[] = [
  ['attributeiq pricing', 'AttributeIQ pricing and plans', 'Pricing guide', 'Improve', 'High', 30, 8, 0, 'Review the existing pricing page for buyer questions.'],
  ['attributeiq reviews', 'AttributeIQ customer reviews', 'Reviews hub', 'Validate', 'Medium', 20, 9, 0, 'Use genuine, attributable customer feedback only.'],
  ['hockeystack pricing', 'HockeyStack pricing and evaluation considerations', 'Pricing guide', 'Create', 'High', 390, 35, 0, 'Verify public pricing information before publishing.'],
  ['dreamdata pricing', 'Dreamdata pricing and plan comparison', 'Pricing guide', 'Create', 'High', 320, 33, 0, 'Use current public pricing and clearly identify unknown costs.'],
  ['factors ai pricing', 'Factors.ai pricing explained', 'Pricing guide', 'Validate', 'Medium', 170, 27, 0, 'Confirm pricing and product overlap first.'],
  ['ruler analytics pricing', 'Ruler Analytics pricing explained', 'Pricing guide', 'Validate', 'Medium', 210, 30, 0, 'Review current public pricing before production.'],
  ['marketing attribution software pricing', 'Marketing attribution software pricing guide', 'Pricing guide', 'Create', 'High', 170, 32, 3, 'Explain subscription and implementation cost considerations.'],
  ['multi touch attribution software cost', 'How much does multi-touch attribution software cost?', 'Pricing guide', 'Create', 'High', 90, 24, 3, 'Help budget owners assess total cost.'],
  ['marketing attribution roi calculator', 'Marketing attribution ROI calculator', 'Calculator', 'Create', 'High', 70, 20, 3, 'Provide an editable scenario model with explicit assumptions.'],
  ['b2b attribution software reviews', 'B2B attribution software reviews and evaluation criteria', 'Reviews hub', 'Validate', 'Medium', 110, 31, 0, 'Assess search intent and review-site competition.'],
  ['marketing attribution implementation cost', 'Marketing attribution implementation costs', 'Pricing guide', 'Create', 'Medium', 50, 18, 2, 'Explain integration and internal resource requirements.'],
  ['marketing reporting software pricing', 'Marketing reporting software pricing guide', 'Pricing guide', 'Validate', 'Low', 170, 42, 0, 'Check whether the broad category fits likely buyers.'],
  ['affordable marketing attribution software', 'Affordable marketing attribution software for B2B', 'Ranked list', 'Create', 'High', 80, 23, 0, 'Compare transparent costs against documented requirements.'],
];

const JTBD: Tuple[] = [
  ['how to track seo revenue', 'How to track SEO revenue in B2B SaaS', 'Workflow guide', 'Create', 'High', 210, 31, 4, 'Connect organic search journeys with CRM revenue.'],
  ['how to measure content marketing roi', 'How to measure content marketing ROI', 'Playbook', 'Create', 'High', 480, 48, 4, 'Provide a practical measurement framework and explain attribution limits.'],
  ['how to attribute marketing to pipeline', 'How to attribute marketing activity to pipeline', 'Workflow guide', 'Create', 'High', 110, 24, 1, 'Explain how marketing touchpoints can be associated with opportunities.'],
  ['how to track qualified leads from seo', 'How to track qualified leads from SEO', 'Workflow guide', 'Create', 'High', 90, 22, 4, 'Focus on qualified leads rather than traffic alone.'],
  ['how to connect ga4 to hubspot', 'Connecting GA4 and HubSpot for marketing reporting', 'Workflow guide', 'Create', 'High', 390, 38, 2, 'Cover configuration, matching and data quality requirements.'],
  ['how to measure marketing influenced pipeline', 'How to measure marketing-influenced pipeline', 'Playbook', 'Create', 'High', 140, 26, 3, 'Define influenced pipeline clearly and avoid double counting.'],
  ['how to track b2b buyer journey', 'How to track the B2B buyer journey', 'Workflow guide', 'Create', 'High', 210, 32, 1, 'Explain journey reconstruction across marketing touchpoints.'],
  ['how to report marketing roi to leadership', 'How to report marketing ROI to leadership', 'Template', 'Create', 'Medium', 90, 21, 0, 'Offer a practical leadership reporting template.'],
  ['how to track content assisted conversions', 'How to track content-assisted conversions', 'Workflow guide', 'Create', 'High', 70, 19, 4, 'Show how content participates in longer buying journeys.'],
  ['how to measure demand generation roi', 'How to measure demand generation ROI', 'Playbook', 'Create', 'High', 170, 29, 1, 'Connect campaign reporting with pipeline and revenue metrics.'],
  ['how to build marketing attribution model', 'How to build a B2B marketing attribution model', 'Playbook', 'Create', 'High', 260, 37, 2, 'Explain model selection and data requirements.'],
  ['marketing attribution reporting template', 'B2B marketing attribution reporting template', 'Template', 'Create', 'Medium', 110, 23, 0, 'Provide a reusable reporting framework.'],
  ['how to reduce manual marketing reporting', 'How to reduce manual marketing reporting', 'Workflow guide', 'Create', 'Medium', 50, 16, 2, 'Address recurring reporting and reconciliation work.'],
];

const FEATURE: Tuple[] = [
  ['multi touch attribution software', 'Multi-touch attribution software for B2B teams', 'Product page', 'Improve', 'High', 590, 55, 0, 'Review existing product coverage before creating another URL.'],
  ['content attribution software', 'Content attribution software', 'Product page', 'Validate', 'High', 170, 29, 4, 'Assess whether a dedicated content attribution page is warranted.'],
  ['marketing revenue attribution software', 'Marketing revenue attribution software', 'Product page', 'Validate', 'High', 210, 38, 3, 'Review overlap with the existing attribution product page.'],
  ['b2b customer journey tracking software', 'B2B customer journey tracking software', 'Product page', 'Improve', 'High', 110, 28, 2, 'Assess the existing journey explorer positioning.'],
  ['hubspot marketing attribution integration', 'HubSpot marketing attribution integration', 'Integration page', 'Improve', 'High', 140, 31, 2, 'Review existing HubSpot integration coverage and documentation.'],
  ['ga4 attribution reporting software', 'GA4 attribution reporting software', 'Integration page', 'Validate', 'High', 110, 25, 2, 'Evaluate the appropriate existing or new landing page.'],
  ['bigquery marketing attribution', 'BigQuery marketing attribution workflows', 'Workflow guide', 'Create', 'Medium', 90, 24, 2, 'Explain the underlying data workflow and requirements.'],
  ['marketing attribution dashboard', 'Marketing attribution dashboard', 'Product page', 'Validate', 'High', 320, 41, 0, 'Determine whether separate dashboard intent exists.'],
  ['content revenue attribution', 'Content revenue attribution for B2B SaaS', 'Product page', 'Validate', 'High', 90, 23, 4, 'Review overlap with content attribution software.'],
  ['b2b buyer intent tracking software', 'B2B buyer intent tracking software', 'Product page', 'Improve', 'High', 210, 38, 1, 'Review the existing buyer intent tracking product page.'],
  ['marketing pipeline reporting software', 'Marketing pipeline reporting software', 'Product page', 'Validate', 'High', 170, 30, 3, 'Assess existing pipeline intelligence coverage.'],
  ['marketing reporting slack integration', 'Marketing reporting with Slack integration', 'Integration page', 'Improve', 'Medium', 50, 18, 2, 'Review supported Slack reporting workflows.'],
  ['marketing board reporting software', 'Marketing board reporting software', 'Product page', 'Improve', 'High', 70, 20, 0, 'Review existing board reporting capabilities and evidence.'],
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const opportunity = (volume: number, kd: number, priority: Priority) =>
  Math.round(
    Math.min(1, Math.log10(volume + 1) / Math.log10(500)) * 40 +
      ((100 - kd) / 100) * 30 +
      { High: 30, Medium: 18, Low: 6 }[priority],
  );

let counter = 0;
const build = (group: GroupKey, rows: Tuple[]): Kw[] =>
  rows.map(
    ([keyword, title, format, action, priority, volume, kd, buyer, why], n) => ({
      id: `${GROUPS[group].code}-${String(n + 1).padStart(2, '0')}`,
      order: counter++,
      group,
      keyword,
      title,
      format,
      action,
      priority,
      volume,
      kd,
      buyer,
      why,
      score: opportunity(volume, kd, priority),
    }),
  );

const KEYWORDS: Kw[] = [
  ...build('best', BEST),
  ...build('alt', ALT),
  ...build('vs', VS),
  ...build('price', PRICE),
  ...build('jtbd', JTBD),
  ...build('feature', FEATURE),
];




export function getKeywordWorkbookRows() {
  const CATEGORY_ORDER: GroupKey[] = [
    'alt',
    'best',
    'vs',
    'price',
    'jtbd',
    'feature'
  ];

  return [...KEYWORDS]
    .sort(
      (a, b) =>
        CATEGORY_ORDER.indexOf(a.group) -
          CATEGORY_ORDER.indexOf(b.group) ||
        PRIORITY_RANK[a.priority] -
          PRIORITY_RANK[b.priority] ||
        b.score - a.score ||
        a.order - b.order
    )
    .map(k => ({
      id: k.id,
      category: GROUPS[k.group].label,
      keyword: k.keyword,
      title: k.title,
      format: k.format,
      action: k.action,
      priority: k.priority,
      volume: k.volume,
      difficulty: k.kd,
      score: k.score,
      buyer: BUYERS[k.buyer],
      suggestedUrl: k.action === 'Create' ? urlFor(k) : '',
      rationale: k.why
    }));
}



const diffBand = (kd: number): DiffBand =>
  kd <= 30 ? 'easy' : kd <= 50 ? 'moderate' : 'hard';
const diffLabel: Record<DiffBand, string> = {
  easy: 'Easy',
  moderate: 'Moderate',
  hard: 'Hard',
};
const isQuickWin = (k: Kw) => k.kd <= 35 && k.priority !== 'Low';
const fmt = (n: number) => n.toLocaleString('en-GB');
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
const scoreLabel = (s: number) => (s >= 70 ? 'Strong' : s >= 50 ? 'Solid' : 'Later');
const urlFor = (k: Kw) => `/${GROUPS[k.group].path}/${slug(k.keyword)}`;

const SORTERS: Record<SortKey, (a: Kw, b: Kw) => number> = {
  recommended: (a, b) =>
    PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || b.score - a.score,
  volume: (a, b) => b.volume - a.volume,
  difficulty: (a, b) => a.kd - b.kd,
  score: (a, b) => b.score - a.score,
  original: (a, b) => a.order - b.order,
};

 

function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <button type="button" className="kp-copy" onClick={copy}>
      {done ? 'Copied' : label}
    </button>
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
    <label className="kp-field">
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

export default function KeywordPriorities() {
  const [group, setGroup] = useState<GroupKey | 'all'>('all');
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState<'all' | Priority>('all');
  const [action, setAction] = useState<'all' | Action>('all');
  const [diff, setDiff] = useState<'all' | DiffBand>('all');
  const [buyer, setBuyer] = useState('all');
  const [sort, setSort] = useState<SortKey>('recommended');
  const [quick, setQuick] = useState(false);
  const [onlyShort, setOnlyShort] = useState(false);
  const [selectedId, setSelectedId] = useState(KEYWORDS[0].id);
  const [shortlist, setShortlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('attributeiq-audit-keyword-shortlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const listRef = useRef<HTMLDivElement>(null);
  const briefRef = useRef<HTMLElement>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KEYWORDS.filter((k) => {
      if (group !== 'all' && k.group !== group) return false;
      if (priority !== 'all' && k.priority !== priority) return false;
      if (action !== 'all' && k.action !== action) return false;
      if (buyer !== 'all' && k.buyer !== Number(buyer)) return false;
      if (diff !== 'all' && diffBand(k.kd) !== diff) return false;
      if (quick && !isQuickWin(k)) return false;
      if (onlyShort && !shortlist.includes(k.id)) return false;
      if (
        q &&
        !`${k.id} ${k.keyword} ${k.title} ${k.format}`.toLowerCase().includes(q)
      )
        return false;
      return true;
    }).sort(SORTERS[sort]);
  }, [group, query, priority, action, buyer, diff, quick, onlyShort, shortlist, sort]);

  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  const selectedIndex = Math.max(
    0,
    rows.findIndex((r) => r.id === selectedId),
  );
  const selected: Kw | undefined = rows[selectedIndex];

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * pageSize;
  const pageRows = rows.slice(pageStart, pageStart + pageSize);

  // Go back to page 1 whenever the filters, sort or page size change
  useEffect(() => {
    setPage(1);
  }, [group, query, priority, action, diff, buyer, sort, quick, onlyShort, pageSize]);

  // Save shortlist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('attributeiq-audit-keyword-shortlist', JSON.stringify(shortlist));
    } catch {
      // Handle potential storage quota errors silently
    }
  }, [shortlist]);

  const goToPage = (p: number) => {
    setPage(Math.min(Math.max(1, p), totalPages));
    listRef.current?.scrollTo({ top: 0 });
  };

  // Select a row by its index in the full list and jump to the page it lives on
  const selectByIndex = (i: number) => {
    const r = rows[i];
    if (!r) return;
    setSelectedId(r.id);
    setPage(Math.floor(i / pageSize) + 1);
  };

  

  const groupStats = GROUP_ORDER.map((g) => {
    const all = KEYWORDS.filter((k) => k.group === g);
    return {
      g,
      total: all.length,
      high: all.filter((k) => k.priority === 'High').length,
    };
  });

  const filtersActive =
    query !== '' ||
    priority !== 'all' ||
    action !== 'all' ||
    diff !== 'all' ||
    buyer !== 'all' ||
    quick ||
    onlyShort;

  const reset = () => {
    setQuery('');
    setPriority('all');
    setAction('all');
    setDiff('all');
    setBuyer('all');
    setQuick(false);
    setOnlyShort(false);
  };

  const pick = (id: string) => {
    setSelectedId(id);
    if (typeof window !== 'undefined' && window.innerWidth <= 1180) {
      briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleShort = (id: string) =>
    setShortlist((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const nextIndex = selectedIndex + (e.key === 'ArrowDown' ? 1 : -1);
    const next = rows[nextIndex];
    if (!next) return;
    selectByIndex(nextIndex);
    requestAnimationFrame(() =>
      listRef.current
        ?.querySelector<HTMLButtonElement>(
          `[data-row-id="${next.id}"] .kp-kw-btn`,
        )
        ?.focus(),
    );
  };


  const exportXlsx = async () => {
    const workbook = new ExcelJS.Workbook();

    workbook.creator = 'GrowUp';
    workbook.title = 'AttributeIQ | Sample Keyword Priorities';

    const C = {
      navy: '011522',
      teal: '167273',
      mint: 'F3F9F5',
      white: 'FFFFFF',
      text: '011522'
    };

    // Export all 78 keywords, grouped by category.
    const keywordRows = getKeywordWorkbookRows();

    const sheet = workbook.addWorksheet('Keyword Priorities', {
      views: [
        {
          state: 'frozen',
          ySplit: 4,
          xSplit: 3
        }
      ],
      properties: {
        tabColor: { argb: C.teal }
      }
    });

    const widths = [
      15, // Keyword ID
      22, // Category
      52, // Search Keyword
      68, // Working Title
      22, // Page Format
      15, // Action
      15, // Priority
      20, // Est. Monthly Volume
      16, // Difficulty
      19, // Opportunity Score
      24, // Primary Buyer
      62  // Suggested URL
    ];

    sheet.columns = widths.map(width => ({ width }));

    // Workbook title.
    sheet.mergeCells(1, 1, 1, 12);

    const titleCell = sheet.getCell(1, 1);
    titleCell.value = 'AttributeIQ | Keyword & Page Priorities';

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

    // Brand subtitle.
    sheet.mergeCells(2, 1, 2, 12);

    const subtitle = sheet.getCell(2, 1);

    subtitle.value =
      'GROWUP / ATTRIBUTEIQ / ILLUSTRATIVE KEYWORD DATA';

    subtitle.font = {
      name: 'Aptos',
      size: 10,
      bold: true,
      color: { argb: C.teal }
    };

    sheet.getRow(2).height = 30;

    // Table headings.
    const headers = [
      'Keyword ID',
      'Category',
      'Search Keyword',
      'Working Title',
      'Page Format',
      'Action',
      'Priority',
      'Illustrative Monthly Volume',
      'Illustrative Difficulty',
      'Opportunity Score',
      'Primary Buyer',
      'Suggested URL'
    ];

    const heading = sheet.getRow(4);
    heading.values = headers;
    heading.height = 36;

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

    // Add all 78 keyword records.
    keywordRows.forEach((keyword, index) => {
      const row = sheet.addRow([
        keyword.id,
        keyword.category,
        keyword.keyword,
        keyword.title,
        keyword.format,
        keyword.action,
        keyword.priority,
        keyword.volume,
        keyword.difficulty,
        keyword.score,
        keyword.buyer,
        keyword.suggestedUrl
      ]);

      row.height = 52;

      row.eachCell(cell => {
        cell.font = {
          name: 'Aptos',
          size: 10,
          color: { argb: C.text }
        };

        cell.alignment = {
          vertical: 'middle',
          wrapText: true,
          indent: 1
        };

        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: {
            argb: index % 2 === 0
              ? C.white
              : C.mint
          }
        };
      });

      // Highlight priority labels.
      const priorityCell = row.getCell(7);

      const priorityColours: Record<string, string> = {
        High: 'FCE8E4',
        Medium: 'FFF2DC',
        Low: 'EDF1F4'
      };

      priorityCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: {
          argb: priorityColours[keyword.priority]
        }
      };

      priorityCell.font = {
        name: 'Aptos',
        size: 10,
        bold: true,
        color: {
          argb:
            keyword.priority === 'High'
              ? 'A33A2B'
              : keyword.priority === 'Medium'
                ? '916014'
                : '536675'
        }
      };

      // Highlight opportunity score.
      const scoreCell = row.getCell(10);

      scoreCell.font = {
        name: 'Aptos',
        size: 11,
        bold: true,
        color: { argb: C.teal }
      };
    });

    // Format numerical columns.
    sheet.getColumn(8).numFmt = '#,##0';
    sheet.getColumn(9).numFmt = '0';
    sheet.getColumn(10).numFmt = '0';

    // Enable filtering and sorting in Excel.
    sheet.autoFilter = {
      from: { row: 4, column: 1 },
      to: {
        row: 4 + keywordRows.length,
        column: 12
      }
    };

    // Print settings.
    sheet.pageSetup = {
      orientation: 'landscape',
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0
    };

    // Download the workbook.
    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'AttributeIQ-Sample-Keyword-Priorities.xlsx';

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };



  return (
    <section className="tb-page-section tb-pad" id="keywords">
      <div className="tb-container">

<header className="kp-intro">
  <div className="kp-intro-main">
    <div className="kp-eyebrow">
      03 / KEYWORD &amp; PAGE PRIORITIES
    </div>

    <h2>
A breakdown of target keywords, page recommendations, and relative priorities.
    </h2>

    <p className="kp-intro-description">
This shortlist covers 78 keyword research candidates across six categories, from marketing attribution research to active vendor evaluation. Search volumes, difficulty and opportunity scores are illustrative sample values, not verified keyword research. 
    </p>

  </div>


</header>


<div className="kp-tabs" role="tablist" aria-label="Keyword groups">
  <button
    type="button"
    role="tab"
    aria-selected={group === 'all'}
    className={group === 'all' ? 'active' : ''}
    onClick={() => setGroup('all')}
  >
    <strong>All keywords</strong>
    <small>{KEYWORDS.length} keywords</small>
  </button>

  {groupStats.map(({ g, total, high }) => (
    <button
      key={g}
      type="button"
      role="tab"
      aria-selected={group === g}
      aria-label={`${GROUPS[g].label}: ${total} keywords, ${high} high priority`}
      className={group === g ? 'active' : ''}
      onClick={() => setGroup(g)}
    >
      <div className="kp-tab-heading">
        <strong>{GROUPS[g].label}</strong>
        <span className="kp-info-icon" aria-hidden="true">
          ⓘ
          <span className="kp-tooltip">{GROUPS[g].desc}</span>
        </span>
      </div>
      <small>{total} keywords</small>
    </button>
  ))}
</div>

        <div className="kp-toolbar">
          <label className="kp-search">
            <span className="kp-sr">Search keywords</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search keywords, titles or IDs…"
            />
          </label>
          <Field
            label="Priority"
            value={priority}
            onChange={(v) => setPriority(v as 'all' | Priority)}
            options={[
              ['all', 'All priorities'],
              ['High', 'High'],
              ['Medium', 'Medium'],
              ['Low', 'Low'],
            ]}
          />
          <Field
            label="Action"
            value={action}
            onChange={(v) => setAction(v as 'all' | Action)}
            options={[
              ['all', 'All actions'],
              ['Create', 'Create'],
              ['Improve', 'Improve'],
              ['Validate', 'Validate'],
            ]}
          />
          <Field
            label="Difficulty"
            value={diff}
            onChange={(v) => setDiff(v as 'all' | DiffBand)}
            options={[
              ['all', 'Any difficulty'],
              ['easy', 'Easy (0–30)'],
              ['moderate', 'Moderate (31–50)'],
              ['hard', 'Hard (51+)'],
            ]}
          />
          <Field
            label="Buyer"
            value={buyer}
            onChange={setBuyer}
            options={[
              ['all', 'All buyers'],
              ...BUYERS.map((b, n): [string, string] => [String(n), b]),
            ]}
          />
          <Field
            label="Sort by"
            value={sort}
            onChange={(v) => setSort(v as SortKey)}
            options={[
              ['recommended', 'Recommended'],
              ['score', 'Opportunity score'],
              ['volume', 'Volume (high to low)'],
              ['difficulty', 'Difficulty (low to high)'],
              ['original', 'Original order'],
            ]}
          />
        </div>

        <div className="kp-toolbar-row">
          <div className="kp-toggles">
           
           
 
<button
  type="button"
  className={`kp-toggle${quick ? ' on' : ''}`}
  aria-pressed={quick}
  onClick={() => setQuick((v) => !v)}
>
  Quick wins

  <span className="kp-action-info" aria-hidden="true">
    ⓘ
    <span className="kp-tooltip">
      Shows keywords with an estimated difficulty score of
      35 or lower and a High or Medium priority. These are
      potentially more accessible opportunities, but each
      still needs validation against search intent, existing
      page coverage and commercial relevance.
    </span>
  </span>
</button>


    

<button
  type="button"
  className={`kp-toggle${onlyShort ? ' on' : ''}`}
  aria-pressed={onlyShort}
  onClick={() => setOnlyShort((v) => !v)}
>
  ★ Shortlisted ({shortlist.length})

  <span className="kp-action-info" aria-hidden="true">
    ⓘ
    <span className="kp-tooltip">
      Shows only the keywords you've saved for further
      consideration. Star individual searches to build
      a shortlist, compare their priorities and export
      the selected keywords for your content planning.
    </span>
  </span>
</button>




            {filtersActive && (
              <button type="button" className="kp-reset" onClick={reset}>
                Reset filters
              </button>
            )}
          </div>



     <button
  type="button"
  className="kp-export"
  onClick={exportXlsx}
  disabled={!rows.length}
>
  Export XLSX ({KEYWORDS.length})
</button>

        </div>

        <div className="kp-workspace">
          <div className="kp-list-card">
            <div className="kp-head" role="row">
              <span />
              <span>Search theme / asset</span>
              <span>Action</span>
              <button
                type="button"
                className={sort === 'recommended' ? 'on' : ''}
                onClick={() => setSort('recommended')}
              >
                Priority
              </button>
              <button
                type="button"
                className={sort === 'volume' ? 'on' : ''}
                onClick={() => setSort('volume')}
              >
                Vol. est.
              </button>
              <button
                type="button"
                className={sort === 'difficulty' ? 'on' : ''}
                onClick={() => setSort('difficulty')}
              >
                Difficulty
              </button>
              <button
                type="button"
                className={sort === 'score' ? 'on' : ''}
                onClick={() => setSort('score')}
              >
                Score
              </button>
            </div>

            <div
              className="kp-rows"
              ref={listRef}
              onKeyDown={onListKey}
              role="list"
            >
              {rows.length === 0 && (
                <div className="kp-empty">
                  <strong>No keywords match these filters.</strong>
                  <p>Loosen a filter or reset to see the full register.</p>
                  <button type="button" className="kp-reset" onClick={reset}>
                    Reset filters
                  </button>
                </div>
              )}
              {pageRows.map((k) => {
                const on = selected?.id === k.id;
                const starred = shortlist.includes(k.id);
                const band = diffBand(k.kd);
                return (
                  <div
                    key={k.id}
                    role="listitem"
                    data-row-id={k.id}
                    className={`kp-row${on ? ' is-active' : ''}`}
                    onClick={() => pick(k.id)}
                  >
                    <button
                      type="button"
                      className={`kp-star${starred ? ' on' : ''}`}
                      aria-pressed={starred}
                      aria-label={`${starred ? 'Remove' : 'Add'} ${k.keyword} ${starred ? 'from' : 'to'} shortlist`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleShort(k.id);
                      }}
                    >
                      {starred ? '★' : '☆'}
                    </button>
                    <div className="kp-cell-main">

<button
  type="button"
  className="kp-kw-btn"
  aria-current={on}
  title={k.title}
  onClick={(e) => {
    e.stopPropagation();
    pick(k.id);
  }}
>
  {k.keyword.charAt(0).toUpperCase() + k.keyword.slice(1)}
</button>



                
                      <div className="kp-mobile-meta">
                        <span className={`kp-chip kp-chip--${k.action.toLowerCase()}`}>
                          {k.action}
                        </span>
                        <span>{fmt(k.volume)}/mo</span>
                        <span>KD {k.kd}</span>
                      </div>
                    </div>
                    <span className={`kp-chip kp-chip--${k.action.toLowerCase()}`}>
                      {k.action}
                    </span>
                    <span className={`kp-pri kp-pri--${k.priority.toLowerCase()}`}>
                      {k.priority}
                    </span>
                    <span className="kp-num">{fmt(k.volume)}</span>



                <div className="kp-kd">
  <b>{k.kd}</b>
</div>


                    <span className="kp-score">{k.score}</span>
                  </div>
                );
              })}
            </div>
            <div className="kp-list-foot">
              <div className="kp-pagination">
                <label className="kp-pagesize">
                  <span>Show</span>
                  <select
                    value={pageSize}
                    onChange={(e) => setPageSize(Number(e.target.value))}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <span>per page</span>
                </label>

                <span className="kp-range">
                  {rows.length === 0 ? 0 : pageStart + 1}–
                  {Math.min(pageStart + pageSize, rows.length)} of {rows.length}
                </span>

                <div className="kp-pager">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => goToPage(safePage - 1)}
                    aria-label="Previous page"
                  >
                    ←
                  </button>
                  <span>
                    Page {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => goToPage(safePage + 1)}
                    aria-label="Next page"
                  >
                    →
                  </button>
                </div>
              </div>
              <p className="kp-list-hint">
                Use ↑ ↓ to move between rows. Star a row to build a production
                shortlist.
              </p>
            </div>
          </div>

                   <aside className="kp-brief" ref={briefRef} aria-live="polite">
            {!selected ? (
              <div className="kp-empty">
                <strong>Select a keyword</strong>
                <p>The recommendation brief appears here.</p>
              </div>
            ) : (
              <>
                <div className="kp-brief-top">
                  <span className="tb-overline">
                    RECOMMENDATION BRIEF · {selected.id}
                  </span>
                  <span
                    className={`kp-pri kp-pri--${selected.priority.toLowerCase()}`}
                  >
                    {selected.priority} priority
                  </span>
                </div>
                <h3>
                  {selected.keyword.charAt(0).toUpperCase() +
                    selected.keyword.slice(1)}
                </h3>
                <p className="kp-brief-sub">
                  {BUYERS[selected.buyer]} · {GROUPS[selected.group].intent} ·{' '}
                  {selected.format}
                </p>

                <div className="kp-metrics">
                  <div>
                    <small>SAMPLE VOLUME</small>
                    <strong>{fmt(selected.volume)}</strong>
                    <span>searches / month</span>
                  </div>
                  <div>
                    <small>SAMPLE DIFFICULTY</small>
                    <strong>{selected.kd}</strong>
                    <span>{diffLabel[diffBand(selected.kd)]}</span>
                  </div>
                  <div>
                    <small>OPPORTUNITY</small>
                    <strong>{selected.score}</strong>
                    <span>{scoreLabel(selected.score)}</span>
                  </div>
                </div>

                <div className="kp-title-card">
                  <small>WORKING TITLE</small>
                  <p>{selected.title}</p>
                  <div className="kp-title-actions">
                    <CopyButton text={selected.title} label="Copy title" />
                    <CopyButton text={selected.keyword} label="Copy keyword" />
                  </div>
                  <div className="kp-url">
                    {selected.action === 'Create' ? (
                      <>
                        <span>Suggested URL</span>
                        <code>{urlFor(selected)}</code>
                      </>
                    ) : selected.action === 'Improve' ? (
                      <>
                        <span>Next step</span>
                        <em>Audit the existing page first. Don’t create a new URL.</em>
                      </>
                    ) : (
                      <>
                        <span>Next step</span>
                        <em>Validate demand and product fit before choosing a URL.</em>
                      </>
                    )}
                  </div>
                </div>



                <div className="kp-brief-actions" style={{ marginTop: '24px' }}>
                  
       

<button
  type="button"
  className={`kp-shortlist${shortlist.includes(selected.id) ? ' on' : ''}`}
  onClick={() => toggleShort(selected.id)}
>
  {shortlist.includes(selected.id)
    ? '★ Shortlisted'
    : '☆ Add to shortlist'}

  <span className="kp-action-info" aria-hidden="true">
    ⓘ
    <span className="kp-tooltip">
      Save this keyword to your shortlist for further
      evaluation and production planning. Your selections
      are retained in this browser, and you can use the
      Shortlisted filter to review them together.
    </span>
  </span>
</button>



                  <div className="kp-pager">
                    <button
                      type="button"
                      disabled={selectedIndex === 0}
                      onClick={() => selectByIndex(selectedIndex - 1)}
                      aria-label="Previous keyword"
                    >
                      ←
                    </button>
                    <span>
                      {selectedIndex + 1} / {rows.length}
                    </span>
                    <button
                      type="button"
                      disabled={selectedIndex === rows.length - 1}
                      onClick={() => selectByIndex(selectedIndex + 1)}
                      aria-label="Next keyword"
                    >
                      →
                    </button>
                  </div>
                </div>
              </>
            )}
          </aside>

          
        </div>

      
      </div>
    </section>
  );
}


