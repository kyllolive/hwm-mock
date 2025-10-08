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
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-slate-900">My Projects</h2>
          <span className="text-sm text-slate-500">
            {projectLimits.used}/{projectLimits.total} slots used
          </span>
          {projectLimits.plan === "free" && (
            <span className="px-2 py-0.5 text-[10px] font-medium text-slate-600 bg-slate-100 rounded">
              FREE PLAN
            </span>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        {projects.map((project) => {
          const Icon = getProjectIcon(project.type)

          return (
            <div
              key={project.id}
              className="group relative bg-white rounded-lg border border-slate-200 p-3 hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                {/* Project Icon */}
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-slate-600" />
                </div>

                {/* Left Section - Project Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {project.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-1.5">
                    Last updated {project.lastUpdate}
                  </p>

                  {/* Permits */}
                  <div className="space-y-1">
                    <p className="text-[10px] font-medium text-slate-600 uppercase tracking-wide">
                      Permits
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.permits.map((permit, idx) => {
                        const StatusIcon = getStatusIcon(permit.status)
                        const colorClass = getStatusColor(permit.status)

                        return (
                          <div
                            key={idx}
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${colorClass}`}
                          >
                            <StatusIcon className="w-2.5 h-2.5" />
                            <span className="text-[10px] font-medium">
                              {permit.type}
                            </span>
                            {permit.daysElapsed && (
                              <span className="text-[9px] opacity-75">
                                · {permit.daysElapsed}
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Section - Progress Ring */}
                {project.progress !== undefined && (
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="relative w-12 h-12">
                      <svg className="w-12 h-12 -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          className="text-slate-200"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          strokeDasharray={`${(project.progress / 100) * 113} 113`}
                          className="text-blue-600"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-bold text-slate-900">
                          {project.progress}%
                        </span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-0.5">
                        <TrendingUp className="w-2.5 h-2.5 text-emerald-600" />
                        <span className="text-[9px] font-medium text-emerald-600">
                          On track
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500">
                        {100 - project.progress}% left
                      </p>
                    </div>
                  </div>
                )}

                {/* Three-dot menu */}
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded flex-shrink-0">
                  <MoreVertical className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          )
        })}

        {/* Add Project Button */}
        <button
          disabled={projectLimits.used >= projectLimits.total}
          className={`w-full flex flex-col items-center justify-center p-6 rounded-lg border-2 border-dashed transition-all ${
            projectLimits.used >= projectLimits.total
              ? "border-slate-200 bg-slate-50 cursor-not-allowed opacity-50"
              : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"
          }`}
        >
          <Plus className="w-4 h-4 text-slate-400 mb-1" />
          <span className="text-sm font-medium text-slate-600">
            Add New Project
          </span>
          <span className="text-xs text-slate-500 mt-0.5">
            {projectLimits.total - projectLimits.used} slot remaining
          </span>
        </button>
      </div>
    </div>
  )
}