"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  Target,
  Briefcase,
  CheckCircle,
  XCircle,
  MessageCircle,
  Zap,
  Award,
  Calendar,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface AnalyticsData {
  totalApplications: number;
  responseRate: number;
  interviewRate: number;
  offerRate: number;
  rejectionRate: number;
  avgFitScore: number;
  streak: number;
  statusBreakdown: Record<string, number>;
  weeklyData: { date: string; day: string; count: number }[];
  monthlyTrend: { month: string; count: number }[];
  topRoles: { role: string; count: number }[];
  recentApplications: { _id: string; company: string; role: string; fitScore?: number }[];
  aiGenerationsUsed: number;
  plan: string;
}

const STATUS_STYLES: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  saved:        { color: "bg-gray-400",   icon: Briefcase,      label: "Saved" },
  applied:      { color: "bg-blue-500",   icon: Briefcase,      label: "Applied" },
  under_review: { color: "bg-yellow-500", icon: MessageCircle,  label: "Under Review" },
  interview:    { color: "bg-purple-500", icon: Target,         label: "Interview" },
  offer:        { color: "bg-green-500",  icon: CheckCircle,    label: "Offer" },
  rejected:     { color: "bg-red-400",    icon: XCircle,        label: "Rejected" },
};

function StatCard({
  label, value, icon: Icon, color, bg, sub, delay = 0,
}: {
  label: string; value: string | number; icon: React.ElementType;
  color: string; bg: string; sub?: string; delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Card>
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-1">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
              {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
            </div>
            <div className={cn("p-2 rounded-lg", bg)}>
              <Icon size={18} className={color} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/api/analytics")
      .then((r) => setData(r.data))
      .finally(() => setLoading(false));
  }, []);

  // Weekly bar chart
  const maxWeekly = Math.max(...(data?.weeklyData?.map((d) => d.count) ?? [1]), 1);

  // Monthly trend
  const maxMonthly = Math.max(...(data?.monthlyTrend?.map((d) => d.count) ?? [1]), 1);

  // Funnel data
  const funnel = data
    ? [
        { label: "Applied",      count: data.statusBreakdown?.applied      || 0, color: "bg-blue-500" },
        { label: "Under Review", count: data.statusBreakdown?.under_review  || 0, color: "bg-yellow-500" },
        { label: "Interview",    count: data.statusBreakdown?.interview     || 0, color: "bg-purple-500" },
        { label: "Offer",        count: data.statusBreakdown?.offer         || 0, color: "bg-green-500" },
        { label: "Rejected",     count: data.statusBreakdown?.rejected      || 0, color: "bg-red-400" },
      ]
    : [];
  const funnelMax = Math.max(...funnel.map((f) => f.count), 1);

  return (
    <>
      <Header title="Analytics" description="Track what's working in your job search" />

      <div className="p-6 space-y-6">

        {/* ── Top KPIs ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <Card key={i}><CardContent className="p-5"><Skeleton className="h-16 w-full" /></CardContent></Card>
              ))
            : [
                {
                  label: "Total Applications", value: data?.totalApplications ?? 0,
                  icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950",
                  sub: "all time",
                },
                {
                  label: "Response Rate", value: `${data?.responseRate ?? 0}%`,
                  icon: TrendingUp, color: "text-green-600", bg: "bg-green-50 dark:bg-green-950",
                  sub: "applications → reply",
                },
                {
                  label: "Interview Rate", value: `${data?.interviewRate ?? 0}%`,
                  icon: Target, color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-950",
                  sub: "applied → interview",
                },
                {
                  label: "Avg Fit Score", value: `${data?.avgFitScore ?? 0}%`,
                  icon: Award, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-950",
                  sub: "across all jobs",
                },
              ].map((s, i) => (
                <StatCard key={s.label} {...s} delay={i * 0.1} />
              ))}
        </div>

        {/* ── Secondary KPIs ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <Card key={i}><CardContent className="p-5"><Skeleton className="h-12 w-full" /></CardContent></Card>
              ))
            : [
                {
                  label: "Offer Rate",      value: `${data?.offerRate ?? 0}%`,
                  icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-950",
                  sub: "interviews → offer",
                },
                {
                  label: "Rejection Rate",  value: `${data?.rejectionRate ?? 0}%`,
                  icon: XCircle,  color: "text-red-500",   bg: "bg-red-50 dark:bg-red-950",
                  sub: "of applications",
                },
                {
                  label: "Day Streak",       value: data?.streak ?? 0,
                  icon: Zap,      color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-950",
                  sub: "consecutive days",
                },
                {
                  label: "AI Generations",  value: data?.plan === "free" ? `${data?.aiGenerationsUsed ?? 0}/10` : "∞",
                  icon: BarChart3, color: "text-indigo-500",  bg: "bg-indigo-50 dark:bg-indigo-950",
                  sub: data?.plan === "free" ? "this month (free)" : "Pro — unlimited",
                },
              ].map((s, i) => (
                <StatCard key={s.label} {...s} delay={0.4 + i * 0.05} />
              ))}
        </div>

        {/* ── Charts row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Weekly Activity */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar size={14} className="text-muted-foreground" />
                Last 14 Days
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-36 w-full" />
              ) : (
                <div className="flex items-end gap-1 h-36">
                  {data?.weeklyData?.map((d, i) => {
                    const pct = maxWeekly > 0 ? (d.count / maxWeekly) * 100 : 0;
                    return (
                      <div key={i} className="flex flex-col items-center gap-1 flex-1 group relative">
                        {d.count > 0 && (
                          <span className="absolute -top-5 text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            {d.count}
                          </span>
                        )}
                        <motion.div
                          className="w-full bg-blue-500 rounded-t-sm min-h-[3px]"
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.max(3, pct * 1.36)}px` }}
                          transition={{ duration: 0.5, delay: i * 0.03 }}
                        />
                        <span className="text-[9px] text-muted-foreground leading-none">
                          {d.day.split(",")[0]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Monthly Trend */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp size={14} className="text-muted-foreground" />
                6-Month Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-36 w-full" />
              ) : (
                <div className="flex items-end gap-2 h-36">
                  {data?.monthlyTrend?.map((d, i) => {
                    const pct = maxMonthly > 0 ? (d.count / maxMonthly) * 100 : 0;
                    return (
                      <div key={i} className="flex flex-col items-center gap-1.5 flex-1 group relative">
                        {d.count > 0 && (
                          <span className="absolute -top-5 text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            {d.count}
                          </span>
                        )}
                        <motion.div
                          className="w-full bg-purple-500 rounded-t-sm min-h-[3px]"
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.max(3, pct * 1.36)}px` }}
                          transition={{ duration: 0.6, delay: i * 0.08 }}
                        />
                        <span className="text-[10px] text-muted-foreground">{d.month}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* ── Funnel + Top Roles ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Conversion Funnel */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Conversion Funnel</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-48 w-full" />
              ) : (
                <div className="space-y-3">
                  {funnel.map((stage) => (
                    <div key={stage.label} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{stage.label}</span>
                        <span className="font-semibold tabular-nums">{stage.count}</span>
                      </div>
                      <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={cn("h-full rounded-full", stage.color)}
                          initial={{ width: 0 }}
                          animate={{ width: `${(stage.count / funnelMax) * 100}%` }}
                          transition={{ duration: 0.7, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Top Roles Applied To */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Top Roles You Apply To</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-48 w-full" />
              ) : data?.topRoles?.length ? (
                <div className="space-y-2.5">
                  {data.topRoles.slice(0, 6).map((r, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground shrink-0">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{r.role}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {r.count} {r.count === 1 ? "app" : "apps"}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No role data yet — start applying!
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* ── Status Breakdown ── */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-24 w-full" />
            ) : (
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {Object.entries(STATUS_STYLES).map(([key, style]) => {
                  const count = data?.statusBreakdown?.[key] ?? 0;
                  const IconComp = style.icon;
                  return (
                    <div key={key} className="text-center p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                      <div className={cn("w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2", style.color, "bg-opacity-20")}>
                        <IconComp size={14} className="text-foreground" />
                      </div>
                      <div className="text-xl font-bold">{count}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{style.label}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* ── Upgrade nudge for Free plan ── */}
        {!loading && data?.plan === "free" && (
          <Card className="border-yellow-200 dark:border-yellow-800 bg-yellow-50/50 dark:bg-yellow-950/20">
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="font-semibold text-sm">AI Generations this month</p>
                  <p className="text-xs text-muted-foreground">
                    {data.aiGenerationsUsed} of 10 used — upgrade for unlimited
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-1 max-w-xs">
                  <Progress value={(data.aiGenerationsUsed / 10) * 100} className="h-2 flex-1" />
                  <Link
                    href="/pricing"
                    className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded-full font-medium transition-colors shrink-0"
                  >
                    Upgrade
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
