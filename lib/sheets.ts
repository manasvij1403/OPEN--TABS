import { CompetitionEvent, EventMode, MONTHS } from "./types";
import { getSeedEvents } from "./data";
export { monthsForTimeline, groupByMonth } from "./grouping";

// ---- CONFIGURE YOUR SOURCE SHEET HERE ----
// Set env vars in Vercel: SHEET_ID and SHEET_GID (gid of the tab holding event data).
const SHEET_ID =
  process.env.SHEET_ID || "1RldOL0zurmQlvxYlvKO_ACywbP_XHH93BxwQeSU7B-E";
const SHEET_GID = process.env.SHEET_GID || "563267557";

const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;

/** Parses CSV text into rows, handling quoted commas/newlines. */
function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else {
      if (char === '"') inQuotes = true;
      else if (char === ",") {
        row.push(field);
        field = "";
      } else if (char === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else if (char === "\r") {
        // skip
      } else field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

function normalizeHeader(h: string): string {
  return h.trim().toLowerCase().replace(/[^a-z]/g, "");
}

function findColumn(headers: string[], candidates: string[]): number {
  const normalized = headers.map(normalizeHeader);
  for (const candidate of candidates) {
    const idx = normalized.findIndex((h) => h.includes(candidate));
    if (idx !== -1) return idx;
  }
  return -1;
}

function normalizeMode(raw: string): EventMode {
  const clean = raw.trim().toLowerCase();
  if (clean.includes("hybrid") || (clean.includes("online") && clean.includes("offline")))
    return "Offline + Online";
  if (clean.includes("online")) return "Online";
  if (clean.includes("offline") || clean.includes("in-person") || clean.includes("in person"))
    return "Offline";
  return "TBA";
}

function normalizeLink(raw: string): string {
  const clean = raw.trim();
  if (!clean) return "";
  if (/^https?:\/\//i.test(clean)) return clean;
  if (clean.includes(".") && !clean.includes(" ")) return `https://${clean}`;
  return clean;
}

/** Turns "Dec-Jan" / "Feb–March" / "Aug" into a clean display string like "Dec – Jan". */
function cleanTimeline(raw: string): string {
  const parts = raw
    .split(/[-–—]| to /i)
    .map((p) => p.trim())
    .filter(Boolean);
  const full = parts.map((p) => {
    const match = MONTHS.find((m) => m.toLowerCase().startsWith(p.toLowerCase().slice(0, 3)));
    return match || p;
  });
  return full.join(" – ") || raw.trim();
}

async function fetchSheetEvents(): Promise<CompetitionEvent[]> {
  try {
    const res = await fetch(CSV_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];

    const rows = parseCSV(await res.text());
    if (rows.length < 2) return [];

    const headers = rows[0];
    const nameCol = findColumn(headers, ["competition", "event", "name"]);
    const orgCol = findColumn(headers, [
      "hostingorganisation",
      "hostingorganization",
      "organisation",
      "organization",
      "host",
    ]);
    const timelineCol = findColumn(headers, ["timeline", "month"]);
    const modeCol = findColumn(headers, ["mode", "online", "offline"]);
    const linkCol = findColumn(headers, [
      "registrationlink",
      "officiallink",
      "link",
      "url",
      "apply",
    ]);

    const events: CompetitionEvent[] = [];
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const name = nameCol !== -1 ? (r[nameCol] || "").trim() : "";
      if (!name) continue;

      const organisation = orgCol !== -1 ? (r[orgCol] || "").trim() : "";
      const timelineRaw = timelineCol !== -1 ? (r[timelineCol] || "").trim() : "";
      const modeRaw = modeCol !== -1 ? (r[modeCol] || "").trim() : "";
      const linkRaw = linkCol !== -1 ? (r[linkCol] || "").trim() : "";

      events.push({
        id: `${name}-${i}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name,
        organisation: organisation || "Organisation TBA",
        timeline: cleanTimeline(timelineRaw),
        mode: normalizeMode(modeRaw),
        link: normalizeLink(linkRaw),
      });
    }
    return events;
  } catch (err) {
    console.error("Error reading spreadsheet:", err);
    return [];
  }
}

/** Live sheet is the source of truth; local seed data is the automatic fallback. */
export async function getEvents(): Promise<CompetitionEvent[]> {
  const sheetEvents = await fetchSheetEvents();
  return sheetEvents.length > 0 ? sheetEvents : getSeedEvents();
}
