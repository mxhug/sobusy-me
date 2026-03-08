import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email required" },
        { status: 400 }
      );
    }

    // TODO: Replace with your actual SendFox API key and list ID
    const SENDFOX_API_KEY = process.env.SENDFOX_API_KEY;
    const SENDFOX_LIST_ID = process.env.SENDFOX_LIST_ID;

    if (!SENDFOX_API_KEY || !SENDFOX_LIST_ID) {
      console.error("Missing SendFox credentials");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.sendfox.com/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${SENDFOX_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        lists: [parseInt(SENDFOX_LIST_ID)],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("SendFox API error:", errorData);
      
      // If email already exists, treat as success
      if (response.status === 422 && errorData.message?.includes("already exists")) {
        return NextResponse.json({ success: true });
      }
      
      return NextResponse.json(
        { error: "Failed to subscribe" },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
