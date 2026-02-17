export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Customer from "@/models/Customer";
import Order from "@/models/Order";

export async function GET(
  request: NextRequest,
  { params }: { params: { uid: string } }
) {
  try {
    await connectDB();
    const customer = await Customer.findOne({ firebaseUid: params.uid });

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    const orders = await Order.find({
      _id: { $in: customer.orders },
    }).sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Get customer orders error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
