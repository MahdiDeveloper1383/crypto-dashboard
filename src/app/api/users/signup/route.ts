
import { IUser } from "@/Interfaces/users/users";
import { generateToken } from "@/lib/jwt";
import axios from "axios";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, username, password, firstname, lastname } =
      await req.json();

    // Validate input
    if (!email || !username || !password) {
      return NextResponse.json(
        { success: false, message: "Required fields are missing" },
        { status: 400 }
      );
    }

    // Validate environment variables
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      console.error("SIGNUP ERROR: NEXT_PUBLIC_API_URL is missing");

      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 }
      );
    }

    if (!process.env.JWT_SECRET) {
      console.error("SIGNUP ERROR: JWT_SECRET is missing");

      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 }
      );
    }

    // Fetch users
    const { data: users } = await axios.get(`${apiUrl}/users`);

    if (!Array.isArray(users)) {
      throw new Error("MockAPI returned an invalid users response");
    }

    // Check existing user
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (user: IUser) =>
        user.username?.trim().toLowerCase() === normalizedUsername ||
        user.email?.trim().toLowerCase() === normalizedEmail
    );

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const { data: newUser } = await axios.post<IUser>(
      `${apiUrl}/users`,
      {
        username,
        firstname,
        lastname,
        email,
        password: hashedPassword,
        role: "user",
        watchlist: [],
        usdBalance: 1000,
        walletAddress: crypto.randomUUID(),
        balances: [],
        portfolioHistory: [],
        transactions: [],
        createdAt: new Date().toISOString(),
      }
    );

    // Generate JWT
    const token = generateToken({
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    // Create response
    const response = NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        username: newUser.username,
      },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;

  } catch (error) {
    console.error("SIGNUP API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Signup failed. Please try again." },
      { status: 500 }
    );
  }
}
