"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { candidateSchema, TCandidate } from "@/schemas/candidate.schema";

export type CreateCandidateResponse = {
  success: boolean;
  message: string;
};

export const createCandidate = async (
  data: TCandidate,
  eventId: string,
): Promise<CreateCandidateResponse> => {
  const parsed = candidateSchema.safeParse(data);

  if (!parsed.success) return { success: false, message: "Invalid inputs" };

  const supabase = await createClient();

  const eventResult = await supabase
    .from("events")
    .select("id, name")
    .eq("id", eventId)
    .single();

  if (eventResult.error)
    return { success: false, message: eventResult.error.message };

  const candidateResult = await supabase
    .from("candidates")
    .insert({
      event_id: eventResult.data.id,
      name: parsed.data.name,
      roll_no: parsed.data.roll_no,
      category_id: parsed.data.category_id,
    })
    .select("id")
    .single();

  if (candidateResult.error)
    return { success: false, message: candidateResult.error.message };

  const splitted = data.photo.name.split(".");

  const photoResult = await supabase.storage
    .from("profile_pictures")
    .upload(
      `${eventResult.data.name.replace(" ", "_")}/${data.name.replace(" ", "_")}_${candidateResult.data.id}.${splitted[splitted.length - 1]}`,
      data.photo,
    );

  if (photoResult.error) {
    await supabase
      .from("candidates")
      .delete()
      .eq("id", candidateResult.data.id);
    return { success: false, message: photoResult.error.message };
  }

  const urlResult = supabase.storage
    .from("profile_pictures")
    .getPublicUrl(photoResult.data.path);

  const updatedResult = await supabase
    .from("candidates")
    .update({
      photo_url: urlResult.data.publicUrl,
      photo_path: photoResult.data.path,
    })
    .eq("id", candidateResult.data.id);

  if (updatedResult.error)
    return { success: false, message: updatedResult.error.message };

  revalidatePath("/admin/:id");

  return { success: true, message: "Candidate created successfully" };
};
