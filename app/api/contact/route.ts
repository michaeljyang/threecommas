import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, phoneWechat, serviceNeeded, message } = body;

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required" },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: "Three Commas Contact <onboarding@resend.dev>",
      to: "mjyang45@gmail.com",
      replyTo: email,
      subject: `[Three Commas] Contact from ${name || email}`,
      text: [
        `Name: ${name ?? "-"}`,
        `Company: ${company ?? "-"}`,
        `Email: ${email}`,
        `Phone/WeChat: ${phoneWechat ?? "-"}`,
        `Service needed: ${serviceNeeded ?? "-"}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
