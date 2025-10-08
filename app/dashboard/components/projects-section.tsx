"use client"

import { Button } from "@/components/ui/button"
import { Project } from "../mock-data"
import {
  Building2,
  Warehouse,
  Building,
  Plus,
  CheckCircle,
  Clock,
  FileText,
  Send,
  MoreVertical,
  TrendingUp
} from "lucide-react"

interface ProjectsSectionProps {
  projects: Project[]
  projectLimits: {
    used: number
    total: number
    plan: string
  }
}

export function ProjectsSection({
  projects,
  projectLimits,
}: ProjectsSectionProps) {
  const getProjectIcon = (type: string) => {
    switch (type) {
      case "factory":
        return Building2
      case "warehouse":
        return Warehouse
      default:
        return Building
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Approved":
        return CheckCircle
      case "In Review":
        return Clock
      case "Submitted":
        return Send
      default:
        return FileText
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "text-emerald-600 bg-emerald-50"
      case "In Review":
        return "text-blue-600 bg-blue-50"
      case "Submitted":
        return "text-purple-600 bg-purple-50"
      case "Draft":
        return "text-slate-600 bg-slate-50"
      default:
        return "text-slate-600 bg-slate-50"
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium text-slate-700">My Projects</h2>
          <span className="text-xs text-slate-500">
            {projectLimits.used}/{projectLimits.total} slots used
          </span>
          {projectLimits.plan === "free" && (
            <span className="px-1.5 py-0.5 text-[10px] font-medium text-slate-600 bg-slate-100 rounded">
              FREE PLAN
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-3">
        {projects.map((project) => {
          const Icon = getProjectIcon(project.type)

          return (
            <div
              key={project.id}
              className="group relative bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all"
            >
              {/* Options button */}
              <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>

              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-slate-900">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Last updated {project.lastUpdate}
                    </p>
                  </div>
                </div>

                {/* Progress Ring */}
                {project.progress !== undefined && (
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12">
                      <svg className="w-12 h-12 -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          className="text-slate-200"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          strokeDasharray={`${(project.progress / 100) * 126} 126`}
                          className="text-blue-600"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-semibold text-slate-900">
                          {project.progress}%
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-600" />
                        <span className="text-xs font-medium text-slate-700">
                          Progress on track
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {100 - project.progress}% remaining
                      </p>
                    </div>
                  </div>
                )}

                {/* Permits */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-700">Permits</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.permits.map((permit, idx) => {
                      const StatusIcon = getStatusIcon(permit.status)
                      const colorClass = getStatusColor(permit.status)

                      return (
                        <div
                          key={idx}
                          className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md ${colorClass}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          <span className="text-xs font-medium">
                            {permit.type}
                          </span>
                          {permit.daysElapsed && (
                            <span className="text-[10px] opacity-75">
                              · {permit.daysElapsed}
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Add Project Button */}
        <button
          disabled={projectLimits.used >= projectLimits.total}
          className={`group relative flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed transition-all ${
            projectLimits.used >= projectLimits.total
              ? "border-slate-200 bg-slate-50 cursor-not-allowed opacity-50"
              : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"
          }`}
        >
          <Plus className="w-5 h-5 text-slate-400 mb-2" />
          <span className="text-sm font-medium text-slate-600">
            Add New Project
          </span>
          <span className="text-xs text-slate-500 mt-0.5">
            {projectLimits.total - projectLimits.used} slot
            {projectLimits.total - projectLimits.used !== 1 ? "s" : ""} remaining
          </span>
        </button>
      </div>
    </div>
  )
}