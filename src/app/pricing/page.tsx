import Link from "next/link";
import { Check, Zap, Star } from "lucide-react";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    annualPrice: 0,
    description: "Get started, no credit card needed",
    features: [
      "10 AI generations per month",
      "20 tracked job applications",
      "Basic resume template (Minimal)",
      "Application tracker (list view)",
      "Email templates library",
      "Daily goal tracker",
    ],
    notIncluded: [
      "Cover letter generator",
      "Analytics dashboard",
      "LinkedIn connection note generator",
      "Kanban tracker",
      "CSV export",
    ],
    cta: "Start free",
    href: "/signup",
    highlighted: false,
    badge: null,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9,
    annualPrice: 6.3,
    description: "Everything you need to land your dream job",
    features: [
      "Unlimited AI generations",
      "Unlimited tracked job applications",
      "All resume templates (Minimal, Modern, Executive)",
      "Cover letter generator (3 tones)",
      "LinkedIn connection note generator",
      "Analytics dashboard",
      "Kanban + table view tracker",
      "Email templates + AI personalization",
      "Follow-up reminders",
      "CSV export",
      "Priority email support",
    ],
    notIncluded: [],
    cta: "Start 7-day free trial",
    href: "/signup?plan=pro",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    id: "team",
    name: "Team",
    price: 29,
    annualPrice: 20.3,
    description: "For placement cells, bootcamps & career coaches",
    features: [
      "Everything in Pro",
      "5 team members",
      "Shared template library",
      "Team analytics dashboard",
      "Admin management panel",
      "Onboarding support",
      "Bulk job tracking",
    ],
    notIncluded: [],
    cta: "Get Team",
    href: "/signup?plan=team",
    highlighted: false,
    badge: null,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0B1F3A] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-lg">ApplyMate</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-blue-200 hover:text-white">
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

      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Start free, upgrade when you need more. All plans include a 7-day Pro trial.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 text-sm text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-4 py-1.5">
            <Star size={12} /> Save 30% with annual billing
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-7 border transition-all ${
                plan.highlighted
                  ? "border-blue-500 bg-gradient-to-b from-blue-600/20 to-blue-500/5 shadow-xl shadow-blue-500/20"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-5">
                <h2 className="text-xl font-bold mb-1">{plan.name}</h2>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-bold">
                    {plan.price === 0 ? "Free" : `$${plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-blue-300/70 mb-1">/month</span>
                  )}
                </div>
                {plan.price > 0 && (
                  <p className="text-xs text-blue-300/60">
                    or ${plan.annualPrice}/mo billed annually
                  </p>
                )}
                <p className="text-sm text-blue-200/80 mt-2">{plan.description}</p>
              </div>

              <Link
                href={plan.href}
                className={`block text-center py-3 rounded-xl text-sm font-semibold mb-6 transition-all ${
                  plan.highlighted
                    ? "bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/30"
                    : "border border-white/20 hover:border-white/40 text-blue-200 hover:text-white"
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={15}
                      className="text-green-400 shrink-0 mt-0.5"
                    />
                    <span className="text-blue-100">{f}</span>
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm opacity-30">
                    <span className="text-white/50 shrink-0 mt-0.5 text-xs font-bold leading-none">
                      ✕
                    </span>
                    <span className="text-blue-300 line-through">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently asked questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "Can I switch plans anytime?",
                a: "Yes. Upgrade or downgrade at any time. When you upgrade, you get access immediately.",
              },
              {
                q: "What counts as an AI generation?",
                a: "Each time you click 'Generate All Materials' for a job. This produces 1 resume + 1 cover letter + 1 HR email + 1 LinkedIn note.",
              },
              {
                q: "Is there a student discount?",
                a: "Yes! Students with a .edu email get 50% off Pro. Email us at hello@applymate.ai to claim.",
              },
              {
                q: "Does ApplyMate auto-submit applications?",
                a: "Never. ApplyMate drafts and prepares materials — you always review and submit yourself. This keeps you in control and ToS-safe.",
              },
              {
                q: "Is my data secure?",
                a: "Yes. ApplyMate is GDPR compliant. You can export or delete all your data at any time from Settings.",
              },
              {
                q: "What AI model powers ApplyMate?",
                a: "We use Anthropic's Claude claude-sonnet-4-5 for all AI generation tasks — one of the best models available for writing.",
              },
            ].map((item) => (
              <div key={item.q} className="border border-white/10 rounded-xl p-5">
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-sm text-blue-200/80">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
