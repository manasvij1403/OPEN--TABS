import Image from "next/image";
import { MONTHS } from "@/lib/types";

export function Hero({ totalEvents }: { totalEvents: number }) {
  return (
    <header className="relative overflow-hidden border-b border-borderlight bg-background">
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.06]"
        style={{ background: "#ab1d1d" }}
      />
      <div className="mx-auto max-w-8xl px-6 py-20 sm:py-28">
        <Image
          src="/logo.jpg"
          alt="Open Tabs logo"
          width={1080}
          height={1350}
          priority
          className="mb-6 h-20 w-auto rounded-xl object-contain sm:h-24"
        />
        <p className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Annual Business Fest &amp; Case Competition Calendar
        </p>
        <h1 className="mt-4 font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
          Open Tabs
        </h1>
        <p className="mt-3 font-heading text-xl font-semibold italic text-primary sm:text-2xl">
          Worth Closing 99 Others.
        </p>
        <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-ink/70">
          Discover India&apos;s top business fests, case competitions,
          hackathons and career opportunities&mdash;all organised month by
          month in one place.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {MONTHS.map((m) => (
            <a
              key={m}
              href={`#${m.toLowerCase()}`}
              className="rounded-full border border-borderlight bg-white px-3.5 py-1.5 font-body text-sm text-ink/70 transition-colors hover:border-primary hover:text-primary"
            >
              {m}
            </a>
          ))}
        </div>

        <p className="mt-8 font-body text-sm text-ink/40">
          {totalEvents} opportunities tracked across the year
        </p>
      </div>
    </header>
  );
}
