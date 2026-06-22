import { NextResponse } from "next/server";
import { Resend } from "resend";

import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    await connectDB();

    const {
      name,
      email,
      subject,
      message,
    } = await req.json();

    // Save in MongoDB

    await Contact.create({
      name,
      email,
      subject,
      message,
    });

    // Mail to you

    const ownerMail = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,

      subject: `🚀 New Project Inquiry - ${subject}`,

      html: `
      <div style="font-family:Arial;padding:20px">

        <h1 style="color:#23263A">
          New Portfolio Inquiry
        </h1>

        <p>
          <strong>Name:</strong>
          ${name}
        </p>

        <p>
          <strong>Email:</strong>
          ${email}
        </p>

        <p>
          <strong>Subject:</strong>
          ${subject}
        </p>

        <hr />

        <h3>Message</h3>

        <p>
          ${message}
        </p>

        <br />

        <a
          href="mailto:${email}"
          style="
          background:#FACC15;
          color:black;
          padding:12px 20px;
          text-decoration:none;
          border-radius:8px;
          "
        >
          Reply To Client
        </a>

      </div>
      `,
    });
    console.log("OWNER MAIL:", ownerMail);

    // Auto Reply

    const autoReply = await resend.emails.send({
      from: "Md Aquib Alam <onboarding@resend.dev>",

      to: email,

      subject:
        "Thank you for contacting me",

      html: `
      <div style="
      font-family:Arial;
      padding:30px;
      max-width:600px;
      margin:auto;
      ">

      <h1>
      Thank You, ${name} 👋
      </h1>

      <p>
      I have successfully received
      your message.
      </p>

      <p>
      I'll review your project inquiry
      and get back to you within
      24 hours.
      </p>

      <hr />

      <h3>Your Submission</h3>

      <p>
      <strong>Subject:</strong>
      ${subject}
      </p>

      <p>
      ${message}
      </p>

      <br />

      <p>
      Regards,
      <br/>
      Md Aquib Alam
      </p>

      </div>
      `,
    });
    console.log("AUTO REPLY:", autoReply);

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}