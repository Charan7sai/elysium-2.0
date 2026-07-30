import PageShell from "@/components/PageShell";
import SectionHeader from "@/components/SectionHeader";
import EventCard from "@/components/EventCard";
import { eventsData } from "@/data/eventsData";

export default function EventsPage() {
  return (
    <PageShell id="events" flush>
      <SectionHeader title="The Arena Awaits" />
      {eventsData.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
      <div className="h-px bg-purple-primary/10" />
    </PageShell>
  );
}
