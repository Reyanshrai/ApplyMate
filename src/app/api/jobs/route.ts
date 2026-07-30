import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { JobApplicationModel, MasterProfileModel } from "@/lib/models";
import { scoreJobFit } from "@/lib/ai";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const search = searchParams.get("search");

  await connectDB();

  const query: Record<string, unknown> = { userId: session.user.id };
  if (status) query.status = status;
  if (search) {
    query.$or = [
      { company: { $regex: search, $options: "i" } },
      { role: { $regex: search, $options: "i" } },
    ];
  }

  const [jobs, total] = await Promise.all([
    JobApplicationModel.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    JobApplicationModel.countDocuments(query),
  ]);

  return NextResponse.json({
    jobs,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { company, role, location, jobDescription, jobUrl, salary, jobType, remote } =
    body;

  if (!company || !role || !jobDescription) {
    return NextResponse.json(
      { error: "Company, role, and job description are required" },
      { status: 400 }
    );
  }

  await connectDB();

  // Auto-score fit if profile exists
  let fitScore: number | undefined;
  let skillsMatch: number | undefined;
  let experienceMatch: number | undefined;

  const profile = await MasterProfileModel.findOne({ userId: session.user.id }).lean();
  if (profile && profile.skills?.length > 0) {
    try {
      const scores = await scoreJobFit(
        profile as Parameters<typeof scoreJobFit>[0],
        jobDescription,
        role
      );
      fitScore = scores.fitScore;
      skillsMatch = scores.skillsMatch;
      experienceMatch = scores.experienceMatch;
    } catch (err) {
      console.error("Fit scoring error:", err);
    }
  }

  // Auto-fetch company logo from Clearbit
  let companyLogo = "";
  try {
    const domain = company
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .substring(0, 20);
    companyLogo = `https://logo.clearbit.com/${domain}.com`;
  } catch {
    companyLogo = "";
  }

  const job = await JobApplicationModel.create({
    userId: session.user.id,
    company,
    role,
    location,
    jobDescription,
    jobUrl,
    salary,
    jobType,
    remote,
    status: "saved",
    fitScore,
    skillsMatch,
    experienceMatch,
    companyLogo,
  });

  return NextResponse.json(job, { status: 201 });
}
