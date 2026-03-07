import { TopBar } from "@/components/layout/top-bar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { currentUser, coreValues, teams, users } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";

export default function SettingsPage() {
  const team = teams.find((t) => t.id === currentUser.teamId);
  const manager = team ? users.find((u) => u.id === team.managerId) : null;

  return (
    <div>
      <TopBar title="Settings" subtitle="Manage your account and preferences" />

      <div className="mx-auto max-w-2xl space-y-6 p-6">
        {/* Profile */}
        <Card padding="lg">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">Profile</h3>
          <div className="flex items-center gap-4">
            <Avatar name={currentUser.name} size="lg" />
            <div>
              <p className="font-medium text-slate-900">{currentUser.name}</p>
              <p className="text-sm text-slate-500">{currentUser.email}</p>
              <Badge variant="info" className="mt-1">
                {currentUser.role}
              </Badge>
            </div>
          </div>
          {team && (
            <div className="mt-4 rounded-lg bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">Team</p>
              <p className="text-sm text-slate-900">{team.name}</p>
              {manager && (
                <p className="mt-1 text-xs text-slate-500">
                  Manager: {manager.name}
                </p>
              )}
            </div>
          )}
        </Card>

        {/* Core Values */}
        <Card padding="lg">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            Company Core Values
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {coreValues.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-slate-100 p-3 text-center"
              >
                <span className="text-2xl">{v.emoji}</span>
                <p className="mt-1 text-sm font-medium" style={{ color: v.color }}>
                  {v.name}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* App Info */}
        <Card padding="lg">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            About PulseShift
          </h3>
          <div className="space-y-2 text-sm text-slate-600">
            <p>
              A modern, lightweight platform for hybrid and remote teams to track
              goals, run 1-on-1s, and share peer recognition.
            </p>
            <p className="text-xs text-slate-400">Version 0.1.0 — MVP</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
