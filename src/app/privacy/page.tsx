import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | ApplyMate",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border px-6 py-4 max-w-4xl mx-auto">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-bold">ApplyMate</span>
        </Link>
      </nav>
      <div className="max-w-3xl mx-auto px-6 py-12 prose prose-slate dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground text-sm">Last updated: July 2025</p>

        <h2>What we collect</h2>
        <p>
          ApplyMate collects information you provide directly: your name, email, resume content,
          job descriptions you enter, and application data. We also collect standard usage data
          (pages visited, feature usage) via anonymous analytics.
        </p>

        <h2>How we use your data</h2>
        <ul>
          <li>To generate AI-powered application materials on your behalf</li>
          <li>To track your job applications and show analytics</li>
          <li>To send weekly summary emails (you can opt out)</li>
          <li>To process payments via Stripe (we never store card numbers)</li>
        </ul>

        <h2>Your rights (GDPR)</h2>
        <p>
          You have the right to access, export, or delete all your data at any time. Visit{" "}
          <Link href="/settings">Settings → Privacy</Link> to export your data or request account
          deletion. Deletion completes within 30 days.
        </p>

        <h2>Data sharing</h2>
        <p>
          We do not sell your data. We share minimal data with: MongoDB (database), Anthropic
          (AI processing — only the profile + JD data needed for generation), Stripe (billing),
          and Cloudinary (file storage). All are GDPR-compliant processors.
        </p>

        <h2>Data security</h2>
        <p>
          All data is encrypted in transit (TLS) and at rest. We use environment-based secrets,
          no hardcoded credentials, and rate-limit all AI endpoints.
        </p>

        <h2>Contact</h2>
        <p>
          Questions? Email us at{" "}
          <a href="mailto:privacy@applymate.ai">privacy@applymate.ai</a>
        </p>
      </div>
    </div>
  );
}
