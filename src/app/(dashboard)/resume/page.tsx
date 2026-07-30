"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FileText, Download, Plus, Upload, Loader2, Eye, Sparkles } from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const TEMPLATES = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean, modern, works great for tech roles",
    preview: "Single column, lots of white space, ATS-friendly",
    badge: "Most Popular",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Professional with subtle design touches",
    preview: "Clear sections, strong hierarchy, good for all industries",
    badge: null,
  },
  {
    id: "executive",
    name: "Executive",
    description: "Senior roles and leadership positions",
    preview: "Emphasizes impact and scale of achievements",
    badge: "Pro",
  },
];

export default function ResumePage() {
  const [profile, setProfile] = useState<{
    resumeText?: string;
    resumeUrl?: string;
    name?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("minimal");
  const { toast } = useToast();

  useEffect(() => {
    axios
      .get("/api/profile")
      .then((r) => setProfile(r.data))
      .finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("resume", file);
    try {
      await axios.post("/api/profile/upload-resume", formData);
      const res = await axios.get("/api/profile");
      setProfile(res.data);
      toast({ title: "Resume uploaded and parsed! ✨" });
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Header title="Resume Manager" description="View, upload, and manage resume versions" />

      <div className="p-6 space-y-6">
        <Tabs defaultValue="current">
          <TabsList>
            <TabsTrigger value="current">Current Resume</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="versions">Past Versions</TabsTrigger>
          </TabsList>

          {/* Current Resume */}
          <TabsContent value="current" className="mt-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-sm">Master Resume Text</CardTitle>
                    <div className="flex gap-2">
                      <label className="cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.txt"
                        className="sr-only"
                        onChange={handleUpload}
                        disabled={uploading}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5 cursor-pointer"
                      >
                        {uploading ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Upload size={12} />
                        )}
                        {uploading ? "Parsing..." : "Upload New"}
                      </Button>
                    </label>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <Skeleton className="h-64 w-full" />
                    ) : profile?.resumeText ? (
                      <Textarea
                        defaultValue={profile.resumeText}
                        rows={20}
                        className="resize-none font-mono text-xs leading-relaxed"
                        readOnly
                      />
                    ) : (
                      <div className="py-16 text-center">
                        <FileText
                          className="mx-auto mb-4 text-muted-foreground"
                          size={40}
                        />
                        <h3 className="font-semibold mb-2">No resume uploaded yet</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Upload your resume for AI to parse and use for tailoring
                        </p>
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                            className="sr-only"
                            onChange={handleUpload}
                          />
                          <Button className="gap-2 cursor-pointer">
                            <Upload size={14} /> Upload Resume
                          </Button>
                        </label>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {profile?.resumeUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2"
                        onClick={() => window.open(profile.resumeUrl, "_blank")}
                      >
                        <Eye size={14} /> View Original
                      </Button>
                    )}
                    <Link href="/jobs">
                      <Button size="sm" className="w-full gap-2">
                        <Sparkles size={14} /> Generate Tailored Version
                      </Button>
                    </Link>
                    <Link href="/profile">
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <Plus size={14} /> Edit Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Resume Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-xs text-muted-foreground space-y-2">
                      {[
                        "Keep to 1 page for < 5 years experience",
                        "Use strong action verbs (Built, Led, Scaled)",
                        "Quantify achievements with numbers",
                        "Match keywords from the JD",
                        "ATS-friendly: no tables or columns",
                      ].map((tip, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-blue-500 shrink-0 mt-0.5">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Templates */}
          <TabsContent value="templates" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TEMPLATES.map((template) => (
                <motion.div
                  key={template.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.15 }}
                >
                  <Card
                    className={`cursor-pointer transition-all ${
                      selectedTemplate === template.id
                        ? "border-blue-500 shadow-md"
                        : "hover:border-blue-300"
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-12 bg-muted rounded border border-border flex items-center justify-center">
                          <FileText size={16} className="text-muted-foreground" />
                        </div>
                        <div className="flex gap-1">
                          {template.badge && (
                            <Badge
                              className={
                                template.badge === "Pro"
                                  ? "bg-yellow-100 text-yellow-700 text-[10px]"
                                  : "bg-blue-100 text-blue-700 text-[10px]"
                              }
                            >
                              {template.badge}
                            </Badge>
                          )}
                          {selectedTemplate === template.id && (
                            <Badge className="bg-blue-100 text-blue-700 text-[10px]">
                              Selected
                            </Badge>
                          )}
                        </div>
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{template.name}</h3>
                      <p className="text-xs text-muted-foreground mb-2">
                        {template.description}
                      </p>
                      <p className="text-[11px] text-muted-foreground italic">
                        {template.preview}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Selected template is used when generating tailored resumes for jobs.
              Go to a job page and click &quot;Generate All Materials&quot; to use it.
            </p>
          </TabsContent>

          {/* Versions */}
          <TabsContent value="versions" className="mt-4">
            <Card>
              <CardContent className="py-16 text-center">
                <Download className="mx-auto mb-4 text-muted-foreground" size={32} />
                <h3 className="font-semibold mb-2">Resume Version History</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Tailored resumes generated for specific jobs appear here.
                  Generate materials for a job to create your first version.
                </p>
                <Link href="/jobs">
                  <Button className="gap-2">
                    <Sparkles size={14} /> Generate from a Job
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
