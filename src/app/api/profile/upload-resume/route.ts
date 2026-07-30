import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import { MasterProfileModel } from "@/lib/models";
import { parseResumeText } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Only PDF, DOC, DOCX, and TXT files are allowed" },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File size must be under 5MB" }, { status: 400 });
    }

    // Read file as text (for PDF parsing we use a simplified approach)
    const buffer = await file.arrayBuffer();
    let resumeText = "";

    if (file.type === "text/plain") {
      resumeText = new TextDecoder().decode(buffer);
    } else if (file.type === "application/pdf") {
      // For PDF, we pass the raw buffer and let pdf-parse handle it
      // In production, this would be called from a server action or dedicated endpoint
      // For now, convert to base64 string representation
      const uint8 = new Uint8Array(buffer);
      const binaryStr = Array.from(uint8)
        .map((b) => String.fromCharCode(b))
        .join("");
      resumeText = `[PDF Resume uploaded - ${file.name}]\n\nPlease manually enter your resume details in the profile editor, or paste your resume text.`;

      // Attempt PDF text extraction
      try {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const pdfParseModule = await import("pdf-parse");
        const pdfParse = (pdfParseModule as unknown as { default: (buf: Buffer) => Promise<{ text: string }> }).default || pdfParseModule;
        const result = await pdfParse(Buffer.from(buffer));
        resumeText = result.text;
      } catch {
        console.log("PDF parse fallback - using placeholder text");
      }
    }

    // Parse resume with AI
    let parsedData: Partial<ReturnType<typeof Object.create>> = {};
    if (resumeText && resumeText.length > 50) {
      try {
        parsedData = await parseResumeText(resumeText);
      } catch (err) {
        console.error("AI parse error:", err);
      }
    }

    // Upload to Cloudinary if configured
    let resumeUrl = "";
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
      try {
        const cloudinary = (await import("cloudinary")).v2;
        cloudinary.config({
          cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
          api_key: process.env.CLOUDINARY_API_KEY,
          api_secret: process.env.CLOUDINARY_API_SECRET,
        });

        const base64 = Buffer.from(buffer).toString("base64");
        const dataUrl = `data:${file.type};base64,${base64}`;
        const uploadResult = await cloudinary.uploader.upload(dataUrl, {
          folder: `applymate/resumes/${session.user.id}`,
          resource_type: "raw",
          public_id: `resume_${Date.now()}`,
        });
        resumeUrl = uploadResult.secure_url;
      } catch (err) {
        console.error("Cloudinary upload error:", err);
      }
    }

    // Update profile with parsed data
    await connectDB();
    const updateData: Record<string, unknown> = {
      resumeText,
      ...(resumeUrl && { resumeUrl }),
      ...(parsedData.name && { name: parsedData.name }),
      ...(parsedData.email && { email: parsedData.email }),
      ...(parsedData.phone && { phone: parsedData.phone }),
      ...(parsedData.location && { location: parsedData.location }),
      ...(parsedData.summary && { summary: parsedData.summary }),
      ...(parsedData.skills?.length && { skills: parsedData.skills }),
      ...(parsedData.workExperience?.length && { workExperience: parsedData.workExperience }),
      ...(parsedData.education?.length && { education: parsedData.education }),
      ...(parsedData.projects?.length && { projects: parsedData.projects }),
      ...(parsedData.certifications?.length && { certifications: parsedData.certifications }),
      ...(parsedData.languages?.length && { languages: parsedData.languages }),
      ...(parsedData.linkedinUrl && { linkedinUrl: parsedData.linkedinUrl }),
      ...(parsedData.githubUrl && { githubUrl: parsedData.githubUrl }),
      ...(parsedData.portfolioUrl && { portfolioUrl: parsedData.portfolioUrl }),
      ...(parsedData.yearsOfExperience && {
        yearsOfExperience: parsedData.yearsOfExperience,
      }),
    };

    const profile = await MasterProfileModel.findOneAndUpdate(
      { userId: session.user.id },
      { $set: updateData },
      { new: true }
    ).lean();

    return NextResponse.json({
      message: "Resume uploaded and parsed successfully",
      profile,
      parsedFields: Object.keys(updateData).filter((k) => k !== "resumeText"),
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Failed to process resume" }, { status: 500 });
  }
}
