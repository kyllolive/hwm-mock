import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PermitStatusCard } from "./components/permit-status-card"
import { ProjectProgress } from "./components/project-progress"
import { RequiredActions } from "./components/required-actions"
import { QuickStats } from "./components/quick-stats"
import { Timeline } from "./components/timeline"
import {
  projectDetails,
  projectPermits,
  projectMilestones,
  requiredActions,
  quickStats,
  timelineEvents,
} from "./mock-data"

interface ProjectDetailPageProps {
  params: {
    id: string
  }
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const projectId = params.id
  const project = projectDetails[projectId]
  const permits = projectPermits[projectId] || []
  const milestones = projectMilestones[projectId] || []
  const actions = requiredActions[projectId] || []
  const stats = quickStats[projectId]
  const timeline = timelineEvents[projectId] || []

  // If project not found, show error
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-12">
        <h1 className="text-2xl font-semibold text-gray-900">
          Project not found
        </h1>
        <Link href="/dashboard/projects">
          <Button variant="outline">← Back to Projects</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Back Button */}
      <Link href="/dashboard">
        <Button variant="ghost" className="w-fit gap-2">
          ← Back to Dashboard
        </Button>
      </Link>

      {/* Project Header */}
      <div className="space-y-2">
        <h1 className="flex items-center gap-2 text-3xl font-semibold text-gray-900">
          <span>{project.icon}</span>
          <span>{project.name}</span>
        </h1>
        <p className="text-sm text-gray-600">
          {project.type} • {project.region} • Created {project.createdDate}
        </p>
      </div>

      {/* Tabs Navigation (Static for now) */}
      <div className="flex gap-6 border-b border-gray-200">
        <button className="border-b-2 border-blue-600 pb-2 text-sm font-medium text-blue-600">
          Overview
        </button>
        <button className="pb-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          Permits
        </button>
        <button className="pb-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          Documents
        </button>
        <button className="pb-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          Timeline
        </button>
        <button className="pb-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          Team
        </button>
        <button className="pb-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          Settings
        </button>
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column: Permit Status */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Permit Status Overview
          </h2>

          <div className="space-y-4">
            {permits.map((permit) => (
              <PermitStatusCard key={permit.id} permit={permit} />
            ))}
          </div>

          <Button variant="outline" className="w-full">
            + Add New Permit
          </Button>
        </div>

        {/* Right Column: Progress, Actions, Stats */}
        <div className="space-y-6">
          <ProjectProgress progress={project.progress} milestones={milestones} />
          {actions.length > 0 && <RequiredActions actions={actions} />}
          <QuickStats stats={stats} />
        </div>
      </div>

      {/* Timeline Section (Full Width) */}
      <Timeline events={timeline} />
    </div>
  )
}
