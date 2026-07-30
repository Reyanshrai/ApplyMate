"use client";

import { useEffect, useState, use } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  StickyNote,
  Bell,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { cn, STATUS_COLORS, STATUS_LABELS, fitScoreBg, formatDate } from "@/lib/utils";
import type { JobApplication, ApplicationStatus } from "@/types";
import Link from "next/link";

const STATUSES: ApplicationStatus[] = [
  "saved",
  "applied",
  "under_review",
  "interview",
  "offer",
  "rejected",
];

export default function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { toast } = useToast();
  const [job, setJob] = useState<JobApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios
      .get(`/api/jobs/${id}`)
      .then((r) => {
        setJob(r.data);
        setNotes(r.data.notes || "");
        setFollowUpDate(r.data.followUpDate || "");
      })
      .catch(() => router.push("/tracker"))
      .finally(() => setLoading(false));
  }, [id, router]);

  const saveNotes = async () => {
    setSaving(true);
    await axios.put(`/api/jobs/${id}`, { notes, followUpDate });
    toast({ title: "Saved!" });
    setSaving(false);
  };

  const updateStatus = async (status: ApplicationStatus) => {
    await axios.put(`/api/jobs/${id}`, {
      status,
      ...(status === "applied" && { appliedDate: new Date().toISOString().split("T")[0] }),
    });
    setJob((prev) => prev ? { ...prev, status } : prev);
    toast({ title: "Status updated" });
  };

  const deleteJob = async () => {
    if (!confirm("Delete this application?")) return;
    await axios.delete(`/api/jobs/${id}`);
    router.push("/tracker");
  };

  if (loading) {
    return (
      <>
        <Header title="Application Detail" />
        <div className="p-6">
          <Skeleton className="h-40 w-full mb-4" />
          <Skeleton className="h-64 w-full" />
        </div>
      </>
    );
  }

  if (!job) return null;

  return (
    <>
      <Header title={`${job.role} @ ${job.company}`} />
      <div className="p-6 space-y-5">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 text-muted-foreground"
          onClick={() => router.back()}
        >
          <ArrowLeft size={14} /> Back to Tracker
        </Button>

        {/* Summary Card */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-lg font-bold">
                  {job.company[0]}
                </div>
                <div>
                  <h2 className="font-bold text-xl">{job.role}</h2>
                  <p className="text-muted-foreground">{job.company}</p>
                  {job.location && (
                    <p className="text-sm text-muted-foreground">{job.location}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {job.fitScore !== undefined && (
                  <Badge className={cn("text-sm", fitScoreBg(job.fitScore))}>
                    {job.fitScore}% fit
                  </Badge>
                )}
                <Link href={`/jobs/${job._id}`}>
                  <Button variant="outline" size="sm" className="gap-1">
                    <ExternalLink size={12} /> View Details
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive gap-1"
                  onClick={deleteJob}
                >
                  <Trash2 size={12} /> Delete
                </Button>
              </div>
            </div>

            {/* Status timeline */}
            <div className="mt-5 pt-4 border-t border-border">
              <p className="text-xs font-medium text-muted-foreground mb-3">STATUS</p>
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(s)}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-full border transition-all",
                      job.status === s
                        ? `${STATUS_COLORS[s]} border-transparent font-semibold`
                        : "border-border text-muted-foreground hover:border-foreground"
                    )}
                  >
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
              {job.appliedDate && (
                <p className="text-xs text-muted-foreground mt-2">
                  Applied: {formatDate(job.appliedDate)}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Notes */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <StickyNote size={14} /> Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Interview feedback, contact names, key talking points..."
                rows={6}
                className="resize-none text-sm"
              />
            </CardContent>
          </Card>

          {/* Follow-up Reminder */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Bell size={14} /> Follow-up Reminder
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Reminder Date</Label>
                <div className="relative">
                  <Calendar
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={14}
                  />
                  <Input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="pl-9"
                  />
                </div>
                {followUpDate && (
                  <p className="text-xs text-muted-foreground">
                    Follow up on {formatDate(followUpDate)}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { label: "Overall Fit", val: job.fitScore },
                  { label: "Skills", val: job.skillsMatch },
                  { label: "Experience", val: job.experienceMatch },
                ].map((s) => (
                  <div key={s.label} className="text-center p-2 bg-muted/50 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">
                      {s.val ?? "—"}
                      {s.val !== undefined && "%"}
                    </div>
                    <div className="text-[10px] text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Button onClick={saveNotes} disabled={saving} className="w-full">
          {saving ? "Saving..." : "Save Notes & Reminder"}
        </Button>
      </div>
    </>
  );
}
