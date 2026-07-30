import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { UserModel } from "@/lib/models";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const user = await UserModel.findById(session.user.id)
    .select("-password")
    .lean();

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json(user);
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const updates = await req.json();

  // Fields that cannot be updated via this route
  const denied = ["_id", "password", "email", "plan", "stripeCustomerId", "stripeSubscriptionId"];
  denied.forEach((f) => delete updates[f]);

  await connectDB();

  const user = await UserModel.findByIdAndUpdate(
    session.user.id,
    { $set: updates },
    { new: true }
  )
    .select("-password")
    .lean();

  return NextResponse.json(user);
}
