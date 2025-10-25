
import nodemailer from "nodemailer";

export async function sendEmail(to, link) {
  const transporter = nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Ealthy Support" <${process.env.SENDER_EMAIL}>`,
    to,
    subject: "Reset Your Password",
    html: `
      <p>Hello,</p>
      <p>Click <a href="${link}">here</a> to reset your password. This link expires in 15 minutes.</p>
    `,
  });
}


