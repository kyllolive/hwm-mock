"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Sparkles,
  FileText,
  Download,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  Circle,
  Send,
  Shield,
  RotateCcw,
  RefreshCw,
  Upload,
  Edit,
  MoreHorizontal,
  Trash2,
  Copy,
  FileCheck,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PermitDetail } from "../mock-data"
import { UpgradePrompt } from "./upgrade-prompt"

interface ApplicationItemProps {
  permit: PermitDetail
}

export function ApplicationItem({ permit }: ApplicationItemProps) {
  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  // Get status display
  const getStatusDisplay = () => {
    const statusMap: Record<string, { label: string; color: string; symbol: string }> = {
      not_started: { label: "Not Started", color: "text-slate-500", symbol: "○" },
      generating_docs: { label: "Generating", color: "text-blue-600", symbol: "●" },
      docs_ready: { label: "Ready", color: "text-emerald-600", symbol: "✓" },
      submitted_to_denr: { label: "Submitted", color: "text-blue-600", symbol: "●" },
      under_review: { label: "Under Review", color: "text-amber-600", symbol: "●" },
      approved: { label: "Approved", color: "text-emerald-600", symbol: "✓" },
      renewal_due: { label: "Renewal Due", color: "text-amber-600", symbol: "!" },
      expired: { label: "Expired", color: "text-red-600", symbol: "!" },
    }
    return statusMap[permit.status] || { label: "Unknown", color: "text-slate-500", symbol: "○" }
  }

  const getDocIcon = (status: string) => {
    switch (status) {
      case "complete":
        return <CheckCircle2 className="w-3 h-3 text-emerald-600" />
      case "generating":
        return <Clock className="w-3 h-3 text-amber-600" />
      case "pending":
        return <Circle className="w-3 h-3 text-slate-400" />
      default:
        return <FileText className="w-3 h-3 text-slate-400" />
    }
  }

  const status = getStatusDisplay()

  // State 1: Not Started
  if (permit.status === "not_started") {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">{permit.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <span className={`text-xs font-medium flex items-center gap-1 ${status.color}`}>
              <span>{status.symbol}</span>
              {status.label}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            Generate required documents to start your {permit.permitType} application
          </p>

          {/* Document generation options */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-700">Available Documents:</span>
            <div className="space-y-1">
              <div className="group flex items-center justify-between p-2 border border-slate-200 rounded bg-slate-50 hover:bg-white transition-colors">
                <span className="text-xs text-slate-700">Engineer's Report</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs px-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 hover:bg-slate-50"
                >
                  Generate
                </Button>
              </div>
              <div className="group flex items-center justify-between p-2 border border-slate-200 rounded bg-slate-50 hover:bg-white transition-colors">
                <span className="text-xs text-slate-700">Plumbing & Drainage Layout</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs px-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 hover:bg-slate-50"
                >
                  Generate
                </Button>
              </div>
              <div className="group flex items-center justify-between p-2 border border-slate-200 rounded bg-slate-50 hover:bg-white transition-colors">
                <span className="text-xs text-slate-700">Sketch Plan</span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-xs px-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 hover:bg-slate-50"
                >
                  Generate
                </Button>
              </div>
            </div>
          </div>

          <Button
            size="sm"
            className="h-8 text-xs gap-1.5 hover:shadow-sm transition-all duration-150"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Generate All Documents
          </Button>
        </div>
      </div>
    )
  }

    // State 2: Generating Documents
  if (permit.status === "generating_docs") {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">{permit.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <span className={`text-xs font-medium flex items-center gap-1 ${status.color}`}>
              <span>{status.symbol}</span>
              {status.label}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600">AI-Generated Documents</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Progress:</span>
              <div className="w-16 h-1 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all"
                  style={{ width: `${permit.docsGenerationProgress}%` }}
                />
              </div>
              <span className="text-xs font-medium text-slate-900">{permit.docsGenerationProgress}%</span>
            </div>
          </div>

          {/* AI-Generated Document list */}
          <div className="space-y-1">
            {permit.generatedDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-2 border border-slate-200 rounded hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {getDocIcon(doc.status)}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-900 truncate">{doc.name}</p>
                    {doc.status === "complete" && doc.fileSize && (
                      <p className="text-[10px] text-slate-500">{doc.fileSize} • {formatDate(doc.generatedDate)}</p>
                    )}
                    {doc.status === "generating" && (
                      <p className="text-[10px] text-blue-600">Generating...</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // State 3: Documents Ready (with or without paywall)
  if (permit.status === "docs_ready") {
    // Mock supporting documents that need to be uploaded
    const supportingDocs = [
      { name: "Business Permit 2024", status: "uploaded", uploadedDate: "2024-10-01" },
      { name: "Land Title Certificate", status: "uploaded", uploadedDate: "2024-10-01" },
      { name: "Site Photos", status: "missing" },
      { name: "Barangay Clearance", status: "missing" },
    ]

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">{permit.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <span className={`text-xs font-medium flex items-center gap-1 ${status.color}`}>
              <span>{status.symbol}</span>
              {status.label}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          {/* AI-Generated Documents Section */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500">AI-Generated Documents</p>
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-xs px-2.5 gap-1.5 hover:bg-slate-50 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Generate More
              </Button>
            </div>
            <div className="space-y-1">
              {permit.generatedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="group flex items-center justify-between p-2 border border-slate-200 rounded hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-900 truncate">{doc.name}</p>
                      <p className="text-[10px] text-slate-500">
                        {doc.fileSize} • {doc.pageCount} pages • {formatDate(doc.generatedDate)}
                      </p>
                    </div>
                  </div>
                  <ButtonGroup className="opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 hover:bg-slate-100 transition-colors"
                      aria-label="Preview document"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 hover:bg-slate-100 transition-colors"
                      aria-label="Download document"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-slate-100 transition-colors"
                          aria-label="More options"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>
                            <Eye />
                            Preview
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit />
                            Edit in Browser
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem>
                            <Copy />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw />
                            Regenerate
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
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
              ))}
            </div>
          </div>

          {/* Supporting Documents Section */}
          <div className="space-y-1.5">
            <p className="text-xs text-slate-500">Supporting Documents (Upload Required)</p>
            <div className="space-y-1">
              {supportingDocs.map((doc, idx) => (
                <div
                  key={idx}
                  className="group flex items-center justify-between p-2 border border-slate-200 rounded hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    {doc.status === "uploaded" ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-3 h-3 text-amber-500" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-900 truncate">{doc.name}</p>
                      {doc.uploadedDate ? (
                        <p className="text-[10px] text-slate-500">Uploaded {formatDate(doc.uploadedDate)}</p>
                      ) : (
                        <p className="text-[10px] text-amber-600">Required</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {doc.status === "uploaded" ? (
                      <ButtonGroup className="opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 hover:bg-slate-100 transition-colors"
                          aria-label="Preview document"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 hover:bg-slate-100 transition-colors"
                              aria-label="More options"
                            >
                              <MoreHorizontal className="w-3.5 h-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuGroup>
                              <DropdownMenuItem>
                                <Eye />
                                Preview
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download />
                                Download
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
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
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 gap-1.5 text-xs px-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Upload
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Paywall or Actions */}
          {permit.requiresUpgrade ? (
            <UpgradePrompt />
          ) : (
            <ButtonGroup className="pt-2">
              <Button
                size="sm"
                className="h-8 text-xs gap-1.5 hover:shadow-sm transition-all duration-150"
              >
                <Send className="w-3.5 h-3.5" />
                Submit to DENR
              </Button>
              {permit.needsSignedSealed && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs gap-1.5 hover:bg-slate-50 transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Request Signed & Sealed
                </Button>
              )}
            </ButtonGroup>
          )}
        </div>
      </div>
    )
  }

  // State 4: Submitted to DENR
  if (permit.status === "submitted_to_denr" && permit.submissionDetails) {
    const sub = permit.submissionDetails
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">{permit.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <span className={`text-xs font-medium flex items-center gap-1 ${status.color}`}>
              <span>{status.symbol}</span>
              {status.label}
            </span>
          </div>
        </div>

        {/* Tracking info */}
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            Tracking: {sub.trackingNumber} • Submitted {formatDate(sub.submittedDate)}
          </p>

          {/* Submission tracking card */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500">Office:</span>
                <p className="text-slate-900 font-medium">{sub.denrOffice}</p>
              </div>
              <div>
                <span className="text-slate-500">Current Status:</span>
                <p className="text-slate-900 font-medium capitalize">{sub.currentStatus.replace("_", " ")}</p>
              </div>
              <div>
                <span className="text-slate-500">Submitted:</span>
                <p className="text-slate-900 font-medium">{formatDate(sub.submittedDate)}</p>
              </div>
              <div>
                <span className="text-slate-500">Est. Completion:</span>
                <p className="text-slate-900 font-medium">{formatDate(sub.estimatedCompletionDate)}</p>
              </div>
            </div>
            {sub.notes && (
              <div className="pt-2 border-t border-slate-200">
                <p className="text-xs text-slate-600">{sub.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // State 5: Approved
  if (permit.status === "approved") {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">{permit.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <span className={`text-xs font-medium flex items-center gap-1 ${status.color}`}>
              <span>{status.symbol}</span>
              {status.label}
            </span>
          </div>
        </div>

        {/* Certificate info */}
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            {permit.certificateNumber} • Valid until {formatDate(permit.validUntil)}
          </p>

          <ButtonGroup>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs gap-1.5 hover:bg-slate-50 transition-colors"
            >
              <FileCheck className="w-3.5 h-3.5" />
              View Certificate
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs gap-1.5 hover:bg-slate-50 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </Button>
          </ButtonGroup>
        </div>
      </div>
    )
  }

  // State 6: Renewal Due
  if (permit.status === "renewal_due" && permit.renewalStatus) {
    const renewal = permit.renewalStatus
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">{permit.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <span className={`text-xs font-medium flex items-center gap-1 ${status.color}`}>
              <span>{status.symbol}</span>
              {status.label}
            </span>
          </div>
        </div>

        {/* Renewal info */}
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            Expires in {renewal.daysUntilExpiry} days • {formatDate(renewal.expiryDate)}
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-xs text-amber-900">
              <strong>Action required:</strong> Your permit expires on {formatDate(renewal.expiryDate)}. Start the renewal process now to avoid any interruptions.
            </p>
          </div>

          <Button
            size="sm"
            className="h-8 text-xs gap-1.5 hover:shadow-sm transition-all duration-150"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Start Renewal
          </Button>
        </div>
      </div>
    )
  }

  return null
}
