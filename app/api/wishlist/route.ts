export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Wishlist from "@/models/Wishlist";

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.headers.get("x-session-id");
    if (!sessionId) {
      return NextResponse.json({ products: [] });
    }

    await connectDB();
    const wishlist = await Wishlist.findOne({ sessionId }).populate({
      path: "products",
      select: "name slug price discountPrice images category",
    });

    return NextResponse.json(wishlist || { products: [] });
  } catch (error) {
    console.error("Get wishlist error:", error);
    return NextResponse.json(
      { error: "Failed to fetch wishlist" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { sessionId, products } = await request.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const wishlist = await Wishlist.findOneAndUpdate(
      { sessionId },
      { sessionId, products },
      { upsert: true, new: true }
    ).populate({
      path: "products",
      select: "name slug price discountPrice images category",
    });

    return NextResponse.json(wishlist);
  } catch (error) {
    console.error("Update wishlist error:", error);
    return NextResponse.json(
      { error: "Failed to update wishlist" },
      { status: 500 }
    );
  }
}
