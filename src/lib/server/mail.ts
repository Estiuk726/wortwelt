import "server-only";
import nodemailer from "nodemailer";

/**
 * Email delivery for password resets. Configure SMTP_URL (and MAIL_FROM) to send real mail.
 * Without SMTP, the link is printed to the server log in development only, and nothing is
 * sent in production. The UI never claims an email was delivered when it wasn't.
 */
export function mailConfigured() {
  return !!process.env.SMTP_URL;
}

export async function sendResetEmail(to: string, link: string): Promise<"sent" | "logged" | "unconfigured"> {
  if (!mailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[wortwelt] Password reset link for ${to} (SMTP not configured, dev only):\n${link}\n`);
      return "logged";
    }
    return "unconfigured";
  }
  const transport = nodemailer.createTransport(process.env.SMTP_URL);
  await transport.sendMail({
    from: process.env.MAIL_FROM || "Wortwelt <no-reply@localhost>",
    to,
    subject: "Reset your Wortwelt password",
    text: `Someone asked to reset the password for your Wortwelt account.\n\nOpen this link within one hour to choose a new password:\n${link}\n\nIf this wasn't you, ignore this email.`,
  });
  return "sent";
}
