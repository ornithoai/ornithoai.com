"use server";

import { site } from "@/lib/site";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field-level errors, keyed by input name. */
  errors?: Record<string, string>;
  /** Echoed back so a failed submit doesn't wipe what the visitor typed. */
  values?: Record<string, string>;
};

const MAX = { name: 120, email: 200, phone: 40, organisation: 160, message: 4000 };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // Honeypot: real users never see this field, bots fill everything.
  if ((formData.get("website") as string)?.trim()) {
    return { status: "success", message: "Thanks — we'll be in touch shortly." };
  }

  const get = (key: string) => (formData.get(key) as string | null)?.trim() ?? "";
  const fields = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    organisation: get("organisation"),
    service: get("service"),
    message: get("message"),
  };

  const errors: Record<string, string> = {};
  if (!fields.name) errors.name = "Please tell us your name.";
  if (!fields.email) errors.email = "We need an email to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = "That email address doesn't look right.";
  if (!fields.message) errors.message = "Please add a few words about your project.";

  for (const [key, limit] of Object.entries(MAX)) {
    const value = fields[key as keyof typeof fields];
    if (value && value.length > limit) errors[key] = `Please keep this under ${limit} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
      values: fields,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  // Without mail credentials the form can't deliver anything — say so plainly
  // rather than showing a success message that quietly drops the enquiry.
  if (!apiKey || !from) {
    return {
      status: "error",
      message: `Our contact form isn't connected yet. Please email us directly at ${site.email} and we'll reply the same day.`,
      values: fields,
    };
  }

  const rows = [
    ["Name", fields.name],
    ["Email", fields.email],
    ["Phone", fields.phone || "—"],
    ["Organisation", fields.organisation || "—"],
    ["Interested in", fields.service || "—"],
  ]
    .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
    .join("");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: fields.email,
        subject: `New enquiry from ${fields.name}${fields.organisation ? ` — ${fields.organisation}` : ""}`,
        html: `${rows}<hr /><p style="white-space:pre-wrap">${escapeHtml(fields.message)}</p>`,
      }),
    });

    if (!res.ok) {
      console.error("Resend rejected the enquiry:", res.status, await res.text());
      return {
        status: "error",
        message: `Something went wrong sending your message. Please email ${site.email} directly.`,
        values: fields,
      };
    }
  } catch (error) {
    console.error("Failed to send enquiry:", error);
    return {
      status: "error",
      message: `Something went wrong sending your message. Please email ${site.email} directly.`,
      values: fields,
    };
  }

  return {
    status: "success",
    message: "Thanks — your enquiry is in. We'll get back to you within one business day.",
  };
}
