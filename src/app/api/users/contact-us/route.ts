
import nodemailer from "nodemailer";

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

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.MAIL_USER,
      to: process.env.MAIL_USER,
      replyTo: gmail,
      subject: `A New message from ${firstname} ${lastname}`,
      text: message,
    };

    await transporter.sendMail(mailOptions);

    return Response.json({ success: true });
  } catch (error) {
    console.log(error);

    return Response.json(
      { success: false, message: "Failed to send email" },
      { status: 500 }
    );
  }
}
