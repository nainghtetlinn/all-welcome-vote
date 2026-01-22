"use server";

import { revalidatePath } from "next/cache";

import { eventSchema, TEvent } from "@/schemas/event.schema";
import { createClient } from "@/lib/supabase/server";

export type CreateEventState = {
  success: boolean;
  message: string;
};

export async function createEvent(data: TEvent): Promise<CreateEventState> {
  const parsed = eventSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, message: "Invalid inputs" };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("events").insert({ ...parsed.data });

  if (error) return { success: false, message: error.message };

  revalidatePath("/admin", "layout");

  return { success: true, message: "Create event successfull" };
}
