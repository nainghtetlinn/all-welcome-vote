"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type LogoutState = {
  success: boolean;
  message: string;
};

export async function logout(): Promise<LogoutState> {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) return { success: false, message: error.message };

  revalidatePath("/", "layout");

  return { success: true, message: "Logout successful" };
}
