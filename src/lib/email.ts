import { Resend } from "resend";
import type {
  ContactInput,
  QuoteInput,
  ServicePlanInput,
  VacancyApplicationInput,
} from "./validators";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const toEmail = process.env.CONTACT_TO_EMAIL ?? "info@alliedforcegroup.com";
const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

async function sendEmail(
  subject: string,
  html: string,
  attachments?: { filename: string; content: Buffer }[]
) {
  if (!resend) {
    console.warn("RESEND_API_KEY not set — email not sent:", subject);
    return { success: true as const, mocked: true };
  }

  const { error } = await resend.emails.send({
    from: `Allied Force Group <${fromEmail}>`,
    to: [toEmail],
    cc: process.env.CONTACT_CC_EMAIL ? [process.env.CONTACT_CC_EMAIL] : undefined,
    subject,
    html,
    attachments: attachments?.map((file) => ({
      filename: file.filename,
      content: file.content,
    })),
  });

  if (error) throw new Error(error.message);
  return { success: true as const, mocked: false };
}

export async function sendServicePlanEmail(data: ServicePlanInput) {
  const html = `
    <h2>New Service Plan Request</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Service:</strong> ${data.service}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message}</p>
  `;
  return sendEmail(`Service Plan Request — ${data.service}`, html);
}

export async function sendContactEmail(data: ContactInput) {
  const html = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Company:</strong> ${data.company ?? ""}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Service:</strong> ${data.service}</p>
    <p><strong>Location:</strong> ${data.location ?? ""}</p>
    <p><strong>Number of sites:</strong> ${data.sites ?? ""}</p>
    <p><strong>Source page:</strong> ${data.source ?? ""}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message}</p>
  `;
  return sendEmail(`Contact: ${data.service}`, html);
}

export async function sendQuoteEmail(
  data: QuoteInput,
  attachment?: { filename: string; content: Buffer }
) {
  const html = `
    <h2>New Quote Request</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Company:</strong> ${data.company}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Service:</strong> ${data.service}</p>
    <p><strong>Sector:</strong> ${data.sector ?? ""}</p>
    <p><strong>Location:</strong> ${data.location}</p>
    <p><strong>Number of sites:</strong> ${data.sites ?? ""}</p>
    <p><strong>Start date:</strong> ${data.startDate ?? ""}</p>
    <p><strong>Frequency:</strong> ${data.frequency ?? ""}</p>
    <p><strong>Source page:</strong> ${data.source ?? ""}</p>
    <p><strong>Requirements:</strong></p>
    <p>${data.message}</p>
  `;
  return sendEmail(
    `Quote request — ${data.service}`,
    html,
    attachment ? [attachment] : undefined
  );
}

export async function sendVacancyApplicationEmail(data: VacancyApplicationInput) {
  const html = `
    <h2>New Vacancy Application</h2>
    <p><strong>Full Name:</strong> ${data.fullName}</p>
    <p><strong>Contact Number:</strong> ${data.contactNumber}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Postcode:</strong> ${data.postcode}</p>
    <p><strong>Applying For:</strong> ${data.applyingFor}</p>
  ${
    data.message
      ? `<p><strong>Message:</strong></p><p>${data.message}</p>`
      : "<p><strong>Message:</strong> (none)</p>"
  }
  `;
  return sendEmail(`Vacancy Application — ${data.applyingFor}`, html);
}
