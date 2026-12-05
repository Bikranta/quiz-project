import { personalities, type Personality, type PersonalityId } from "./quiz-data";

export type ScoredPersonality = Personality & { count: number; percent: number };

export type QuizResult = {
  ranked: ScoredPersonality[]; // all personalities, highest first
  leaders: ScoredPersonality[]; // one, or several on a tie
};

/**
 * Tally answers into whole-number percentages that always add up to 100.
 * Uses the largest-remainder method so rounding never produces 99% or 101%.
 */
export function scoreQuiz(answers: PersonalityId[]): QuizResult {
  const ids = Object.keys(personalities) as PersonalityId[];
  const total = answers.length || 1;

  const counts = ids.map((id) => ({
    id,
    count: answers.filter((a) => a === id).length,
  }));

  const exact = counts.map((c) => ({ ...c, raw: (c.count / total) * 100 }));
  const floored = exact.map((c) => ({ ...c, percent: Math.floor(c.raw) }));
  let remainder = 100 - floored.reduce((sum, c) => sum + c.percent, 0);

  [...floored]
    // Biggest leftover fraction first; among equal fractions, favor smaller counts
    // so e.g. 4/1/1 shows 66/17/17 rather than 67/17/16.
    .sort((a, b) => b.raw - Math.floor(b.raw) - (a.raw - Math.floor(a.raw)) || a.count - b.count)
    .forEach((c) => {
      if (remainder > 0) {
        c.percent += 1;
        remainder -= 1;
      }
    });

  const ranked: ScoredPersonality[] = floored
    .map((c) => ({ ...personalities[c.id], count: c.count, percent: c.percent }))
    .sort((a, b) => b.count - a.count || ids.indexOf(a.id) - ids.indexOf(b.id));

  const topCount = ranked[0].count;
  const leaders = ranked.filter((p) => p.count === topCount);

  return { ranked, leaders };
}
