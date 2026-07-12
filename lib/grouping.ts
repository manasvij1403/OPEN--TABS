import { CompetitionEvent, MONTHS } from "./types";

/** Resolves which month sections (1 or 2) a timeline string belongs in. */
export function monthsForTimeline(timeline: string): string[] {
  const parts = timeline
    .split(/[-–—]| to /i)
    .map((p) => p.trim())
    .filter(Boolean);
  const resolved = parts
    .map((p) => MONTHS.find((m) => m.toLowerCase().startsWith(p.toLowerCase().slice(0, 3))))
    .filter((m): m is (typeof MONTHS)[number] => Boolean(m));
  return resolved.length > 0 ? resolved : [];
}

export function groupByMonth(
  events: CompetitionEvent[]
): Record<string, CompetitionEvent[]> {
  const grouped: Record<string, CompetitionEvent[]> = {};
  for (const month of MONTHS) grouped[month] = [];

  for (const ev of events) {
    for (const m of monthsForTimeline(ev.timeline)) grouped[m].push(ev);
  }
  return grouped;
}
