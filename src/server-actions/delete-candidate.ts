"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type DeleteCandidateResponse = {
  success: boolean;
  message: string;
};

export const deleteCandidate = async (
  id: string,
): Promise<DeleteCandidateResponse> => {
  const supabase = await createClient();

  const candidateResult = await supabase
    .from("candidates")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (candidateResult.error)
    return { success: false, message: candidateResult.error.message };

  if (candidateResult.data.photo_path) {
    const photoResult = await supabase.storage
      .from("profile_pictures")
      .remove([candidateResult.data.photo_path]);

    if (photoResult.error)
      return { success: false, message: photoResult.error.message };
  }

  revalidatePath("/admin/:id");

  return { success: true, message: "Candidate deleted successfully" };
};
