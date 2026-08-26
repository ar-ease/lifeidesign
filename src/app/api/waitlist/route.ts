import { NextResponse } from "next/server";
import { Resend } from "resend";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.WAITLIST_TO_EMAIL?.trim();
    // Vercel env values are often pasted with wrapping quotes; strip them.
    const fromEmail = (
      process.env.RESEND_FROM_EMAIL ?? "life-design <onboarding@resend.dev>"
    )
      .trim()
      .replace(/^['"]|['"]$/g, "");

    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 },
      );
    }

    if (!toEmail) {
      return NextResponse.json(
        { error: "Waitlist destination email is not configured." },
        { status: 500 },
      );
    }

    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase() ?? "";

    if (!email || !emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email." },
        { status: 400 },
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: "New beta tester signup",
      text: `New beta tester signup from: ${email}`,
      html: `<p>New beta tester signup from: <strong>${email}</strong></p>`,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to submit. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
