import { CompetitionEvent } from "@/lib/types";
import { ModeBadge } from "@/components/ui/badge";
import { ArrowUpRight, Building, CalendarDays, Info } from "lucide-react";

export function EventCard({ event }: { event: CompetitionEvent }) {
  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-borderlight bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <ModeBadge mode={event.mode} />
          <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-ink/50">
            <CalendarDays className="h-3.5 w-3.5" strokeWidth={2.2} />
            {event.timeline}
          </span>
        </div>

        <h3 className="font-heading text-xl font-bold leading-snug text-ink">
          {event.name}
        </h3>

        <div className="mt-2 flex items-start gap-1.5 text-sm text-ink/60">
          <Building className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />
          <span className="font-body">{event.organisation}</span>
        </div>

        {event.note && (
          <div className="mt-2 flex items-start gap-1.5 text-xs text-primary/80">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span className="font-body italic">{event.note}</span>
          </div>
        )}
      </div>

      <div className="mt-6">
        {event.link ? (
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-hover"
          >
            Apply Now
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>
        ) : (
          <span className="inline-flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-full bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-400">
            Invite Only
          </span>
        )}
      </div>
    </div>
  );
}
