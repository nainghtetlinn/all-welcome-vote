"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { eventSchema, TEvent } from "@/schemas/event.schema";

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

  return { success: true, message: "Event created successfully" };
}
