import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
});

export function sendResetEmail(to: string, url: string) {
  return transporter.sendMail({
    from: `همدرس <${process.env.GMAIL_USER}>`,
    to,
    subject: "بازیابی رمز عبور همدرس",
    text: `برای تعیین رمز جدید این لینک رو باز کن:\n${url}\n\nاگه تو درخواست ندادی، این ایمیل رو نادیده بگیر.`,
  });
}
