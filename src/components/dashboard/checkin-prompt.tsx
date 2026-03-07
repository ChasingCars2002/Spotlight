"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { currentCheckIn, pastCheckIns, checkInQuestions } from "@/lib/mock-data";
import { ClipboardCheck, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function CheckInPrompt() {
  const hasCurrentCheckIn = currentCheckIn !== null;
  const lastCheckIn = pastCheckIns[0];

  return (
    <Card className="relative overflow-hidden">
      {/* Accent gradient top */}
      <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />

      <CardHeader className="pt-4">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-blue-600" />
          <CardTitle>Weekly Check-in</CardTitle>
        </div>
        {!hasCurrentCheckIn ? (
          <Badge variant="warning">Due Friday</Badge>
        ) : (
          <Badge variant="success">Submitted</Badge>
        )}
      </CardHeader>

      {!hasCurrentCheckIn ? (
        <div>
          <p className="mb-4 text-sm text-slate-600">
            Take 15 minutes to reflect on your week. Your manager will review
            your responses.
          </p>

          {/* Preview questions */}
          <div className="mb-4 space-y-2">
            {checkInQuestions.slice(0, 3).map((q, i) => (
              <div
                key={q.id}
                className="flex items-start gap-2.5 rounded-lg bg-slate-50 px-3 py-2.5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
                  {i + 1}
                </span>
                <span className="text-sm text-slate-700">{q.text}</span>
              </div>
            ))}
            {checkInQuestions.length > 3 && (
              <p className="pl-8 text-xs text-slate-400">
                +{checkInQuestions.length - 3} more questions
              </p>
            )}
          </div>

          <Link href="/check-ins">
            <Button className="w-full">
              Start Check-in
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-sm font-medium">
              Check-in submitted this week
            </span>
          </div>
          <Link
            href="/check-ins"
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
          >
            View responses <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}

      {/* Last week summary */}
      {lastCheckIn && (
        <div className="mt-4 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="h-3 w-3" />
            Last week: <span className="capitalize text-slate-500">{lastCheckIn.status.toLowerCase()}</span>
          </div>
        </div>
      )}
    </Card>
  );
}
