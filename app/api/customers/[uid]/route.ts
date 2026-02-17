export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Customer from "@/models/Customer";

export async function GET(
  request: NextRequest,
  { params }: { params: { uid: string } }
) {
  try {
    await connectDB();
    const customer = await Customer.findOne({
      firebaseUid: params.uid,
    }).populate("orders");

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ customer });
  } catch (error) {
    console.error("Get customer error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { uid: string } }
) {
  try {
    const body = await request.json();
    await connectDB();

    const customer = await Customer.findOneAndUpdate(
      { firebaseUid: params.uid },
      {
        displayName: body.displayName,
        phone: body.phone,
        address: body.address,
      },
      { new: true }
    );

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ customer });
  } catch (error) {
    console.error("Update customer error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
