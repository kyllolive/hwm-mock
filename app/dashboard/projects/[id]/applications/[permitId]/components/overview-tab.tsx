"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Eye,
  Download,
  MoreHorizontal,
  Edit,
  RefreshCw,
  Copy,
  Trash2,
  Upload,
  AlertCircle,
  Calendar,
  FileText,
  History,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { PermitDetail } from "../../../mock-data"
import { DocumentStatusBadge } from "@/app/dashboard/components/badges"
import { useState } from "react"

interface OverviewTabProps {
  permit: PermitDetail
  projectId: string
}

// Replace Document Dialog Component
interface ReplaceDocumentDialogProps {
  doc: any
  open: boolean
  onOpenChange: (open: boolean) => void
}

function ReplaceDocumentDialog({ doc, open, onOpenChange }: ReplaceDocumentDialogProps) {
  const [note, setNote] = useState("")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Replace Document</DialogTitle>
          <DialogDescription>
            Upload a new version of <strong>{doc.name}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* File Upload */}
          <div>
            <Label className="text-sm font-medium text-slate-900 mb-2 block">
              Upload File
            </Label>
            <Input
              type="file"
              accept=".pdf,.doc,.docx"
              className="cursor-pointer"
            />
            <p className="text-xs text-slate-500 mt-1">
              Supported formats: PDF, DOC, DOCX
            </p>
          </div>

          {/* Optional Note */}
          <div>
            <Label htmlFor="replace-note" className="text-sm font-medium text-slate-900 mb-2 block">
              Note (Optional)
            </Label>
            <Textarea
              id="replace-note"
              placeholder="e.g., Updated with client-requested revisions, Fixed typos in section 3..."
              className="h-20 text-sm"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <p className="text-xs text-slate-500 mt-1">
              Add a note to help track why this document was replaced
            </p>
          </div>

          {/* Info Box */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <History className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-blue-900 mb-1">
                  Version tracking
                </p>
                <p className="text-xs text-blue-800">
                  This will create version {doc.versionHistory ? doc.versionHistory.length + 1 : 2}.
                  The previous version will remain accessible in the version history.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button className="flex-1 gap-2">
              <Upload className="w-3.5 h-3.5" />
              Upload & Replace
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Version History Dialog Component
interface VersionHistoryDialogProps {
  doc: any
  open: boolean
  onOpenChange: (open: boolean) => void
}

function VersionHistoryDialog({ doc, open, onOpenChange }: VersionHistoryDialogProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  if (!doc.versionHistory || doc.versionHistory.length === 0) {
    return null
  }

  const getVersionLabel = (type: string) => {
    switch (type) {
      case "ai_generated":
        return "AI Generated"
      case "engineer_edit":
        return "Engineer Edit"
      case "sealed":
        return "Professionally Sealed"
      case "user_upload":
        return "Manual Upload"
      default:
        return "Unknown"
    }
  }

  const getVersionIcon = (type: string) => {
    switch (type) {
      case "ai_generated":
        return { icon: Sparkles, color: "text-blue-600" }
      case "engineer_edit":
        return { icon: Edit, color: "text-purple-600" }
      case "sealed":
        return { icon: CheckCircle2, color: "text-emerald-600" }
      case "user_upload":
        return { icon: Upload, color: "text-amber-600" }
      default:
        return { icon: FileText, color: "text-slate-600" }
    }
  }

  // Reverse to show newest first
  const versions = [...doc.versionHistory].reverse()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-lg">{doc.name}</DialogTitle>
          <DialogDescription className="text-xs">
            {versions.length} version{versions.length !== 1 ? "s" : ""} • Current: v{versions[0].version}
          </DialogDescription>
        </DialogHeader>

        {/* Vertical Timeline */}
        <div className="relative mt-6">
          {/* Timeline line */}
          <div className="absolute left-4 top-3 bottom-3 w-px bg-slate-200" />

          <div className="space-y-6">
            {versions.map((version: any, idx: number) => {
              const isLatest = idx === 0
              const iconConfig = getVersionIcon(version.type)
              const Icon = iconConfig.icon

              return (
                <div key={idx} className="relative flex gap-4 group">
                  {/* Timeline dot */}
                  <div className={`relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 bg-white ${
                    isLatest ? "border-blue-600" : "border-slate-300"
                  } flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${isLatest ? iconConfig.color : "text-slate-400"}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pb-2">
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-medium ${isLatest ? "text-slate-900" : "text-slate-600"}`}>
                          v{version.version} - {getVersionLabel(version.type)}
                        </p>
                        {isLatest && (
                          <span className="px-1.5 py-0.5 text-[9px] font-semibold bg-blue-100 text-blue-700 rounded uppercase">
                            Current
                          </span>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Download className="w-3 h-3" />
                        <span className="text-xs">Download</span>
                      </Button>
                    </div>

                    <p className="text-xs text-slate-500 mb-1">
                      {formatDate(version.date)}
                      {version.by && <> • {version.by}</>}
                    </p>

                    {version.note && (
                      <p className="text-xs text-slate-600 mt-2 p-2 bg-slate-50 rounded border border-slate-200">
                        {version.note}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function OverviewTab({ permit, projectId }: OverviewTabProps) {
  const [versionHistoryDoc, setVersionHistoryDoc] = useState<any>(null)
  const [replaceDoc, setReplaceDoc] = useState<any>(null)

  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  // Mock supporting documents
  const supportingDocs = [
    { name: "Business Permit 2024", status: "uploaded", uploadedDate: "2024-10-01" },
    { name: "Land Title Certificate", status: "uploaded", uploadedDate: "2024-10-01" },
    { name: "Site Photos", status: "missing" },
    { name: "Barangay Clearance", status: "missing" },
  ]

  // Get status config
  const getStatusConfig = () => {
    switch (permit.status) {
      case "not_started":
        return {
          label: "Not Started",
          color: "text-slate-600",
          bgColor: "bg-slate-100",
          dotColor: "bg-slate-600",
        }
      case "generating_docs":
        return {
          label: "Generating Documents",
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          dotColor: "bg-blue-600",
        }
      case "docs_ready":
        return {
          label: "Ready to Submit",
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          dotColor: "bg-emerald-600",
        }
      case "submitted_to_denr":
        return {
          label: "Submitted to DENR",
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          dotColor: "bg-blue-600",
        }
      case "under_review":
        return {
          label: "Under Review",
          color: "text-amber-600",
          bgColor: "bg-amber-50",
          dotColor: "bg-amber-600",
        }
      case "approved":
        return {
          label: "Approved",
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          dotColor: "bg-emerald-600",
        }
      case "renewal_due":
        return {
          label: "Renewal Due",
          color: "text-amber-600",
          bgColor: "bg-amber-50",
          dotColor: "bg-amber-600",
        }
      case "expired":
        return {
          label: "Expired",
          color: "text-red-600",
          bgColor: "bg-red-50",
          dotColor: "bg-red-600",
        }
      default:
        return {
          label: "Unknown",
          color: "text-slate-600",
          bgColor: "bg-slate-100",
          dotColor: "bg-slate-600",
        }
    }
  }

  const statusConfig = getStatusConfig()

  // Check for warnings
  const missingDocs = supportingDocs.filter((d) => d.status === "missing")
  const hasWarnings = missingDocs.length > 0 || permit.status === "renewal_due"

  return (
    <div className="space-y-4">
      {/* Compact Status Tracker */}
      <div className="bg-white border border-slate-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${statusConfig.dotColor}`} />
            <div>
              <p className="text-sm font-medium text-slate-900">{statusConfig.label}</p>
              <p className="text-xs text-slate-500">Last updated {formatDate(permit.lastUpdated)}</p>
            </div>
          </div>

          {permit.status === "submitted_to_denr" && permit.submissionDetails && (
            <div className="text-right">
              <p className="text-xs font-medium text-slate-900">
                {permit.submissionDetails.completionPercentage}% Complete
              </p>
              <p className="text-xs text-slate-500">
                Est. {formatDate(permit.submissionDetails.estimatedCompletionDate)}
              </p>
            </div>
          )}

          {permit.status === "renewal_due" && permit.renewalStatus && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-md">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-xs font-medium text-amber-900">
                {permit.renewalStatus.daysUntilExpiry} days remaining
              </span>
            </div>
          )}

          {permit.status === "approved" && (
            <div className="text-right">
              <p className="text-xs font-medium text-emerald-900">{permit.certificateNumber}</p>
              <p className="text-xs text-slate-500">Valid until {formatDate(permit.validUntil)}</p>
            </div>
          )}
        </div>

        {/* Compact Timeline for Submitted */}
        {permit.status === "submitted_to_denr" && permit.submissionDetails?.timelineSteps && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              {permit.submissionDetails.timelineSteps.map((step, idx) => (
                <div key={idx} className="flex-1 flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      step.status === "completed"
                        ? "bg-emerald-600 text-white"
                        : step.status === "in_progress"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {step.status === "completed" ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </div>
                  {idx < permit.submissionDetails.timelineSteps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 ${
                        step.status === "completed" ? "bg-emerald-300" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2 text-[10px] text-slate-600">
              {permit.submissionDetails.timelineSteps.map((step, idx) => (
                <div key={idx} className="truncate">
                  {step.label}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Warnings */}
      {hasWarnings && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 mb-1">Action Required</p>
              <div className="space-y-1 text-xs text-amber-800">
                {missingDocs.length > 0 && (
                  <p>• {missingDocs.length} supporting document{missingDocs.length !== 1 ? "s" : ""} missing</p>
                )}
                {permit.status === "renewal_due" && permit.renewalStatus && (
                  <p>• Permit expires in {permit.renewalStatus.daysUntilExpiry} days</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Documents */}
      <div className="bg-white border border-slate-200 rounded-lg">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-600" />
              <h3 className="text-sm font-semibold text-slate-900">Project Documents</h3>
              <span className="text-xs text-slate-500">
                {permit.generatedDocuments.filter((d) => d.documentStatus === "ai_generated").length} AI •{" "}
                {permit.generatedDocuments.filter((d) => d.documentStatus === "sealed" || d.documentStatus === "edited_and_sealed").length} Sealed
              </span>
            </div>
            <Button variant="outline" size="sm" className="h-8 gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Generate New
            </Button>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {permit.generatedDocuments.map((doc) => (
            <div
              key={doc.id}
              className="group p-3 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-medium text-slate-900 truncate">{doc.name}</p>
                    {doc.documentStatus && (
                      <DocumentStatusBadge status={doc.documentStatus} size="xs" />
                    )}
                    {doc.enhanced && doc.qualityScore && (
                      <span className="text-[10px] text-blue-600 font-medium">
                        {doc.qualityScore}%
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {doc.fileSize} • {doc.pageCount} pages
                    {doc.sealedBy ? (
                      <> • Sealed by {doc.sealedBy} on {formatDate(doc.sealedDate)}</>
                    ) : (
                      <> • Generated {formatDate(doc.generatedDate)}</>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ButtonGroup>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      aria-label="Preview"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      aria-label="Download"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          aria-label="More"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>
                            <Edit />
                            Edit in Browser
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setReplaceDoc(doc)}>
                            <Upload />
                            Replace Document
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw />
                            Regenerate
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                        {doc.versionHistory && doc.versionHistory.length > 1 && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                              <DropdownMenuItem onClick={() => setVersionHistoryDoc(doc)}>
                                <History />
                                View Version History
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem variant="destructive">
                            <Trash2 />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </ButtonGroup>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Supporting Documents */}
      <div className="bg-white border border-slate-200 rounded-lg">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Upload className="w-4 h-4 text-slate-600" />
              <h3 className="text-sm font-semibold text-slate-900">Supporting Documents</h3>
              <span className="text-xs text-slate-500">
                {supportingDocs.filter((d) => d.status === "uploaded").length}/{supportingDocs.length} uploaded
              </span>
            </div>
            <Button variant="outline" size="sm" className="h-8 gap-2">
              <Upload className="w-3.5 h-3.5" />
              Upload
            </Button>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {supportingDocs.map((doc, idx) => (
            <div
              key={idx}
              className="group p-3 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {doc.status === "uploaded" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{doc.name}</p>
                  {doc.uploadedDate ? (
                    <p className="text-xs text-slate-500">Uploaded {formatDate(doc.uploadedDate)}</p>
                  ) : (
                    <p className="text-xs text-amber-600 font-medium">Required</p>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {doc.status === "uploaded" ? (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ButtonGroup>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          aria-label="Preview"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              aria-label="More"
                            >
                              <MoreHorizontal className="w-3.5 h-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuGroup>
                              <DropdownMenuItem>
                                <Download />
                                Download
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Upload />
                                Replace File
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                              <DropdownMenuItem variant="destructive">
                                <Trash2 />
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </ButtonGroup>
                    </div>
                  ) : (
                    <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs px-2.5">
                      <Upload className="w-3.5 h-3.5" />
                      Upload
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Replace Document Dialog */}
      {replaceDoc && (
        <ReplaceDocumentDialog
          doc={replaceDoc}
          open={!!replaceDoc}
          onOpenChange={(open) => !open && setReplaceDoc(null)}
        />
      )}

      {/* Version History Dialog */}
      {versionHistoryDoc && (
        <VersionHistoryDialog
          doc={versionHistoryDoc}
          open={!!versionHistoryDoc}
          onOpenChange={(open) => !open && setVersionHistoryDoc(null)}
        />
      )}
    </div>
  )
}
