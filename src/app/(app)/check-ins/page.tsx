"use client";

import { TopBar } from "@/components/layout/top-bar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { checkInQuestions, pastCheckIns, currentUser } from "@/lib/mock-data";
import { Send, Clock, CheckCircle2, Save } from "lucide-react";
import { useState } from "react";

export default function CheckInsPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [pulse, setPulse] = useState<number | null>(null);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div>
      <TopBar
        title="Weekly Check-in"
        subtitle="Take a few minutes to reflect on your week"
      />

      <div className="mx-auto max-w-2xl space-y-6 p-6">
        {/* Current Check-in */}
        {!submitted ? (
          <Card padding="lg">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-900">
                This Week&apos;s Check-in
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your responses help your manager understand how you&apos;re doing
                and where they can support you.
              </p>
            </div>

            <div className="space-y-6">
              {checkInQuestions.map((q, i) => (
                <div key={q.id}>
                  <label className="mb-2 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-900">
                      {q.text}
                    </span>
                    {!q.isRequired && (
                      <span className="text-xs text-slate-400">(optional)</span>
                    )}
                  </label>
                  {q.text.includes("1-5") ? (
                    <div className="flex gap-2 pl-8">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          onClick={() => {
                            setPulse(n);
                            setAnswers({ ...answers, [q.id]: n.toString() });
                          }}
                          className={`flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-medium transition-all ${
                            pulse === n
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : "border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <textarea
                      rows={3}
                      value={answers[q.id] || ""}
                      onChange={(e) =>
                        setAnswers({ ...answers, [q.id]: e.target.value })
                      }
                      placeholder="Write your response..."
                      className="ml-8 w-[calc(100%-2rem)] rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <Button variant="secondary" size="sm">
                <Save className="h-4 w-4" />
                Save Draft
              </Button>
              <Button onClick={handleSubmit}>
                <Send className="h-4 w-4" />
                Submit Check-in
              </Button>
            </div>
          </Card>
        ) : (
          <Card padding="lg" className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">
              Check-in Submitted!
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your manager will review your responses and may leave comments.
            </p>
          </Card>
        )}

        {/* Past Check-ins */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-700">
            Past Check-ins
          </h3>
          <div className="space-y-3">
            {pastCheckIns.map((ci) => (
              <Card key={ci.id} padding="sm" className="cursor-pointer hover:border-slate-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        Week of{" "}
                        {new Date(ci.weekStart).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-xs text-slate-500">
                        {ci.answers.length} questions answered
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={ci.status === "REVIEWED" ? "success" : "info"}
                  >
                    {ci.status === "REVIEWED" ? "Reviewed" : "Submitted"}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
