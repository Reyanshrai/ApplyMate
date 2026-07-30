import Anthropic from "@anthropic-ai/sdk";
import type { MasterProfile, AIGenerationResult } from "@/types";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const MODEL = "claude-sonnet-4-5";

// ─── Parse Resume from text ─────────────────────────────────────
export async function parseResumeText(resumeText: string): Promise<Partial<MasterProfile>> {
  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: `Parse the following resume text and extract structured data. Return ONLY valid JSON with this exact structure (no markdown, no explanation):
{
  "name": "",
  "email": "",
  "phone": "",
  "location": "",
  "portfolioUrl": "",
  "linkedinUrl": "",
  "githubUrl": "",
  "summary": "",
  "skills": [],
  "languages": [],
  "yearsOfExperience": 0,
  "workExperience": [{"id": "uuid", "company": "", "role": "", "location": "", "startDate": "", "endDate": null, "current": false, "description": []}],
  "education": [{"id": "uuid", "institution": "", "degree": "", "field": "", "startDate": "", "endDate": "", "gpa": ""}],
  "projects": [{"id": "uuid", "name": "", "description": "", "url": "", "technologies": []}],
  "certifications": [{"id": "uuid", "name": "", "issuer": "", "date": "", "url": ""}]
}

Resume Text:
${resumeText}`,
      },
    ],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "{}";
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

// ─── Generate Full Application Materials ───────────────────────
export async function generateApplicationMaterials(
  profile: MasterProfile,
  jobDescription: string,
  jobTitle: string,
  company: string,
  options?: {
    resumeTemplate?: "minimal" | "modern" | "executive";
    emailTone?: "professional" | "conversational" | "confident";
  }
): Promise<AIGenerationResult> {
  const profileSummary = buildProfileSummary(profile);

  const prompt = `You are an expert career coach and resume writer. Generate all application materials for this candidate.

CANDIDATE PROFILE:
${profileSummary}

TARGET JOB:
Company: ${company}
Role: ${jobTitle}
Job Description:
${jobDescription}

Generate the following and return as VALID JSON only (no markdown):
{
  "fitScore": <0-100 overall fit score>,
  "skillsMatch": <0-100 skills match percentage>,
  "experienceMatch": <0-100 experience match percentage>,
  "tailoredResume": "<ATS-friendly resume tailored to this JD — single column, no tables. Use \\n for line breaks. Include sections: Summary, Experience, Skills, Education, Projects>",
  "coverLetter": "<personalized cover letter, ${options?.emailTone || "professional"} tone, 3 paragraphs, 250-300 words>",
  "hrEmail": "<cold outreach email to HR, warm and direct tone, NOT spammy, 150-200 words, include subject line at top as 'Subject: ...'>",
  "emailSubjects": ["<subject option 1>", "<subject option 2>", "<subject option 3>"],
  "linkedinNote": "<LinkedIn connection note, max 160 characters, personalized>"
}

Rules:
- Tailor resume bullet points to match JD keywords
- Keep cover letter genuine and specific, mention the company name
- HR email should feel human, not mass-generated
- LinkedIn note must be under 160 characters`;

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 8192,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "{}";

  // Strip any markdown code fences if present
  const cleaned = text.replace(/^```(?:json)?\n?/m, "").replace(/\n?```$/m, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    return {
      fitScore: 0,
      tailoredResume: "Error generating resume. Please try again.",
      coverLetter: "Error generating cover letter. Please try again.",
      hrEmail: "Error generating email. Please try again.",
      emailSubjects: ["Application for " + jobTitle + " at " + company],
      linkedinNote: "Hi, I'm interested in the " + jobTitle + " role at " + company,
    };
  }
}

// ─── Score Job Fit Only (faster, cheaper) ──────────────────────
export async function scoreJobFit(
  profile: MasterProfile,
  jobDescription: string,
  jobTitle: string
): Promise<{ fitScore: number; skillsMatch: number; experienceMatch: number }> {
  const skills = profile.skills.join(", ");
  const roles = profile.workExperience.map((w) => w.role).join(", ");

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: `Score this candidate's fit for the job. Return ONLY JSON, no explanation.

Candidate Skills: ${skills}
Candidate Roles: ${roles}
Years Experience: ${profile.yearsOfExperience}

Job Title: ${jobTitle}
Job Description (first 500 chars): ${jobDescription.substring(0, 500)}

Return: {"fitScore": <0-100>, "skillsMatch": <0-100>, "experienceMatch": <0-100>}`,
      },
    ],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "{}";
  try {
    return JSON.parse(text.replace(/```(?:json)?\n?/g, "").trim());
  } catch {
    return { fitScore: 50, skillsMatch: 50, experienceMatch: 50 };
  }
}

// ─── Personalize Email Template ─────────────────────────────────
export async function personalizeEmailTemplate(
  templateBody: string,
  profile: MasterProfile,
  jobTitle: string,
  company: string
): Promise<string> {
  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Personalize this email template for the candidate applying to "${jobTitle}" at "${company}".
Candidate name: ${profile.name}
Candidate's top skills: ${profile.skills.slice(0, 8).join(", ")}
Most recent role: ${profile.workExperience[0]?.role || ""}

Template:
${templateBody}

Return only the personalized email text, no explanation.`,
      },
    ],
  });

  return response.content[0].type === "text"
    ? response.content[0].text
    : templateBody;
}

// ─── Helper: Build Profile Summary ────────────────────────────
function buildProfileSummary(profile: MasterProfile): string {
  const exp = profile.workExperience
    .slice(0, 3)
    .map(
      (w) =>
        `- ${w.role} at ${w.company} (${w.startDate} - ${w.current ? "Present" : w.endDate})\n  ${w.description.slice(0, 3).join("; ")}`
    )
    .join("\n");

  const edu = profile.education
    .slice(0, 2)
    .map((e) => `- ${e.degree} in ${e.field} from ${e.institution}`)
    .join("\n");

  const projects = profile.projects
    .slice(0, 3)
    .map((p) => `- ${p.name}: ${p.description} [${p.technologies.join(", ")}]`)
    .join("\n");

  return `
Name: ${profile.name}
Location: ${profile.location}
Years of Experience: ${profile.yearsOfExperience}
Summary: ${profile.summary || "N/A"}

WORK EXPERIENCE:
${exp}

EDUCATION:
${edu}

SKILLS: ${profile.skills.join(", ")}

PROJECTS:
${projects}

CERTIFICATIONS: ${profile.certifications.map((c) => c.name).join(", ") || "None"}
LANGUAGES: ${profile.languages.join(", ")}
`.trim();
}
