import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { MasterProfileModel, UserModel } from "@/lib/models";
import { personalizeEmailTemplate } from "@/lib/ai";
import { canGenerateAI } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { templateBody, jobTitle, company } = await req.json();

  if (!templateBody || !jobTitle || !company) {
    return NextResponse.json(
      { error: "templateBody, jobTitle, and company are required" },
      { status: 400 }
    );
  }

  await connectDB();

  const user = await UserModel.findById(session.user.id).lean();
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const { allowed } = canGenerateAI(
    user.plan,
    user.aiGenerationsUsed || 0,
    user.aiGenerationsResetDate || null
  );

  if (!allowed) {
    return NextResponse.json(
      { error: "AI generation limit reached. Upgrade to Pro.", upgradeRequired: true },
      { status: 429 }
    );
  }

  const profile = await MasterProfileModel.findOne({ userId: session.user.id }).lean();
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const personalized = await personalizeEmailTemplate(
    templateBody,
    profile as Parameters<typeof personalizeEmailTemplate>[1],
    jobTitle,
    company
  );

  return NextResponse.json({ personalized });
}
