import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata = {
  title: "Terms of Service | ApplyMate",
};

export default function TermsPage() {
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
        <h1>Terms of Service</h1>
        <p className="text-muted-foreground text-sm">Last updated: July 2025</p>

        <h2>1. Acceptance</h2>
        <p>
          By using ApplyMate you agree to these terms. If you do not agree, do not use the
          service.
        </p>

        <h2>2. What ApplyMate is</h2>
        <p>
          ApplyMate is a job application assistant. It helps you draft and organize application
          materials. <strong>ApplyMate never submits applications on your behalf.</strong> You are
          always responsible for reviewing and sending any content the tool generates.
        </p>

        <h2>3. Acceptable use</h2>
        <ul>
          <li>Do not use ApplyMate to generate misleading or fraudulent application content</li>
          <li>Do not attempt to reverse-engineer, scrape, or abuse the AI endpoints</li>
          <li>Free plan limits (10 AI generations/month) are per account, not circumventable via multiple accounts</li>
        </ul>

        <h2>4. Subscriptions and billing</h2>
        <p>
          Pro and Team plans are billed via Stripe. Subscriptions renew automatically. You can
          cancel at any time from Settings — your access continues until the end of the billing
          period. Refunds are available within 7 days for Pro, at our discretion.
        </p>

        <h2>5. AI content disclaimer</h2>
        <p>
          AI-generated content (resumes, cover letters, emails) is provided as a starting point.
          You are responsible for reviewing accuracy before sending. ApplyMate makes no guarantees
          about job placement outcomes.
        </p>

        <h2>6. Termination</h2>
        <p>
          We may suspend accounts that violate these terms. You may delete your account at any time
          via Settings.
        </p>

        <h2>7. Contact</h2>
        <p>
          Questions:{" "}
          <a href="mailto:legal@applymate.ai">legal@applymate.ai</a>
        </p>
      </div>
    </div>
  );
}
