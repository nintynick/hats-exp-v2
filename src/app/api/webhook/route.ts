import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Handle Farcaster miniapp webhook events
    // Events can include: frame_added, frame_removed, notifications_enabled, notifications_disabled
    console.log("Webhook received:", body);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
