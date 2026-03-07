"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { oneOnOnes } from "@/lib/mock-data";
import { Users, ArrowRight, Circle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function UpcomingOneOnOne() {
  const nextMeeting = oneOnOnes[0];

  if (!nextMeeting) return null;

  const pendingItems = nextMeeting.agendaItems.filter((a) => !a.isComplete);
  const completedItems = nextMeeting.agendaItems.filter((a) => a.isComplete);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-violet-600" />
          <CardTitle>Next 1-on-1</CardTitle>
        </div>
        <Badge variant="info">3 open items</Badge>
      </CardHeader>

      <div className="mb-3 flex items-center gap-3">
        <Avatar name={nextMeeting.manager.name} size="md" />
        <div>
          <p className="text-sm font-medium text-slate-900">
            with {nextMeeting.manager.name}
          </p>
          <p className="text-xs text-slate-500">Next meeting: Thursday 2:00 PM</p>
        </div>
      </div>

      {/* Agenda preview */}
      <div className="space-y-1.5">
        {pendingItems.slice(0, 3).map((item) => (
          <div key={item.id} className="flex items-start gap-2 text-sm">
            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
            <span className="text-slate-600">{item.content}</span>
          </div>
        ))}
        {completedItems.slice(0, 1).map((item) => (
          <div key={item.id} className="flex items-start gap-2 text-sm">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span className="text-slate-400 line-through">{item.content}</span>
          </div>
        ))}
      </div>

      <Link
        href="/one-on-ones"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
      >
        Open workspace <ArrowRight className="h-3 w-3" />
      </Link>
    </Card>
  );
}
