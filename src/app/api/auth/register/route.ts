import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import { UserModel, MasterProfileModel } from "@/lib/models";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await UserModel.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 12);

    const user = await UserModel.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      plan: "free",
      dailyGoal: 5,
      streak: 0,
    });

    // Create empty master profile
    await MasterProfileModel.create({
      userId: user._id,
      name,
      email: email.toLowerCase(),
      workExperience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
      languages: ["English"],
      preferredJobTypes: ["full-time"],
      targetCompanies: [],
      targetRoles: [],
      yearsOfExperience: 0,
    });

    return NextResponse.json(
      { message: "Account created successfully", userId: user._id.toString() },
      { status: 201 }
    );
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
