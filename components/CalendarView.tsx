"use client";

import { useMemo, useState } from "react";
import { CompetitionEvent, MONTHS } from "@/lib/types";
import { groupByMonth } from "@/lib/grouping";
import { FilterBar } from "@/components/FilterBar";
import { MonthSection } from "@/components/MonthSection";

export function CalendarView({ events }: { events: CompetitionEvent[] }) {
  const [selectedMonth, setSelectedMonth] = useState("All Months");
  const [selectedMode, setSelectedMode] = useState("All Modes");

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const modeMatch =
        selectedMode === "All Modes" || ev.mode === selectedMode;
      return modeMatch;
    });
  }, [events, selectedMode]);

  const grouped = useMemo(() => groupByMonth(filteredEvents), [filteredEvents]);

  const monthsToShow: readonly string[] =
    selectedMonth === "All Months" ? MONTHS : [selectedMonth];

  const totalVisible = monthsToShow.reduce(
    (sum, m) => sum + grouped[m].length,
    0
  );

  return (
    <>
      <FilterBar
        selectedMonth={selectedMonth}
        selectedMode={selectedMode}
        onMonthChange={setSelectedMonth}
        onModeChange={setSelectedMode}
      />

      {totalVisible === 0 && (
        <div className="mx-auto max-w-8xl px-6 py-16 text-center font-body text-ink/50">
          No events match these filters yet. Try a different month or mode.
        </div>
      )}

      <div className="divide-y divide-borderlight">
        {monthsToShow.map((month) => (
          <MonthSection key={month} month={month} events={grouped[month]} />
        ))}
      </div>
    </>
  );
}
