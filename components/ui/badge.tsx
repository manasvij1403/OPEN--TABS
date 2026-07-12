import { cn } from "@/lib/utils";
import { Globe, Building2, Shuffle, CircleHelp } from "lucide-react";
import { EventMode } from "@/lib/types";

const modeConfig: Record<
  EventMode,
  { icon: React.ElementType; classes: string }
> = {
  Online: {
    icon: Globe,
    classes: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  Offline: {
    icon: Building2,
    classes: "bg-amber-50 text-amber-700 border-amber-200",
  },
  "Offline + Online": {
    icon: Shuffle,
    classes: "bg-blue-50 text-blue-700 border-blue-200",
  },
  TBA: {
    icon: CircleHelp,
    classes: "bg-gray-50 text-gray-600 border-gray-200",
  },
};

export function ModeBadge({ mode }: { mode: EventMode }) {
  const { icon: Icon, classes } = modeConfig[mode];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide",
        classes
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
      {mode}
    </span>
  );
}
