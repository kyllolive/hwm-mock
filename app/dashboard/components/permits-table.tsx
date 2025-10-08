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
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-slate-900">Permits Overview</h2>
        <button className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          View all
        </button>
      </div>

      {/* Permits List */}
      <div className="space-y-1.5">
        {permits.map((permit, index) => {
          const StatusIcon = getStatusIcon(permit.status)
          const statusStyle = getStatusStyle(permit.status)

          return (
            <div
              key={index}
              className="group relative bg-white border border-slate-200 rounded-lg p-3 hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                {/* Status Icon */}
                <div className={`w-7 h-7 rounded-lg ${statusStyle.bg} ${statusStyle.border} border flex items-center justify-center flex-shrink-0`}>
                  <StatusIcon className={`w-3.5 h-3.5 ${statusStyle.icon}`} />
                </div>

                {/* Permit Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <h3 className="text-sm font-semibold text-slate-900">{permit.type}</h3>
                    <span className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium rounded border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
                      {permit.status}
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    {permit.validUntil && (
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Valid until {permit.validUntil}</span>
                      </div>
                    )}
                    {permit.daysLeft !== null && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span className={getDaysLeftStyle(permit.daysLeft)}>
                            {permit.daysLeft === 0
                              ? "Expires today"
                              : permit.daysLeft === 1
                              ? "1 day"
                              : `${permit.daysLeft} days`
                            }
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Progress Bar for Renewal Status */}
                  {permit.status === "Renewal" && (
                    <div className="mt-1.5">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: "60%" }} />
                        </div>
                        <span className="text-[10px] text-slate-500">60%</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Three-dot menu */}
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded">
                  <MoreHorizontal className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}