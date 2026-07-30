import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { EmailTemplateModel } from "@/lib/models";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const updates = await req.json();
  delete updates._id;
  delete updates.userId;

  await connectDB();

  const template = await EmailTemplateModel.findOneAndUpdate(
    { _id: id, userId: session.user.id, isDefault: false },
    { $set: updates },
    { new: true }
  ).lean();

  if (!template) {
    return NextResponse.json(
      { error: "Template not found or cannot edit default templates" },
      { status: 404 }
    );
  }

  return NextResponse.json(template);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await connectDB();

  const template = await EmailTemplateModel.findOne({
    _id: id,
    userId: session.user.id,
    isDefault: false,
  });

  if (!template) {
    return NextResponse.json(
      { error: "Template not found or cannot delete default templates" },
      { status: 404 }
    );
  }

  await EmailTemplateModel.deleteOne({ _id: id });
  return NextResponse.json({ message: "Deleted" });
}
