"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  Flame,
  Target,
  TrendingUp,
  Briefcase,
  Plus,
  ArrowRight,
  Zap,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { STATUS_COLORS, STATUS_LABELS, cn } from "@/lib/utils";
import type { JobApplication } from "@/types";

// Skeleton component for loading state
function SkeletonCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <Skeleton className="h-4 w-24 mb-3" />
        <Skeleton className="h-8 w-16 mb-2" />
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );
}

interface DashboardData {
  totalApplications: number;
  appliedToday: number;
  dailyGoal: number;
  streak: number;
  responseRate: number;
  interviewRate: number;
  statusBreakdown: Record<string, number>;
  recentApplications: JobApplication[];
  weeklyData: { day: string; count: number }[];
  plan: string;
  aiGenerationsUsed: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/api/dashboard")
      .then((r) => setData(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const todayProgress = data
    ? Math.min(100, Math.round((data.appliedToday / data.dailyGoal) * 100))
    : 0;

  const stats = [
    {
      title: "Total Applications",
      value: data?.totalApplications ?? 0,
      icon: Briefcase,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-950",
      sub: "all time",
    },
    {
      title: "Daily Streak",
      value: data?.streak ?? 0,
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-50 dark:bg-orange-950",
      sub: "days in a row 🔥",
    },
    {
      title: "Response Rate",
      value: `${data?.responseRate ?? 0}%`,
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50 dark:bg-green-950",
      sub: "of applications",
    },
    {
      title: "Interview Rate",
      value: `${data?.interviewRate ?? 0}%`,
      icon: Target,
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-950",
      sub: "conversion rate",
    },
  ];

  return (
    <>
      <Header
        title="Dashboard"
        description="Your job search command center"
      />

      <div className="p-6 space-y-6">
        {/* Daily Goal Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-[#0B1F3A] to-[#1e3a5f] text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold">Today&apos;s Goal</h2>
                  <p className="text-blue-200 text-sm">
                    {data?.appliedToday ?? 0} of {data?.dailyGoal ?? 5} applications done
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-yellow-400">
                    {data?.streak ?? 0}
                  </div>
                  <div className="text-xs text-blue-200 flex items-center gap-1 justify-end">
                    <Flame size={12} className="text-orange-400" />
                    day streak
                  </div>
                </div>
              </div>
              <Progress
                value={todayProgress}
                className="h-3 bg-white/20"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-blue-200">{todayProgress}% complete</span>
                {todayProgress >= 100 && (
                  <span className="text-xs text-yellow-400 font-medium">
                    🎉 Goal crushed!
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : stats.map((stat, i) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground font-medium mb-1">
                            {stat.title}
                          </p>
                          <p className="text-2xl font-bold">{stat.value}</p>
                          <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                        </div>
                        <div className={cn("p-2 rounded-lg", stat.bg)}>
                          <stat.icon size={18} className={stat.color} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Activity */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-24 w-full" />
              ) : (
                <div className="flex items-end gap-2 h-24">
                  {data?.weeklyData.map((d, i) => {
                    const max = Math.max(...(data?.weeklyData.map((x) => x.count) ?? [1]));
                    const height = max > 0 ? Math.max(8, (d.count / max) * 88) : 8;
                    return (
                      <div key={i} className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-full bg-blue-500 rounded-t-sm transition-all"
                          style={{ height: `${height}px` }}
                        />
                        <span className="text-[10px] text-muted-foreground">{d.day}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pipeline Summary */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Pipeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {loading ? (
                <Skeleton className="h-32 w-full" />
              ) : (
                Object.entries(data?.statusBreakdown ?? {}).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <Badge
                      className={cn("text-xs font-normal", STATUS_COLORS[status])}
                    >
                      {STATUS_LABELS[status] || status}
                    </Badge>
                    <span className="text-sm font-semibold">{count as number}</span>
                  </div>
                ))
              )}
              {!loading && Object.keys(data?.statusBreakdown ?? {}).length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No applications yet
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Recent Applications</CardTitle>
            <Link href="/tracker">
              <Button variant="ghost" size="sm" className="text-xs gap-1">
                View all <ArrowRight size={12} />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-14 w-full" />
                ))}
              </div>
            ) : data?.recentApplications?.length === 0 ? (
              <div className="text-center py-10">
                <Briefcase className="mx-auto mb-3 text-muted-foreground" size={32} />
                <p className="text-sm text-muted-foreground mb-4">
                  No applications yet. Start applying!
                </p>
                <Link href="/jobs">
                  <Button size="sm" className="gap-2">
                    <Plus size={14} /> Add Your First Job
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {data?.recentApplications?.map((app) => (
                  <Link key={app._id} href={`/tracker/${app._id}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                          {app.company[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{app.role}</p>
                          <p className="text-xs text-muted-foreground">{app.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {app.fitScore && (
                          <span className="text-xs text-muted-foreground">
                            {app.fitScore}% fit
                          </span>
                        )}
                        <Badge className={cn("text-xs", STATUS_COLORS[app.status])}>
                          {STATUS_LABELS[app.status]}
                        </Badge>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              href: "/jobs",
              icon: Plus,
              label: "Add New Job",
              desc: "Paste JD and get AI materials",
              color: "from-blue-500 to-blue-600",
            },
            {
              href: "/resume",
              icon: FileText,
              label: "Update Resume",
              desc: "Keep your master profile fresh",
              color: "from-purple-500 to-purple-600",
            },
            {
              href: "/analytics",
              icon: Zap,
              label: "View Analytics",
              desc: "See what's working for you",
              color: "from-green-500 to-green-600",
            },
          ].map((action) => (
            <Link key={action.href} href={action.href}>
              <Card className="cursor-pointer hover:shadow-md transition-all group">
                <CardContent className="p-4 flex items-center gap-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shrink-0",
                      action.color
                    )}
                  >
                    <action.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold group-hover:text-blue-600 transition-colors">
                      {action.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{action.desc}</p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="ml-auto text-muted-foreground group-hover:text-blue-600 transition-colors"
                  />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

// Inline FileText since it's used in quick actions
function FileText(props: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
