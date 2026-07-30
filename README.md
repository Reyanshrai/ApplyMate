# ApplyMate — AI-Powered Job Application Copilot

> **Apply smarter. Land faster.**

ApplyMate eliminates the repetitive grind of daily job applications. It auto-tailors resumes, drafts personalized HR outreach emails, generates cover letters, tracks applications with a Kanban board, and gamifies your job search with streaks — all powered by Anthropic Claude.

---

## ✨ Features

| Feature | Free | Pro ($9/mo) |
|---|---|---|
| AI resume tailoring per job | 10/mo | Unlimited |
| HR cold email drafts | 10/mo | Unlimited |
| Cover letter generator | 10/mo | Unlimited |
| LinkedIn connection note | 10/mo | Unlimited |
| Job fit scoring (0–100%) | ✅ | ✅ |
| Application tracker (Kanban + Table) | ✅ | ✅ |
| Email templates library | ✅ | ✅ |
| Analytics dashboard | ✅ | ✅ |
| Daily goals & streaks | ✅ | ✅ |
| CSV export | — | ✅ |
| Priority support | — | ✅ |

---

## 🏗 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion |
| State | Zustand |
| Forms | React Hook Form + Zod |
| Backend | Next.js API Routes (Node.js runtime) |
| Database | MongoDB via Mongoose |
| Auth | NextAuth v5 (Google OAuth + credentials) |
| AI | Anthropic Claude (claude-sonnet-4-5) |
| File storage | Cloudinary |
| Payments | Stripe (subscriptions + webhooks) |
| Deployment | Vercel (frontend + API) |
| CI/CD | GitHub Actions |

---

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 18
- MongoDB (local or [Atlas](https://www.mongodb.com/atlas) free tier)
- Accounts for: [Anthropic](https://console.anthropic.com), [Google Cloud](https://console.cloud.google.com) (OAuth), [Stripe](https://dashboard.stripe.com), [Cloudinary](https://cloudinary.com)

### 1. Clone & install

```bash
git clone https://github.com/your-org/applymate.git
cd applymate
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in every value:

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/applymate

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generate: openssl rand -base64 32>

# Google OAuth (console.cloud.google.com → Credentials → OAuth 2.0)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Anthropic (console.anthropic.com → API Keys)
ANTHROPIC_API_KEY=

# Stripe (dashboard.stripe.com → Developers → API keys)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_PRO_ANNUAL_PRICE_ID=price_...
STRIPE_TEAM_PRICE_ID=price_...
STRIPE_TEAM_ANNUAL_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Cloudinary (cloudinary.com → Dashboard)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Set up Stripe webhook (local testing)

```bash
# Install Stripe CLI
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook signing secret it prints and set it as `STRIPE_WEBHOOK_SECRET`.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/              # Login, signup
│   ├── (dashboard)/         # All authenticated pages
│   │   ├── dashboard/       # Home dashboard
│   │   ├── jobs/            # Job discovery + [id] detail/generator
│   │   ├── tracker/         # Kanban + table tracker
│   │   ├── resume/          # Resume manager
│   │   ├── emails/          # Email templates library
│   │   ├── analytics/       # Stats & insights
│   │   ├── profile/         # Master profile editor
│   │   └── settings/        # Account, billing, preferences
│   ├── api/
│   │   ├── auth/            # NextAuth + register
│   │   ├── jobs/            # CRUD for job applications
│   │   ├── generate/        # AI generation endpoint
│   │   ├── profile/         # Profile CRUD + resume upload
│   │   ├── emails/          # Email templates CRUD
│   │   ├── dashboard/       # Dashboard stats
│   │   ├── analytics/       # Detailed analytics
│   │   ├── user/            # User account management
│   │   └── stripe/          # Checkout, webhook, portal
│   ├── blog/                # SEO blog (static)
│   ├── pricing/             # Pricing page
│   ├── onboarding/          # 5-step onboarding wizard
│   └── page.tsx             # Marketing landing page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── shared/              # Sidebar, Header
│   └── jobs/                # JobsList component
├── lib/
│   ├── ai.ts                # Anthropic Claude calls
│   ├── auth.ts              # NextAuth config
│   ├── db.ts                # MongoDB connection
│   ├── models.ts            # Mongoose models
│   ├── stripe.ts            # Stripe helpers + plan config
│   └── utils.ts             # cn, spam-check, fit score helpers
├── store/
│   └── useAppStore.ts       # Zustand global state
├── types/
│   ├── index.ts             # All shared TypeScript types
│   └── next-auth.d.ts       # Session type augmentation
├── hooks/
│   └── use-toast.ts         # Toast notification hook
└── middleware.ts            # Route protection
```

---

## 🔑 Key API Routes

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Email registration |
| GET/PUT | `/api/profile` | Master profile CRUD |
| POST | `/api/profile/upload-resume` | Resume upload + AI parse |
| GET/POST | `/api/jobs` | List / create job applications |
| GET/PUT/DELETE | `/api/jobs/[id]` | Single job operations |
| POST | `/api/generate` | Generate all AI materials for a job |
| POST | `/api/generate/personalize` | Personalize email template |
| GET | `/api/dashboard` | Dashboard stats + streak |
| GET | `/api/analytics` | Detailed analytics data |
| GET/POST | `/api/emails` | Email templates |
| DELETE | `/api/emails/[id]` | Delete custom template |
| POST | `/api/stripe/checkout` | Create Stripe checkout session |
| POST | `/api/stripe/portal` | Open Stripe billing portal |
| POST | `/api/stripe/webhook` | Stripe event handler |

---

## 🚢 Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import repo in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example`
4. Deploy — Vercel handles the rest

### Railway (backend alternative)

If you prefer a separate backend: the API routes work as a standalone Express app with minimal adaptation. See `Railway` docs for Node.js deployment.

---

## 🤝 Contributing

PRs are welcome. Please:
1. Fork the repo and create a branch: `git checkout -b feature/your-feature`
2. Run `npx tsc --noEmit` and `npm run lint` before submitting
3. Keep PRs focused — one feature or fix per PR

---

## 📄 License

MIT — free to use, modify, and deploy.

---

*ApplyMate — Apply smarter. Land faster.*
