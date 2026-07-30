import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { EmailTemplateModel } from "@/lib/models";

// Default templates seeded for new users
const DEFAULT_TEMPLATES = [
  {
    name: "Cold Outreach to HR",
    category: "cold_outreach",
    subject: "Application for {role} at {company} – {name}",
    body: `Hi {recruiterName},

I came across the {role} position at {company} and I'm excited about the opportunity. My background in {skills} aligns closely with what you're looking for.

I've been working in this space for {experience} years, most recently at {lastCompany} where I {achievement}. I'd love the chance to bring that expertise to {company}.

Could we schedule a quick 15-minute call this week? I've attached my resume for your review.

Best regards,
{name}`,
    isDefault: true,
  },
  {
    name: "Follow-Up After Applying (1 Week)",
    category: "follow_up",
    subject: "Following up – {role} Application",
    body: `Hi {recruiterName},

I wanted to follow up on my application for the {role} position I submitted last week.

I remain very interested in joining {company} and believe my skills in {skills} would be a strong fit for your team. I'd welcome the chance to discuss how I can contribute.

Please let me know if you need any additional information from my end.

Thank you for your time,
{name}`,
    isDefault: true,
  },
  {
    name: "Thank You After Interview",
    category: "thank_you",
    subject: "Thank you – {role} Interview",
    body: `Hi {interviewerName},

Thank you for taking the time to speak with me today about the {role} position at {company}. I really enjoyed our conversation, especially discussing {topic}.

It further confirmed my enthusiasm for this role and the work your team is doing. I'm confident that my experience in {skills} would allow me to contribute meaningfully from day one.

I look forward to the next steps and hearing from you.

Warm regards,
{name}`,
    isDefault: true,
  },
  {
    name: "Salary Negotiation",
    category: "salary_negotiation",
    subject: "Re: Offer for {role} – Compensation Discussion",
    body: `Hi {hrName},

Thank you so much for the offer for the {role} position. I'm genuinely excited about the opportunity to join {company}.

After careful consideration, I'd like to discuss the compensation package. Based on my research and {experience} years of experience in {skills}, I was hoping we could explore a base salary of {targetSalary}. I believe this reflects the value I'd bring to the team.

I'm very flexible and open to discussion — including benefits, equity, or other components if that works better. I'm committed to making this work.

Looking forward to your thoughts.

Best,
{name}`,
    isDefault: true,
  },
  {
    name: "Referral Request",
    category: "referral_request",
    subject: "Quick Favor – Referral for {role} at {company}",
    body: `Hi {connectionName},

Hope you're doing well! I saw that {company} is hiring for a {role} and I think it could be a great fit for my background in {skills}.

I know you work at {company} / know someone there — would you be open to referring me or passing along my resume? I'd really appreciate it. Here's a quick summary of my profile: {summary}

Of course, happy to return the favor anytime!

Thanks so much,
{name}`,
    isDefault: true,
  },
];

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  // Get user's custom templates + default templates
  const templates = await EmailTemplateModel.find({
    $or: [{ userId: session.user.id }, { isDefault: true, userId: null }],
  })
    .sort({ isDefault: -1, createdAt: -1 })
    .lean();

  // If no default templates exist, seed them
  const defaultCount = await EmailTemplateModel.countDocuments({ isDefault: true, userId: null });
  if (defaultCount === 0) {
    await EmailTemplateModel.insertMany(
      DEFAULT_TEMPLATES.map((t) => ({ ...t, userId: null }))
    );
    const seeded = await EmailTemplateModel.find({ isDefault: true, userId: null }).lean();
    const userTemplates = templates.filter((t) => !t.isDefault);
    return NextResponse.json([...seeded, ...userTemplates]);
  }

  return NextResponse.json(templates);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, category, subject, body: templateBody } = body;

  if (!name || !subject || !templateBody) {
    return NextResponse.json({ error: "name, subject, and body are required" }, { status: 400 });
  }

  await connectDB();

  const template = await EmailTemplateModel.create({
    userId: session.user.id,
    name,
    category: category || "custom",
    subject,
    body: templateBody,
    isDefault: false,
  });

  return NextResponse.json(template, { status: 201 });
}
