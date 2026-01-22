import SubmitBtn from "./_components/submit-btn";
import Vote from "./_components/vote";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

const VotingPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const supabase = await createClient();

  const event = await supabase
    .from("events")
    .select("*, candidates(*)")
    .eq("name", id)
    .eq("active", true)
    .single();

  const categories = await supabase.from("categories").select();

  if (event.error || !event.data || categories.error) redirect("/error");

  return (
    <>
      <section className="space-y-2 px-4 mt-4">
        {categories.data.map((category) => (
          <Vote
            key={category.id}
            category={category}
            candidates={event.data.candidates.filter(
              (c) => c.category_id === category.id,
            )}
          />
        ))}

        <div className="flex justify-end">
          <SubmitBtn
            categories={categories.data}
            eventId={event.data.id}
          />
        </div>
      </section>
    </>
  );
};

export default VotingPage;
