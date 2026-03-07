"use client";

import { TopBar } from "@/components/layout/top-bar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { shoutouts, users, coreValues, currentUser, type Shoutout } from "@/lib/mock-data";
import { Send, Megaphone } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";
import { useState } from "react";

export default function ShoutoutsPage() {
  const [feed, setFeed] = useState<Shoutout[]>(shoutouts);
  const [selectedReceiver, setSelectedReceiver] = useState("");
  const [selectedValue, setSelectedValue] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);

  const sendShoutout = () => {
    if (!selectedReceiver || !selectedValue || !message.trim()) return;
    const receiver = users.find((u) => u.id === selectedReceiver)!;
    const coreValue = coreValues.find((v) => v.id === selectedValue)!;
    const newShoutout: Shoutout = {
      id: `shout-new-${Date.now()}`,
      giverId: currentUser.id,
      giver: currentUser,
      receiverId: selectedReceiver,
      receiver,
      message: message.trim(),
      coreValueId: selectedValue,
      coreValue,
      createdAt: new Date().toISOString(),
      reactions: [],
    };
    setFeed([newShoutout, ...feed]);
    setSelectedReceiver("");
    setSelectedValue("");
    setMessage("");
    setShowForm(false);
  };

  return (
    <div>
      <TopBar
        title="Shoutouts"
        subtitle="Recognize your colleagues for great work"
      />

      <div className="mx-auto max-w-2xl space-y-6 p-6">
        {/* New Shoutout Toggle */}
        {!showForm ? (
          <Button onClick={() => setShowForm(true)} className="w-full">
            <Megaphone className="h-4 w-4" />
            Give a Shoutout
          </Button>
        ) : (
          <Card padding="lg">
            <h3 className="mb-4 text-sm font-semibold text-slate-900">
              New Shoutout
            </h3>

            {/* Receiver */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Who are you recognizing?
              </label>
              <select
                value={selectedReceiver}
                onChange={(e) => setSelectedReceiver(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select a colleague...</option>
                {users
                  .filter((u) => u.id !== currentUser.id)
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Core Value */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Which core value does this represent?
              </label>
              <div className="flex flex-wrap gap-2">
                {coreValues.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedValue(v.id)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition-all ${
                      selectedValue === v.id
                        ? "border-transparent shadow-sm"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                    style={
                      selectedValue === v.id
                        ? {
                            backgroundColor: v.color + "20",
                            color: v.color,
                            borderColor: v.color,
                          }
                        : undefined
                    }
                  >
                    {v.emoji} {v.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Your message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell them why they're awesome..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={sendShoutout}
                disabled={!selectedReceiver || !selectedValue || !message.trim()}
              >
                <Send className="h-4 w-4" />
                Send Shoutout
              </Button>
            </div>
          </Card>
        )}

        {/* Feed */}
        <div className="space-y-4">
          {feed.map((shoutout) => (
            <Card key={shoutout.id}>
              {/* Header */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={shoutout.giver.name} size="md" />
                  <div>
                    <div className="text-sm">
                      <span className="font-semibold text-slate-900">
                        {shoutout.giver.name}
                      </span>
                      <span className="mx-1.5 text-slate-400">recognized</span>
                      <span className="font-semibold text-slate-900">
                        {shoutout.receiver.name}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {formatRelativeTime(new Date(shoutout.createdAt))}
                    </span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <p className="mb-4 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                &ldquo;{shoutout.message}&rdquo;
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
                      className="flex items-center gap-1 rounded-full border border-slate-100 px-2.5 py-1 text-xs transition-colors hover:border-slate-200 hover:bg-slate-50"
                    >
                      <span>{r.emoji}</span>
                      <span className="text-slate-500">{r.count}</span>
                    </button>
                  ))}
                  <button className="rounded-full border border-dashed border-slate-200 px-2.5 py-1 text-xs text-slate-400 hover:border-slate-300 hover:text-slate-500">
                    + React
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
