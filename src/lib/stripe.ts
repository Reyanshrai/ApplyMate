import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-07-29.dahlia" as const,
});

export const PLANS = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    annualPrice: 0,
    description: "Get started with the basics",
    features: [
      "10 AI generations/month",
      "20 tracked jobs",
      "Basic resume template",
      "Application tracker",
      "Email templates library",
    ],
    limits: {
      aiGenerations: 10,
      trackedJobs: 20,
    },
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 9,
    annualPrice: 75.6, // 30% off
    description: "Everything you need to land your dream job",
    features: [
      "Unlimited AI generations",
      "Unlimited tracked jobs",
      "All resume templates",
      "Cover letter generator",
      "LinkedIn note generator",
      "Analytics dashboard",
      "Email templates + AI personalization",
      "Follow-up reminders",
      "CSV export",
      "Priority support",
    ],
    limits: {
      aiGenerations: "unlimited" as const,
      trackedJobs: "unlimited" as const,
    },
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID,
    stripeAnnualPriceId: process.env.STRIPE_PRO_ANNUAL_PRICE_ID,
    popular: true,
  },
  team: {
    id: "team",
    name: "Team",
    price: 29,
    annualPrice: 243.6, // 30% off
    description: "For placement cells, bootcamps, and career coaches",
    features: [
      "Everything in Pro",
      "5 team members",
      "Shared templates",
      "Team analytics",
      "Admin dashboard",
      "Onboarding support",
    ],
    limits: {
      aiGenerations: "unlimited" as const,
      trackedJobs: "unlimited" as const,
      teamMembers: 5,
    },
    stripePriceId: process.env.STRIPE_TEAM_PRICE_ID,
    stripeAnnualPriceId: process.env.STRIPE_TEAM_ANNUAL_PRICE_ID,
  },
};

export async function createCheckoutSession(
  userId: string,
  userEmail: string,
  plan: "pro" | "team",
  annual: boolean = false
) {
  const priceId = annual
    ? PLANS[plan].stripeAnnualPriceId
    : PLANS[plan].stripePriceId;

  if (!priceId) throw new Error("Stripe price ID not configured");

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: userEmail,
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: { userId, plan },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
    subscription_data: {
      trial_period_days: 7,
      metadata: { userId },
    },
    allow_promotion_codes: true,
  });

  return session;
}

export async function createPortalSession(customerId: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings`,
  });
}
