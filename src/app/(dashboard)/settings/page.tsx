"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import {
  User,
  CreditCard,
  Bell,
  Shield,
  Trash2,
  Loader2,
  Target,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { data: session } = useSession();
  const { toast } = useToast();
  const [dailyGoal, setDailyGoal] = useState("5");
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async (plan: string) => {
    setLoading(true);
    try {
      const res = await axios.post("/api/stripe/checkout", { plan, annual: false });
      window.location.href = res.data.url;
    } catch {
      toast({ title: "Failed to open checkout", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleManageBilling = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/stripe/portal");
      window.location.href = res.data.url;
    } catch {
      toast({ title: "No active subscription found", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDailyGoal = async () => {
    await axios.put("/api/profile", { dailyGoal: parseInt(dailyGoal) });
    toast({ title: "Daily goal updated!" });
  };

  return (
    <>
      <Header title="Settings" description="Manage your account and preferences" />

      <div className="p-6 max-w-2xl space-y-6">
        {/* Account Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <User size={14} /> Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg font-bold">
                {session?.user?.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <p className="font-semibold">{session?.user?.name}</p>
                <p className="text-sm text-muted-foreground">{session?.user?.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Billing */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <CreditCard size={14} /> Plan & Billing
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="font-semibold">Free Plan</p>
                <p className="text-sm text-muted-foreground">
                  10 AI generations/month · 20 tracked jobs
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge>Current</Badge>
                <Button variant="outline" size="sm" onClick={handleManageBilling} disabled={loading}>
                  Manage Billing
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Card className="border-blue-200 dark:border-blue-800">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold">Pro</p>
                    <p className="text-blue-600 font-bold">$9/mo</p>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Unlimited AI · All templates · Analytics
                  </p>
                  <Button
                    className="w-full"
                    size="sm"
                    disabled={loading}
                    onClick={() => handleUpgrade("pro")}
                  >
                    {loading ? <Loader2 size={14} className="animate-spin" /> : null}
                    Upgrade to Pro
                  </Button>
                  <p className="text-[10px] text-muted-foreground text-center mt-1">
                    7-day free trial
                  </p>
                </CardContent>
              </Card>

              <Card className="border-yellow-200 dark:border-yellow-800">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold">Team</p>
                    <p className="text-yellow-600 font-bold">$29/mo</p>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    5 users · Shared templates · Team analytics
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    size="sm"
                    disabled={loading}
                    onClick={() => handleUpgrade("team")}
                  >
                    Upgrade to Team
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Daily Goal */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Target size={14} /> Daily Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="space-y-1.5 flex-1">
                <Label>Applications per day</Label>
                <Input
                  type="number"
                  min="1"
                  max="50"
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(e.target.value)}
                  className="w-32"
                />
              </div>
              <Button onClick={handleSaveDailyGoal} size="sm" className="mt-5">
                Save
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Bell size={14} /> Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                label: "Weekly summary email",
                desc: "Jobs applied, response rate, tips",
              },
              {
                label: "Follow-up reminders",
                desc: "Get reminded to follow up on applications",
              },
              {
                label: "Streak reminders",
                desc: "Don't break your application streak",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Privacy & GDPR */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Shield size={14} /> Privacy & Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              ApplyMate is GDPR compliant. You own your data.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => {
                  toast({ title: "Data export requested. Email will be sent within 24 hours." });
                }}
              >
                Export My Data
              </Button>
            </div>

            <Separator />

            <div>
              <p className="text-sm font-medium text-destructive mb-1 flex items-center gap-1.5">
                <Trash2 size={14} /> Danger Zone
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                Permanently delete your account and all data. This cannot be undone.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="text-destructive border-destructive hover:bg-destructive hover:text-white"
                onClick={() => {
                  if (confirm("Are you sure? This will permanently delete your account.")) {
                    toast({
                      title: "Account deletion requested",
                      description: "Your account will be deleted within 30 days.",
                      variant: "destructive",
                    });
                  }
                }}
              >
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
