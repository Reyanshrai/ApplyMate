"use client";

import { useEffect, useState, use } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Sparkles,
  Loader2,
  Copy,
  Check,
  ArrowLeft,
  ExternalLink,
  MapPin,
  DollarSign,
  CheckCircle,
  FileText,
  Mail,
} from "lucide-react";
import { Link as LinkedinIcon } from "lucide-react"; // Using Link icon as LinkedIn substitute
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { cn, STATUS_COLORS, STATUS_LABELS, fitScoreBg, checkSpamScore } from "@/lib/utils";
import type { JobApplication, AIGenerationResult } from "@/types";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      size="sm"
      variant="outline"
      className="gap-1 h-7 text-xs"
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied!" : "Copy"}
    </Button>
  );
}

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { toast } = useToast();
  const [job, setJob] = useState<JobApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<AIGenerationResult | null>(null);
  const [editableContent, setEditableContent] = useState<Record<string, string>>({});
  const [savingStatus, setSavingStatus] = useState(false);

  useEffect(() => {
    axios
      .get(`/api/jobs/${id}`)
      .then((r) => {
        setJob(r.data);
        if (r.data.tailoredResume) {
          setAiResult({
            tailoredResume: r.data.tailoredResume,
            coverLetter: r.data.coverLetter,
            hrEmail: r.data.hrEmail,
            emailSubjects: r.data.emailSubjects,
            linkedinNote: r.data.linkedinNote,
            fitScore: r.data.fitScore,
            skillsMatch: r.data.skillsMatch,
            experienceMatch: r.data.experienceMatch,
          });
          setEditableContent({
            resume: r.data.tailoredResume || "",
            coverLetter: r.data.coverLetter || "",
            hrEmail: r.data.hrEmail || "",
            linkedinNote: r.data.linkedinNote || "",
          });
        }
      })
      .catch(() => router.push("/jobs"))
      .finally(() => setLoading(false));
  }, [id, router]);

  const handleGenerate = async () => {
    if (!job) return;
    setGenerating(true);
    try {
      const res = await axios.post("/api/generate", {
        jobId: id,
        jobDescription: job.jobDescription,
        jobTitle: job.role,
        company: job.company,
      });
      setAiResult(res.data);
      setEditableContent({
        resume: res.data.tailoredResume || "",
        coverLetter: res.data.coverLetter || "",
        hrEmail: res.data.hrEmail || "",
        linkedinNote: res.data.linkedinNote || "",
      });
      toast({
        title: "Generated! ✨",
        description: "Your tailored resume, cover letter, and HR email are ready.",
      });
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.data?.upgradeRequired) {
        toast({
          title: "Limit reached",
          description: "Upgrade to Pro for unlimited AI generations.",
          variant: "destructive",
        });
      } else {
        toast({ title: "Generation failed", description: "Please try again.", variant: "destructive" });
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleStatusChange = async (status: string) => {
    if (!job) return;
    setSavingStatus(true);
    try {
      await axios.put(`/api/jobs/${id}`, {
        status,
        ...(status === "applied" && { appliedDate: new Date().toISOString().split("T")[0] }),
      });
      setJob((prev) => prev ? { ...prev, status: status as JobApplication["status"] } : prev);
      toast({ title: "Status updated!" });
    } finally {
      setSavingStatus(false);
    }
  };

  if (loading) {
    return (
      <>
        <Header title="Job Details" />
        <div className="p-6 space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </>
    );
  }

  if (!job) return null;

  const spamCheck = editableContent.hrEmail
    ? checkSpamScore(editableContent.hrEmail)
    : null;

  const STATUSES = ["saved", "applied", "under_review", "interview", "offer", "rejected"];

  return (
    <>
      <Header title={`${job.role} @ ${job.company}`} />
      <div className="p-6 space-y-6">
        {/* Back + Job Header */}
        <div>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1 mb-4 text-muted-foreground"
            onClick={() => router.back()}
          >
            <ArrowLeft size={14} /> Back
          </Button>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-lg font-bold">
                    {job.company[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{job.role}</h2>
                    <p className="text-muted-foreground">{job.company}</p>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      {job.location && (
                        <span className="flex items-center gap-1">
                          <MapPin size={12} /> {job.location}
                        </span>
                      )}
                      {job.salary && (
                        <span className="flex items-center gap-1 text-green-600">
                          <DollarSign size={12} /> {job.salary}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  {aiResult?.fitScore !== undefined && (
                    <Badge className={cn("text-sm px-3 py-1", fitScoreBg(aiResult.fitScore))}>
                      {aiResult.fitScore}% Overall Fit
                    </Badge>
                  )}
                  <div className="flex gap-2">
                    {job.jobUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1"
                        onClick={() => window.open(job.jobUrl, "_blank")}
                      >
                        <ExternalLink size={12} /> View Posting
                      </Button>
                    )}
                    <Button
                      size="sm"
                      onClick={handleGenerate}
                      disabled={generating}
                      className="gap-2 bg-blue-600 hover:bg-blue-700"
                    >
                      {generating ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Sparkles size={14} />
                      )}
                      {generating ? "Generating..." : aiResult ? "Regenerate" : "Generate All"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Status Pipeline */}
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2 font-medium">
                  APPLICATION STATUS
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      disabled={savingStatus}
                      onClick={() => handleStatusChange(s)}
                      className={cn(
                        "text-xs px-2.5 py-1 rounded-full border transition-all",
                        job.status === s
                          ? `${STATUS_COLORS[s]} border-transparent font-semibold`
                          : "border-border text-muted-foreground hover:border-foreground"
                      )}
                    >
                      {STATUS_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fit Scores */}
              {aiResult && (
                <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 gap-4">
                  {[
                    { label: "Overall Fit", val: aiResult.fitScore },
                    { label: "Skills Match", val: aiResult.skillsMatch },
                    { label: "Experience Match", val: aiResult.experienceMatch },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {s.val ?? "—"}
                        {s.val !== undefined && "%"}
                      </div>
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* AI Generated Materials */}
        {aiResult ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Tabs defaultValue="resume">
              <TabsList className="grid grid-cols-4 w-full">
                <TabsTrigger value="resume" className="gap-1.5">
                  <FileText size={12} /> Resume
                </TabsTrigger>
                <TabsTrigger value="cover-letter" className="gap-1.5">
                  <FileText size={12} /> Cover Letter
                </TabsTrigger>
                <TabsTrigger value="hr-email" className="gap-1.5">
                  <Mail size={12} /> HR Email
                </TabsTrigger>
                <TabsTrigger value="linkedin" className="gap-1.5">
                  <LinkedinIcon size={12} /> LinkedIn
                </TabsTrigger>
              </TabsList>

              <TabsContent value="resume">
                <Card>
                  <CardHeader className="pb-2 flex flex-row items-center justify-between">
                    <CardTitle className="text-sm">Tailored Resume</CardTitle>
                    <CopyButton text={editableContent.resume} />
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={editableContent.resume}
                      onChange={(e) =>
                        setEditableContent((p) => ({ ...p, resume: e.target.value }))
                      }
                      className="resume-content min-h-[400px] resize-none"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      ✓ ATS-friendly format · Edit freely before downloading
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="cover-letter">
                <Card>
                  <CardHeader className="pb-2 flex flex-row items-center justify-between">
                    <CardTitle className="text-sm">Cover Letter</CardTitle>
                    <CopyButton text={editableContent.coverLetter} />
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={editableContent.coverLetter}
                      onChange={(e) =>
                        setEditableContent((p) => ({ ...p, coverLetter: e.target.value }))
                      }
                      className="min-h-[300px] resize-none"
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="hr-email">
                <Card>
                  <CardHeader className="pb-2 flex flex-row items-center justify-between">
                    <CardTitle className="text-sm">HR Cold Email</CardTitle>
                    <CopyButton text={editableContent.hrEmail} />
                  </CardHeader>
                  <CardContent>
                    {/* Subject Lines */}
                    {aiResult.emailSubjects && aiResult.emailSubjects.length > 0 && (
                      <div className="mb-4 space-y-1.5">
                        <p className="text-xs font-medium text-muted-foreground">
                          SUBJECT LINE OPTIONS
                        </p>
                        {aiResult.emailSubjects.map((s, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm"
                          >
                            <span>{s}</span>
                            <CopyButton text={s} />
                          </div>
                        ))}
                      </div>
                    )}

                    <Textarea
                      value={editableContent.hrEmail}
                      onChange={(e) =>
                        setEditableContent((p) => ({ ...p, hrEmail: e.target.value }))
                      }
                      className="min-h-[250px] resize-none"
                    />

                    {spamCheck && (
                      <div
                        className={cn(
                          "mt-3 p-3 rounded-lg text-xs",
                          spamCheck.level === "safe"
                            ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                            : spamCheck.level === "caution"
                            ? "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                            : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
                        )}
                      >
                        <div className="flex items-center gap-1.5 font-medium mb-1">
                          <CheckCircle size={12} />
                          Spam Score: {spamCheck.score}/100 ({spamCheck.level})
                        </div>
                        {spamCheck.flaggedWords.length > 0 && (
                          <p>
                            Flagged words: {spamCheck.flaggedWords.join(", ")}
                          </p>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="linkedin">
                <Card>
                  <CardHeader className="pb-2 flex flex-row items-center justify-between">
                    <CardTitle className="text-sm">LinkedIn Connection Note</CardTitle>
                    <CopyButton text={editableContent.linkedinNote} />
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={editableContent.linkedinNote}
                      onChange={(e) =>
                        setEditableContent((p) => ({ ...p, linkedinNote: e.target.value }))
                      }
                      rows={4}
                      className="resize-none"
                      maxLength={300}
                    />
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-muted-foreground">
                        LinkedIn limit: 160 characters for connection notes
                      </p>
                      <span
                        className={cn(
                          "text-xs font-mono",
                          (editableContent.linkedinNote?.length || 0) > 160
                            ? "text-red-500"
                            : "text-muted-foreground"
                        )}
                      >
                        {editableContent.linkedinNote?.length || 0}/160
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Mark as Applied */}
            {job.status === "saved" && (
              <Button
                onClick={() => handleStatusChange("applied")}
                className="w-full gap-2 bg-green-600 hover:bg-green-700 mt-4"
                size="lg"
              >
                <CheckCircle size={16} />
                Mark as Applied
              </Button>
            )}
          </motion.div>
        ) : (
          <Card className="border-dashed border-2 border-border">
            <CardContent className="py-16 text-center">
              <Sparkles className="mx-auto mb-4 text-blue-500" size={40} />
              <h3 className="font-semibold mb-2">Generate Application Materials</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                One click generates a tailored resume, cover letter, HR cold email, and LinkedIn
                note — all personalized to this specific job.
              </p>
              <Button
                onClick={handleGenerate}
                disabled={generating}
                size="lg"
                className="gap-2"
              >
                {generating ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Sparkles size={16} />
                )}
                {generating ? "Generating with AI..." : "Generate All Materials"}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Job Description */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Job Description</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto">
              {job.jobDescription}
            </pre>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
