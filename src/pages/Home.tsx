import { ArrowRight, Search, Sparkles, FileText, Check, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import "./AuditLibrary.css";

const BOOKING_URL = "https://www.seo-growup.com/get-in-touch";
const seoTopics = [
  "Technical SEO", "Quick-win keywords", "Conversion optimisation",
  "AI search visibility", "Backlink analysis", "90-day roadmap"
];
const faqs = [
  {
    "question": "Is this B2B SaaS SEO audit example based on a real website?",
    "answer": "Yes. These sample audits are based on AttributeIQ, a B2B SaaS company specialising in marketing attribution software. The reports draw on website analysis, search performance data, competitor research and captured AI-generated responses."
  },
  {
    "question": "How does a GrowUp SEO audit differ from an automated audit report?",
    "answer": "A GrowUp SEO audit combines data from SEO tools with manual research and analysis. Rather than simply listing technical errors or generic recommendations, we assess the findings in the context of your product, target customers and commercial goals, explaining what needs to change and why."
  },
  {
    "question": "Will my SEO audit include the same level of detail as these examples?",
    "answer": "These sample reports demonstrate the depth and format of GrowUp's audit work. Your audit will be tailored to your website, product offering, target audience and competitive landscape. The specific areas covered will depend on the agreed scope of the audit."
  },
  {
    "question": "How much does a B2B SaaS SEO audit cost?",
    "answer": "Our comprehensive B2B SaaS SEO audits range from £1,500 to £3,500. If you need a more focused assessment, standalone AI search visibility audits start at £750 and content audits start at £950."
  },
  {
    "question": "How long does it take to complete an SEO audit?",
    "answer": "A comprehensive B2B SaaS SEO audit typically takes one to two weeks, depending on the size of your website and the depth of analysis required. Standalone AI search visibility audits usually take three days to a week, depending on the number of buyer prompts, AI platforms and competitors being analysed."
  },
  {
    "question": "What happens after I book an audit?",
    "answer": "We start with a discovery call to understand your product, target customers, current SEO performance and what prompted you to request an audit. From there, we agree on the areas to investigate, request access to relevant data and confirm the scope, pricing and delivery timeline before getting started."
  }
];


function AuditNav({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <a href="#audit-samples">Sample Audits</a>
      <a href="#audit-faqs">FAQs</a>
      <a href={BOOKING_URL} className="gal-outline-button">
        Book an Audit <ArrowRight size={17} aria-hidden="true" />
      </a>
    </nav>
  );
}
export default function Home() {
  return (
    <div className="gal-home">
      <header className="gal-nav">
        <div className="gal-container gal-nav-inner">
          <Link to="/" aria-label="GrowUp homepage">
            <img src="/images/growupblacklogotransparent.png" alt="GrowUp" className="gal-logo" />
          </Link>
          <AuditNav label="Main navigation" />
        </div>
      </header>
      <main>
        <section className="gal-hero">
          <div className="gal-container gal-hero-inner">
            <h1>See how we audit<br /> B2B SaaS websites.</h1>
         <p>Explore examples of our SEO, AI search visibility and content audits for B2B SaaS companies, complete with supporting data, competitor research and recommendations.</p>
            
            <a href="#audit-samples" className="gal-primary-button">
              Explore the audits <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
        <section id="audit-samples" className="gal-library">
          <div className="gal-container">
            <header className="gal-library-heading">
              <h2>Sample SEO Audits for B2B SaaS Companies</h2>
              <p>Take a closer look at our audit reports, from the initial research and performance analysis to specific recommendations and implementation roadmaps.</p>
            </header>
            <Link to="/samples/seo-audit" className="gal-featured gal-audit-card">
              <div className="gal-featured-main">
                <span className="gal-featured-label"><Search size={17} strokeWidth={1.8} aria-hidden="true" /> Featured Audit</span>
                <h3>Comprehensive SEO Audit</h3>
                <p className="gal-card-description">Explore a comprehensive B2B SaaS SEO audit example covering technical SEO, commercial keyword opportunities, website conversion and competitive visibility, with a prioritised 90-day roadmap.</p>
                
                <span className="gal-explore-link">Explore audit <ArrowRight size={20} aria-hidden="true" /></span>
              </div>
              <div className="gal-featured-scope">
                <h4>What's included</h4>
                <ul>{seoTopics.map(topic => (
                  <li key={topic}><Check size={19} strokeWidth={2.2} aria-hidden="true" /><span>{topic}</span></li>
                ))}</ul>
              </div>
            </Link>
            <div className="gal-card-grid">
              <Link to="/samples/ai-search-visibility-audit" className="gal-audit-card gal-specialist">
                <div className="gal-card-heading"><Sparkles size={28} strokeWidth={1.7} aria-hidden="true" /><h3>AI Search Visibility Audit</h3></div>
                <p className="gal-card-description">See an example of a B2B SaaS AI search visibility audit, covering brand mentions, competitor visibility and cited sources across ChatGPT, Gemini, Perplexity and Google AI Mode.</p>
                
                <span className="gal-explore-link">Explore audit <ArrowRight size={20} aria-hidden="true" /></span>
              </Link>
              <Link to="/samples/content-audit" className="gal-audit-card gal-specialist">
                <div className="gal-card-heading"><FileText size={28} strokeWidth={1.7} aria-hidden="true" /><h3>Content Audit</h3></div>
                <p className="gal-card-description">Explore a B2B SaaS content audit example with page-level performance assessments and recommendations on which content to optimise, consolidate or develop.</p>
                
                <span className="gal-explore-link">Explore audit <ArrowRight size={20} aria-hidden="true" /></span>
              </Link>
            </div>
          </div>
        </section>
        <section className="gal-booking">
          <div className="gal-container">
            <div className="gal-booking-panel">
              <h2>Get a clearer picture of your search<br /> performance and where to focus next.</h2>
              <a href={BOOKING_URL} className="gal-outline-button">Book an Audit <ArrowRight size={19} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
        <section id="audit-faqs" className="gal-faq">
          <div className="gal-container">
            <h2>FAQs</h2>
            <div className="gal-faq-list">
              {faqs.map(faq => (
                <details key={faq.question} name="growup-home-faq">
                  <summary><span>{faq.question}</span><Plus size={20} strokeWidth={1.9} aria-hidden="true" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="gal-footer">
        <div className="gal-container gal-footer-inner">
          <Link to="/" aria-label="GrowUp homepage"><img src="/images/growupblacklogotransparent.png" className="gal-logo" alt="GrowUp" /></Link>
          <AuditNav label="Footer navigation" />
        </div>
      </footer>
    </div>
  );
}
