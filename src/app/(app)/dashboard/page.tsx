import { TopBar } from "@/components/layout/top-bar";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { CheckInPrompt } from "@/components/dashboard/checkin-prompt";
import { OkrProgress } from "@/components/dashboard/okr-progress";
import { ShoutoutFeed } from "@/components/dashboard/shoutout-feed";
import { UpcomingOneOnOne } from "@/components/dashboard/upcoming-one-on-one";
import { currentUser } from "@/lib/mock-data";

export default function DashboardPage() {
  const firstName = currentUser.name.split(" ")[0];

  return (
    <div>
      <TopBar
        title={`Good ${getGreeting()}, ${firstName}`}
        subtitle="Here's what's happening this week"
      />

      <div className="space-y-6 p-6">
        {/* Quick Stats */}
        <QuickStats />

        {/* Main grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left column - Check-in + 1-on-1 */}
          <div className="space-y-6">
            <CheckInPrompt />
            <UpcomingOneOnOne />
          </div>

          {/* Middle column - OKRs */}
          <div>
            <OkrProgress />
          </div>

          {/* Right column - Shoutouts */}
          <div>
            <ShoutoutFeed />
          </div>
        </div>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}
