import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { EventDetailsHeader } from "./_components/event-details-header";

const EventDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id: name } = await params;

  const supabase = await createClient();

  const eventResult = await supabase
    .from("events")
    .select()
    .eq("name", name)
    .single();

  const candidateResults = await supabase
    .from("candidates")
    .select()
    .eq("event_id", eventResult.data!.id);

  if (eventResult.error || candidateResults.error) redirect("/error");

  return (
    <div className="p-4 space-y-8">
      <EventDetailsHeader event={eventResult.data} />
    </div>
  );
};

export default EventDetailsPage;
