"use server";

import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  values?: { name: string; email: string; message: string };
};

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field, bots do.
  if (clean(formData.get("website"), 100)) {
    return { status: "success", message: "Thanks — message sent!" };
  }

  const name = clean(formData.get("name"), 80).replace(/[\r\n]+/g, " ");
  const email = clean(formData.get("email"), 120);
  const message = clean(formData.get("message"), 4000);
  const values = { name, email, message };

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in every field.", values };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "That email address looks off.",
      values,
    };
  }
  if (message.length < 10) {
    return {
      status: "error",
      message: "Tell me a little more — at least a sentence.",
      values,
    };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "mashrurkabirriyan@gmail.com";
  if (!key) {
    console.error("RESEND_API_KEY is not set");
    return {
      status: "error",
      message: "Email isn't configured yet — please write to me directly.",
      values,
    };
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("Resend error:", error);
      return {
        status: "error",
        message: "Couldn't send that just now. Please try again or email me.",
        values,
      };
    }
    return { status: "success", message: "Sent! I'll reply within a day." };
  } catch (err) {
    console.error("Contact form failed:", err);
    return {
      status: "error",
      message: "Something went wrong. Please try again or email me.",
      values,
    };
  }
}
