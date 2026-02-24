"use server";

import { contactSchema } from "@/lib/validators";

export async function submitContactForm(formData: FormData) {
  const data = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    subject: formData.get("subject") as string,
    message: formData.get("message") as string,
  };

  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid form data." };
  }

  // In production, this would send an email or store in a support system
  // For now, we log and return success
  console.log("Contact form submission:", parsed.data);

  return { success: true };
}
