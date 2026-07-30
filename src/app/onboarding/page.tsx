"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Upload,
  Target,
  Zap,
  CheckCircle,
  ArrowRight,
  Loader2,
  User,
  Briefcase,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

const STEPS = [
  {
    id: 1,
    title: "Welcome to ApplyMate!",
    subtitle: "Let's set up your profile in 2 minutes",
    icon: Zap,
  },
  {
    id: 2,
    title: "Upload your resume",
    subtitle: "AI will parse it and fill your profile automatically",
    icon: Upload,
  },
  {
    id: 3,
    title: "Set your job preferences",
    subtitle: "Tell us what you're looking for",
    icon: Briefcase,
  },
  {
    id: 4,
    title: "Set your daily goal",
    subtitle: "How many applications per day?",
    icon: Target,
  },
  {
    id: 5,
    title: "You're all set!",
    subtitle: "Start applying smarter today",
    icon: CheckCircle,
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [dailyGoal, setDailyGoal] = useState("5");
  const [targetRoles, setTargetRoles] = useState("");
  const [location, setLocation] = useState("");

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;
  const currentStep = STEPS[step - 1];

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("resume", file);
    try {
      await axios.post("/api/profile/upload-resume", formData);
      setStep(3);
    } catch {
      // Continue even if upload fails
      setStep(3);
    } finally {
      setUploading(false);
    }
  };

  const handleFinish = async () => {
    try {
      await axios.put("/api/profile", {
        dailyGoal: parseInt(dailyGoal),
        targetRoles: targetRoles
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        preferredLocations: location ? [location] : [],
        onboardingCompleted: true,
      });
    } catch {}
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1F3A] via-[#1e3a5f] to-[#0B1F3A] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-2xl font-bold text-white">ApplyMate</span>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-blue-300/70 mb-2">
            <span>Step {step} of {STEPS.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-1.5 bg-white/10" />
        </div>

        {/* Step Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-white/10 backdrop-blur border-white/20">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/30 border border-blue-400/30 flex items-center justify-center mx-auto mb-4">
                    <currentStep.icon size={24} className="text-blue-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">
                    {currentStep.title}
                  </h2>
                  <p className="text-blue-200/80 text-sm">{currentStep.subtitle}</p>
                </div>

                {/* Step Content */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: "✨", text: "AI tailors your resume per job" },
                        { icon: "📧", text: "Drafts HR cold emails" },
                        { icon: "📊", text: "Tracks all applications" },
                        { icon: "🔥", text: "Streak to stay motivated" },
                      ].map((item) => (
                        <div
                          key={item.text}
                          className="p-3 bg-white/5 rounded-xl border border-white/10"
                        >
                          <div className="text-xl mb-1">{item.icon}</div>
                          <p className="text-xs text-blue-200">{item.text}</p>
                        </div>
                      ))}
                    </div>
                    <Button
                      className="w-full bg-blue-500 hover:bg-blue-400 gap-2"
                      onClick={() => setStep(2)}
                    >
                      Let&apos;s get started <ArrowRight size={16} />
                    </Button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center">
                      {uploading ? (
                        <div>
                          <Loader2
                            size={28}
                            className="animate-spin mx-auto mb-3 text-blue-400"
                          />
                          <p className="text-sm text-blue-200">
                            AI is parsing your resume...
                          </p>
                        </div>
                      ) : (
                        <>
                          <Upload className="mx-auto mb-3 text-blue-400" size={28} />
                          <p className="text-sm text-blue-200 mb-3">
                            Drop your resume here or click to upload
                          </p>
                          <p className="text-xs text-blue-300/50 mb-4">
                            PDF, DOC, DOCX, TXT · Max 5MB
                          </p>
                          <label className="cursor-pointer">
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx,.txt"
                              className="sr-only"
                              onChange={handleResumeUpload}
                            />
                            <Button
                              variant="outline"
                              className="border-white/30 text-white hover:bg-white/10 cursor-pointer"
                            >
                              Choose file
                            </Button>
                          </label>
                        </>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      className="w-full text-blue-300/70 hover:text-white"
                      onClick={() => setStep(3)}
                    >
                      Skip for now — I&apos;ll fill it manually
                    </Button>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label className="text-white/80 text-sm">Target roles</Label>
                      <Input
                        value={targetRoles}
                        onChange={(e) => setTargetRoles(e.target.value)}
                        placeholder="Software Engineer, Product Manager, Data Analyst..."
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                      />
                      <p className="text-[11px] text-blue-300/50">Comma separated</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-white/80 text-sm">Preferred location</Label>
                      <Input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Remote, New York, Bangalore, London..."
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                      />
                    </div>
                    <Button
                      className="w-full bg-blue-500 hover:bg-blue-400 gap-2"
                      onClick={() => setStep(4)}
                    >
                      Continue <ArrowRight size={16} />
                    </Button>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-white mb-2">{dailyGoal}</p>
                      <p className="text-sm text-blue-200">applications per day</p>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      {[3, 5, 10, 15, 20].map((n) => (
                        <button
                          key={n}
                          onClick={() => setDailyGoal(n.toString())}
                          className={`w-12 h-12 rounded-full border text-sm font-bold transition-all ${
                            dailyGoal === n.toString()
                              ? "bg-blue-500 border-blue-500 text-white"
                              : "border-white/20 text-blue-200 hover:border-white/40"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                    <Button
                      className="w-full bg-blue-500 hover:bg-blue-400 gap-2"
                      onClick={() => setStep(5)}
                    >
                      Set goal <ArrowRight size={16} />
                    </Button>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4 text-center">
                    <div className="flex justify-center gap-4 mb-4">
                      {["✨", "🎯", "🔥", "📈"].map((e, i) => (
                        <motion.span
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="text-3xl"
                        >
                          {e}
                        </motion.span>
                      ))}
                    </div>
                    <p className="text-blue-200 text-sm">
                      Your profile is set up. Time to start applying smarter!
                    </p>
                    <Button
                      className="w-full bg-blue-500 hover:bg-blue-400 gap-2 text-base py-3"
                      onClick={handleFinish}
                    >
                      Go to Dashboard <ArrowRight size={18} />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
