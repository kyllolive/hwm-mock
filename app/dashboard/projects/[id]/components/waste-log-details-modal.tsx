"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/app/dashboard/components/badges"
import {
  Package,
  Calendar,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  User,
  Hash,
  FileText,
  X,
} from "lucide-react"
import type { WasteLog } from "../mock-data"

interface WasteLogDetailsModalProps {
  log: WasteLog | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface TimelineStep {
  id: number
  title: string
  status: "completed" | "in_progress" | "pending"
  date?: string
  time?: string
  description?: string
  icon: React.ReactNode
}

export function WasteLogDetailsModal({
  log,
  open,
  onOpenChange,
}: WasteLogDetailsModalProps) {
  if (!log) return null

  // Generate timeline steps based on log status
  const getTimelineSteps = (): TimelineStep[] => {
    const isCompleted = log.status === "treatment complete"
    const isInTreatment = log.status === "pending treatment"
    const isPendingCollection = log.status === "pending collection"

    const baseSteps: TimelineStep[] = [
      {
        id: 1,
        title: "Hauling Requested",
        status: "completed",
        date: "Jan 15, 2025",
        time: "09:30 AM",
        description: "Waste collection requested and scheduled",
        icon: <FileText className="w-4 h-4" />,
      },
      {
        id: 2,
        title: "Collected",
        status: log.dateCollected ? "completed" : "pending",
        date: log.dateCollected || undefined,
        time: log.dateCollected ? "02:15 PM" : undefined,
        description: log.dateCollected
          ? `Collected by ${log.collectedBy}`
          : "Awaiting collection",
        icon: <Truck className="w-4 h-4" />,
      },
      {
        id: 3,
        title: "Treatment in Progress",
        status: isCompleted ? "completed" : isInTreatment ? "in_progress" : "pending",
        date: isCompleted || isInTreatment ? "Jan 18, 2025" : undefined,
        time: isCompleted || isInTreatment ? "10:00 AM" : undefined,
        description: isCompleted
          ? "Treatment process completed successfully"
          : isInTreatment
            ? "Currently being treated at facility"
            : "Awaiting treatment",
        icon: <Clock className="w-4 h-4" />,
      },
      {
        id: 4,
        title: "Treatment Complete",
        status: log.treatedDate ? "completed" : "pending",
        date: log.treatedDate || undefined,
        time: log.treatedDate ? "04:45 PM" : undefined,
        description: log.treatedDate
          ? "Waste treatment completed and documented"
          : "Pending completion",
        icon: <CheckCircle2 className="w-4 h-4" />,
      },
    ]

    return baseSteps
  }

  const timelineSteps = getTimelineSteps()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <DialogTitle className="text-lg font-medium text-slate-900">
                  Waste Log Details
                </DialogTitle>
                <p className="text-xs text-slate-500 mt-0.5 font-mono">
                  {log.referenceNumber}
                </p>
              </div>
            </div>
            <StatusBadge status={log.status} size="md" />
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="space-y-6 pt-2">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Package className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-medium text-slate-600">Volume</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">{log.volume} m³</p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Truck className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-medium text-slate-600">Collected By</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">{log.collectedBy}</p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-medium text-slate-600">Date Collected</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                {log.dateCollected || <span className="text-slate-400">Not collected</span>}
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-medium text-slate-600">Treated Date</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                {log.treatedDate || <span className="text-slate-400">Not treated</span>}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-sm font-medium text-slate-900 mb-4">Progress Timeline</h3>
            <div className="space-y-4">
              {timelineSteps.map((step, index) => {
                const isLast = index === timelineSteps.length - 1
                return (
                  <div key={step.id} className="relative flex gap-4">
                    {/* Timeline Line */}
                    {!isLast && (
                      <div
                        className={`absolute left-[19px] top-10 w-0.5 h-full ${
                          step.status === "completed"
                            ? "bg-emerald-200"
                            : "bg-slate-200"
                        }`}
                      />
                    )}

                    {/* Icon */}
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                          step.status === "completed"
                            ? "bg-emerald-50 border-emerald-500 text-emerald-600"
                            : step.status === "in_progress"
                              ? "bg-blue-50 border-blue-500 text-blue-600 animate-pulse"
                              : "bg-slate-50 border-slate-300 text-slate-400"
                        }`}
                      >
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-6">
                      <div className="flex items-start justify-between mb-1">
                        <h4
                          className={`text-sm font-medium ${
                            step.status === "completed"
                              ? "text-slate-900"
                              : step.status === "in_progress"
                                ? "text-blue-900"
                                : "text-slate-500"
                          }`}
                        >
                          {step.title}
                        </h4>
                        {step.date && (
                          <span className="text-xs text-slate-500 font-medium">
                            {step.date}
                          </span>
                        )}
                      </div>
                      {step.description && (
                        <p className="text-xs text-slate-600 mb-1">{step.description}</p>
                      )}
                      {step.time && (
                        <p className="text-xs text-slate-500">{step.time}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Additional Info */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-sm font-medium text-slate-900 mb-3">
              Additional Information
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Hash className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-600">Log ID:</span>
                <span className="font-mono text-slate-900">{log.id}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-600">Treatment Facility:</span>
                <span className="text-slate-900">Metro Waste Treatment Center</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-600">Assigned Inspector:</span>
                <span className="text-slate-900">John Martinez</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 pt-4 border-t border-slate-200">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs h-9"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
          <Button size="sm" className="flex-1 text-xs h-9 bg-slate-900 hover:bg-slate-800">
            Download Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
