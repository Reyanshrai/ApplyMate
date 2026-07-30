import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Only redirect on server if session is available
  // (avoids prerender errors at build time)
  try {
    const session = await auth();
    if (session?.user) {
      redirect("/dashboard");
    }
  } catch {
    // During static prerender auth() may not be available — that's fine
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1F3A] via-[#1e3a5f] to-[#0B1F3A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
