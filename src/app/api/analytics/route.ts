import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { JobApplicationModel, UserModel } from "@/lib/models";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const userId = session.user.id;

  const [
    totalApps,
    statusBreakdown,
    recentApps,
    topSkills,
    user,
  ] = await Promise.all([
    JobApplicationModel.countDocuments({ userId }),

    JobApplicationModel.aggregate([
      { $match: { userId } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),

    JobApplicationModel.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),

    // Most common roles applied to
    JobApplicationModel.aggregate([
      { $match: { userId } },
      { $group: { _id: "$role", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]),

    UserModel.findById(userId).lean(),
  ]);

  // Weekly data — last 14 days
  const weeklyData = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const count = await JobApplicationModel.countDocuments({
      userId,
      appliedDate: dateStr,
    });
    weeklyData.push({
      date: dateStr,
      day: d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
      count,
    });
  }

  const statusMap: Record<string, number> = {};
  statusBreakdown.forEach((s: { _id: string; count: number }) => {
    statusMap[s._id] = s.count;
  });

  const applied = statusMap["applied"] || 0;
  const underReview = statusMap["under_review"] || 0;
  const interview = statusMap["interview"] || 0;
  const offer = statusMap["offer"] || 0;
  const rejected = statusMap["rejected"] || 0;

  // Conversion funnel rates
  const responseRate =
    applied > 0 ? Math.round(((underReview + interview + offer) / applied) * 100) : 0;
  const interviewRate =
    applied > 0 ? Math.round((interview / applied) * 100) : 0;
  const offerRate =
    interview > 0 ? Math.round((offer / interview) * 100) : 0;
  const rejectionRate =
    applied > 0 ? Math.round((rejected / applied) * 100) : 0;

  // Average fit score
  const fitScoreAgg = await JobApplicationModel.aggregate([
    { $match: { userId, fitScore: { $exists: true, $ne: null } } },
    { $group: { _id: null, avg: { $avg: "$fitScore" } } },
  ]);
  const avgFitScore = fitScoreAgg[0]?.avg ? Math.round(fitScoreAgg[0].avg) : 0;

  // Monthly trend (last 6 months)
  const monthlyTrend = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
    const endDate = `${year}-${String(month).padStart(2, "0")}-31`;
    const count = await JobApplicationModel.countDocuments({
      userId,
      appliedDate: { $gte: startDate, $lte: endDate },
    });
    monthlyTrend.push({
      month: d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
      count,
    });
  }

  return NextResponse.json({
    totalApplications: totalApps,
    statusBreakdown: statusMap,
    responseRate,
    interviewRate,
    offerRate,
    rejectionRate,
    avgFitScore,
    weeklyData,
    monthlyTrend,
    topRoles: topSkills.map((r: { _id: string; count: number }) => ({
      role: r._id,
      count: r.count,
    })),
    recentApplications: recentApps,
    streak: user?.streak || 0,
    aiGenerationsUsed: user?.aiGenerationsUsed || 0,
    plan: user?.plan || "free",
  });
}
