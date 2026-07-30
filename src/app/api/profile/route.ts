import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { MasterProfileModel } from "@/lib/models";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const profile = await MasterProfileModel.findOne({ userId: session.user.id }).lean();

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  return NextResponse.json(profile);
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const updates = await req.json();

  // Remove fields that shouldn't be updated via this route
  delete updates._id;
  delete updates.userId;
  delete updates.createdAt;

  await connectDB();

  const profile = await MasterProfileModel.findOneAndUpdate(
    { userId: session.user.id },
    { $set: updates },
    { new: true, upsert: true }
  ).lean();

  return NextResponse.json(profile);
}
