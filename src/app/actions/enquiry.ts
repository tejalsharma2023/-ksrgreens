"use server";

import { enquiry } from "@/content/home";

/**
 * Sends an enquiry to the existing Contact Form 7 form on ksrgreens.in through
 * its public REST endpoint, so enquiries reach the same inbox as before.
 * The CF7 form requires name, email and phone; configuration and preferred
 * time are added to the message field.
 */

export type EnquiryField = "name" | "phone" | "email" | "configuration" | "contactTime";

export interface EnquiryState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<EnquiryField, string>>;
  values: Partial<Record<EnquiryField, string>>;
}

const WP_API_URL = (process.env.WORDPRESS_API_URL ?? "https://ksrgreens.in/wp-json/wp/v2").replace(/\/$/, "");
const CF7_FORM_ID = process.env.WORDPRESS_CF7_FORM_ID ?? "4190";
const CF7_ENDPOINT = `${WP_API_URL.replace(/\/wp\/v2$/, "")}/contact-form-7/v1/contact-forms/${CF7_FORM_ID}/feedback`;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function read(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s()-]/g, "");
  const match = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(digits);
  return match ? `+91 ${match[1]}` : null;
}

interface Cf7Response {
  status?: string;
  message?: string;
  invalid_fields?: { field?: string; message?: string }[];
}

export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = {
    name: read(formData, "name"),
    phone: read(formData, "phone"),
    email: read(formData, "email"),
    configuration: read(formData, "configuration"),
    contactTime: read(formData, "contactTime"),
  };

  // Honeypot: real visitors never see or fill this field.
  if (read(formData, "company")) {
    return { status: "success", message: "Thank you. Our team will contact you shortly.", fieldErrors: {}, values: {} };
  }

  const fieldErrors: EnquiryState["fieldErrors"] = {};
  if (values.name.length < 2 || values.name.length > 80) fieldErrors.name = "Please enter your full name.";
  const phone = normalisePhone(values.phone);
  if (!phone) fieldErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (!EMAIL_PATTERN.test(values.email) || values.email.length > 120) fieldErrors.email = "Please enter a valid email address.";
  if (values.configuration && !(enquiry.configurations as readonly string[]).includes(values.configuration)) {
    fieldErrors.configuration = "Please choose a configuration from the list.";
  }
  if (values.contactTime && !(enquiry.contactTimes as readonly string[]).includes(values.contactTime)) {
    fieldErrors.contactTime = "Please choose a time from the list.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const message = [
    "Enquiry from the KSR Greens website.",
    `Preferred configuration: ${values.configuration || "Not specified"}`,
    `Preferred time to connect: ${values.contactTime || "Not specified"}`,
  ].join("\n");

  const body = new FormData();
  body.set("_wpcf7", CF7_FORM_ID);
  body.set("_wpcf7_version", "6.0.3");
  body.set("_wpcf7_locale", "en_GB");
  body.set("_wpcf7_unit_tag", `wpcf7-f${CF7_FORM_ID}-o1`);
  body.set("_wpcf7_container_post", "0");
  body.set("your-name", values.name);
  body.set("your-email", values.email);
  body.set("tel-652", phone ?? values.phone);
  body.set("your-message", message);

  try {
    const response = await fetch(CF7_ENDPOINT, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
    const result = (await response.json().catch(() => ({}))) as Cf7Response;

    if (response.ok && result.status === "mail_sent") {
      return {
        status: "success",
        message: "Thank you. Our team will contact you shortly.",
        fieldErrors: {},
        values: {},
      };
    }

    console.error("[enquiry] Contact Form 7 did not send the enquiry:", response.status, result.status, result.message);
  } catch (error) {
    console.error("[enquiry] Contact Form 7 request failed:", error);
  }

  return {
    status: "error",
    message: "We couldn't send your enquiry just now. Please call +91 78338 68686 or email sales@ksrhomes.com.",
    fieldErrors: {},
    values,
  };
}
