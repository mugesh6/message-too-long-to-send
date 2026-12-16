// One place for the CMS's outgoing mail. A mailbox is optional: when no provider
// is configured the caller decides what to do (the reset flow writes the link into
// the server log for the owner to read).
//
// Providers, in order of preference:
//   1. SMTP     - SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, SMTP_FROM
//   2. endpoint - ANANDAM_MAIL_ENDPOINT (any service that accepts {to,subject,text})
//   3. Resend   - RESEND_API_KEY + ANANDAM_MAIL_FROM

export type Mail = { to: string; subject: string; text: string };

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
};

function smtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const from = (process.env.SMTP_FROM ?? process.env.ANANDAM_MAIL_FROM ?? "").trim();
  if (!host || !from) return null;

  const secureFlag = process.env.SMTP_SECURE?.trim().toLowerCase();
  const port = Number(process.env.SMTP_PORT?.trim() || (secureFlag === "true" ? 465 : 587)) || 587;
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASSWORD ?? "";
  if (user && !pass) return null;

  return { host, port, secure: secureFlag ? secureFlag === "true" : port === 465, user, pass, from };
}

export function mailConfigured() {
  return Boolean(
    smtpConfig() ||
      process.env.ANANDAM_MAIL_ENDPOINT?.trim() ||
      (process.env.RESEND_API_KEY?.trim() && process.env.ANANDAM_MAIL_FROM?.trim()),
  );
}

async function sendSmtp(config: SmtpConfig, message: Mail) {
  const nodemailer = (await import("nodemailer")).default;
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.user ? { user: config.user, pass: config.pass } : undefined,
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
  try {
    const info = await transport.sendMail({
      from: config.from,
      to: message.to,
      subject: message.subject,
      text: message.text,
    });
    return (info.accepted?.length ?? 0) > 0;
  } finally {
    transport.close();
  }
}

export async function sendMail(message: Mail): Promise<boolean> {
  const smtp = smtpConfig();
  const endpoint = process.env.ANANDAM_MAIL_ENDPOINT?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ANANDAM_MAIL_FROM?.trim();

  try {
    if (smtp) return await sendSmtp(smtp, message);

    if (endpoint) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: message.to, subject: message.subject, text: message.text, kind: "cms" }),
      });
      return response.ok;
    }
    if (resendKey && from) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [message.to], subject: message.subject, text: message.text }),
      });
      return response.ok;
    }
  } catch (error) {
    console.error(
      JSON.stringify({ level: "error", msg: "mail.send_failed", error: error instanceof Error ? error.message : "unknown" }),
    );
  }
  return false;
}
