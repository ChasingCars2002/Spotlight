"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { objectives } from "@/lib/mock-data";
import { Target, ArrowRight, Building2, Users2, User } from "lucide-react";
import Link from "next/link";
import { getCurrentQuarter } from "@/lib/utils";

const scopeIcons = {
  COMPANY: Building2,
  TEAM: Users2,
  INDIVIDUAL: User,
};

const scopeLabels = {
  COMPANY: "Company",
  TEAM: "Team",
  INDIVIDUAL: "Individual",
};

function getObjectiveProgress(obj: (typeof objectives)[0]) {
  if (obj.keyResults.length === 0) return 0;
  const total = obj.keyResults.reduce((sum, kr) => {
    return sum + (kr.currentValue / kr.targetValue) * 100;
  }, 0);
  return Math.round(total / obj.keyResults.length);
}

export function OkrProgress() {
  const quarter = getCurrentQuarter();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-indigo-600" />
          <CardTitle>OKR Progress</CardTitle>
        </div>
        <Badge variant="info">{quarter}</Badge>
      </CardHeader>

      <div className="space-y-4">
        {objectives.map((obj) => {
          const progress = getObjectiveProgress(obj);
          const ScopeIcon = scopeIcons[obj.scope];

          return (
            <div key={obj.id} className="rounded-lg border border-slate-100 p-3">
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <Badge
                    variant="custom"
                    className="mt-0.5 bg-slate-100 text-slate-600"
                  >
                    <ScopeIcon className="h-3 w-3" />
                    {scopeLabels[obj.scope]}
                  </Badge>
                  <span className="text-sm font-medium text-slate-900">
                    {obj.title}
                  </span>
                </div>
                <span className="shrink-0 text-sm font-semibold text-slate-700">
                  {progress}%
                </span>
              </div>

              <ProgressBar value={progress} className="mb-2" />

              <div className="space-y-1.5">
                {obj.keyResults.map((kr) => {
                  const krProgress = Math.round(
                    (kr.currentValue / kr.targetValue) * 100
                  );
                  return (
                    <div
                      key={kr.id}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-500">{kr.title}</span>
                      <span className="font-medium text-slate-600">
                        {kr.currentValue}
                        {kr.unit === "%" ? "%" : ` ${kr.unit}`} / {kr.targetValue}
                        {kr.unit === "%" ? "%" : ` ${kr.unit}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href="/okrs"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
      >
        View all OKRs <ArrowRight className="h-3 w-3" />
      </Link>
    </Card>
  );
}
