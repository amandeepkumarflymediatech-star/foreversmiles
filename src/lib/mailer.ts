import nodemailer from "nodemailer";

export interface InquiryPayload {
  source: string;
  name: string;
  email: string;
  phone: string;
  treatment?: string;
  message?: string;
}

export class SmtpConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SmtpConfigError";
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSourceLabel(source: string): string {
  switch (source) {
    case "homepage-consultation":
      return "Homepage Consultation Booking";
    case "contact-page":
      return "Contact Us Page";
    case "blog-details-page":
      return "Blog Page Consultation";
    default:
      return source || "Website Inquiry";
  }
}

function createTransporter() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    throw new SmtpConfigError(
      "SMTP credentials are not configured. Set SMTP_USER and SMTP_PASS in .env.local."
    );
  }

  return {
    transporter: nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    }),
    user,
  };
}

export async function sendInquiryEmail(inquiry: InquiryPayload): Promise<void> {
  const { transporter, user } = createTransporter();

  const from = process.env.MAIL_FROM?.trim() || `Forever Smiles <${user}>`;
  const to = process.env.MAIL_TO?.trim() || "dritanshu@gmail.com";
  const sourceLabel = getSourceLabel(inquiry.source);
  const treatmentText = inquiry.treatment?.trim() || "Not specified";
  const messageText = inquiry.message?.trim() || "No message provided";

  const subject = `[Forever Smiles] ${sourceLabel} from ${inquiry.name}`;

  const textBody = [
    `New inquiry received from Forever Smiles website`,
    ``,
    `Source: ${sourceLabel}`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone}`,
    `Treatment: ${treatmentText}`,
    `Message:`,
    messageText,
    ``,
    `Submitted At: ${new Date().toISOString()}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #003A30; color: #ffffff; padding: 20px 24px; border-bottom: 4px solid #C7E738;">
        <h2 style="margin: 0; font-size: 20px; font-weight: 600;">Forever Smiles Dental Clinic</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #C7E738;">${escapeHtml(sourceLabel)}</p>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #1f2937;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: 700; width: 130px; color: #003A30;">Name:</td>
            <td style="padding: 8px 0;">${escapeHtml(inquiry.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #003A30;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(inquiry.email)}">${escapeHtml(inquiry.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #003A30;">Phone:</td>
            <td style="padding: 8px 0;"><a href="tel:${escapeHtml(inquiry.phone)}">${escapeHtml(inquiry.phone)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #003A30;">Treatment:</td>
            <td style="padding: 8px 0;">${escapeHtml(treatmentText)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; vertical-align: top; color: #003A30;">Message:</td>
            <td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(messageText)}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: inquiry.email,
    subject,
    text: textBody,
    html: htmlBody,
  });

  if (process.env.MAIL_SEND_PATIENT_CONFIRMATION === "true") {
    await transporter.sendMail({
      from,
      to: inquiry.email,
      subject: "Thank you for contacting Forever Smiles Dental Clinic",
      text: [
        `Dear ${inquiry.name},`,
        ``,
        `Thank you for reaching out to Forever Smiles Dental Clinic & Implant Centre.`,
        `We have received your request regarding "${treatmentText}" and our team will contact you shortly.`,
        ``,
        `For urgent assistance, please call +91 9888855333 or +91 9996479555.`,
        ``,
        `Warm regards,`,
        `Forever Smiles Dental Clinic`,
        `College Road, Near Pandta Da Dhaba, Mullanpur Dakha, Punjab - 141101`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
          <div style="background: #003A30; color: #ffffff; padding: 20px 24px; border-bottom: 4px solid #C7E738;">
            <h2 style="margin: 0; font-size: 20px; font-weight: 600;">Thank You, ${escapeHtml(inquiry.name)}!</h2>
          </div>
          <div style="padding: 24px; background: #ffffff; color: #1f2937; font-size: 14px; line-height: 1.6;">
            <p>Thank you for reaching out to <strong>Forever Smiles Dental Clinic &amp; Implant Centre</strong>.</p>
            <p>We have received your request regarding <strong>${escapeHtml(treatmentText)}</strong> and our team will get back to you promptly.</p>
            <p>For immediate assistance, call us at <a href="tel:+919888855333">+91 9888855333</a> or <a href="tel:+919996479555">+91 9996479555</a>.</p>
            <p style="margin-top: 20px; color: #4b5563;">Warm regards,<br />Forever Smiles Dental Clinic<br />Mullanpur Dakha, Ludhiana, Punjab</p>
          </div>
        </div>
      `,
    });
  }
}
