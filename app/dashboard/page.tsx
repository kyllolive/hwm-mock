import { WelcomeSection } from "./components/welcome-section"
import { QuickActions } from "./components/quick-actions"
import { ProjectsSection } from "./components/projects-section"
import { UpcomingDeadlines } from "./components/upcoming-deadlines"
import { RecentActivity } from "./components/recent-activity"
import { PermitsTable } from "./components/permits-table"
import { UpgradeCard } from "./components/upgrade-card"
import {
  userInfo,
  projects,
  projectLimits,
  upcomingDeadlines,
  recentActivity,
  permits,
} from "./mock-data"

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Welcome Header - Full Width */}
        <WelcomeSection userInfo={userInfo} />

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Projects & Permits */}
          <div className="lg:col-span-2 space-y-6">
            {/* Projects Section */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <ProjectsSection projects={projects} projectLimits={projectLimits} />
            </div>

            {/* Permits Table */}
            <PermitsTable permits={permits} />
          </div>

          {/* Right Column - Activity & Actions */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <QuickActions />
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <UpcomingDeadlines deadlines={upcomingDeadlines} />
            </div>

            {/* Recent Activity */}
            <RecentActivity activities={recentActivity} />

            {/* Upgrade Card - Small and Subtle */}
            <UpgradeCard />
          </div>
        </div>
      </div>
    </div>
  )
}