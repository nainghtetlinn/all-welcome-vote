"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export type ToggleEventState = {
  success: boolean;
  message: string;
};

export const toggleActive = async ({
  status,
  id,
}: {
  status: boolean;
  id: string;
}): Promise<ToggleEventState> => {
  const supabase = await createClient();

  const { error } = await supabase
    .from("events")
    .update({ active: !status })
    .eq("id", id)
    .select();

  if (error) return { success: false, message: error?.message };

  revalidatePath("/admin/:id");

  return { success: true, message: !status ? "Active" : "Inactive" };
};
