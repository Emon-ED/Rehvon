export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { signToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if admin user exists, create if not
    let user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      // Auto-create admin if matches env credentials
      if (
        email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase() &&
        password === process.env.ADMIN_PASSWORD
      ) {
        const hashedPassword = await bcrypt.hash(password, 12);
        user = await User.create({
          email: email.toLowerCase(),
          password: hashedPassword,
          role: "admin",
        });
      } else {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 401 }
        );
      }
    } else {
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          { status: 401 }
        );
      }
    }

    const token = await signToken({ email: user.email, role: user.role });

    const response = NextResponse.json({
      success: true,
      token,
      user: { email: user.email, role: user.role },
    });

    response.cookies.set("admin-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
