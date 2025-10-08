import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProjectListItem } from "../mock-data"

interface ProjectListItemProps {
  project: ProjectListItem
}

export function ProjectListItemCard({ project }: ProjectListItemProps) {
  const getStatusColor = (status: ProjectListItem["status"]) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200"
      case "Planning":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "On Hold":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Completed":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md">
      <div className="space-y-4">
        {/* Header Row */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-3">
              <span className="text-2xl">{project.icon}</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                <p className="text-sm text-gray-600">{project.location}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className={`${getStatusColor(project.status)}`}>
              {project.status}
            </Badge>
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">
                {project.permitsCurrent}/{project.permitsTotal}
              </div>
              <div className="text-xs text-gray-500">Permits</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">{project.documentsCount}</div>
              <div className="text-xs text-gray-500">Docs</div>
            </div>
            <Link href={`/dashboard/projects/${project.id}`}>
              <Button variant="outline" size="sm">
                View →
              </Button>
            </Link>
          </div>
        </div>

        {/* Project Type & Created Date */}
        <div className="text-sm text-gray-600">
          {project.projectType} • Created {project.createdDate}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">{project.progress}% Complete</span>
            <span className="text-gray-500">Last updated: {project.lastUpdated}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-200">
            <div
              className="h-2 rounded-full bg-blue-600 transition-all"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
