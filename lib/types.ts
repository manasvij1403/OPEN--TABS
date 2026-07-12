export type EventMode = "Online" | "Offline" | "Offline + Online" | "TBA";

export interface CompetitionEvent {
  id: string;
  name: string;
  organisation: string;
  timeline: string; // raw display value e.g. "August" or "Dec – Jan"
  mode: EventMode;
  link: string;
  note?: string; // e.g. "Invite-only", "Travel & stay sponsored"
}

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;
