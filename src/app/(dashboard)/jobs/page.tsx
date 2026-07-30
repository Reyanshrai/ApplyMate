"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  Plus,
  Link as LinkIcon,
  Briefcase,
  MapPin,
  DollarSign,
  FileText,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { JobsList } from "@/components/jobs/jobs-list";

const jobSchema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
  location: z.string().optional(),
  jobDescription: z.string().min(50, "Please enter at least 50 characters of the job description"),
  jobUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  salary: z.string().optional(),
  jobType: z.string().optional(),
  remote: z.boolean().optional(),
});

type JobFormData = z.infer<typeof jobSchema>;

export default function JobsPage() {
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<JobFormData>({ resolver: zodResolver(jobSchema) });

  const onSubmit = async (data: JobFormData) => {
    setSubmitting(true);
    try {
      const res = await axios.post("/api/jobs", data);
      toast({
        title: "Job added!",
        description: "AI fit score calculated. Ready to generate application materials.",
      });
      reset();
      setShowForm(false);
      router.push(`/jobs/${res.data._id}`);
    } catch (err: unknown) {
      const msg =
        axios.isAxiosError(err) ? err.response?.data?.error : "Failed to add job";
      toast({ title: "Error", description: msg, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header title="Jobs" description="Add and manage job opportunities" />

      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Job Opportunities</h2>
            <p className="text-sm text-muted-foreground">
              Paste a JD or add manually — AI scores your fit instantly
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Plus size={16} />
            Add Job
          </Button>
        </div>

        {/* Add Job Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-blue-200 dark:border-blue-800">
              <CardHeader className="pb-4">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles size={16} className="text-blue-500" />
                  Add New Job Opportunity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Company *</Label>
                      <div className="relative">
                        <Briefcase
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          size={14}
                        />
                        <Input
                          {...register("company")}
                          placeholder="Google, Stripe, etc."
                          className="pl-9"
                        />
                      </div>
                      {errors.company && (
                        <p className="text-xs text-destructive">{errors.company.message}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label>Role / Job Title *</Label>
                      <Input {...register("role")} placeholder="Software Engineer, PM, etc." />
                      {errors.role && (
                        <p className="text-xs text-destructive">{errors.role.message}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label>Location</Label>
                      <div className="relative">
                        <MapPin
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          size={14}
                        />
                        <Input
                          {...register("location")}
                          placeholder="Remote, NYC, Bangalore..."
                          className="pl-9"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label>Salary Range</Label>
                      <div className="relative">
                        <DollarSign
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          size={14}
                        />
                        <Input
                          {...register("salary")}
                          placeholder="$80k–$120k, ₹15–25 LPA..."
                          className="pl-9"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label>Job URL</Label>
                      <div className="relative">
                        <LinkIcon
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                          size={14}
                        />
                        <Input
                          {...register("jobUrl")}
                          placeholder="https://linkedin.com/jobs/..."
                          className="pl-9"
                        />
                      </div>
                      {errors.jobUrl && (
                        <p className="text-xs text-destructive">{errors.jobUrl.message}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label>Job Type</Label>
                      <Select onValueChange={(v) => setValue("jobType", String(v))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="full-time">Full-time</SelectItem>
                          <SelectItem value="part-time">Part-time</SelectItem>
                          <SelectItem value="contract">Contract</SelectItem>
                          <SelectItem value="internship">Internship</SelectItem>
                          <SelectItem value="freelance">Freelance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>
                      Job Description *
                      <span className="text-muted-foreground font-normal ml-2 text-xs">
                        (paste the full JD for best AI results)
                      </span>
                    </Label>
                    <div className="relative">
                      <FileText
                        className="absolute left-3 top-3 text-muted-foreground"
                        size={14}
                      />
                      <Textarea
                        {...register("jobDescription")}
                        placeholder="Paste the full job description here..."
                        rows={8}
                        className="pl-9 font-mono text-sm resize-none"
                      />
                    </div>
                    {errors.jobDescription && (
                      <p className="text-xs text-destructive">
                        {errors.jobDescription.message}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" disabled={submitting} className="gap-2">
                      {submitting ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Sparkles size={14} />
                      )}
                      {submitting ? "Analyzing..." : "Add & Score Fit"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => { reset(); setShowForm(false); }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Jobs List */}
        <JobsList />
      </div>
    </>
  );
}
