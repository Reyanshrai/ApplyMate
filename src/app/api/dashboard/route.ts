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
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [user, totalApps, todayApps, statusCounts, recentApps] = await Promise.all([
    UserModel.findById(userId).lean(),
    JobApplicationModel.countDocuments({ userId }),
    JobApplicationModel.countDocuments({
      userId,
      appliedDate: {
        $gte: today.toISOString().split("T")[0],
      },
    }),
    JobApplicationModel.aggregate([
      { $match: { userId: userId } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    JobApplicationModel.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  // Weekly application data (last 7 days)
  const weeklyData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const count = await JobApplicationModel.countDocuments({
      userId,
      appliedDate: dateStr,
    });
    weeklyData.push({
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      count,
    });
  }

  const statusMap: Record<string, number> = {};
  statusCounts.forEach((s: { _id: string; count: number }) => {
    statusMap[s._id] = s.count;
  });

  const applied = statusMap["applied"] || 0;
  const interview = statusMap["interview"] || 0;
  const totalTracked = totalApps;
  const responseRate = applied > 0 ? Math.round((interview / applied) * 100) : 0;

  // Update streak
  const lastActive = user?.lastActiveDate;
  const todayStr = new Date().toISOString().split("T")[0];
  let streak = user?.streak || 0;

  if (lastActive !== todayStr) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (lastActive === yesterdayStr) {
      streak += 1;
    } else if (!lastActive) {
      streak = 1;
    } else {
      streak = 1; // Reset streak
    }

    await UserModel.findByIdAndUpdate(userId, {
      lastActiveDate: todayStr,
      streak,
    });
  }

  return NextResponse.json({
    totalApplications: totalTracked,
    appliedToday: todayApps,
    dailyGoal: user?.dailyGoal || 5,
    streak,
    responseRate,
    interviewRate: totalTracked > 0 ? Math.round((interview / totalTracked) * 100) : 0,
    statusBreakdown: statusMap,
    recentApplications: recentApps,
    weeklyData,
    plan: user?.plan || "free",
    aiGenerationsUsed: user?.aiGenerationsUsed || 0,
    aiGenerationsResetDate: user?.aiGenerationsResetDate,
  });
}
