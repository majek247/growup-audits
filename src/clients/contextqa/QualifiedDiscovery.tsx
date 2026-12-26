import { useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  ArrowRight
} from "lucide-react";

type Cell = string | number | null;

const BASE = "https://contextqa.com";

const clusters = [
  {
    title: "Regression testing efficiency and costs",
    audience: "Heads of QA and regression testing leads",
    keywords: [
      "Regression testing software",
      "Test automation benefits",
      "Test failure analysis"
    ],
    objective:
      "Attract QA leaders looking to reduce the time, cost and engineering resources required to maintain regression testing coverage.",
    approach:
      "Review existing regression testing, automation benefits and failure analysis content as a connected cluster. Where articles address the same search intent, consider consolidating them into a more comprehensive resource focused on regression testing efficiency.",
    angles: [
      "Calculating the cost of manual regression testing.",
      "Prioritising regression scenarios for automation.",
      "Reducing execution time without sacrificing coverage.",
      "Measuring maintenance effort and engineering hours saved."
    ],
    destinations: [
      {
        label: "Regression testing solution",
        href: "/solutions/regression-testing/"
      },
      {
        label: "Test automation pricing",
        href: "/blog/test-automation-pricing/"
      }
    ],
    demo:
      "Explore how ContextQA could automate an existing regression suite.",
    trial:
      "Evaluate execution time, coverage and maintenance effort using representative regression tests."
  },
  {
    title: "Enterprise application and ERP testing",
    audience: "Enterprise QA leads and application owners",
    keywords: [
      "ERP automation testing",
      "Enterprise application testing services",
      "Automated ERP testing",
      "Workday regression testing",
      "Risk-based testing for ERP",
      "Testing Salesforce",
      "Test automation for CRM/ERP",
      "Enterprise application automation tools for SAP ERP environments"
    ],
    objective:
      "Reach enterprise teams responsible for validating business-critical workflows across ERP, CRM and other enterprise applications.",
    approach:
      "Organise existing enterprise testing resources around cross-application business processes, supported by platform-specific content. Assess overlapping ERP and enterprise testing articles before deciding which pages to consolidate.",
    angles: [
      "Testing end-to-end business processes across applications.",
      "Managing regression testing following ERP and SaaS updates.",
      "Validating data flows across SAP, Salesforce and Workday.",
      "Prioritising business-critical workflows and integration risks."
    ],
    destinations: [
      {
        label: "Enterprise application testing platform",
        href: "/platform/enterprise-apps-testing/"
      },
      {
        label: "Testing solutions",
        href: "/solutions/"
      }
    ],
    demo:
      "Request a demonstration based on the buyer's enterprise application portfolio.",
    trial:
      "Validate a representative business process spanning multiple applications."
  },
  {
    title: "Test maintenance and release efficiency",
    audience: "Engineering managers and automation leads",
    keywords: [
      "Insprint automation",
      "Auto healing",
      "Autohealing",
      "What is continuous testing in DevOps"
    ],
    objective:
      "Reach engineering teams whose existing automation frameworks require excessive maintenance or introduce bottlenecks into software releases.",
    approach:
      "Connect existing educational content around the practical challenges of maintaining automated tests across frequent releases. Consolidate duplicated explanations where appropriate, while retaining resources that address distinct technical requirements.",
    angles: [
      "Broken selectors, flaky tests and recurring test failures.",
      "Maintenance effort following application changes.",
      "Integrating automated testing into CI/CD workflows.",
      "Practical demonstrations of self-healing and failure analysis."
    ],
    destinations: [
      {
        label: "AI-based self-healing",
        href: "/platform/ai-based-self-healing/"
      },
      {
        label: "Integrations directory",
        href: "/integrations/"
      }
    ],
    demo:
      "Evaluate how ContextQA handles changes to existing automated tests.",
    trial:
      "Test self-healing behaviour against representative application changes."
  },
  {
    title: "Test automation ROI and investment planning",
    audience: "QA directors and engineering leaders",
    keywords: [
      "Test automation business case",
      "Automated test fit software cost and ROI",
      "ROI of AI-assisted software engineering",
      "Tosca license cost"
    ],
    objective:
      "Attract decision-makers assessing the financial implications of adopting, expanding or replacing test automation software.",
    approach:
      "Review existing ROI, pricing, benefits and customer evidence content. Establish a clear distinction between calculating business value, evaluating software expenditure and demonstrating measurable customer outcomes.",
    angles: [
      "Total cost of ownership across existing testing tools.",
      "Manual testing and test maintenance expenditure.",
      "Implementation costs and expected time to value.",
      "Building an internal business case for automation investment."
    ],
    destinations: [
      {
        label: "Test automation pricing",
        href: "/blog/test-automation-pricing/"
      },
      {
        label: "ROI of test automation",
        href: "/blog/roi-of-test-automation/"
      }
    ],
    demo:
      "Discuss implementation requirements, investment and potential efficiency gains.",
    trial:
      "Establish a measurable baseline for evaluating the business case during a pilot."
  },
  {
    title: "AI agent testing and production readiness",
    audience: "Engineering and AI product teams",
    keywords: [
      "AI agent testing",
      "Agent based testing",
      "How to test WebRTC agents",
      "How to measure voice AI agent performance",
      "AI agent tester"
    ],
    objective:
      "Reach engineering teams concerned with the reliability, accuracy and production readiness of AI-powered applications.",
    approach:
      "Organise existing AI testing content around production readiness, failure prevention and ongoing reliability. Maintain separate resources for voice-specific testing and broader AI agent testing where the search intent differs.",
    angles: [
      "Defining measurable production readiness criteria.",
      "Testing multi-step agent workflows and failure scenarios.",
      "Measuring response accuracy, latency and reliability.",
      "Establishing regression testing before production deployment."
    ],
    destinations: [
      {
        label: "AI agents testing platform",
        href: "/platform/ai-agents-testing/"
      },
      {
        label: "Voice agent testing",
        href: "/solutions/voice-agent-testing/"
      }
    ],
    demo:
      "Request a demonstration using representative AI agent workflows.",
    trial:
      "Evaluate agent reliability against agreed testing scenarios and success criteria."
  }
];



function normalise(value: unknown) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, "");
}

function absoluteUrl(value: string) {
  if (value.startsWith("https://") ||
      value.startsWith("http://")) {
    return value;
  }

  return BASE + (value.startsWith("/") ? value : "/" + value);
}

function safeUrl(value: string) {
  return /^https?:\/\//i.test(value) || value.startsWith("/");
}

function displayUrl(value: string) {
  return value.replace(/^https?:\/\/(www\.)?/, "");
}


const editorialPlans = [
  {
    title: "How to Calculate and Reduce Regression Testing Costs",
    description:
      "A practical guide covering manual testing expenditure, maintenance overhead, automation coverage and potential cost savings.",
    consolidation:
      "Review the existing automation benefits article for reusable material on testing efficiency and resource savings. Retain the regression testing solution page and failure analysis documentation as separate supporting resources.",
    conversion:
      "Encourage buyers to evaluate ContextQA against the cost and effort of maintaining their existing regression suites.",
    links: [
      {
        label: "Regression testing solution",
        href: "https://contextqa.com/solutions/regression-testing/"
      },
      {
        label: "Failure analysis documentation",
        href: "https://learning.contextqa.com/reporting/failure-analysis"
      },
      {
        label: "Test automation pricing",
        href: "https://contextqa.com/blog/test-automation-pricing/"
      }
    ]
  },
  {
    title: "How to Build an Enterprise Test Automation Strategy for ERP and CRM Systems",
    description:
      "A practical guide for enterprise QA leaders covering how to plan, implement and manage test automation across ERP and CRM systems, including SAP, Salesforce and Workday. The guide would address platform selection, integration testing, business-critical workflows and regression testing following application updates.",
    consolidation:
      "Consolidate overlapping articles on ERP test automation and enterprise application testing into a comprehensive strategic guide. Retain specialist resources where they address platform-specific testing requirements and link them to the central guide.",
    conversion:
      "Encourage enterprise QA leaders to explore how ContextQA can automate testing across their existing ERP and CRM systems.",
    links: [
      {
        label: "Enterprise application testing",
        href: "https://contextqa.com/platform/enterprise-apps-testing/"
      },
      {
        label: "Testing solutions",
        href: "https://contextqa.com/solutions/"
      }
    ]
  },
  {
    title: "How to Reduce Test Maintenance Without Slowing Down Software Releases",
    description:
      "A guide for engineering teams looking to reduce the time spent fixing automated tests, maintain reliable test coverage and avoid testing bottlenecks during software releases.",
    consolidation:
      "Review existing in-sprint automation, continuous testing and self-healing articles for overlapping coverage of test maintenance. Retain distinct technical guides and product documentation.",
    conversion:
      "Encourage engineering teams to explore how ContextQA can reduce manual test maintenance and maintain reliable test coverage as applications change.",
    links: [
      {
        label: "AI-based self-healing",
        href: "https://contextqa.com/platform/ai-based-self-healing/"
      },
      {
        label: "Failure analysis documentation",
        href: "https://learning.contextqa.com/reporting/failure-analysis"
      },
      {
        label: "Integrations",
        href: "https://contextqa.com/integrations/"
      }
    ]
  },
  {
    title: "How to Build a Financial Business Case for Enterprise Test Automation",
    description:
      "A practical guide to calculating current testing costs, forecasting potential savings, estimating payback periods and justifying test automation investment to senior leadership.",
    consolidation:
      "Review existing business case, automation ROI and benefits articles for duplicated financial guidance. Consolidate overlapping editorial material while retaining pricing content as a separate commercial resource.",
    conversion:
      "Encourage QA leaders to explore the potential cost savings and financial return of implementing ContextQA.",
    links: [
      {
        label: "Test automation pricing",
        href: "https://contextqa.com/blog/test-automation-pricing/"
      },
      {
        label: "Testing solutions",
        href: "https://contextqa.com/solutions/"
      }
    ]
  },
  {
    title: "How to Build a Testing Strategy for Enterprise AI Agents",
    description:
      "A guide to establishing reliable testing processes for enterprise AI agents, covering functional accuracy, complex workflows, failure scenarios and ongoing performance monitoring.",
    consolidation:
      "Review general AI agent testing articles for overlapping reliability and testing guidance. Retain WebRTC and voice agent testing resources where they address distinct technical use cases.",
    conversion:
      "Encourage engineering teams to explore how ContextQA can support their AI agent testing strategy and reliability requirements.",
    links: [
      {
        label: "AI agents testing platform",
        href: "https://contextqa.com/platform/ai-agents-testing/"
      },
      {
        label: "Voice agent testing",
        href: "https://contextqa.com/solutions/voice-agent-testing/"
      }
    ]
  }
];

function pageTreatment(url: string, keyword: string) {
  const value = url.toLowerCase();
  const term = keyword.toLowerCase();

  if (
    value.includes("learning.contextqa.com") ||
    value.includes("/docs/") ||
    value.includes("/documentation/")
  ) {
    return {
      label: "Documentation",
      action: "Reference",
      type: "retain"
    };
  }

  if (
    value.includes("/solutions/") ||
    value.includes("/platform/") ||
    value.includes("/integrations/")
  ) {
    return {
      label: "Product page",
      action: "Retain",
      type: "retain"
    };
  }

  if (
    value.includes("pricing") ||
    term.includes("license cost")
  ) {
    return {
      label: "Commercial article",
      action: "Retain",
      type: "retain"
    };
  }

  if (
    term.includes("webrtc") ||
    term.includes("voice ai") ||
    term.includes("workday") ||
    term.includes("salesforce")
  ) {
    return {
      label: "Specialist resource",
      action: "Retain / link",
      type: "retain"
    };
  }

  return {
    label: "Educational article",
    action: "Review for consolidation",
    type: "review"
  };
}

export default function QualifiedDiscovery({
  records
}: {
  records: Cell[][];
}) {
  const [expanded, setExpanded] = useState<number[]>([]);

  const grouped = clusters.map(cluster => {
    const terms = new Set(cluster.keywords.map(normalise));

    const rows = records
      .filter(row => terms.has(normalise(row[0])))
      .sort((a, b) => Number(b[6]) - Number(a[6]));

    const urls = Array.from(
      new Set(
        rows
          .map(row => String(row[8] ?? ""))
          .filter(url => url && safeUrl(url))
      )
    );

    return {
      ...cluster,
      rows,
      urls
    };
  });

  const toggle = (index: number) => {
    setExpanded(current =>
      current.includes(index)
        ? []
        : [index]
    );
  };

  return (
    <article className="cma-panel cma-opportunity-three">

      <div className="cma-finding cqd-finding">
        <small className="cma-eyebrow">Key finding</small>

        <p>
          ContextQA already ranks for a wide range of informational searches, but <strong>not all of these topics are equally relevant to the QA and engineering teams it wants to attract.</strong>
        </p>

        <p>
          We see an opportunity to build on existing visibility around regression testing, enterprise application testing, automation costs and AI agent testing by <strong>developing more comprehensive resources that address the challenges prospective customers face.</strong>
        </p>

        <p>
          This would involve <strong>consolidating overlapping articles, strengthening relevant existing content and identifying new topics</strong> with a clearer connection to ContextQA's offering.
        </p>
      </div>

      <div className="cqd-section">

        

        <div className="cqd-accordion">

          <div className="cqd-table-heading">
            <span>Content cluster</span>
            <span>Ranking records</span>
            <span>Details</span>
          </div>

          {grouped.map((cluster, index) => {
            const isOpen = expanded.includes(index);

            return (
              <div
                className={"cqd-cluster" + (isOpen ? " is-open" : "")}
                key={cluster.title}
              >

                <button
                  type="button"
                  className="cqd-cluster-trigger"
                  aria-expanded={isOpen}
                  aria-controls={"cqd-cluster-" + index}
                  onClick={() => toggle(index)}
                >
                  <div className="cqd-cluster-name">
                    <span className="cqd-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <strong>{cluster.title}</strong>
                      <small>{cluster.audience}</small>
                    </div>
                  </div>

                  <span className="cqd-keyword-count">
                    {cluster.rows.length}
                  </span>

                  <span className="cqd-expand">
                    {isOpen ? "Close" : "Expand"}
                    <ChevronDown size={14}/>
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="cqd-expanded"
                    id={"cqd-cluster-" + index}
                  >

                    
                    <div className="cqd-matrix-stats">

                      <div>
                        <small>Combined monthly keyword volume</small>
                        <strong>
                          {Array.from(
                            new Map(
                              cluster.rows.map(row => [
                                normalise(row[0]),
                                Number(row[6]) || 0
                              ])
                            ).values()
                          ).reduce((total, value) =>
                            total + value, 0
                          ).toLocaleString()}
                        </strong>
                      </div>

                      <div>
                        <small>Existing ranking pages</small>
                        <strong>{cluster.urls.length}</strong>
                      </div>

                    </div>

                    <div className="cqd-matrix-section">

                      <h4>Existing content and proposed treatment</h4>

                      <div className="cqd-table-wrap">
                        <table className="cqd-data-table cqd-matrix-table">
                          <thead>
                            <tr>
                              <th>Existing keyword / page</th>
                              <th>Vol.</th>
                              <th>Pos.</th>
                              <th>Action</th>
                            </tr>
                          </thead>

                          <tbody>
                            {cluster.rows.map((row, i) => {
                              const url = String(row[8] ?? "");
                              const treatment = pageTreatment(
                                url,
                                String(row[0])
                              );

                              return (
                                <tr key={i}>
                                  <td>
                                    <strong>{String(row[0])}</strong>

                                    {url && safeUrl(url) && (
                                      <a
                                        className="cqd-ranking-url"
                                        href={absoluteUrl(url)}
                                        target="_blank"
                                        rel="noreferrer"
                                        title={url}
                                      >
                                        {treatment.label}
                                        <ExternalLink size={11}/>
                                      </a>
                                    )}
                                  </td>

                                  <td>
                                    {row[6] == null
                                      ? "—"
                                      : Number(row[6]).toLocaleString()}
                                  </td>

                                  <td>
                                    {String(row[2] ?? "—")}
                                  </td>

                                  <td>
                                    <span className={
                                      "cqd-treatment " + treatment.type
                                    }>
                                      {treatment.action}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}

                            {!cluster.rows.length && (
                              <tr>
                                <td colSpan={4}>
                                  No matching records in the supplied export.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>

                    </div>

                    <div className="cqd-editorial-plan">

                      <small>PROPOSED CONTENT</small>

                      <h3>{editorialPlans[index].title}</h3>

                      <p>{editorialPlans[index].description}</p>

                      <div className="cqd-editorial-consolidation">
                        <strong>Content restructuring</strong>
                        <p>{editorialPlans[index].consolidation}</p>
                      </div>

                    </div>

                    <div className="cqd-matrix-bottom">

                      <div>
                        <h4>Supporting internal links</h4>

                        <div className="cqd-matrix-links">
                          {editorialPlans[index].links.map(page => (
                            <a
                              href={page.href}
                              key={page.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span>{page.label}</span>
                              <ExternalLink size={12}/>
                            </a>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4>Conversion objective</h4>

                        <p>{editorialPlans[index].conversion}</p>

                        <a
                          className="cqd-matrix-demo"
                          href="https://contextqa.com/book-a-demo/"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Book an enterprise demo
                          <ArrowRight size={14}/>
                        </a>
                      </div>

                    </div>

                  </div>
                )}

              </div>
            );
          })}

        </div>
      </div>

      </article>
  );
}
