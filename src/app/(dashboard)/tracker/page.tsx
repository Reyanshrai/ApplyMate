"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutList,
  LayoutGrid,
  Filter,
  Download,
  StickyNote,
  MapPin,
  Calendar,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, STATUS_COLORS, STATUS_LABELS, fitScoreBg, formatDate } from "@/lib/utils";
import type { JobApplication, ApplicationStatus } from "@/types";

const COLUMNS: { key: ApplicationStatus; label: string; emoji: string }[] = [
  { key: "saved", label: "Saved", emoji: "🔖" },
  { key: "applied", label: "Applied", emoji: "📤" },
  { key: "under_review", label: "Under Review", emoji: "👀" },
  { key: "interview", label: "Interview", emoji: "📞" },
  { key: "offer", label: "Offer", emoji: "✅" },
  { key: "rejected", label: "Rejected", emoji: "❌" },
];

export default function TrackerPage() {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"kanban" | "table">("kanban");

  useEffect(() => {
    axios
      .get("/api/jobs?limit=100")
      .then((r) => setJobs(r.data.jobs))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: ApplicationStatus) => {
    // Optimistic update
    setJobs((prev) =>
      prev.map((j) => (j._id === id ? { ...j, status } : j))
    );
    await axios.put(`/api/jobs/${id}`, {
      status,
      ...(status === "applied" && { appliedDate: new Date().toISOString().split("T")[0] }),
    });
  };

  const exportCSV = () => {
    window.location.href = "/api/jobs/export";
  };

  return (
    <>
      <Header title="Application Tracker" description="Your job search pipeline" />

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Filter size={14} /> Filter
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={exportCSV}>
              <Download size={14} /> Export CSV
            </Button>
          </div>

          <Tabs value={view} onValueChange={(v) => setView(v as "kanban" | "table")}>
            <TabsList className="h-8">
              <TabsTrigger value="kanban" className="text-xs gap-1.5">
                <LayoutGrid size={12} /> Kanban
              </TabsTrigger>
              <TabsTrigger value="table" className="text-xs gap-1.5">
                <LayoutList size={12} /> Table
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {loading ? (
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
            {COLUMNS.map((col) => (
              <div key={col.key} className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            ))}
          </div>
        ) : view === "kanban" ? (
          <KanbanView jobs={jobs} onStatusChange={updateStatus} />
        ) : (
          <TableView jobs={jobs} onStatusChange={updateStatus} />
        )}
      </div>
    </>
  );
}

function KanbanView({
  jobs,
  onStatusChange,
}: {
  jobs: JobApplication[];
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((col) => {
        const colJobs = jobs.filter((j) => j.status === col.key);
        return (
          <div key={col.key} className="min-w-[220px] w-[220px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span>{col.emoji}</span>
                <span className="text-sm font-medium">{col.label}</span>
              </div>
              <Badge variant="secondary" className="text-xs h-5 min-w-5 px-1.5">
                {colJobs.length}
              </Badge>
            </div>

            <div className="space-y-2.5">
              {colJobs.map((job) => (
                <motion.div
                  key={job._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Link href={`/tracker/${job._id}`}>
                    <Card className="cursor-pointer hover:shadow-sm hover:border-blue-300 transition-all group">
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between mb-1.5">
                          <div className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs font-bold shrink-0">
                            {job.company[0]}
                          </div>
                          {job.fitScore !== undefined && (
                            <Badge
                              className={cn("text-[10px] h-4 px-1", fitScoreBg(job.fitScore))}
                            >
                              {job.fitScore}%
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs font-semibold leading-tight group-hover:text-blue-600 transition-colors">
                          {job.role}
                        </p>
                        <p className="text-[11px] text-muted-foreground">{job.company}</p>
                        {job.location && (
                          <p className="text-[10px] text-muted-foreground flex items-center gap-0.5 mt-1">
                            <MapPin size={8} /> {job.location}
                          </p>
                        )}
                        {job.appliedDate && (
                          <p className="text-[10px] text-muted-foreground flex items-center gap-0.5 mt-1">
                            <Calendar size={8} /> {formatDate(job.appliedDate)}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}

              {colJobs.length === 0 && (
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                  <p className="text-[11px] text-muted-foreground">No jobs here</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TableView({
  jobs,
  onStatusChange,
}: {
  jobs: JobApplication[];
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                Company
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                Role
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                Location
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                Status
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                Fit
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                Applied
              </th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {jobs.map((job) => (
              <tr key={job._id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-muted flex items-center justify-center text-xs font-bold">
                      {job.company[0]}
                    </div>
                    <span className="font-medium">{job.company}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{job.role}</td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                  {job.location || "—"}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={job.status}
                    onChange={(e) =>
                      onStatusChange(job._id, e.target.value as ApplicationStatus)
                    }
                    className={cn(
                      "text-xs rounded-full px-2 py-0.5 border-0 cursor-pointer font-medium",
                      STATUS_COLORS[job.status]
                    )}
                  >
                    {COLUMNS.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  {job.fitScore !== undefined ? (
                    <Badge className={cn("text-xs", fitScoreBg(job.fitScore))}>
                      {job.fitScore}%
                    </Badge>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs hidden lg:table-cell">
                  {job.appliedDate ? formatDate(job.appliedDate) : "—"}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/tracker/${job._id}`}>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <StickyNote size={12} />
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {jobs.length === 0 && (
          <div className="py-12 text-center text-sm text-muted-foreground">
            No applications tracked yet
          </div>
        )}
      </CardContent>
    </Card>
  );
}
