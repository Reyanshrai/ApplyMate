"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import {
  Upload,
  Plus,
  Trash2,
  Save,
  Loader2,
  User,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  Star,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { generateId } from "@/lib/utils";

const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  location: z.string().optional(),
  portfolioUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  summary: z.string().optional(),
  yearsOfExperience: z.coerce.number().min(0).max(50),
  noticePeriod: z.string().optional(),
  workExperience: z.array(
    z.object({
      id: z.string(),
      company: z.string().min(1),
      role: z.string().min(1),
      location: z.string().optional(),
      startDate: z.string().min(1),
      endDate: z.string().optional(),
      current: z.boolean(),
      description: z.array(z.string()),
    })
  ),
  education: z.array(
    z.object({
      id: z.string(),
      institution: z.string().min(1),
      degree: z.string().min(1),
      field: z.string().min(1),
      startDate: z.string().min(1),
      endDate: z.string().optional(),
      gpa: z.string().optional(),
    })
  ),
  skills: z.array(z.string()),
  targetRoles: z.array(z.string()),
  languages: z.array(z.string()),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [newSkills, setNewSkills] = useState<string[]>([]);
  const { toast } = useToast();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      workExperience: [],
      education: [],
      skills: [],
      targetRoles: [],
      languages: ["English"],
    },
  });

  const {
    fields: expFields,
    append: appendExp,
    remove: removeExp,
  } = useFieldArray({ control, name: "workExperience" });

  const {
    fields: eduFields,
    append: appendEdu,
    remove: removeEdu,
  } = useFieldArray({ control, name: "education" });

  const skills = watch("skills") || [];

  useEffect(() => {
    axios
      .get("/api/profile")
      .then((r) => {
        reset({
          ...r.data,
          yearsOfExperience: r.data.yearsOfExperience || 0,
          workExperience: r.data.workExperience || [],
          education: r.data.education || [],
          skills: r.data.skills || [],
          targetRoles: r.data.targetRoles || [],
          languages: r.data.languages || ["English"],
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (data: ProfileFormData) => {
    setSaving(true);
    try {
      await axios.put("/api/profile", data);
      toast({ title: "Profile saved!" });
    } catch {
      toast({ title: "Error saving profile", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post("/api/profile/upload-resume", formData);
      toast({
        title: "Resume parsed! ✨",
        description: `Auto-filled: ${res.data.parsedFields?.join(", ")}`,
      });
      // Re-fetch profile to get updated data
      const profile = await axios.get("/api/profile");
      reset({
        ...profile.data,
        yearsOfExperience: profile.data.yearsOfExperience || 0,
        workExperience: profile.data.workExperience || [],
        education: profile.data.education || [],
        skills: profile.data.skills || [],
        targetRoles: profile.data.targetRoles || [],
        languages: profile.data.languages || ["English"],
      });
    } catch {
      toast({ title: "Failed to parse resume", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed || skills.includes(trimmed)) return;
    setValue("skills", [...skills, trimmed]);
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setValue(
      "skills",
      skills.filter((s) => s !== skill)
    );
  };

  if (loading) {
    return (
      <>
        <Header title="My Profile" />
        <div className="p-6 space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </>
    );
  }

  return (
    <>
      <Header title="My Profile" description="Your master profile used for all AI generations" />

      <div className="p-6">
        {/* Resume Upload Banner */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
          <CardContent className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm">Upload Resume for Auto-Fill</p>
              <p className="text-xs text-muted-foreground">
                AI parses your resume and populates all fields automatically
              </p>
            </div>
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                className="sr-only"
                onChange={handleResumeUpload}
                disabled={uploading}
              />
              <Button variant="outline" size="sm" className="gap-2 cursor-pointer">
                {uploading ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Upload size={14} />
                )}
                {uploading ? "Parsing..." : "Upload PDF/DOC"}
              </Button>
            </label>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Tabs defaultValue="personal">
            <TabsList className="grid grid-cols-5 w-full mb-6">
              <TabsTrigger value="personal" className="gap-1.5 text-xs">
                <User size={12} /> Personal
              </TabsTrigger>
              <TabsTrigger value="experience" className="gap-1.5 text-xs">
                <Briefcase size={12} /> Experience
              </TabsTrigger>
              <TabsTrigger value="education" className="gap-1.5 text-xs">
                <GraduationCap size={12} /> Education
              </TabsTrigger>
              <TabsTrigger value="skills" className="gap-1.5 text-xs">
                <Code size={12} /> Skills
              </TabsTrigger>
              <TabsTrigger value="preferences" className="gap-1.5 text-xs">
                <Star size={12} /> Preferences
              </TabsTrigger>
            </TabsList>

            {/* Personal Info */}
            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Full Name *</Label>
                    <Input {...register("name")} placeholder="Jane Smith" />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email *</Label>
                    <Input {...register("email")} type="email" />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label>Phone</Label>
                    <Input {...register("phone")} placeholder="+1 234 567 8900" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Location</Label>
                    <Input {...register("location")} placeholder="New York, NY / Remote" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>LinkedIn URL</Label>
                    <Input
                      {...register("linkedinUrl")}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>GitHub URL</Label>
                    <Input
                      {...register("githubUrl")}
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Portfolio / Website</Label>
                    <Input
                      {...register("portfolioUrl")}
                      placeholder="https://yoursite.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Years of Experience</Label>
                    <Input
                      {...register("yearsOfExperience")}
                      type="number"
                      min={0}
                      max={50}
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <Label>Professional Summary</Label>
                    <Textarea
                      {...register("summary")}
                      placeholder="Brief summary of your background and career goals..."
                      rows={4}
                      className="resize-none"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Work Experience */}
            <TabsContent value="experience">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Work Experience</CardTitle>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="gap-1"
                    onClick={() =>
                      appendExp({
                        id: generateId(),
                        company: "",
                        role: "",
                        location: "",
                        startDate: "",
                        endDate: "",
                        current: false,
                        description: [""],
                      })
                    }
                  >
                    <Plus size={14} /> Add Role
                  </Button>
                </CardHeader>
                <CardContent className="space-y-6">
                  {expFields.map((field, idx) => (
                    <div key={field.id} className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">
                          Role #{idx + 1}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive"
                          onClick={() => removeExp(idx)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">Company *</Label>
                          <Input
                            {...register(`workExperience.${idx}.company`)}
                            placeholder="Google"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Role *</Label>
                          <Input
                            {...register(`workExperience.${idx}.role`)}
                            placeholder="Software Engineer"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Location</Label>
                          <Input
                            {...register(`workExperience.${idx}.location`)}
                            placeholder="Remote / NYC"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Start Date</Label>
                          <Input
                            {...register(`workExperience.${idx}.startDate`)}
                            placeholder="Jan 2022"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">End Date</Label>
                          <Input
                            {...register(`workExperience.${idx}.endDate`)}
                            placeholder="Dec 2024 (leave blank if current)"
                          />
                        </div>
                        <div className="flex items-center gap-2 pt-5">
                          <input
                            type="checkbox"
                            {...register(`workExperience.${idx}.current`)}
                            className="rounded"
                          />
                          <Label className="text-xs font-normal">Currently working here</Label>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Key Achievements / Responsibilities</Label>
                        <Textarea
                          value={watch(`workExperience.${idx}.description`)?.join("\n") || ""}
                          onChange={(e) =>
                            setValue(
                              `workExperience.${idx}.description`,
                              e.target.value.split("\n").filter(Boolean)
                            )
                          }
                          placeholder="• Built X that improved Y by Z%&#10;• Led team of 5 engineers..."
                          rows={4}
                          className="resize-none text-sm font-mono"
                        />
                        <p className="text-[11px] text-muted-foreground">
                          One bullet per line. AI uses these for resume tailoring.
                        </p>
                      </div>
                    </div>
                  ))}
                  {expFields.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No experience added yet. Click &quot;Add Role&quot; to start.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education */}
            <TabsContent value="education">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Education</CardTitle>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="gap-1"
                    onClick={() =>
                      appendEdu({
                        id: generateId(),
                        institution: "",
                        degree: "",
                        field: "",
                        startDate: "",
                        endDate: "",
                        gpa: "",
                      })
                    }
                  >
                    <Plus size={14} /> Add Education
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {eduFields.map((field, idx) => (
                    <div key={field.id} className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">
                          Education #{idx + 1}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive"
                          onClick={() => removeEdu(idx)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">Institution *</Label>
                          <Input
                            {...register(`education.${idx}.institution`)}
                            placeholder="MIT"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Degree *</Label>
                          <Input
                            {...register(`education.${idx}.degree`)}
                            placeholder="B.Tech / B.S. / MBA"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Field of Study *</Label>
                          <Input
                            {...register(`education.${idx}.field`)}
                            placeholder="Computer Science"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">GPA</Label>
                          <Input
                            {...register(`education.${idx}.gpa`)}
                            placeholder="3.8/4.0"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Start Year</Label>
                          <Input
                            {...register(`education.${idx}.startDate`)}
                            placeholder="2018"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">End Year</Label>
                          <Input
                            {...register(`education.${idx}.endDate`)}
                            placeholder="2022"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills */}
            <TabsContent value="skills">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Skills & Technologies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-4">
                    <Input
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                      placeholder="Add a skill (e.g. React, Python, Figma)..."
                      className="flex-1"
                    />
                    <Button type="button" onClick={addSkill} variant="outline">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="gap-1 cursor-pointer hover:bg-destructive/20 transition-colors"
                        onClick={() => removeSkill(skill)}
                      >
                        {skill}
                        <span className="text-muted-foreground text-[10px]">×</span>
                      </Badge>
                    ))}
                    {skills.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        No skills added yet. Type above and press Enter or click Add.
                      </p>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Click a skill badge to remove it. These are matched against job descriptions for AI fit scoring.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences */}
            <TabsContent value="preferences">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Job Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label>Notice Period</Label>
                    <Input
                      {...register("noticePeriod")}
                      placeholder="Immediate / 2 weeks / 1 month / 3 months"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Languages Spoken</Label>
                    <Input
                      value={watch("languages")?.join(", ") || ""}
                      onChange={(e) =>
                        setValue(
                          "languages",
                          e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                        )
                      }
                      placeholder="English, Hindi, Spanish..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Target Roles</Label>
                    <Input
                      value={watch("targetRoles")?.join(", ") || ""}
                      onChange={(e) =>
                        setValue(
                          "targetRoles",
                          e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                        )
                      }
                      placeholder="Software Engineer, Product Manager, Data Scientist..."
                    />
                    <p className="text-xs text-muted-foreground">Comma separated</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Button
            type="submit"
            disabled={saving}
            className="mt-6 w-full md:w-auto gap-2"
            size="lg"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </form>
      </div>
    </>
  );
}
