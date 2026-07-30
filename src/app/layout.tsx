import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ApplyMate — Apply Smarter. Land Faster.",
    template: "%s | ApplyMate",
  },
  description:
    "AI-powered job application copilot. Auto-tailor resumes, draft HR emails, track applications — apply smarter and land faster.",
  keywords: [
    "job application",
    "AI resume",
    "cover letter generator",
    "job tracker",
    "career tools",
  ],
  authors: [{ name: "ApplyMate" }],
  creator: "ApplyMate",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://applymate.ai",
    title: "ApplyMate — Apply Smarter. Land Faster.",
    description: "AI-powered job application copilot for global job seekers.",
    siteName: "ApplyMate",
  },
  twitter: {
    card: "summary_large_image",
    title: "ApplyMate — Apply Smarter. Land Faster.",
    description: "AI-powered job application copilot for global job seekers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
