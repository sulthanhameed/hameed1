import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reservations } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, date, time, partySize, occasion, specialRequests } = body;

    if (!name || !phone || !date || !time || !partySize) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const [reservation] = await db
      .insert(reservations)
      .values({
        name,
        phone,
        email: email || null,
        date,
        time,
        partySize: parseInt(partySize, 10),
        occasion: occasion || null,
        specialRequests: specialRequests || null,
      })
      .returning();

    return NextResponse.json({ success: true, reservation });
  } catch (error) {
    console.error("Reservation error:", error);
    return NextResponse.json(
      { error: "Failed to create reservation. Please try again." },
      { status: 500 }
    );
  }
}
