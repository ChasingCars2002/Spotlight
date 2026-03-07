"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { shoutouts } from "@/lib/mock-data";
import { Megaphone, ArrowRight, Heart } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import Link from "next/link";

export function ShoutoutFeed() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Megaphone className="h-4 w-4 text-amber-600" />
          <CardTitle>Recent Shoutouts</CardTitle>
        </div>
        <Link
          href="/shoutouts"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          View all
        </Link>
      </CardHeader>

      <div className="space-y-4">
        {shoutouts.map((shoutout) => (
          <div
            key={shoutout.id}
            className="rounded-lg border border-slate-100 p-4 transition-colors hover:border-slate-200 hover:bg-slate-50/50"
          >
            {/* Header */}
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar name={shoutout.giver.name} size="sm" />
                <div>
                  <span className="text-sm font-medium text-slate-900">
                    {shoutout.giver.name}
                  </span>
                  <span className="mx-1.5 text-slate-400">&rarr;</span>
                  <span className="text-sm font-medium text-slate-900">
                    {shoutout.receiver.name}
                  </span>
                </div>
              </div>
              <span className="text-xs text-slate-400">
                {formatRelativeTime(new Date(shoutout.createdAt))}
              </span>
            </div>

            {/* Message */}
            <p className="mb-3 text-sm leading-relaxed text-slate-600">
              {shoutout.message}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <Badge
                variant="custom"
                style={{
                  backgroundColor: shoutout.coreValue.color + "15",
                  color: shoutout.coreValue.color,
                }}
              >
                {shoutout.coreValue.emoji} {shoutout.coreValue.name}
              </Badge>

              <div className="flex items-center gap-2">
                {shoutout.reactions.map((r, i) => (
                  <button
                    key={i}
                    className="flex items-center gap-1 rounded-full border border-slate-100 px-2 py-0.5 text-xs transition-colors hover:border-slate-200 hover:bg-slate-50"
                  >
                    <span>{r.emoji}</span>
                    <span className="text-slate-500">{r.count}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
