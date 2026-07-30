import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { MasterProfileModel, UserModel, JobApplicationModel } from "@/lib/models";
import { generateApplicationMaterials } from "@/lib/ai";
import { canGenerateAI } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { jobId, jobDescription, jobTitle, company, template, tone } = body;

  if (!jobDescription || !jobTitle || !company) {
    return NextResponse.json(
      { error: "jobDescription, jobTitle, and company are required" },
      { status: 400 }
    );
  }

  await connectDB();

  // Check generation limits
  const user = await UserModel.findById(session.user.id).lean();
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { allowed, remaining } = canGenerateAI(
    user.plan,
    user.aiGenerationsUsed || 0,
    user.aiGenerationsResetDate || null
  );

  if (!allowed) {
    return NextResponse.json(
      {
        error: "AI generation limit reached. Upgrade to Pro for unlimited generations.",
        remaining: 0,
        upgradeRequired: true,
      },
      { status: 429 }
    );
  }

  // Fetch profile
  const profile = await MasterProfileModel.findOne({ userId: session.user.id }).lean();
  if (!profile) {
    return NextResponse.json({ error: "Profile not found. Please complete your profile first." }, { status: 404 });
  }

  // Generate materials
  const result = await generateApplicationMaterials(
    profile as Parameters<typeof generateApplicationMaterials>[0],
    jobDescription,
    jobTitle,
    company,
    { resumeTemplate: template, emailTone: tone }
  );

  // Track usage (increment generation count)
  const today = new Date();
  const resetDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const isSameMonth = user.aiGenerationsResetDate === resetDate;

  await UserModel.findByIdAndUpdate(session.user.id, {
    $set: {
      aiGenerationsResetDate: resetDate,
      aiGenerationsUsed: isSameMonth ? (user.aiGenerationsUsed || 0) + 1 : 1,
    },
  });

  // Save generated content to job application if jobId provided
  if (jobId) {
    await JobApplicationModel.findOneAndUpdate(
      { _id: jobId, userId: session.user.id },
      {
        $set: {
          tailoredResume: result.tailoredResume,
          coverLetter: result.coverLetter,
          hrEmail: result.hrEmail,
          emailSubjects: result.emailSubjects,
          linkedinNote: result.linkedinNote,
          fitScore: result.fitScore,
          skillsMatch: result.skillsMatch,
          experienceMatch: result.experienceMatch,
        },
      }
    );
  }

  return NextResponse.json({
    ...result,
    remaining: remaining === "unlimited" ? "unlimited" : (remaining as number) - 1,
  });
}
