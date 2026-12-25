import { COMMERCIAL_ARTICLE_REVIEWS } from "./CommercialArticleAuditData";
import { pages as corePages, type Finding, type ReviewPage } from "./ConversionAuditData";

export type PriorityReviewFinding = Omit<Finding, "evidence"> & {
  evidence?: Finding["evidence"];
  evidenceNote?: string;
};
export type PriorityReviewPage = Omit<ReviewPage, "findings"> & {
  findings: PriorityReviewFinding[];
};

export const PRIORITY_ARTICLE_PATHS = COMMERCIAL_ARTICLE_REVIEWS.map(a => a.path);
export const PRIORITY_REVIEW_PAGES: PriorityReviewPage[] = [...corePages, ...COMMERCIAL_ARTICLE_REVIEWS];

export type PriorityPageType = "Homepage" | "Product pages" | "Pricing" | "Commercial articles";

export function priorityPageType(path: string): PriorityPageType {
  if (path === "/") return "Homepage";
  if (path === "/pricing") return "Pricing";
  if (path.startsWith("/blog/")) return "Commercial articles";
  return "Product pages";
}
