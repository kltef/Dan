"use server";

import { business } from "@/lib/site";
import { PROJECT_TYPES, type EstimateState } from "./form-config";

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Delivery is configured through the environment so the form is not tied to a
 * single provider. See README.md — until one of these is set the form tells the
 * visitor to call rather than silently swallowing the enquiry.
 */
async function deliver(subject: string, body: string) {
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, body }),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return true;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (apiKey && to && from) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, text: body }),
    });
    if (!response.ok) throw new Error(`Resend responded ${response.status}`);
    return true;
  }

  return false;
}

export async function requestEstimate(
  _previous: EstimateState,
  data: FormData,
): Promise<EstimateState> {
  // Bots fill every field they find; people never see this one.
  if (field(data, "company")) {
    return {
      status: "success",
      message: "Thank you — we'll be in touch.",
      fieldErrors: {},
    };
  }

  const name = field(data, "name");
  const email = field(data, "email");
  const phone = field(data, "phone");
  const projectType = field(data, "projectType");
  const message = field(data, "message");

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  }
  if (!email && !phone) {
    fieldErrors.email =
      "Add an email address or a phone number so we can reply.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = "That email address does not look right.";
  }
  if (phone && phone.replace(/\D/g, "").length < 10) {
    fieldErrors.phone = "Please enter a 10-digit phone number.";
  }
  if (
    projectType &&
    !(PROJECT_TYPES as readonly string[]).includes(projectType)
  ) {
    fieldErrors.projectType = "Please choose one of the listed project types.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Tell us a little more about the project.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors,
    };
  }

  const body = [
    `Name: ${name}`,
    `Email: ${email || "—"}`,
    `Phone: ${phone || "—"}`,
    `Project: ${projectType || "—"}`,
    "",
    message,
  ].join("\n");

  try {
    const delivered = await deliver(
      `Estimate request — ${name}${projectType ? ` (${projectType})` : ""}`,
      body,
    );

    if (!delivered) {
      return {
        status: "error",
        message: `This form is not connected to an inbox yet. Please call ${business.phone} and we will take the details over the phone.`,
        fieldErrors: {},
      };
    }

    return {
      status: "success",
      message:
        "Thank you — your request is in. We usually reply within one business day.",
      fieldErrors: {},
    };
  } catch (error) {
    console.error("Estimate request failed to send", error);
    return {
      status: "error",
      message: `Something went wrong sending that. Please call ${business.phone} and we will take the details over the phone.`,
      fieldErrors: {},
    };
  }
}
