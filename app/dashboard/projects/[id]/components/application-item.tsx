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

            {/* Enhancement Available Banner (for unenhanced docs on business plan) */}
            {permit.enhancementTier === "business" &&
              permit.generatedDocuments.some((doc) => !doc.enhanced) && (
                <div className="p-2.5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80 rounded-lg">
                  <div className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-6 h-6 rounded-md bg-amber-500 flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-amber-900 mb-0.5">
                        Enhancement Available ({permit.generatedDocuments.filter((doc) => !doc.enhanced).length}{" "}
                        document{permit.generatedDocuments.filter((doc) => !doc.enhanced).length !== 1 ? "s" : ""})
                      </p>
                      <p className="text-[10px] text-amber-800 mb-2">
                        Improve accuracy, verify compliance, and apply professional formatting — enhance individually or all at once
                      </p>
                      <Button
                        size="sm"
                        className="h-7 text-xs gap-1.5 bg-amber-600 hover:bg-amber-700 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Enhance Remaining Documents
                      </Button>
                    </div>
                  </div>
                </div>
              )}

            <div className="space-y-1">
              {permit.generatedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className={`group flex items-center justify-between p-2 border rounded hover:shadow-sm transition-all duration-150 ${
                    doc.enhanced
                      ? "bg-gradient-to-br from-blue-50/50 to-indigo-50/50 border-blue-200/60"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-medium text-slate-900 truncate">{doc.name}</p>
                        {doc.enhanced ? (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-blue-600 text-white text-[10px] font-medium rounded">
                            <Sparkles className="w-2.5 h-2.5" />
                            Enhanced
                          </span>
                        ) : (
                          permit.enhancementTier === "business" && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-medium rounded border border-slate-200">
                              Standard
                            </span>
                          )
                        )}
                      </div>
                      <p className="text-[10px] text-slate-500">
                        {doc.fileSize} • {doc.pageCount} pages • {formatDate(doc.generatedDate)}
                        {doc.enhanced && doc.qualityScore && (
                          <span className="text-blue-600 font-medium"> • Quality: {doc.qualityScore}%</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {/* Individual Enhancement Button for Unenhanced Docs */}
                    {!doc.enhanced && permit.enhancementTier === "business" && (
                      <Button
                        size="sm"
                        className="h-7 text-xs gap-1.5 px-2.5 bg-amber-600 hover:bg-amber-700 text-white transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Enhance
                      </Button>
                    )}

                    <ButtonGroup>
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
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuGroup>
                            <DropdownMenuItem>
                              <Edit />
                              Edit in Browser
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
              ))}
            </div>

            {/* Document Enhancements Info (Paid Users with Enhanced Docs) */}
            {permit.enhancementTier === "business" &&
              permit.generatedDocuments.some((doc) => doc.enhanced) && (
                <div className="p-2.5 bg-gradient-to-br from-blue-50/80 to-indigo-50/80 border border-blue-200/60 rounded-lg">
                  <div className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-blue-900 mb-0.5">
                        Business Plan Enhancements{" "}
                        {permit.generatedDocuments.every((doc) => doc.enhanced)
                          ? "Applied"
                          : `(${permit.generatedDocuments.filter((doc) => doc.enhanced).length}/${
                              permit.generatedDocuments.length
                            })`}
                      </p>
                      {!permit.generatedDocuments.every((doc) => doc.enhanced) && (
                        <p className="text-[10px] text-blue-700 mb-1.5">
                          Enhanced documents receive these improvements
                        </p>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                        <div className="flex items-center gap-1.5 text-[10px] text-blue-800">
                          <CheckCircle2 className="w-3 h-3 text-blue-600 flex-shrink-0" />
                          <span>Technical accuracy improved</span>
                        </div>
                        {permit.complianceVerified && (
                          <div className="flex items-center gap-1.5 text-[10px] text-blue-800">
                            <CheckCircle2 className="w-3 h-3 text-blue-600 flex-shrink-0" />
                            <span>Compliance verified</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5 text-[10px] text-blue-800">
                          <CheckCircle2 className="w-3 h-3 text-blue-600 flex-shrink-0" />
                          <span>Professional formatting</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-blue-800">
                          <CheckCircle2 className="w-3 h-3 text-blue-600 flex-shrink-0" />
                          <span>Regulatory data fine-tuned</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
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
                      <ButtonGroup>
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
            <div className="space-y-2 pt-2 border-t border-slate-100 mt-3 pt-3">
              {/* Sign & Seal Status or Request (Prominent for paid users) */}
              {permit.needsSignedSealed && (
                <div>
                  {permit.signedSealedRequested && permit.signedSealedStatus ? (
                    // Show status if already requested
                    <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/80 rounded-lg">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 flex-1">
                          <div className="flex-shrink-0 w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center">
                            <Shield className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-blue-900 mb-0.5">
                              Professional Signed & Sealed Documents
                            </p>
                            <p className="text-[10px] text-blue-700 mb-1.5">
                              {permit.signedSealedStatus === "pending" && "Engineer reviewing your documents"}
                              {permit.signedSealedStatus === "in_review" && "Under professional review by licensed engineer"}
                              {permit.signedSealedStatus === "ready" && "Documents ready for download"}
                              {permit.signedSealedStatus === "delivered" && "Signed & sealed documents delivered"}
                            </p>
                            {permit.signedSealedTurnaroundDays && permit.signedSealedStatus !== "delivered" && (
                              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blue-100/60 rounded text-[9px] text-blue-700 font-medium">
                                <Clock className="w-2.5 h-2.5" />
                                Est. {permit.signedSealedTurnaroundDays} business days
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          {permit.signedSealedStatus === "ready" && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-7 gap-1.5 text-xs hover:bg-blue-50 border-blue-300"
                            >
                              <Download className="w-3.5 h-3.5" />
                              Download
                            </Button>
                          )}
                          {permit.signedSealedStatus === "delivered" && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 border border-emerald-200 rounded text-[10px] font-medium text-emerald-700">
                              <CheckCircle2 className="w-3 h-3" />
                              Complete
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Show request button if not requested
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors">
                      <div className="flex items-start gap-2 mb-2">
                        <Shield className="w-3.5 h-3.5 text-slate-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs font-medium text-slate-900">Professional Signed & Sealed</p>
                          <p className="text-[10px] text-slate-600 mt-0.5">
                            Get your documents professionally reviewed and sealed by a licensed engineer
                            {permit.signedSealedTurnaroundDays && (
                              <span className="font-medium"> • {permit.signedSealedTurnaroundDays} business days</span>
                            )}
                          </p>
                        </div>
                        <span className="flex-shrink-0 px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-semibold rounded">
                          INCLUDED
                        </span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full h-7 text-xs gap-1.5 hover:bg-white transition-colors"
                      >
                        <Shield className="w-3.5 h-3.5" />
                        Request Signed & Sealed Documents
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Submit to DENR Button */}
              <div className="space-y-1.5">
                {permit.enhancementTier === "business" &&
                  permit.generatedDocuments.some((doc) => !doc.enhanced) && (
                    <div className="flex items-start gap-1.5 p-2 bg-amber-50 border border-amber-200 rounded text-[10px] text-amber-800">
                      <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5 text-amber-600" />
                      <span>
                        <strong>Recommended:</strong> Enhance {permit.generatedDocuments.filter((doc) => !doc.enhanced).length} remaining document{permit.generatedDocuments.filter((doc) => !doc.enhanced).length !== 1 ? "s" : ""} before submitting for better compliance and approval rates
                      </span>
                    </div>
                  )}
                <Button
                  size="sm"
                  className="w-full h-8 text-xs gap-1.5 hover:shadow-sm transition-all duration-150"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit to DENR
                </Button>
              </div>
            </div>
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
          {/* Tracking Number & Documents Verified Badge */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-600">
              Tracking: <span className="font-mono font-medium text-slate-900">{sub.trackingNumber}</span>
            </p>
            {sub.documentsVerified && (
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 border border-emerald-200 rounded text-[10px] font-medium text-emerald-700">
                <CheckCircle2 className="w-3 h-3" />
                Docs Verified
              </div>
            )}
          </div>

          {/* Progress Bar (Business Tier) */}
          {sub.completionPercentage !== undefined && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium">Application Progress</span>
                <span className="text-blue-600 font-semibold">{sub.completionPercentage}%</span>
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 rounded-full"
                  style={{ width: `${sub.completionPercentage}%` }}
                />
              </div>
            </div>
          )}

          {/* Timeline Steps (Business Tier) */}
          {sub.timelineSteps && sub.timelineSteps.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-slate-900 mb-2.5">Application Timeline</p>
              <div className="space-y-2">
                {sub.timelineSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    {/* Timeline indicator */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                          step.status === "completed"
                            ? "bg-emerald-600"
                            : step.status === "in_progress"
                            ? "bg-blue-600 ring-4 ring-blue-100"
                            : "bg-slate-300"
                        }`}
                      >
                        {step.status === "completed" && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                        {step.status === "in_progress" && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      {idx < sub.timelineSteps!.length - 1 && (
                        <div className={`w-0.5 h-6 ${step.status === "completed" ? "bg-emerald-300" : "bg-slate-200"}`} />
                      )}
                    </div>
                    {/* Step details */}
                    <div className="flex-1 pb-1">
                      <p
                        className={`text-xs font-medium ${
                          step.status === "pending" ? "text-slate-500" : "text-slate-900"
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.date && (
                        <p className="text-[10px] text-slate-500 mt-0.5">{formatDate(step.date)}</p>
                      )}
                    </div>
                    {/* Status badge */}
                    {step.status === "in_progress" && (
                      <span className="flex-shrink-0 px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-semibold rounded">
                        IN PROGRESS
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Office & Dates Info */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 bg-slate-50 rounded border border-slate-100">
              <span className="text-slate-500 block text-[10px] mb-0.5">DENR Office</span>
              <p className="text-slate-900 font-medium">{sub.denrOffice}</p>
            </div>
            <div className="p-2 bg-slate-50 rounded border border-slate-100">
              <span className="text-slate-500 block text-[10px] mb-0.5">Est. Completion</span>
              <p className="text-slate-900 font-medium">{formatDate(sub.estimatedCompletionDate)}</p>
            </div>
          </div>

          {/* Notes */}
          {sub.notes && (
            <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-900">{sub.notes}</p>
            </div>
          )}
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
