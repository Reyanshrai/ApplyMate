"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Briefcase, MapPin, ExternalLink, Sparkles, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, STATUS_COLORS, STATUS_LABELS, fitScoreBg } from "@/lib/utils";
import type { JobApplication } from "@/types";

export function JobsList() {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`/api/jobs?page=${page}&limit=12`)
      .then((r) => {
        setJobs(r.data.jobs);
        setTotal(r.data.pagination.total);
      })
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-5 space-y-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-16" />
              <div className="flex gap-2 pt-2">
                <Skeleton className="h-7 w-20" />
                <Skeleton className="h-7 w-20" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <Card>
        <CardContent className="py-16 text-center">
          <Briefcase className="mx-auto mb-4 text-muted-foreground" size={40} />
          <h3 className="font-semibold mb-2">No jobs added yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Click &quot;Add Job&quot; above to start tracking opportunities
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {jobs.map((job, i) => (
          <Link key={job._id} href={`/jobs/${job._id}`}>
            <Card className="cursor-pointer hover:shadow-md hover:border-blue-300 transition-all group h-full">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground shrink-0">
                      {job.company[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-tight group-hover:text-blue-600 transition-colors">
                        {job.role}
                      </p>
                      <p className="text-xs text-muted-foreground">{job.company}</p>
                    </div>
                  </div>
                  {job.fitScore !== undefined && (
                    <Badge className={cn("text-xs shrink-0", fitScoreBg(job.fitScore))}>
                      {job.fitScore}% fit
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  {job.location && (
                    <span className="flex items-center gap-1">
                      <MapPin size={10} />
                      {job.location}
                    </span>
                  )}
                  {job.salary && (
                    <span className="text-green-600 dark:text-green-400 font-medium">
                      {job.salary}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={cn("text-xs", STATUS_COLORS[job.status])}>
                    {STATUS_LABELS[job.status]}
                  </Badge>
                  {job.jobType && (
                    <Badge variant="outline" className="text-xs">
                      {job.jobType}
                    </Badge>
                  )}
                  {job.remote && (
                    <Badge variant="outline" className="text-xs text-blue-600">
                      Remote
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                  <Button
                    size="sm"
                    variant="default"
                    className="text-xs h-7 gap-1 flex-1"
                  >
                    <Sparkles size={10} />
                    Generate Materials
                  </Button>
                  {job.jobUrl && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 w-7 p-0"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open(job.jobUrl, "_blank");
                      }}
                    >
                      <ExternalLink size={12} />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {total > 12 && (
        <div className="flex items-center justify-center gap-3 mt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} · {total} jobs
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page * 12 >= total}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </>
  );
}

// Inline Loader2 stub (already imported)
export { Loader2 };
