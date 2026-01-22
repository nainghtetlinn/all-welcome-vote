"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type DeleteEventState = {
  success: boolean;
  message: string;
};

export const deleteEvent = async (id: string): Promise<DeleteEventState> => {
  const supabase = await createClient();

  const { error } = await supabase.from("events").delete().eq("id", id);

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin", "layout");

  return { success: true, message: "Event deleted successfully" };
};
