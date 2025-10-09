"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ChevronRight,
  MoreVertical,
  Send,
  Download,
  Copy,
  Trash2,
  FileCheck,
  RotateCcw,
} from "lucide-react"
import { PermitDetail, ProjectDetail } from "../../../mock-data"

interface ApplicationHeaderProps {
  project: ProjectDetail
  permit: PermitDetail
  projectId: string
}

export function ApplicationHeader({ project, permit, projectId }: ApplicationHeaderProps) {
  // Get primary action based on status
  const getPrimaryAction = () => {
    switch (permit.status) {
      case "not_started":
      case "generating_docs":
        return null // No action during generation
      case "docs_ready":
        return permit.requiresUpgrade ? null : (
          <Button className="gap-2">
            <Send className="w-4 h-4" />
            Submit to DENR
          </Button>
        )
      case "submitted_to_denr":
      case "under_review":
        return null // No primary action while under review
      case "approved":
        return (
          <Button variant="outline" className="gap-2">
            <FileCheck className="w-4 h-4" />
            View Certificate
          </Button>
        )
      case "renewal_due":
        return (
          <Button className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Start Renewal
          </Button>
        )
      default:
        return null
    }
  }

  // Get status display
  const getStatusDisplay = () => {
    const statusMap: Record<string, { label: string; color: string }> = {
      not_started: { label: "Not Started", color: "bg-slate-100 text-slate-700" },
      generating_docs: { label: "Generating Documents", color: "bg-blue-100 text-blue-700" },
      docs_ready: { label: "Ready to Submit", color: "bg-emerald-100 text-emerald-700" },
      submitted_to_denr: { label: "Submitted to DENR", color: "bg-blue-100 text-blue-700" },
      under_review: { label: "Under Review", color: "bg-amber-100 text-amber-700" },
      approved: { label: "Approved", color: "bg-emerald-100 text-emerald-700" },
      renewal_due: { label: "Renewal Due", color: "bg-amber-100 text-amber-700" },
      expired: { label: "Expired", color: "bg-red-100 text-red-700" },
    }
    return statusMap[permit.status] || { label: "Unknown", color: "bg-slate-100 text-slate-700" }
  }

  const status = getStatusDisplay()
  const primaryAction = getPrimaryAction()

  return (
    <div className="space-y-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Link href="/dashboard/projects" className="hover:text-slate-900 transition-colors">
          Projects
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link
          href={`/dashboard/projects/${projectId}`}
          className="hover:text-slate-900 transition-colors"
        >
          {project.name}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 font-medium">{permit.description}</span>
      </div>

      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-slate-900">{permit.description}</h1>
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ${status.color}`}
              >
                {status.label}
              </span>
            </div>
            <p className="text-sm text-slate-600">
              {permit.permitType} • Last updated {new Date(permit.lastUpdated).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {primaryAction}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Download />
                    Export PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy />
                    Duplicate Application
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem variant="destructive">
                    <Trash2 />
                    Delete Application
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  )
}
