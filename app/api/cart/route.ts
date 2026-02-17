export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Cart from "@/models/Cart";

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.headers.get("x-session-id");
    if (!sessionId) {
      return NextResponse.json({ items: [] });
    }

    await connectDB();
    const cart = await Cart.findOne({ sessionId }).populate({
      path: "items.product",
      select: "name slug price discountPrice images stock sizes",
    });

    return NextResponse.json(cart || { items: [] });
  } catch (error) {
    console.error("Get cart error:", error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { sessionId, items } = await request.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const cart = await Cart.findOneAndUpdate(
      { sessionId },
      { sessionId, items },
      { upsert: true, new: true }
    ).populate({
      path: "items.product",
      select: "name slug price discountPrice images stock sizes",
    });

    return NextResponse.json(cart);
  } catch (error) {
    console.error("Update cart error:", error);
    return NextResponse.json(
      { error: "Failed to update cart" },
      { status: 500 }
    );
  }
}
