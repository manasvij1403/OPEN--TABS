"use client";

import { EventMode, MONTHS } from "@/lib/types";
import { ListFilter } from "lucide-react";

const MODES: (EventMode | "All Modes")[] = [
  "All Modes",
  "Online",
  "Offline",
  "Offline + Online",
];

export function FilterBar({
  selectedMonth,
  selectedMode,
  onMonthChange,
  onModeChange,
}: {
  selectedMonth: string;
  selectedMode: string;
  onMonthChange: (v: string) => void;
  onModeChange: (v: string) => void;
}) {
  const selectClasses =
    "w-full appearance-none rounded-full border border-borderlight bg-white px-4 py-2.5 pr-9 font-body text-sm text-ink transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-auto";

  return (
    <div className="sticky top-0 z-10 border-b border-borderlight bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-8xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center">
        <span className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-ink/60">
          <ListFilter className="h-4 w-4 text-primary" strokeWidth={2.2} />
          Filter
        </span>

        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className={selectClasses}
            aria-label="Filter by month"
          >
            <option value="All Months">All Months</option>
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <select
            value={selectedMode}
            onChange={(e) => onModeChange(e.target.value)}
            className={selectClasses}
            aria-label="Filter by mode"
          >
            {MODES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {(selectedMonth !== "All Months" || selectedMode !== "All Modes") && (
          <button
            onClick={() => {
              onMonthChange("All Months");
              onModeChange("All Modes");
            }}
            className="font-body text-sm font-semibold text-primary underline-offset-2 hover:underline sm:ml-auto"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
