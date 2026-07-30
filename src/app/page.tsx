import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  Zap,
  Sparkles,
  Target,
  BarChart3,
  Mail,
  FileText,
  Check,
  ArrowRight,
  Flame,
  Globe,
  Shield,
} from "lucide-react";

export default async function LandingPage() {
  try {
    const session = await auth();
    if (session?.user) redirect("/dashboard");
  } catch {
    // Build-time prerender — skip
  }

  return (
    <div className="min-h-screen bg-[#0B1F3A] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-lg">ApplyMate</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-blue-200">
          <Link href="#features" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="/pricing" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-blue-200 hover:text-white transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-blue-500 hover:bg-blue-400 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Get started free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-1.5 text-sm text-blue-300 mb-6">
          <Flame size={14} className="text-yellow-400" />
          AI-powered job application copilot
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Apply smarter.
          <br />
          <span className="text-blue-400">Land faster.</span>
        </h1>
        <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-10">
          Stop spending hours on each application. ApplyMate auto-tailors your
          resume, drafts personalized HR emails, and tracks every opportunity —
          all in one place.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-400 px-8 py-3.5 rounded-xl font-semibold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          >
            Start for free <ArrowRight size={18} />
          </Link>
          <Link
            href="#features"
            className="flex items-center gap-2 border border-white/20 hover:border-white/40 px-8 py-3.5 rounded-xl text-blue-200 hover:text-white transition-all"
          >
            See how it works
          </Link>
        </div>
        <p className="text-sm text-blue-300/60 mt-4">
          Free forever · No credit card required · 7-day Pro trial
        </p>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mt-16 pt-12 border-t border-white/10">
          {[
            { label: "Applications tracked", value: "50K+" },
            { label: "Time saved per job", value: "45 min" },
            { label: "Users worldwide", value: "10K+" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-blue-300/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to job search smarter
          </h2>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            One click generates everything. You review, edit, and apply.
            You stay in control — always.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Sparkles,
              title: "AI Resume Tailoring",
              desc: "Upload your resume once. AI rewrites bullet points to match each job description — ATS-friendly, every time.",
              color: "bg-blue-500/20 text-blue-400",
            },
            {
              icon: Mail,
              title: "HR Cold Email Drafts",
              desc: "Personalized, spam-free emails to reach recruiters directly. 3 subject line options included.",
              color: "bg-green-500/20 text-green-400",
            },
            {
              icon: Target,
              title: "Job Fit Scoring",
              desc: "0–100% AI fit score per job. Know which roles to prioritize before you spend time applying.",
              color: "bg-yellow-500/20 text-yellow-400",
            },
            {
              icon: FileText,
              title: "Cover Letter Generator",
              desc: "Professional, conversational, or confident tone. Editable before you send. Never generic.",
              color: "bg-purple-500/20 text-purple-400",
            },
            {
              icon: BarChart3,
              title: "Application Tracker",
              desc: "Kanban + table view. Track every job from saved → applied → interview → offer. Export to CSV.",
              color: "bg-orange-500/20 text-orange-400",
            },
            {
              icon: Flame,
              title: "Daily Goals & Streaks",
              desc: "Set a daily application goal. Build a streak. Stay consistent — like Duolingo for your job search.",
              color: "bg-red-500/20 text-red-400",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all hover:border-white/20"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}
              >
                <feature.icon size={20} />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-blue-200/80">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready in 30 seconds</h2>
        <p className="text-blue-200 mb-12">One click. Four outputs. You apply.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: "1", title: "Paste JD", desc: "Add the job description" },
            { step: "2", title: "AI Generates", desc: "Resume, email, cover letter, LinkedIn note" },
            { step: "3", title: "Edit & Review", desc: "Tweak anything before sending" },
            { step: "4", title: "Apply!", desc: "Mark as applied, track progress" },
          ].map((s) => (
            <div key={s.step} className="relative">
              <div className="w-12 h-12 rounded-full bg-blue-500/30 border border-blue-500/50 flex items-center justify-center text-xl font-bold text-blue-300 mx-auto mb-3">
                {s.step}
              </div>
              <h4 className="font-semibold mb-1">{s.title}</h4>
              <p className="text-sm text-blue-200/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Global */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="p-8 rounded-2xl border border-white/10 bg-white/5">
          <Globe size={32} className="mx-auto mb-4 text-blue-400" />
          <h3 className="text-2xl font-bold mb-3">Built for global job seekers</h3>
          <p className="text-blue-200 mb-6">
            Job boards for India (Naukri, Internshala), US/Global (LinkedIn, Indeed),
            Europe (Xing, StepStone), Middle East (Bayt, GulfTalent) — salary fields
            in USD, INR, EUR, GBP, AED, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["🇮🇳 India", "🇺🇸 USA", "🇬🇧 UK", "🇩🇪 Germany", "🇸🇬 Singapore", "🇦🇪 UAE", "🇧🇷 Brazil", "🇨🇦 Canada"].map(
              (region) => (
                <span
                  key={region}
                  className="text-sm px-3 py-1 bg-white/10 rounded-full text-blue-200"
                >
                  {region}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Simple pricing</h2>
        <p className="text-blue-200 text-center mb-10">
          Start free. Upgrade when you need more.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Free",
              price: "$0",
              features: ["10 AI generations/mo", "20 tracked jobs", "Basic templates"],
              cta: "Start free",
              href: "/signup",
              highlighted: false,
            },
            {
              name: "Pro",
              price: "$9/mo",
              features: [
                "Unlimited AI generations",
                "Unlimited tracked jobs",
                "All templates",
                "Analytics dashboard",
                "7-day free trial",
              ],
              cta: "Try Pro free",
              href: "/signup",
              highlighted: true,
            },
            {
              name: "Team",
              price: "$29/mo",
              features: [
                "5 users",
                "Shared templates",
                "Team analytics",
                "Admin dashboard",
              ],
              cta: "Get Team",
              href: "/pricing",
              highlighted: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`p-6 rounded-2xl border ${
                plan.highlighted
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-3xl font-bold text-blue-300 mb-4">{plan.price}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-blue-200">
                    <Check size={14} className="text-green-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-blue-500 hover:bg-blue-400 text-white"
                    : "border border-white/20 hover:border-white/40 text-blue-200 hover:text-white"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="flex flex-wrap justify-center gap-8 text-blue-300/60 text-sm">
          {[
            { icon: Shield, text: "GDPR Compliant" },
            { icon: Shield, text: "Your data is yours — export or delete anytime" },
            { icon: Shield, text: "Never auto-submits applications" },
            { icon: Shield, text: "Human-in-the-loop — you always review first" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <item.icon size={14} />
              {item.text}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Your next job is one smart application away
        </h2>
        <p className="text-blue-200 mb-8">
          Join thousands of job seekers applying smarter with ApplyMate.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30"
        >
          Get started free <ArrowRight size={20} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-blue-300/60">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-blue-500 flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <span className="text-white/60">ApplyMate</span>
            <span>— Apply smarter. Land faster.</span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
          </div>
          <p>© 2025 ApplyMate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
