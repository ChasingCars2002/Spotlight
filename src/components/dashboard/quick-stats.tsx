"use client";

import { objectives, shoutouts, pastCheckIns, oneOnOnes } from "@/lib/mock-data";
import { TrendingUp, Award, ClipboardCheck, Users } from "lucide-react";

const stats = [
  {
    label: "OKR Avg Progress",
    value: (() => {
      const progresses = objectives.map((obj) => {
        if (obj.keyResults.length === 0) return 0;
        const total = obj.keyResults.reduce(
          (sum, kr) => sum + (kr.currentValue / kr.targetValue) * 100,
          0
        );
        return total / obj.keyResults.length;
      });
      return Math.round(
        progresses.reduce((a, b) => a + b, 0) / progresses.length
      );
    })() + "%",
    icon: TrendingUp,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Shoutouts This Week",
    value: shoutouts.length.toString(),
    icon: Award,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Check-ins Streak",
    value: pastCheckIns.length + " weeks",
    icon: ClipboardCheck,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "1-on-1 Agenda Items",
    value: oneOnOnes[0]?.agendaItems.filter((a) => !a.isComplete).length.toString() || "0",
    icon: Users,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              {stat.label}
            </span>
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.bg}`}
            >
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
