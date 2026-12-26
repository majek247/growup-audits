import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './growth-roadmap.css';

const phases = [
  {
    period: 'DAYS 1–10',
    title: 'Prepare Five Content Improvement Briefs',
    description: 'Select five existing articles and prepare detailed briefs.',
    introduction: 'Identify the five existing articles to improve first and prepare detailed briefs for each.',
    initiatives: [
      {
        title: 'Establish a performance baseline',
        category: 'Performance measurement',
        benefit: 'Measure progress against existing performance.',
        owner: 'GrowUp + Marketing',
        timing: 'Days 1–3',
        description: 'Establish how existing content performs before implementing changes.',
        actions: [
          'Review Google Search Console, analytics and available CRM data.',
          'Identify the search queries and pages generating organic traffic and demo requests.',
          'Record current performance for the five selected articles.'
        ],
        deliverable: 'A record of existing search and conversion performance.'
      },
      {
        title: 'Select five priority articles',
        category: 'Content selection',
        benefit: 'Focus on content with the strongest growth potential.',
        owner: 'GrowUp',
        timing: 'Days 1–3',
        description: 'Build on the commercial ranking opportunities identified in the mini audit to select the first five articles for improvement.',
        actions: [
          'Include the QA Wolf and SauceLabs alternatives articles as initial candidates.',
          'Select the remaining articles based on existing rankings, buyer relevance and improvement potential.',
          'Agree on the five articles to update first.'
        ],
        deliverable: 'Five agreed priority articles.'
      },
      {
        title: 'Gather product information and customer evidence',
        category: 'Product information',
        benefit: 'Make content more credible and useful to buyers.',
        owner: 'GrowUp + Product',
        timing: 'Days 3–6',
        description: 'Work with ContextQA’s team to gather the information needed to make the selected articles more useful and persuasive.',
        actions: [
          'Gather relevant product screenshots and demonstrations.',
          'Identify practical testing scenarios to feature in each article.',
          'Collect verified customer outcomes, competitive advantages and implementation information.'
        ],
        deliverable: 'Supporting product information and evidence for the five articles.'
      },
      {
        title: 'Prepare five content improvement briefs',
        category: 'Content briefs',
        benefit: 'Provide clear instructions for updating each article.',
        owner: 'GrowUp',
        timing: 'Days 5–10',
        description: 'Translate the mini audit recommendations into specific instructions for improving each selected article.',
        actions: [
          'Outline the sections to rewrite, expand or remove.',
          'Specify product screenshots, demonstrations and supporting evidence to include.',
          'Recommend relevant internal links and calls to action.',
          'Agree on the briefs with ContextQA before implementation.'
        ],
        deliverable: 'Five detailed content improvement briefs ready for implementation.'
      }
    ]
  },
  {
    period: 'DAYS 11–20',
    title: 'Update Priority Articles and Strengthen Internal Linking',
    description: '',
    introduction: 'Implement the five agreed content briefs, strengthen the connections between articles and relevant product pages, and identify improvements needed across supporting buyer evaluation resources.',
    initiatives: [
      {
        title: 'Update the five priority articles',
        category: 'Content updates',
        benefit: 'Make existing content more useful and persuasive to buyers.',
        owner: 'GrowUp',
        timing: 'Days 11–15',
        description: 'Implement the five content improvement briefs prepared during the first ten days.',
        actions: [
          'Rewrite and expand the agreed sections of each article.',
          'Replace generic stock imagery with relevant product screenshots and demonstrations.',
          'Incorporate practical testing scenarios, verified customer outcomes and competitive comparisons.',
          'Address common buyer concerns around switching platforms, onboarding and integration.'
        ],
        deliverable: 'Five updated articles ready for editorial and product review.'
      },
      {
        title: 'Strengthen internal linking across priority articles',
        category: 'Internal linking',
        benefit: 'Help readers explore relevant product capabilities and supporting resources.',
        owner: 'GrowUp',
        timing: 'Days 13–16',
        description: 'Connect readers with relevant product information and supporting resources as they research and evaluate test automation platforms.',
        actions: [
          'Add relevant links to product pages, testing solutions and technical documentation.',
          'Connect readers with existing customer case studies, integrations and implementation resources.',
          'Introduce relevant opportunities to explore the product or request a demo.'
        ],
        deliverable: 'Improved internal linking and calls to action across the five priority articles.'
      },
      {
        title: 'Identify improvements to supporting product pages',
        category: 'Supporting content',
        benefit: 'Address gaps in the information buyers need to evaluate ContextQA.',
        owner: 'GrowUp + Product',
        timing: 'Days 15–18',
        description: 'Use the buyer questions identified in the mini audit to determine where supporting product pages need more detail.',
        actions: [
          'Assess whether existing product pages provide sufficient technical detail and practical examples.',
          'Identify improvements to the 12-week pilot programme, integrations and customer evidence.',
          'Outline additional resources needed around security, pricing and implementation.'
        ],
        deliverable: 'A prioritised list of improvements to supporting product and buyer evaluation pages.'
      },
      {
        title: 'Review and publish updated articles',
        category: 'Content publishing',
        benefit: 'Ensure content is accurate, approved and ready to generate qualified demand.',
        owner: 'GrowUp + Marketing',
        timing: 'Days 18–20',
        description: 'Work with ContextQA to finalise the updated articles and prepare them for publication.',
        actions: [
          'Validate product information, technical claims and customer-reported results.',
          'Complete editorial and on-page SEO checks.',
          'Publish approved articles and verify internal links and conversion tracking.',
          'Monitor indexing and early search performance following publication.'
        ],
        deliverable: "Five updated articles published, subject to ContextQA's approval."
      }
    ]
  },
  {
    period: 'DAYS 21–30',
    title: 'Develop Supporting Content and Expand Qualified Search Visibility',
    description: '',
    introduction: 'Build on the improvements made to existing articles by addressing gaps in buyer evaluation content and preparing new informational resources around the challenges prospective customers face.',
    initiatives: [
      {
        title: 'Prepare briefs for supporting product pages',
        category: 'Buyer evaluation content',
        benefit: 'Give buyers more information to evaluate ContextQA.',
        owner: 'GrowUp + Product',
        timing: 'Days 21–24',
        description: 'Build on the supporting content gaps identified during Days 11–20 and prepare detailed recommendations for the pages that would benefit most from improvement.',
        actions: [
          'Prioritise improvements to existing product and buyer evaluation pages.',
          'Prepare recommendations for strengthening the 12-week pilot programme, integrations and customer case studies.',
          'Outline requirements for additional resources covering security, pricing and implementation.',
          'Specify the product information, technical evidence and visual assets needed.'
        ],
        deliverable: 'Prioritised briefs for improving supporting product and buyer evaluation pages.'
      },
      {
        title: 'Identify informational articles to consolidate',
        category: 'Content consolidation',
        benefit: 'Reduce overlapping content and create more comprehensive resources.',
        owner: 'GrowUp',
        timing: 'Days 21–24',
        description: 'Use the five informational content clusters identified in the mini audit to determine where existing articles could be combined or expanded into more comprehensive resources.',
        actions: [
          'Identify articles covering similar topics and addressing the same search intent.',
          'Determine which existing pages should be retained, expanded or consolidated.',
          'Preserve specialist content that addresses distinct technical requirements.',
          'Identify relevant product pages and supporting resources to link to from each consolidated article.'
        ],
        deliverable: 'A content consolidation plan identifying which articles to retain, expand or combine.'
      },
      {
        title: 'Prepare five informational content briefs',
        category: 'Content briefs',
        benefit: 'Attract more relevant QA and engineering buyers through search.',
        owner: 'GrowUp',
        timing: 'Days 24–29',
        description: "Prepare five detailed briefs based on the informational opportunities identified in the mini audit, focusing on topics that are relevant to ContextQA's prospective customers.",
        actions: [
          'How to Calculate and Reduce Regression Testing Costs.',
          'How to Build an Enterprise Test Automation Strategy for ERP and CRM Systems.',
          'How to Reduce Test Maintenance Without Slowing Down Software Releases.',
          'How to Build a Financial Business Case for Enterprise Test Automation.',
          'How to Build a Testing Strategy for Enterprise AI Agents.',
          'Define the target audience, content structure, supporting product links and conversion objective for each resource.'
        ],
        deliverable: 'Five detailed informational content briefs ready for implementation.'
      },
      {
        title: "Review completed work and agree on next month's priorities",
        category: 'Progress review',
        benefit: 'Maintain progress and focus future content investment.',
        owner: 'GrowUp + Marketing',
        timing: 'Day 30',
        description: 'Review the improvements delivered during the first 30 days and agree on where to focus implementation and content production next.',
        actions: [
          'Review the five updated articles against the agreed content briefs.',
          'Assess early changes in search visibility, organic traffic and demo requests where sufficient data is available.',
          'Agree on which supporting product pages and informational resources to develop first.',
          'Establish the implementation priorities for the following month.'
        ],
        deliverable: 'A first-month progress review and an agreed implementation plan for the following month.'
      }
    ]
  }
];

export default function GrowthRoadmap() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(0);
  const phase = phases[phaseIndex];

  return (
    <section className="cqr-roadmap">

      <div className="cqr-heading">
        <h2>Our priorities for the first 30 days</h2>
      </div>

      <div className="cqr-intro">
        <p>
          Over the next 30 days, we would recommend starting with
          <strong> improvements to existing comparison articles, incorporating more product demonstrations, practical testing scenarios and evidence of ContextQA's competitive advantages.</strong>
          {" "}From there, the focus would move towards strengthening internal linking and developing informational content that attracts more qualified QA and engineering buyers.
        </p>
      </div>

      <div className="cqr-phase-tabs" role="group" aria-label="Roadmap phases">
        {phases.map((item, index) => (
          <button
            type="button"
            key={item.period}
            className={'cqr-phase-tab' + (phaseIndex === index ? ' active' : '')}
            aria-pressed={phaseIndex === index}
            onClick={() => {
              setPhaseIndex(index);
              setExpanded(0);
            }}
          >
            <div className="cqr-tab-top">
              <small>{item.period}</small>
              <ArrowRight size={17} strokeWidth={1.7}/>
            </div>
            <h3>{item.title}</h3>
          </button>
        ))}
      </div>

      <section className="cqr-panel">

        <div className="cqr-panel-header">
          <div>
            <small>{phase.period}</small>
            <h2>{phase.title}</h2>
            <p>{phase.introduction}</p>
          </div>
          <span className="cqr-count">
            {phase.initiatives.length} initiatives
          </span>
        </div>

        <div className="cqr-table">

          <div className="cqr-table-head">
            <span>Priority</span>
            <span>Initiative</span>
            <span>Expected benefit</span>
            <span>Suggested owner</span>
            <span>Timing</span>
            <span/>
          </div>

          {phase.initiatives.map((item, index) => {
            const isOpen = expanded === index;
            const detailId = 'cqr-detail-' + phaseIndex + '-' + index;

            return (
              <div className={'cqr-item' + (isOpen ? ' expanded' : '')} key={item.title}>

                <button
                  type="button"
                  className="cqr-table-row"
                  aria-expanded={isOpen}
                  aria-controls={detailId}
                  onClick={() => setExpanded(isOpen ? null : index)}
                >
                  <span className="cqr-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="cqr-initiative">
                    <strong>{item.title}</strong>
                    <span>{item.category}</span>
                  </span>

                  <span className="cqr-benefit">{item.benefit}</span>
                  <span className="cqr-owner">{item.owner}</span>
                  <span className="cqr-timing">{item.timing}</span>

                  <span className="cqr-expand">
                    <ChevronDown size={17} strokeWidth={1.8}/>
                  </span>
                </button>

                {isOpen && (
                  <div className="cqr-detail-wrap" id={detailId}>
                    <article className="cqr-detail">

                      <h3>{item.title}</h3>
                      <p>{item.description}</p>

                      <h4>What we'd do</h4>
                      <ul>
                        {item.actions.map(action => (
                          <li key={action}>{action}</li>
                        ))}
                      </ul>

                      <div className="cqr-deliverable">
                        <small>EXPECTED DELIVERABLE</small>
                        <p>{item.deliverable}</p>
                      </div>

                    </article>
                  </div>
                )}

              </div>
            );
          })}

        </div>
      </section>

      <p className="cqr-note">
        The proposed timings and responsibilities would be agreed with ContextQA
        based on the final scope, available resources and access to performance data.
      </p>

    </section>
  );
}
