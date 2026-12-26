import { useEffect, useRef, useState } from 'react';
import {
  Target,
  ArrowUpRight,
  ArrowRight,
  Check,
  Layers,
  LayoutGrid,
  ChartNoAxesCombined,
  FileText,
  ListChecks,
  Users,
  KeyRound,
  ShieldCheck,
  Gift,
  X,
  ChevronDown
} from 'lucide-react';
import './scope-investment.css';

const auditScope = [
  'Full website assessment covering technical SEO, on-page SEO and content.',
  'Search opportunity and competitor analysis.',
  'AI search visibility and citation analysis.',
  'Website conversion journey and internal linking assessment.'
];

const pricingFactors = [
  {
    icon: Layers,
    text: 'Number of pages and content volume'
  },
  {
    icon: LayoutGrid,
    text: 'Website complexity and technical requirements'
  },
  {
    icon: ChartNoAxesCombined,
    text: 'Depth of analysis and agreed scope'
  }
];

const deliverables = [
  {
    icon: FileText,
    text: 'A detailed SEO audit and opportunity analysis'
  },
  {
    icon: ListChecks,
    text: 'A prioritised 90-day implementation roadmap'
  },
  {
    icon: Target,
    text: 'A measurement framework for qualified trials and demos'
  },
  {
    icon: Users,
    text: 'Clear implementation priorities and responsibilities'
  }
];

const access = [
  'Google Search Console (search performance and indexing).',
  'Google Analytics 4 (traffic and conversion performance).',
  'Website and CMS access, where required.',
  'CRM data covering demo requests, trials and qualified leads.',
  'Product and marketing team input on commercial priorities.'
];

const implementation = [
  'Priority content updates and new content production.',
  'On-page SEO and internal linking improvements.',
  'Technical SEO implementation support.',
  'AI search visibility improvements.',
  'Performance reporting and ongoing recommendations.'
];

const currency = (value: number) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  }).format(value);

export default function ScopeInvestment() {
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [monthly, setMonthly] = useState('3500');
  const [duration, setDuration] = useState(3);
  const [implementationOpen, setImplementationOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const auditFee = 1500;
  const monthlyFee = Math.max(3500, Number(monthly) || 3500);
  const totalCredit = auditFee;
  const monthlyCredit = totalCredit / duration;
  const monthlyAfterCredit = monthlyFee - monthlyCredit;
  const totalInvestment =
    auditFee + monthlyFee * duration - totalCredit;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (calculatorOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!calculatorOpen && dialog.open) {
      dialog.close();
    }
  }, [calculatorOpen]);

  return (
    <section className="cqs-scope">

      <section className="cqs-recommendation">
        <div className="cqs-banner-icon">
          <Target size={34} strokeWidth={1.8}/>
        </div>

        <div className="cqs-banner-copy">
          <h2>A comprehensive SEO audit to uncover the full opportunity.</h2>

          <p>
            Our initial review has identified several opportunities,
            but the analysis is limited by the data currently available.
            We recommend a comprehensive SEO audit, similar to the approach
            we've used for other B2B SaaS companies, to validate these
            opportunities and establish where ContextQA's SEO investment
            could have the greatest impact.
          </p>
        </div>

        <a
          className="cqs-button cqs-button-outline"
          href="https://audits.seo-growup.com/samples/seo-audit"
          target="_blank"
          rel="noreferrer"
        >
          View a sample audit
          <ArrowUpRight size={17}/>
        </a>
      </section>

      <div className="cqs-audit-grid">

        <article className="cqs-card">
          <h2 className="cqs-card-title">SEO Audit</h2>

          <p>
            A comprehensive assessment to identify and prioritise
            opportunities to grow qualified demand through organic
            search and AI discovery.
          </p>

          <ul className="cqs-checklist">
            {auditScope.map(item => (
              <li key={item}>
                <Check size={17} strokeWidth={2.2}/>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="cqs-card cqs-investment">
          <small className="cqs-eyebrow">Investment</small>

          <h2 className="cqs-price">From £1,500</h2>

          <p>
            The audit starts at £1,500, with the final investment
            based on factors such as:
          </p>

          <div className="cqs-factor-list">
            {pricingFactors.map(({ icon: Icon, text }) => (
              <div className="cqs-factor" key={text}>
                <Icon size={19} strokeWidth={1.8}/>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <p className="cqs-price-note">
            One-off investment. No ongoing commitment required.
          </p>
        </article>

        <article className="cqs-card">
          <small className="cqs-eyebrow">
            What you'll receive
          </small>

          <div className="cqs-deliverables">
            {deliverables.map(({ icon: Icon, text }) => (
              <div className="cqs-deliverable" key={text}>
                <span className="cqs-small-icon">
                  <Icon size={20} strokeWidth={1.8}/>
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </article>

      </div>

      <section className="cqs-credit-banner">
        <div className="cqs-banner-icon">
          <ShieldCheck size={38} strokeWidth={1.7}/>
        </div>

        <div className="cqs-banner-copy">
          <h2>An opportunity to earn back your audit fee.</h2>

          <p>
            If ContextQA chooses to work with GrowUp on implementation,
            there is an opportunity to
            <strong> earn back the audit fee as credit towards ongoing
            SEO services</strong> by completing agreed implementation
            milestones.
          </p>
        </div>

        <button
          type="button"
          className="cqs-button cqs-button-primary"
          onClick={() => setCalculatorOpen(true)}
        >
          <Gift size={18}/>
          Calculate your audit credit
        </button>
      </section>

      <div className="cqs-bottom-grid">

        <article className="cqs-card cqs-access">
          <div className="cqs-section-heading">
            <span className="cqs-small-icon">
              <KeyRound size={23}/>
            </span>

            <div>
              <h2>Access we'll need</h2>
              <p>
                To build on our initial findings and establish
                an accurate performance baseline, we'd request:
              </p>
            </div>
          </div>

          <ul className="cqs-checklist">
            {access.map(item => (
              <li key={item}>
                <Check size={17} strokeWidth={2.2}/>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="cqs-access-note">
            Read-only access or relevant data exports would be
            sufficient for the initial audit where available.
          </p>
        </article>

        <article className="cqs-card cqs-ownership">
          <div className="cqs-section-heading">
            <span className="cqs-small-icon">
              <Users size={23}/>
            </span>

            <div>
              <h2>Implementation ownership</h2>
              <p>
                How we'd work together to put the findings into practice.
              </p>
            </div>
          </div>

          <div className="cqs-owner-grid">
            <div className="cqs-owner">
              <span className="cqs-owner-label cqs-growup-label">
                GrowUp
              </span>

              <p>
                SEO strategy, audit delivery, content briefs,
                agreed content production, implementation
                guidance and performance reporting.
              </p>
            </div>

            <div className="cqs-owner">
              <span className="cqs-owner-label">
                ContextQA
              </span>

              <p>
                Data access, product expertise, technical validation,
                product assets, technical deployment where required
                and publishing approvals.
              </p>
            </div>
          </div>
        </article>

      </div>

      <section className="cqs-implementation">
        <button
          type="button"
          className="cqs-implementation-toggle"
          aria-expanded={implementationOpen}
          onClick={() => setImplementationOpen(!implementationOpen)}
        >
          <span className="cqs-small-icon">
            <ListChecks size={23}/>
          </span>

          <span className="cqs-implementation-title">
            <strong>Optional first 90 days of implementation</strong>
            <span>
              Explore the proposed investment, deliverables
              and measurement approach.
            </span>
          </span>

          <span className="cqs-implementation-price">
            From £3,500/month
          </span>

          <ChevronDown
            size={21}
            className={implementationOpen ? 'cqs-rotated' : ''}
          />
        </button>

        {implementationOpen && (
          <div className="cqs-implementation-body">

            <div>
              <small className="cqs-eyebrow">
                Indicative investment
              </small>

              <h2 className="cqs-price">From £10,500</h2>

              <p>
                For the first 90 days of fully managed implementation,
                before any applicable audit credit.
                Final scope and delivery capacity would be agreed
                following the comprehensive audit.
              </p>
          <a
            className="cqs-pricing-details"
            href="https://www.seo-growup.com/pricing"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View pricing details (opens in a new tab)"
          >
            View pricing details
            <ArrowUpRight size={12} strokeWidth={1.7}/>
          </a>


              <ul className="cqs-checklist">
                {implementation.map(item => (
                  <li key={item}>
                    <Check size={17}/>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cqs-measurement">
              <h3>How we'd measure impact</h3>

              <p>
                Establish the performance baseline before implementation
                and track progress against agreed commercial objectives.
              </p>

              <ul className="cqs-checklist">
                {[
                  'Qualified organic demo requests.',
                  'Qualified trial sign-ups, where applicable.',
                  'Organic traffic and identifiable AI search referrals.',
                  'Organic-sourced pipeline, where attributable.'
                ].map(item => (
                  <li key={item}>
                    <Check size={17}/>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        )}
      </section>

      <dialog
        ref={dialogRef}
        className="cqs-dialog"
        onClose={() => setCalculatorOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) {
            setCalculatorOpen(false);
          }
        }}
        aria-labelledby="cqs-calculator-heading"
      >
        <div className="cqs-dialog-content">

          <button
            type="button"
            className="cqs-dialog-close"
            aria-label="Close audit credit calculator"
            onClick={() => setCalculatorOpen(false)}
          >
            <X size={19}/>
          </button>

          <small className="cqs-eyebrow">
            GrowUp audit credit programme
          </small>

          <h2 id="cqs-calculator-heading">
            Calculate your SEO audit credit.
          </h2>

          <p>
            Adjust your monthly SEO budget and retainer duration
            to see your indicative payment breakdown with the
            £1,500 audit credit applied.
          </p>

          <label className="cqs-field-label" htmlFor="cqs-budget">
            Monthly SEO programme (£)
          </label>

          <input
            id="cqs-budget"
            type="number"
            min={3500}
            step={250}
            value={monthly}
            onChange={event => setMonthly(event.target.value)}
            onBlur={() => setMonthly(String(monthlyFee))}
          />

          <small className="cqs-field-note">
            Fully managed SEO programmes start at £3,500/month.
          </small>
          <a
            className="cqs-pricing-details"
            href="https://www.seo-growup.com/pricing"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View pricing details (opens in a new tab)"
          >
            View pricing details
            <ArrowUpRight size={12} strokeWidth={1.7}/>
          </a>


          <label className="cqs-field-label">
            Retainer duration
          </label>

          <div className="cqs-duration-options">
            {[3, 6, 12].map(months => (
              <button
                type="button"
                key={months}
                aria-pressed={duration === months}
                className={duration === months ? 'active' : ''}
                onClick={() => setDuration(months)}
              >
                {months} months
              </button>
            ))}
          </div>

          <div className="cqs-calculator-result">

            <small>Your monthly payment after credit</small>

            <h3>{currency(monthlyAfterCredit)}</h3>

            <p>
              Across your first {duration} eligible monthly invoices.
            </p>

            <div className="cqs-calculator-line">
              <span>Standard monthly fee</span>
              <strong>{currency(monthlyFee)}</strong>
            </div>

            <div className="cqs-calculator-line">
              <span>Monthly audit credit</span>
              <strong className="cqs-teal">
                −{currency(monthlyCredit)}
              </strong>
            </div>

            <hr/>

            <div className="cqs-calculator-line">
              <strong>Total potential credit</strong>
              <strong className="cqs-teal">
                {currency(totalCredit)}
              </strong>
            </div>

            <div className="cqs-calculator-line">
              <span>
                Total {duration}-month investment, including audit
              </span>
              <strong>{currency(totalInvestment)}</strong>
            </div>

          </div>

          <p className="cqs-calculator-terms">
            Illustrative calculation based on a £1,500 audit.
            Credit is earned upon completion of agreed implementation
            milestones and applied across eligible monthly invoices.
            Final credit eligibility and programme terms are subject
            to the agreed scope.
          </p>

          <button
            type="button"
            className="cqs-button cqs-button-primary cqs-modal-button"
            onClick={() => setCalculatorOpen(false)}
          >
            Back to scope and investment
            <ArrowRight size={17}/>
          </button>

        </div>
      </dialog>

    </section>
  );
}
