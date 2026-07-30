"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  Copy,
  Check,
  Mail,
  Sparkles,
  Loader2,
  Trash2,
  Edit3,
} from "lucide-react";
import { Header } from "@/components/shared/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { EmailTemplate } from "@/types";

const CATEGORY_LABELS: Record<string, string> = {
  cold_outreach: "Cold Outreach",
  follow_up: "Follow-Up",
  thank_you: "Thank You",
  salary_negotiation: "Salary Negotiation",
  referral_request: "Referral Request",
  custom: "Custom",
};

const CATEGORY_COLORS: Record<string, string> = {
  cold_outreach: "bg-blue-100 text-blue-700",
  follow_up: "bg-yellow-100 text-yellow-700",
  thank_you: "bg-green-100 text-green-700",
  salary_negotiation: "bg-purple-100 text-purple-700",
  referral_request: "bg-orange-100 text-orange-700",
  custom: "bg-gray-100 text-gray-700",
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      size="sm"
      variant="ghost"
      className="h-7 w-7 p-0"
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
    </Button>
  );
}

export default function EmailsPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [filterCategory, setFilterCategory] = useState("all");
  const [newTemplate, setNewTemplate] = useState({
    name: "",
    category: "custom",
    subject: "",
    body: "",
  });
  const [creating, setCreating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    axios
      .get("/api/emails")
      .then((r) => setTemplates(r.data))
      .finally(() => setLoading(false));
  }, []);

  const createTemplate = async () => {
    if (!newTemplate.name || !newTemplate.subject || !newTemplate.body) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setCreating(true);
    try {
      const res = await axios.post("/api/emails", newTemplate);
      setTemplates((prev) => [res.data, ...prev]);
      setNewTemplate({ name: "", category: "custom", subject: "", body: "" });
      setShowCreate(false);
      toast({ title: "Template created!" });
    } catch {
      toast({ title: "Failed to create template", variant: "destructive" });
    } finally {
      setCreating(false);
    }
  };

  const filteredTemplates =
    filterCategory === "all"
      ? templates
      : templates.filter((t) => t.category === filterCategory);

  return (
    <>
      <Header title="Email Templates" description="Pre-built templates for every stage" />

      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-2 flex-wrap">
            {["all", ...Object.keys(CATEGORY_LABELS)].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  filterCategory === cat
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-border text-muted-foreground hover:border-foreground"
                }`}
              >
                {cat === "all" ? "All" : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <Button onClick={() => setShowCreate(true)} className="gap-2" size="sm">
            <Plus size={14} /> New Template
          </Button>
        </div>

        {/* Templates Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i}>
                <CardContent className="p-5 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-16 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template) => (
              <Card
                key={template._id}
                className="cursor-pointer hover:shadow-md hover:border-blue-300 transition-all group"
                onClick={() => setSelectedTemplate(template)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-semibold">{template.name}</p>
                      <Badge
                        className={`text-[10px] mt-1 ${
                          CATEGORY_COLORS[template.category] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {CATEGORY_LABELS[template.category] || template.category}
                      </Badge>
                    </div>
                    {template.isDefault && (
                      <Badge variant="outline" className="text-[10px]">
                        Default
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground font-medium mb-1">
                    {template.subject}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {template.body}
                  </p>
                  <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" variant="default" className="text-xs h-7 gap-1 flex-1">
                      <Edit3 size={10} /> View & Edit
                    </Button>
                    <CopyButton text={`Subject: ${template.subject}\n\n${template.body}`} />
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredTemplates.length === 0 && (
              <div className="col-span-3 text-center py-12">
                <Mail className="mx-auto mb-3 text-muted-foreground" size={32} />
                <p className="text-sm text-muted-foreground">No templates found</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Template Detail Dialog */}
      <Dialog
        open={!!selectedTemplate}
        onOpenChange={() => setSelectedTemplate(null)}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedTemplate?.name}</span>
              {selectedTemplate && (
                <div className="flex items-center gap-2">
                  <CopyButton
                    text={`Subject: ${selectedTemplate.subject}\n\n${selectedTemplate.body}`}
                  />
                  {!selectedTemplate.isDefault && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 w-7 p-0 text-destructive"
                      onClick={async () => {
                        await axios.delete(`/api/emails/${selectedTemplate._id}`);
                        setTemplates((prev) =>
                          prev.filter((t) => t._id !== selectedTemplate._id)
                        );
                        setSelectedTemplate(null);
                        toast({ title: "Template deleted" });
                      }}
                    >
                      <Trash2 size={12} />
                    </Button>
                  )}
                </div>
              )}
            </DialogTitle>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4 mt-2">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs font-medium text-muted-foreground mb-1">SUBJECT</p>
                <p className="text-sm">{selectedTemplate.subject}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">BODY</p>
                <Textarea
                  defaultValue={selectedTemplate.body}
                  rows={12}
                  className="resize-none text-sm font-mono"
                  readOnly={selectedTemplate.isDefault}
                />
                {selectedTemplate.isDefault && (
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <Sparkles size={10} />
                    Use placeholders like {"{name}"}, {"{company}"}, {"{role}"} — AI replaces them per job
                  </p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Template Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Email Template</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Template Name</Label>
              <Input
                value={newTemplate.name}
                onChange={(e) => setNewTemplate((p) => ({ ...p, name: e.target.value }))}
                placeholder="My custom template"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select
                value={newTemplate.category}
              onValueChange={(v) => setNewTemplate((p) => ({ ...p, category: v ?? "custom" }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                    <SelectItem key={val} value={val}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Subject Line</Label>
              <Input
                value={newTemplate.subject}
                onChange={(e) => setNewTemplate((p) => ({ ...p, subject: e.target.value }))}
                placeholder="Application for {role} at {company}"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Email Body</Label>
              <Textarea
                value={newTemplate.body}
                onChange={(e) => setNewTemplate((p) => ({ ...p, body: e.target.value }))}
                rows={8}
                placeholder="Hi {recruiterName},&#10;&#10;..."
                className="resize-none text-sm"
              />
            </div>
            <Button onClick={createTemplate} disabled={creating} className="w-full gap-2">
              {creating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              {creating ? "Creating..." : "Create Template"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
