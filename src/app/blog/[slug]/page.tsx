import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Zap, Clock, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

// ── Content map ──────────────────────────────────────────────────────────────
const ARTICLES: Record<
  string,
  { title: string; category: string; readTime: string; date: string; content: string }
> = {
  "how-to-write-cold-email-to-hr": {
    title: "How to Write a Cold Email to HR That Actually Gets Replies",
    category: "Outreach",
    readTime: "5 min read",
    date: "July 2025",
    content: `
## Why Most Cold Emails Fail

Recruiters receive hundreds of emails a day. Most land in the trash within three seconds because they open with something like: *"I am very interested in joining your organisation and believe I would be a great fit."*

That sentence tells the reader nothing useful. It's about you, not them.

The emails that get replies flip this — they're specific, short, and give the recruiter a reason to respond.

## The Formula: Subject + Hook + Bridge + CTA

### Subject Line
Your subject line is the make-or-break. Aim for under 50 characters, use the role name, and avoid buzzwords.

**Good:**
- \`Application — Senior Frontend Engineer, Stripe\`
- \`Re: SWE role at Notion | 4 yrs React exp\`
- \`Frontend dev with fintech background — [Role]\`

**Bad:**
- \`Exciting opportunity for your team\`
- \`Please consider my application\`
- \`Hello there!\`

### The Hook (line 1–2)
Get specific immediately. Reference something real about the company.

*"I saw you're scaling the payments API team after the Series C — congrats on the raise. I've spent the last 3 years building payment flows at Razorpay and would love to bring that experience to Stripe."*

### The Bridge (2–3 sentences)
Your most relevant proof point. One number if possible.

*"At my current company I led a team of 4 engineers to reduce checkout latency by 40%, directly improving conversion. I'm especially drawn to your focus on developer experience — it's something I've written about publicly."*

### The CTA
One clear ask. Not "please review my resume". Ask for something small.

*"Would a 15-minute call this week work for you? Happy to share my portfolio in the meantime."*

---

## Full Template

> **Subject:** Application — [Role] at [Company] | [Your name]
>
> Hi [Name / Hiring Manager],
>
> [Company-specific hook — 1 sentence showing you did your homework].
>
> [Your most relevant achievement in 1–2 sentences. Include a number.]
>
> I'd love to learn more about what you're building and explore whether I could be a strong fit for the [role] position.
>
> Would a 15-minute call this week work? I've attached my resume — happy to share more.
>
> Best,
> [Your name]

---

## Key Rules

1. **Name the person** — "Hi Sarah" beats "Hi Hiring Manager"
2. **Under 150 words** — anything longer won't be read
3. **One job, one email** — don't list multiple roles you'd accept
4. **Follow up once, 7 days later** — a single follow-up doubles response rates
5. **No attachments on cold outreach** — offer to share on reply, don't front-load

---

*ApplyMate generates personalized HR cold emails for every job you add — including 3 subject line options. [Try it free →](/signup)*
    `.trim(),
  },

  "ats-resume-tips-2025": {
    title: "ATS Resume Tips for 2025: What Actually Passes the Filter",
    category: "Resume",
    readTime: "7 min read",
    date: "July 2025",
    content: `
## What is an ATS and Why Does it Matter

An Applicant Tracking System (ATS) is software that parses your resume into a structured database before a human sees it. Over 75% of companies with 50+ employees use one.

If your resume can't be parsed correctly, it scores low and gets filtered out — regardless of your experience.

## The 6 ATS Rules That Matter

### 1. Single-column layout only
Multi-column resumes break most parsers. The ATS reads left-to-right, top-to-bottom. Side panels, skill boxes on the right, and tables confuse it.

Use a clean, single-column format. That's it.

### 2. Standard section headings
ATS software looks for keywords like "Experience", "Education", "Skills". Creative headings like "Where I've Been" or "My Toolkit" won't be recognized.

Stick to: **Summary, Experience, Education, Skills, Projects, Certifications**

### 3. Match keywords from the job description
This is the most impactful thing you can do. If the JD says "React.js" and your resume says "ReactJS", that's a mismatch in some parsers.

**Process:**
- Copy the full JD into a text editor
- Highlight the skills and tools mentioned
- Make sure each one appears verbatim in your resume (if you actually have it)

### 4. Date format consistency
Use "Month Year" format consistently: *Jan 2022 – Dec 2023*. Avoid "2022-23" or just "2022".

### 5. Avoid images, icons, and graphics
Logos, headshots, icons next to section titles — these all break parsing. Plain text only.

### 6. File format: PDF > DOCX (usually)
Most modern ATS can parse both, but a PDF preserves your formatting. If the application says "submit as Word doc", do that. Otherwise, PDF.

---

## High-Impact Bullet Point Formula

Weak: *Worked on backend API development*

Strong: *Built RESTful API in Node.js handling 2M req/day, reducing p95 latency from 340ms to 120ms*

The formula: **Action verb + What + Technology/Context + Result**

Use numbers wherever possible: %, time saved, users impacted, revenue influenced, team size led.

---

## Quick Checklist

- [ ] Single column layout
- [ ] Standard section headings
- [ ] Keywords match JD verbatim
- [ ] No tables, columns, or text boxes
- [ ] No images or icons
- [ ] Consistent date formatting
- [ ] Saved as PDF (unless told otherwise)
- [ ] Under 1 page if < 5 years experience; 2 pages max otherwise

---

*ApplyMate's AI rewrites your resume bullets to match each job description while keeping everything ATS-safe. [Try it free →](/signup)*
    `.trim(),
  },

  "follow-up-email-after-applying": {
    title: "The Perfect Follow-Up Email After Applying (with Templates)",
    category: "Outreach",
    readTime: "4 min read",
    date: "June 2025",
    content: `
## When to Follow Up

Wait **5–7 business days** after submitting your application before following up. Following up same-day or next day reads as impatient. Waiting two weeks means the role may already be filled.

If the job posting mentions a specific review timeline ("we'll get back to you within 2 weeks"), wait until after that window.

## What to Say

Your follow-up should be 3–4 sentences max. You're not writing a new cover letter — you're reminding them you exist and reaffirming interest.

---

## Template 1: Standard Follow-Up

> **Subject:** Following up — [Role] Application
>
> Hi [Name],
>
> I submitted my application for the [Role] position at [Company] last week and wanted to briefly follow up.
>
> I'm genuinely excited about this role — specifically [one concrete thing: the product direction / the engineering challenges / the market you're in]. My experience in [relevant skill] feels directly applicable.
>
> Please let me know if there's anything additional you'd like from me. I'm available for a call at your convenience.
>
> Best,
> [Your name]

---

## Template 2: If You've Spoken Before (referral or event)

> **Subject:** Re: [Role] at [Company] — Quick follow-up
>
> Hi [Name],
>
> We spoke briefly at [event/intro by X] — I wanted to follow up on my application for [Role].
>
> I've since [one new development: finished a project, published something, got a certification] and remain very interested. Happy to share more if helpful.
>
> Thanks for your time,
> [Your name]

---

## Template 3: Second Follow-Up (if no reply after 10 days)

Send this once only. If there's still no reply, move on.

> **Subject:** Final follow-up — [Role] Application
>
> Hi [Name],
>
> I know you're busy — just a final note to say I'm still very interested in the [Role] at [Company]. If the position has been filled, no worries at all.
>
> Either way, I'd love to stay connected.
>
> Best,
> [Your name]

---

## What NOT to Do

- Don't ask "Did you see my application?" — presumptuous
- Don't follow up more than twice
- Don't CC their manager or contact via multiple channels simultaneously
- Don't apologize for following up — it's professional, not rude

---

*ApplyMate includes pre-built follow-up templates for every stage. [Try it free →](/signup)*
    `.trim(),
  },

  "linkedin-job-search-strategy": {
    title: "The LinkedIn Job Search Strategy That Gets You Noticed",
    category: "LinkedIn",
    readTime: "6 min read",
    date: "June 2025",
    content: `
## Your Profile is Your Landing Page

Most job seekers apply on LinkedIn but ignore their own profile. This is a mistake — recruiters search LinkedIn daily and inbound beats outbound every time.

### Headline Formula
Don't just put your job title. Use: **Role | Key Skill | One Outcome**

*"Frontend Engineer | React & TypeScript | Helping teams ship faster"*

### About Section
Write in first person. 3–4 short paragraphs:
1. What you do and your years of experience
2. What you're good at (specific skills + tools)
3. What you've achieved (one or two proof points with numbers)
4. What you're looking for now (be specific)

### Experience Section
Mirror your resume. ATS keywords live here. Recruiters search by skill + title combinations.

---

## The 80/20 of LinkedIn Job Searching

**80% of results come from:**
1. Direct recruiter outreach to your profile
2. Employee referrals
3. Connection-note conversations

**Not from:** Applying through the Easy Apply button (where 500+ others also applied in the first hour)

---

## Connection Note Template

You have 160 characters. Be specific.

> *"Hi [Name] — I saw [Company]'s [role] opening. I've spent 3 years doing exactly this at [Current Co]. Would love to connect and learn more."*

Or for a recruiter:

> *"Hi [Name] — I'm actively looking for [role] opportunities and noticed you recruit in this space. Would love to be on your radar."*

---

## Signaling You're Open to Work

- Turn on **Open to Work** (visible to recruiters only, not your current employer)
- Update your profile with recent keywords from roles you want
- Engage with company posts — recruiters see this

---

*ApplyMate generates LinkedIn connection notes (under 160 chars) for every job you add. [Try it free →](/signup)*
    `.trim(),
  },
};

// Fill remaining with stubs
const STUB_CONTENT = (title: string) => `
## Coming Soon

This article — *${title}* — is being written by our team.

In the meantime, check out our other guides or [start using ApplyMate free](/signup) to generate tailored application materials instantly.
`.trim();

["job-search-india-guide", "salary-negotiation-email-guide", "remote-job-search-guide", "cover-letter-that-gets-interviews"].forEach((slug) => {
  const titles: Record<string, string> = {
    "job-search-india-guide": "Complete Job Search Guide for India",
    "salary-negotiation-email-guide": "How to Negotiate Salary Over Email",
    "remote-job-search-guide": "How to Find Remote Jobs in 2025",
    "cover-letter-that-gets-interviews": "How to Write a Cover Letter That Gets Interviews",
  };
  if (!ARTICLES[slug]) {
    ARTICLES[slug] = {
      title: titles[slug],
      category: "Guide",
      readTime: "5 min read",
      date: "2025",
      content: STUB_CONTENT(titles[slug]),
    };
  }
});

// ── generateStaticParams ─────────────────────────────────────────────────────
export function generateStaticParams() {
  return Object.keys(ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) return { title: "Article not found" };
  return {
    title: `${article.title} | ApplyMate Blog`,
    description: article.content.substring(0, 160).replace(/[#*]/g, "").trim(),
  };
}

// ── Page Component ────────────────────────────────────────────────────────────
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) notFound();

  // Very simple Markdown-to-HTML renderer (no external dependency)
  const html = article.content
    .split("\n")
    .map((line) => {
      if (line.startsWith("## ")) return `<h2>${line.slice(3)}</h2>`;
      if (line.startsWith("### ")) return `<h3>${line.slice(4)}</h3>`;
      if (line.startsWith("- [ ] ")) return `<li class="checklist">☐ ${line.slice(6)}</li>`;
      if (line.startsWith("- ")) return `<li>${line.slice(2)}</li>`;
      if (line.startsWith("> ")) return `<blockquote>${line.slice(2)}</blockquote>`;
      if (line.startsWith("---")) return `<hr />`;
      if (line.startsWith("*") && line.endsWith("*") && line.length > 2)
        return `<p class="italic text-muted-foreground">${line.slice(1, -1)}</p>`;
      if (line.trim() === "") return `<br />`;
      // inline code
      const withCode = line.replace(/`([^`]+)`/g, "<code>$1</code>");
      // inline bold
      const withBold = withCode.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      // inline links
      const withLinks = withBold.replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" class="text-blue-600 underline hover:text-blue-800">$1</a>'
      );
      return `<p>${withLinks}</p>`;
    })
    .join("\n");

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-bold text-base">ApplyMate</span>
        </Link>
        <Link
          href="/signup"
          className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Try free
        </Link>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} /> All articles
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 text-sm text-muted-foreground">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium dark:bg-blue-900 dark:text-blue-300">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {article.readTime}
            </span>
            <span>{article.date}</span>
          </div>
          <h1 className="text-3xl font-bold leading-tight">{article.title}</h1>
        </header>

        {/* Body */}
        <div
          className="prose prose-slate dark:prose-invert max-w-none
            [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3
            [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2
            [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-3
            [&_li]:text-muted-foreground [&_li]:ml-4 [&_li]:list-disc [&_li]:mb-1
            [&_blockquote]:border-l-4 [&_blockquote]:border-blue-400 [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-4 [&_blockquote]:bg-muted/40 [&_blockquote]:rounded-r-lg [&_blockquote]:text-sm [&_blockquote]:text-foreground [&_blockquote]:whitespace-pre-line
            [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_code]:font-mono [&_code]:text-blue-700 dark:[&_code]:text-blue-300
            [&_hr]:border-border [&_hr]:my-8
            [&_strong]:text-foreground [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {/* CTA */}
        <div className="mt-16 p-7 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <h3 className="font-bold text-lg mb-2">Put this into practice instantly</h3>
          <p className="text-blue-200 text-sm mb-4">
            ApplyMate auto-generates tailored resumes, cover letters, and HR cold emails for every job you add — in under 30 seconds.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-white text-blue-700 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-50 transition-colors"
          >
            Start free — no credit card <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
