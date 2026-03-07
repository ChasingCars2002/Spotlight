"use client";

import { TopBar } from "@/components/layout/top-bar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Avatar } from "@/components/ui/avatar";
import { objectives, users } from "@/lib/mock-data";
import { getCurrentQuarter } from "@/lib/utils";
import {
  Target,
  Plus,
  Building2,
  Users2,
  User,
  ChevronDown,
  ChevronRight,
  Edit3,
} from "lucide-react";
import { useState } from "react";

const scopeIcons = {
  COMPANY: Building2,
  TEAM: Users2,
  INDIVIDUAL: User,
};

const scopeColors = {
  COMPANY: { bg: "bg-indigo-50", text: "text-indigo-700" },
  TEAM: { bg: "bg-cyan-50", text: "text-cyan-700" },
  INDIVIDUAL: { bg: "bg-amber-50", text: "text-amber-700" },
};

export default function OkrsPage() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(objectives.map((o) => o.id))
  );
  const [editingKr, setEditingKr] = useState<string | null>(null);
  const [krValues, setKrValues] = useState<Record<string, number>>({});

  const quarter = getCurrentQuarter();

  const toggle = (id: string) => {
    const next = new Set(expandedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedIds(next);
  };

  const getProgress = (obj: (typeof objectives)[0]) => {
    if (obj.keyResults.length === 0) return 0;
    const total = obj.keyResults.reduce(
      (sum, kr) => sum + (getKrValue(kr) / kr.targetValue) * 100,
      0
    );
    return Math.round(total / obj.keyResults.length);
  };

  const getKrValue = (kr: (typeof objectives)[0]["keyResults"][0]) => {
    return krValues[kr.id] ?? kr.currentValue;
  };

  return (
    <div>
      <TopBar title="OKRs" subtitle={`Objectives & Key Results — ${quarter}`} />

      <div className="space-y-6 p-6">
        {/* Header actions */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {(["COMPANY", "TEAM", "INDIVIDUAL"] as const).map((scope) => {
              const count = objectives.filter((o) => o.scope === scope).length;
              return (
                <Badge
                  key={scope}
                  variant="custom"
                  className={`${scopeColors[scope].bg} ${scopeColors[scope].text}`}
                >
                  {scope.charAt(0) + scope.slice(1).toLowerCase()} ({count})
                </Badge>
              );
            })}
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4" />
            New Objective
          </Button>
        </div>

        {/* Objectives list */}
        <div className="space-y-4">
          {objectives.map((obj) => {
            const ScopeIcon = scopeIcons[obj.scope];
            const colors = scopeColors[obj.scope];
            const progress = getProgress(obj);
            const isExpanded = expandedIds.has(obj.id);
            const owner = users.find((u) => u.id === obj.ownerId);

            return (
              <Card key={obj.id} padding="sm" className="overflow-hidden">
                {/* Objective header */}
                <button
                  onClick={() => toggle(obj.id)}
                  className="flex w-full items-center gap-3 p-3 text-left"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  )}

                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${colors.bg}`}
                  >
                    <ScopeIcon className={`h-4 w-4 ${colors.text}`} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {obj.title}
                      </h3>
                      <Badge
                        variant="custom"
                        className={`${colors.bg} ${colors.text}`}
                      >
                        {obj.scope.charAt(0) + obj.scope.slice(1).toLowerCase()}
                      </Badge>
                    </div>
                    {obj.description && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {obj.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    {owner && <Avatar name={owner.name} size="sm" />}
                    <div className="w-24">
                      <ProgressBar value={progress} size="md" />
                    </div>
                    <span className="w-10 text-right text-sm font-bold text-slate-700">
                      {progress}%
                    </span>
                  </div>
                </button>

                {/* Key Results */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3">
                    <div className="space-y-3 pl-7">
                      {obj.keyResults.map((kr) => {
                        const krOwner = users.find((u) => u.id === kr.ownerId);
                        const val = getKrValue(kr);
                        const krPct = Math.round(
                          (val / kr.targetValue) * 100
                        );

                        return (
                          <div
                            key={kr.id}
                            className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm"
                          >
                            <Target className="h-4 w-4 shrink-0 text-slate-300" />
                            <div className="min-w-0 flex-1">
                              <p className="text-sm text-slate-700">{kr.title}</p>
                              <ProgressBar
                                value={krPct}
                                className="mt-1.5"
                              />
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              {krOwner && (
                                <Avatar name={krOwner.name} size="sm" />
                              )}
                              {editingKr === kr.id ? (
                                <input
                                  type="number"
                                  value={val}
                                  onChange={(e) =>
                                    setKrValues({
                                      ...krValues,
                                      [kr.id]: Number(e.target.value),
                                    })
                                  }
                                  onBlur={() => setEditingKr(null)}
                                  onKeyDown={(e) =>
                                    e.key === "Enter" && setEditingKr(null)
                                  }
                                  autoFocus
                                  className="w-16 rounded border border-blue-300 px-2 py-1 text-right text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                                />
                              ) : (
                                <button
                                  onClick={() => setEditingKr(kr.id)}
                                  className="group flex items-center gap-1 rounded px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
                                >
                                  {val}
                                  {kr.unit === "%"
                                    ? "%"
                                    : ` ${kr.unit}`}{" "}
                                  / {kr.targetValue}
                                  {kr.unit === "%" ? "%" : ` ${kr.unit}`}
                                  <Edit3 className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
