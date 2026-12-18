// Illustrative planning assumptions, not measured keyword-tool metrics.
// The opportunity scores are editorial assessments of commercial intent,
// existing search exposure, ranking potential and ease of implementation.
// These numbers must be replaced by validated keyword research for a client audit.
export type CompetitorEstimate = {
  volume: number;
  difficulty: number;
  opportunity: number;
};

export const COMPETITOR_ESTIMATES: Record<string, CompetitorEstimate> = {
  "cometly alternatives": { volume: 2400, difficulty: 32, opportunity: 96 },
  "ruler analytics alternatives": { volume: 210, difficulty: 24, opportunity: 92 },
  "buyer intent software": { volume: 1300, difficulty: 54, opportunity: 90 },
  "dreamdata alternatives": { volume: 260, difficulty: 33, opportunity: 89 },
  "hockeystack alternatives": { volume: 320, difficulty: 38, opportunity: 88 },
  "marketing attribution platform": { volume: 720, difficulty: 51, opportunity: 88 },
  "hockeystack pricing": { volume: 390, difficulty: 30, opportunity: 87 },
  "bizible pricing": { volume: 90, difficulty: 26, opportunity: 86 },
  "content marketing roi attribution software": { volume: 70, difficulty: 24, opportunity: 86 },
  "b2b marketing attribution software": { volume: 390, difficulty: 48, opportunity: 85 },
  "dreamdata vs hockeystack for b2b attribution": { volume: 50, difficulty: 23, opportunity: 85 },
  "revenue attribution software": { volume: 480, difficulty: 45, opportunity: 84 },
  "multi channel attribution vendors": { volume: 70, difficulty: 32, opportunity: 83 },
  "board ready reporting": { volume: 110, difficulty: 27, opportunity: 83 },
  "bizible alternatives": { volume: 90, difficulty: 29, opportunity: 82 },
  "what is the best calibermind alternative for b2b marketing attribution?": { volume: 20, difficulty: 22, opportunity: 82 },
  "pipeline attribution software": { volume: 90, difficulty: 35, opportunity: 81 },
  "dreamdata pricing": { volume: 140, difficulty: 28, opportunity: 81 },
  "lead attribution software for marketing": { volume: 40, difficulty: 31, opportunity: 80 },
  "ga4 multi touch attribution": { volume: 110, difficulty: 36, opportunity: 78 },
};

export function difficultyLabel(value: number) {
  return value < 30 ? "Low" : value < 45 ? "Moderate" : "Hard";
}
