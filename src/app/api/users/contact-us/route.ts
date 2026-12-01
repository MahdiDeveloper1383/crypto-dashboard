
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

interface ContactFormData {
  firstname: string;
  lastname: string;
  gmail: string;
  message: string;
}

export async function POST(req: Request) {
  try {
    const { firstname, lastname, gmail, message }: ContactFormData =
      await req.json();

    const user = process.env.MAIL_USER;
    const pass = process.env.MAIL_PASS;

    if (!user || !pass) {
      throw new Error("MAIL_USER or MAIL_PASS is missing");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });

    await transporter.sendMail({
      from: user,
      to: user,
      replyTo: gmail,
      subject: `New message from ${firstname} ${lastname}`,
      text: message,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to send email" },
      { status: 500 }
    );
  }
}
