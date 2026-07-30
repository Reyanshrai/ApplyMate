import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { JobApplicationModel } from "@/lib/models";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const jobs = await JobApplicationModel.find({ userId: session.user.id })
    .sort({ createdAt: -1 })
    .lean();

  const headers = [
    "Company", "Role", "Location", "Status", "Fit Score",
    "Skills Match", "Experience Match", "Applied Date",
    "Follow-Up Date", "Salary", "Job Type", "Remote",
    "Job URL", "Notes",
  ];

  const rows = jobs.map((j) => [
    j.company,
    j.role,
    j.location || "",
    j.status,
    j.fitScore ?? "",
    j.skillsMatch ?? "",
    j.experienceMatch ?? "",
    j.appliedDate || "",
    j.followUpDate || "",
    j.salary || "",
    j.jobType || "",
    j.remote ? "Yes" : "No",
    j.jobUrl || "",
    (j.notes || "").replace(/"/g, '""'), // escape quotes in CSV
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="applymate-applications-${new Date().toISOString().split("T")[0]}.csv"`,
    },
  });
}
