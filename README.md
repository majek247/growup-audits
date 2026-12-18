# GrowUp — Audit Library

A dedicated platform for B2B SaaS sample audits and private client audit reports.

Production domain:
https://audits.seo-growup.com

## Audit types

- SEO audit
- Content audit
- AI search visibility audit
- Technical SEO audit
- Conversion audit

## Routes

- /samples
- /samples/:auditType
- /clients/:companyName
- /clients/:companyName/:auditType

## Design reference

The existing Ben SEO plan is preserved at:

/samples/thanksben

## Technology

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS

## Local development

npm install
npm run dev

## Production build

npm run build

## Client access

Private client reports require server-side authentication
and client-specific access permissions before deployment.
