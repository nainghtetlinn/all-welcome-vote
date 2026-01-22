"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, TLogin } from "@/schemas/login.schema";

export type LoginState = {
  success: boolean;
  message: string;
};

export async function login(
  data: TLogin,
  captchaToken: string,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, message: "Invalid credentials" };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    ...parsed.data,
    options: { captchaToken },
  });

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/admin", "layout");

  return { success: true, message: "Login successful" };
}
