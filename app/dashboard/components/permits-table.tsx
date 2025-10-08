"use client"

import { Button } from "@/components/ui/button"
import { Permit } from "../mock-data"
import {
  FileText,
  Download,
  Eye,
  Edit2,
  Trash2,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  RefreshCw,
  AlertCircle,
  Calendar,
  ArrowRight,
  ExternalLink
} from "lucide-react"

interface PermitsTableProps {
  permits: Permit[]
}

export function PermitsTable({ permits }: PermitsTableProps) {
  const getStatusIcon = (status: Permit["status"]) => {
    switch (status) {
      case "Active":
        return CheckCircle2
      case "Renewal":
        return RefreshCw
      case "Draft":
        return Edit2
      case "Expired":
        return AlertCircle
      default:
        return FileText
    }
  }

  const getStatusStyle = (status: Permit["status"]) => {
    switch (status) {
      case "Active":
        return {
          bg: "bg-emerald-50",
          text: "text-emerald-700",
          border: "border-emerald-200",
          icon: "text-emerald-600"
        }
      case "Renewal":
        return {
          bg: "bg-blue-50",
          text: "text-blue-700",
          border: "border-blue-200",
          icon: "text-blue-600"
        }
      case "Draft":
        return {
          bg: "bg-slate-50",
          text: "text-slate-700",
          border: "border-slate-200",
          icon: "text-slate-600"
        }
      case "Expired":
        return {
          bg: "bg-red-50",
          text: "text-red-700",
          border: "border-red-200",
          icon: "text-red-600"
        }
      default:
        return {
          bg: "bg-slate-50",
          text: "text-slate-700",
          border: "border-slate-200",
          icon: "text-slate-600"
        }
    }
  }

  const getDaysLeftStyle = (daysLeft: number | null) => {
    if (daysLeft === null) return "text-slate-500"
    if (daysLeft <= 7) return "text-red-600 font-semibold"
    if (daysLeft <= 30) return "text-amber-600 font-medium"
    return "text-slate-600"
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
              <FileText className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-slate-900">Permits Overview</h2>
              <p className="text-xs text-slate-500">Manage and track all your permits</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-xs">
            View All
            <ExternalLink className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>

      {/* Permits List */}
      <div className="divide-y divide-slate-100">
        {permits.map((permit, index) => {
          const StatusIcon = getStatusIcon(permit.status)
          const statusStyle = getStatusStyle(permit.status)

          return (
            <div
              key={index}
              className="group relative px-6 py-4 hover:bg-slate-50/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                {/* Left Section - Permit Info */}
                <div className="flex items-start gap-4 flex-1">
                  {/* Status Icon */}
                  <div className={`w-10 h-10 rounded-lg ${statusStyle.bg} ${statusStyle.border} border flex items-center justify-center flex-shrink-0`}>
                    <StatusIcon className={`w-5 h-5 ${statusStyle.icon}`} />
                  </div>

                  {/* Permit Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-medium text-slate-900">{permit.type}</h3>
                      <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border} border`}>
                        {permit.status}
                      </span>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      {permit.validUntil && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>Valid until {permit.validUntil}</span>
                        </div>
                      )}
                      {permit.daysLeft !== null && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span className={getDaysLeftStyle(permit.daysLeft)}>
                            {permit.daysLeft === 0
                              ? "Expires today"
                              : permit.daysLeft === 1
                              ? "1 day left"
                              : `${permit.daysLeft} days left`
                            }
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {permit.status === "Active" && (
                    <>
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        <span className="text-xs">View</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        <Download className="w-3.5 h-3.5 mr-1" />
                        <span className="text-xs">Download</span>
                      </Button>
                    </>
                  )}
                  {permit.status === "Renewal" && (
                    <>
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        <span className="text-xs">Track</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        <Edit2 className="w-3.5 h-3.5 mr-1" />
                        <span className="text-xs">Update</span>
                      </Button>
                    </>
                  )}
                  {permit.status === "Draft" && (
                    <>
                      <Button variant="ghost" size="sm" className="h-8 px-3">
                        <ArrowRight className="w-3.5 h-3.5 mr-1" />
                        <span className="text-xs">Continue</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-3 text-red-600 hover:text-red-700 hover:bg-red-50">
                        <Trash2 className="w-3.5 h-3.5 mr-1" />
                        <span className="text-xs">Delete</span>
                      </Button>
                    </>
                  )}
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              {/* Progress Bar for Renewal Status */}
              {permit.status === "Renewal" && (
                <div className="mt-3 ml-14">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: "60%" }} />
                    </div>
                    <span className="text-xs text-slate-500">60% Complete</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-slate-50/50 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Showing {permits.length} of {permits.length} permits
          </p>
          <Button variant="outline" size="sm" className="h-7 text-xs">
            <FileText className="w-3 h-3 mr-1" />
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  )
}