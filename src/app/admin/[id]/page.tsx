import CandidatesCarousel from "./_components/candidates-carousel";
import { CreateCandidateBtn } from "./_components/create-candidate-btn";
import { EventDetailsHeader } from "./_components/event-details-header";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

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

  const categoryResults = await supabase.from("categories").select();

  if (eventResult.error || candidateResults.error || categoryResults.error)
    redirect("/error");

  return (
    <div className="p-4 space-y-8">
      <EventDetailsHeader event={eventResult.data} />

      <section className="space-y-2">
        <h4 className="font-bold text-lg">Create Candidate</h4>
        <CreateCandidateBtn
          categories={categoryResults.data}
          eventId={eventResult.data.id}
        />
      </section>

      <section className="space-y-2">
        <h4 className="font-bold text-lg">Candidates</h4>
        <CandidatesCarousel
          categories={categoryResults.data}
          candidates={candidateResults.data}
        />
      </section>
    </div>
  );
};

export default EventDetailsPage;
