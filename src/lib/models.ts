import mongoose, { Schema, model, models } from "mongoose";

// ─── User Model ────────────────────────────────────────────────
const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // null for OAuth users
    image: { type: String },
    emailVerified: { type: Date },
    plan: { type: String, enum: ["free", "pro", "team"], default: "free" },
    stripeCustomerId: { type: String },
    stripeSubscriptionId: { type: String },
    dailyGoal: { type: Number, default: 5 },
    streak: { type: Number, default: 0 },
    lastActiveDate: { type: String },
    aiGenerationsUsed: { type: Number, default: 0 },
    aiGenerationsResetDate: { type: String },
  },
  { timestamps: true }
);

// ─── Master Profile Model ──────────────────────────────────────
const WorkExperienceSchema = new Schema({
  id: { type: String, required: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String },
  startDate: { type: String, required: true },
  endDate: { type: String },
  current: { type: Boolean, default: false },
  description: [{ type: String }],
});

const EducationSchema = new Schema({
  id: { type: String, required: true },
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  field: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String },
  gpa: { type: String },
});

const ProjectSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  url: { type: String },
  technologies: [{ type: String }],
});

const CertificationSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: String, required: true },
  url: { type: String },
});

const MasterProfileSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    name: { type: String },
    email: { type: String },
    phone: { type: String },
    location: { type: String },
    portfolioUrl: { type: String },
    linkedinUrl: { type: String },
    githubUrl: { type: String },
    summary: { type: String },
    workExperience: [WorkExperienceSchema],
    education: [EducationSchema],
    skills: [{ type: String }],
    projects: [ProjectSchema],
    certifications: [CertificationSchema],
    languages: [{ type: String }],
    preferredJobTypes: [{ type: String }],
    preferredLocations: [{ type: String }],
    expectedSalary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: "USD" },
    },
    noticePeriod: { type: String },
    targetCompanies: [{ type: String }],
    targetRoles: [{ type: String }],
    yearsOfExperience: { type: Number, default: 0 },
    resumeUrl: { type: String },
    resumeText: { type: String },
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ─── Job Application Model ─────────────────────────────────────
const JobApplicationSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String },
    jobUrl: { type: String },
    jobDescription: { type: String, required: true },
    salary: { type: String },
    jobType: { type: String },
    remote: { type: Boolean },
    status: {
      type: String,
      enum: ["saved", "applied", "under_review", "interview", "offer", "rejected"],
      default: "saved",
    },
    fitScore: { type: Number },
    skillsMatch: { type: Number },
    experienceMatch: { type: Number },
    tailoredResume: { type: String },
    coverLetter: { type: String },
    hrEmail: { type: String },
    emailSubjects: [{ type: String }],
    linkedinNote: { type: String },
    appliedDate: { type: String },
    followUpDate: { type: String },
    notes: { type: String },
    companyLogo: { type: String },
  },
  { timestamps: true }
);

// ─── Email Template Model ──────────────────────────────────────
const EmailTemplateSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "cold_outreach",
        "follow_up",
        "thank_you",
        "salary_negotiation",
        "referral_request",
        "custom",
      ],
      default: "custom",
    },
    subject: { type: String, required: true },
    body: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ─── NextAuth Account/Session ──────────────────────────────────
const AccountSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, required: true },
  provider: { type: String, required: true },
  providerAccountId: { type: String, required: true },
  refresh_token: { type: String },
  access_token: { type: String },
  expires_at: { type: Number },
  token_type: { type: String },
  scope: { type: String },
  id_token: { type: String },
  session_state: { type: String },
});

const SessionSchema = new Schema({
  sessionToken: { type: String, required: true, unique: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  expires: { type: Date, required: true },
});

const VerificationTokenSchema = new Schema({
  identifier: { type: String, required: true },
  token: { type: String, required: true, unique: true },
  expires: { type: Date, required: true },
});

// Export models (prevent re-registration in dev with HMR)
export const UserModel = models.User || model("User", UserSchema);
export const MasterProfileModel =
  models.MasterProfile || model("MasterProfile", MasterProfileSchema);
export const JobApplicationModel =
  models.JobApplication || model("JobApplication", JobApplicationSchema);
export const EmailTemplateModel =
  models.EmailTemplate || model("EmailTemplate", EmailTemplateSchema);
export const AccountModel = models.Account || model("Account", AccountSchema);
export const SessionModel = models.Session || model("Session", SessionSchema);
export const VerificationTokenModel =
  models.VerificationToken || model("VerificationToken", VerificationTokenSchema);
