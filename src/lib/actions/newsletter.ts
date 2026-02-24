"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { newsletterSchema } from "@/lib/validators";

export async function subscribeNewsletter(formData: FormData) {
  const email = formData.get("email") as string;
  const country = (formData.get("country") as string) || null;

  const parsed = newsletterSchema.safeParse({ email, country });
  if (!parsed.success) {
    return { error: "Please enter a valid email address." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("newsletter_signups")
    .upsert({ email: parsed.data.email, country }, { onConflict: "email" });

  if (error) {
    console.error("Newsletter signup error:", error);
    return { error: "Something went wrong. Please try again." };
  }

  return { success: true };
}
