// ============================================================
// ApplyMate — Core Type Definitions
// ============================================================

export interface User {
  _id: string;
  name: string;
  email: string;
  image?: string;
  plan: "free" | "pro" | "team";
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  dailyGoal: number;
  streak: number;
  lastActiveDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  technologies: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface MasterProfile {
  _id: string;
  userId: string;
  // Personal Info
  name: string;
  email: string;
  phone: string;
  location: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  summary?: string;
  // Professional
  workExperience: WorkExperience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  certifications: Certification[];
  languages: string[];
  // Preferences
  preferredJobTypes: ("full-time" | "part-time" | "contract" | "remote" | "hybrid")[];
  preferredLocations: string[];
  expectedSalary?: { min: number; max: number; currency: string };
  noticePeriod?: string;
  targetCompanies: string[];
  targetRoles: string[];
  yearsOfExperience: number;
  // Resume
  resumeUrl?: string;
  resumeText?: string;
  updatedAt: string;
}

export type ApplicationStatus =
  | "saved"
  | "applied"
  | "under_review"
  | "interview"
  | "offer"
  | "rejected";

export interface JobApplication {
  _id: string;
  userId: string;
  // Job Details
  company: string;
  role: string;
  location: string;
  jobUrl?: string;
  jobDescription: string;
  salary?: string;
  jobType?: string;
  remote?: boolean;
  // Status
  status: ApplicationStatus;
  fitScore?: number;
  skillsMatch?: number;
  experienceMatch?: number;
  // AI Generated
  tailoredResume?: string;
  coverLetter?: string;
  hrEmail?: string;
  linkedinNote?: string;
  // Tracking
  appliedDate?: string;
  followUpDate?: string;
  notes?: string;
  companyLogo?: string;
  // Meta
  createdAt: string;
  updatedAt: string;
}

export interface GenerateResumeInput {
  profileId: string;
  jobDescription: string;
  jobTitle: string;
  company: string;
  template?: "minimal" | "modern" | "executive";
}

export interface GenerateEmailInput {
  profileId: string;
  jobDescription: string;
  jobTitle: string;
  company: string;
  tone?: "professional" | "conversational" | "confident";
}

export interface AIGenerationResult {
  tailoredResume?: string;
  coverLetter?: string;
  hrEmail?: string;
  emailSubjects?: string[];
  linkedinNote?: string;
  fitScore?: number;
  skillsMatch?: number;
  experienceMatch?: number;
}

export interface EmailTemplate {
  _id: string;
  userId: string;
  name: string;
  category:
    | "cold_outreach"
    | "follow_up"
    | "thank_you"
    | "salary_negotiation"
    | "referral_request"
    | "custom";
  subject: string;
  body: string;
  isDefault: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalApplications: number;
  appliedToday: number;
  dailyGoal: number;
  streak: number;
  responseRate: number;
  interviewRate: number;
  recentApplications: JobApplication[];
  weeklyData: { day: string; count: number }[];
}

export interface PricingPlan {
  id: "free" | "pro" | "team";
  name: string;
  price: number;
  annualPrice: number;
  description: string;
  features: string[];
  limits: {
    aiGenerations: number | "unlimited";
    trackedJobs: number | "unlimited";
    teamMembers?: number;
  };
  stripePriceId?: string;
  popular?: boolean;
}

export type SpamWord =
  | "urgent"
  | "act now"
  | "limited time"
  | "free money"
  | "guaranteed"
  | "no risk"
  | "click here";
