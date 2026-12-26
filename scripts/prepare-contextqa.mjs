import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const title = "ContextQA SEO Growth Opportunity Review | GrowUp";
const description = "A tailored review of ContextQA's search opportunities, content improvements, 30-day implementation priorities and proposed SEO investment.";
const url = "https://audits.seo-growup.com/clients/contextqa/";

let html = readFileSync("dist/index.html", "utf8");

html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "");

html = html.replace(/<meta\b[^>]*>/gi, tag => {
  return /\b(?:name|property)\s*=\s*["'](?:description|robots|og:title|og:description|og:url|twitter:title|twitter:description)["']/i.test(tag)
    ? ""
    : tag;
});

html = html.replace(/<link\b[^>]*>/gi, tag => {
  return /\brel\s*=\s*["']canonical["']/i.test(tag)
    ? ""
    : tag;
});

html = html.replace("</head>", `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="noindex, nofollow" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <link rel="canonical" href="${url}" />
</head>`);

mkdirSync("dist/clients/contextqa", { recursive: true });

writeFileSync("dist/clients/contextqa/index.html", html);

console.log("ContextQA static metadata generated.");
