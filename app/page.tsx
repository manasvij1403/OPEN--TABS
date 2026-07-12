import { getEvents } from "@/lib/sheets";
import { Hero } from "@/components/Hero";
import { CalendarView } from "@/components/CalendarView";
import { Footer } from "@/components/Footer";

export const revalidate = 3600;

export default async function Home() {
  const events = await getEvents();

  return (
    <main className="min-h-screen bg-background">
      <Hero totalEvents={events.length} />

      {events.length === 0 && (
        <div className="mx-auto max-w-8xl px-6 py-16 text-center font-body text-ink/50">
          Couldn&apos;t load events from the spreadsheet right now. Please
          check the sheet is shared as &ldquo;Anyone with the link &mdash;
          Viewer&rdquo; and refresh.
        </div>
      )}

      <CalendarView events={events} />

      <Footer />
    </main>
  );
}
