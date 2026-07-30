import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Spam Score Checker ────────────────────────────────────────
const SPAM_WORDS = [
  "urgent",
  "act now",
  "limited time",
  "free money",
  "guaranteed",
  "no risk",
  "click here",
  "winner",
  "congratulations",
  "you have been selected",
  "don't delete",
  "risk free",
  "order now",
  "apply now for free",
  "earn money",
  "work from home",
  "make money fast",
  "100% free",
  "this is not spam",
  "special promotion",
  "amazing",
  "incredible offer",
  "unsubscribe",
  "dear friend",
  "dear user",
];

export function checkSpamScore(emailText: string): {
  score: number;
  level: "safe" | "caution" | "danger";
  flaggedWords: string[];
} {
  const lower = emailText.toLowerCase();
  const flagged = SPAM_WORDS.filter((word) => lower.includes(word));
  const score = Math.min(100, flagged.length * 20);
  const level = score === 0 ? "safe" : score <= 40 ? "caution" : "danger";
  return { score, level, flaggedWords: flagged };
}

// ─── AI Generation Limit Check ─────────────────────────────────
export function canGenerateAI(
  plan: string,
  generationsUsed: number,
  resetDate: string | null
): { allowed: boolean; remaining: number | "unlimited" } {
  if (plan === "pro" || plan === "team") {
    return { allowed: true, remaining: "unlimited" };
  }

  // Free plan: 10/month
  const today = new Date();
  const reset = resetDate ? new Date(resetDate) : null;
  const isSameMonth =
    reset &&
    reset.getFullYear() === today.getFullYear() &&
    reset.getMonth() === today.getMonth();

  const used = isSameMonth ? generationsUsed : 0;
  const limit = 10;
  const remaining = Math.max(0, limit - used);

  return { allowed: remaining > 0, remaining };
}

// ─── Format Date ───────────────────────────────────────────────
export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// ─── Status Colors ─────────────────────────────────────────────
export const STATUS_COLORS: Record<string, string> = {
  saved: "bg-gray-100 text-gray-700",
  applied: "bg-blue-100 text-blue-700",
  under_review: "bg-yellow-100 text-yellow-700",
  interview: "bg-purple-100 text-purple-700",
  offer: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export const STATUS_LABELS: Record<string, string> = {
  saved: "Saved",
  applied: "Applied",
  under_review: "Under Review",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
};

// ─── Truncate text ─────────────────────────────────────────────
export function truncate(str: string, maxLen: number = 100): string {
  if (str.length <= maxLen) return str;
  return str.substring(0, maxLen) + "...";
}

// ─── Generate UUID ─────────────────────────────────────────────
export function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

// ─── Fit Score Color ───────────────────────────────────────────
export function fitScoreColor(score: number): string {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-500";
}

export function fitScoreBg(score: number): string {
  if (score >= 80) return "bg-green-100 text-green-700";
  if (score >= 60) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}
