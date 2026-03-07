"use client";

import { TopBar } from "@/components/layout/top-bar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { oneOnOnes, currentUser, type AgendaItem } from "@/lib/mock-data";
import {
  Plus,
  Circle,
  CheckCircle2,
  GripVertical,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { formatRelativeTime } from "@/lib/utils";

export default function OneOnOnesPage() {
  const meeting = oneOnOnes[0];
  const [items, setItems] = useState<AgendaItem[]>(meeting?.agendaItems || []);
  const [newItem, setNewItem] = useState("");

  if (!meeting) {
    return (
      <div>
        <TopBar title="1-on-1s" subtitle="Shared workspace for meetings" />
        <div className="flex items-center justify-center p-12">
          <p className="text-slate-500">No 1-on-1s scheduled yet.</p>
        </div>
      </div>
    );
  }

  const other =
    meeting.managerId === currentUser.id ? meeting.report : meeting.manager;
  const pending = items.filter((a) => !a.isComplete);
  const completed = items.filter((a) => a.isComplete);

  const addItem = () => {
    if (!newItem.trim()) return;
    const item: AgendaItem = {
      id: `ai-new-${Date.now()}`,
      authorId: currentUser.id,
      author: currentUser,
      content: newItem.trim(),
      isComplete: false,
      createdAt: new Date().toISOString(),
    };
    setItems([item, ...items]);
    setNewItem("");
  };

  const toggleItem = (id: string) => {
    setItems(
      items.map((i) => (i.id === id ? { ...i, isComplete: !i.isComplete } : i))
    );
  };

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div>
      <TopBar title="1-on-1 Workspace" subtitle={`with ${other.name}`} />

      <div className="mx-auto max-w-2xl space-y-6 p-6">
        {/* Meeting partner */}
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar name={other.name} size="lg" />
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {other.name}
                </h2>
                <p className="text-sm text-slate-500">{other.email}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="info">Next: Thursday 2:00 PM</Badge>
              <p className="mt-1 text-xs text-slate-400">
                {pending.length} open · {completed.length} completed
              </p>
            </div>
          </div>
        </Card>

        {/* Add new agenda item */}
        <Card padding="sm">
          <div className="flex gap-2 p-2">
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
              placeholder="Add an agenda item for your next meeting..."
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
            <Button onClick={addItem} size="sm">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>
        </Card>

        {/* Pending items */}
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Circle className="h-4 w-4 text-slate-400" />
            Open Items ({pending.length})
          </h3>
          <div className="space-y-2">
            {pending.map((item) => (
              <Card key={item.id} padding="sm">
                <div className="flex items-start gap-3 p-1">
                  <GripVertical className="mt-0.5 h-4 w-4 shrink-0 cursor-grab text-slate-300" />
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="mt-0.5 shrink-0"
                  >
                    <Circle className="h-5 w-5 text-slate-300 transition-colors hover:text-blue-400" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-900">{item.content}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <Avatar name={item.author.name} size="sm" className="h-4 w-4 text-[8px]" />
                      <span>{item.author.name}</span>
                      <span>·</span>
                      <span>
                        {formatRelativeTime(new Date(item.createdAt))}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="shrink-0 rounded p-1 text-slate-300 hover:bg-red-50 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Completed items */}
        {completed.length > 0 && (
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Completed ({completed.length})
            </h3>
            <div className="space-y-2">
              {completed.map((item) => (
                <Card key={item.id} padding="sm" className="opacity-60">
                  <div className="flex items-start gap-3 p-1">
                    <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-slate-200" />
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="mt-0.5 shrink-0"
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-500 line-through">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
