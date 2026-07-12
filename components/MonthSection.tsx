import { CompetitionEvent } from "@/lib/types";
import { EventCard } from "@/components/EventCard";

export function MonthSection({
  month,
  events,
}: {
  month: string;
  events: CompetitionEvent[];
}) {
  return (
    <section id={month.toLowerCase()} className="scroll-mt-24 py-14">
      <div className="mx-auto max-w-8xl px-6">
        <div className="mb-8 flex items-baseline gap-4 border-b border-borderlight pb-4">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {month}
          </h2>
          <span className="font-body text-sm text-ink/40">
            {events.length} {events.length === 1 ? "event" : "events"}
          </span>
        </div>

        {events.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="font-body text-ink/40">
            No events listed yet for {month}. Check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
