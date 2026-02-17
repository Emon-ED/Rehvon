export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Customer from "@/models/Customer";

export async function POST(request: NextRequest) {
  try {
    const { firebaseUid, email, displayName, photoURL } = await request.json();

    if (!firebaseUid || !email) {
      return NextResponse.json(
        { error: "Firebase UID and email are required" },
        { status: 400 }
      );
    }

    await connectDB();

    let customer = await Customer.findOne({ firebaseUid });

    if (!customer) {
      customer = await Customer.create({
        firebaseUid,
        email,
        displayName: displayName || "",
        photoURL: photoURL || "",
      });
    } else {
      // Update display name and photo if changed
      if (displayName && customer.displayName !== displayName) {
        customer.displayName = displayName;
      }
      if (photoURL && customer.photoURL !== photoURL) {
        customer.photoURL = photoURL;
      }
      await customer.save();
    }

    return NextResponse.json({ customer });
  } catch (error) {
    console.error("Customer sync error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
