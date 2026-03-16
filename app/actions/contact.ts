"use server";

export async function submitContactForm(formData: FormData) {
  // Mock server action for contact form
  const name = formData.get("name");
  const phone = formData.get("phone");
  const subject = formData.get("subject");
  const message = formData.get("message");

  // In a real app, you would send an email or save to a database here
  console.log("Form Submitted:", { name, phone, subject, message });

  // Simulate remote network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return { success: true, message: "Message sent successfully" };
}
