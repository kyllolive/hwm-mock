import { WelcomeSection } from "./components/welcome-section"
import { QuickActions } from "./components/quick-actions"
import { ProjectsSection } from "./components/projects-section"
import { UpcomingDeadlines } from "./components/upcoming-deadlines"
import { RecentActivity } from "./components/recent-activity"
import { PermitsTable } from "./components/permits-table"
import { UpgradeCard } from "./components/upgrade-card"
import { ComplianceInsights } from "./components/compliance-insights"
import {
  userInfo,
  projects,
  projectLimits,
  upcomingDeadlines,
  recentActivity,
  permits,
  complianceTrend,
  quickStats,
} from "./mock-data"

export default function Page() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Top Section: 2-column layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column: Welcome + Projects */}
        <div className="space-y-6">
          <WelcomeSection userInfo={userInfo} />
          <ProjectsSection projects={projects} projectLimits={projectLimits} />
        </div>

        {/* Right Column: Quick Actions + Deadlines + Activity */}
        <div className="space-y-6">
          <QuickActions />
          <UpcomingDeadlines deadlines={upcomingDeadlines} />
          <RecentActivity activities={recentActivity} />
        </div>
      </div>

      {/* Middle Section: Permits Table (full width) */}
      <div>
        <PermitsTable permits={permits} />
      </div>

      {/* Bottom Section: Upgrade Card + Compliance Insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        <UpgradeCard />
        <ComplianceInsights trendData={complianceTrend} stats={quickStats} />
      </div>
    </div>
  )
}
