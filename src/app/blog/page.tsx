import Link from "next/link";
import { Zap, ArrowRight, Clock, Tag } from "lucide-react";

const POSTS = [
  {
    slug: "how-to-write-cold-email-to-hr",
    title: "How to Write a Cold Email to HR That Actually Gets Replies",
    excerpt:
      "Most cold emails to recruiters land in the trash. Here's the exact formula — subject line, opening, body, CTA — that gets a 30%+ response rate.",
    category: "Outreach",
    readTime: "5 min read",
    date: "Jul 2025",
    featured: true,
  },
  {
    slug: "ats-resume-tips-2025",
    title: "ATS Resume Tips for 2025: What Actually Passes the Filter",
    excerpt:
      "Over 75% of resumes are rejected by ATS before a human sees them. These are the specific rules that get you through — formatting, keywords, structure.",
    category: "Resume",
    readTime: "7 min read",
    date: "Jul 2025",
    featured: true,
  },
  {
    slug: "linkedin-job-search-strategy",
    title: "The LinkedIn Job Search Strategy That Gets You Noticed",
    excerpt:
      "Profile optimization, connection note templates, and how to turn passive browsing into real opportunities — step by step.",
    category: "LinkedIn",
    readTime: "6 min read",
    date: "Jun 2025",
    featured: false,
  },
  {
    slug: "job-search-india-guide",
    title: "Complete Job Search Guide for India: Naukri, LinkedIn & Cold Outreach",
    excerpt:
      "Specific tactics for the Indian job market — from Naukri profile setup to reaching HRs on LinkedIn and crafting cover letters that work.",
    category: "India",
    readTime: "8 min read",
    date: "Jun 2025",
    featured: false,
  },
  {
    slug: "follow-up-email-after-applying",
    title: "The Perfect Follow-Up Email After Applying (with Templates)",
    excerpt:
      "When to follow up, what to say, and three email templates you can use right now — without sounding desperate.",
    category: "Outreach",
    readTime: "4 min read",
    date: "Jun 2025",
    featured: false,
  },
  {
    slug: "salary-negotiation-email-guide",
    title: "How to Negotiate Salary Over Email (Scripts Included)",
    excerpt:
      "Counter-offer emails that work — specific scripts for different scenarios, what numbers to put in, and when to push back.",
    category: "Negotiation",
    readTime: "5 min read",
    date: "May 2025",
    featured: false,
  },
  {
    slug: "remote-job-search-guide",
    title: "How to Find Remote Jobs in 2025: The Complete Playbook",
    excerpt:
      "Which platforms actually have remote roles, how to filter signal from noise, and how to position yourself for async-first companies.",
    category: "Remote",
    readTime: "6 min read",
    date: "May 2025",
    featured: false,
  },
  {
    slug: "cover-letter-that-gets-interviews",
    title: "How to Write a Cover Letter That Gets Interviews (Not the Trash)",
    excerpt:
      "The three-paragraph formula used by candidates who land 2x more interviews — with real examples and what to never say.",
    category: "Resume",
    readTime: "5 min read",
    date: "Apr 2025",
    featured: false,
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Outreach:    "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  Resume:      "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  LinkedIn:    "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300",
  India:       "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  Negotiation: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Remote:      "bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300",
};

export const metadata = {
  title: "Blog — ApplyMate | Job Search Tips & Career Advice",
  description:
    "Practical job search tips: ATS resume hacks, cold email templates, LinkedIn strategies, salary negotiation scripts, and more.",
};

export default function BlogPage() {
  const featured = POSTS.filter((p) => p.featured);
  const rest = POSTS.filter((p) => !p.featured);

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
        <div className="flex items-center gap-4 text-sm">
          <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get started free
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-3">Job Search Playbook</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Practical guides, templates, and strategies to help you apply smarter,
            write better emails, and land more interviews.
          </p>
        </div>

        {/* Featured Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {featured.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <div className="group p-6 rounded-2xl border-2 border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 hover:border-blue-400 transition-all cursor-pointer h-full">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      CATEGORY_COLORS[post.category] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                    ★ Featured
                  </span>
                </div>
                <h2 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {post.readTime}
                    </span>
                    <span>{post.date}</span>
                  </div>
                  <span className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1 group-hover:gap-2 transition-all font-medium">
                    Read <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* All Posts */}
        <h2 className="text-xl font-bold mb-6">All Articles</h2>
        <div className="space-y-3">
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <div className="group flex items-start justify-between gap-4 p-5 rounded-xl border border-border hover:border-blue-300 hover:bg-muted/30 transition-all cursor-pointer">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${
                        CATEGORY_COLORS[post.category] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <Tag size={9} /> {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="font-semibold text-sm group-hover:text-blue-600 transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 hidden md:block">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-muted-foreground hidden md:flex items-center gap-1">
                    <Clock size={11} /> {post.readTime}
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-muted-foreground group-hover:text-blue-600 transition-colors"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Put these tips into action</h3>
          <p className="text-blue-200 mb-6">
            ApplyMate auto-generates tailored resumes, cover letters, and HR cold emails — so you can focus on applying, not writing.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
          >
            Start for free <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
