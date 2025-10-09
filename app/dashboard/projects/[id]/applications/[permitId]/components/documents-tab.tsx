"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Sparkles,
  Download,
  Eye,
  Edit,
  RefreshCw,
  MoreHorizontal,
  Copy,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PermitDetail } from "../../../mock-data"

interface DocumentsTabProps {
  permit: PermitDetail
}

export function DocumentsTab({ permit }: DocumentsTabProps) {
  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return null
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

  return (
    <div className="space-y-6">
      {/* AI-Generated Documents */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              AI-Generated Documents
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {permit.generatedDocuments.length} document
              {permit.generatedDocuments.length !== 1 ? "s" : ""} generated
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Download All
            </Button>
            <Button size="sm" className="gap-2">
              <Sparkles className="w-4 h-4" />
              Generate New
            </Button>
          </div>
        </div>

        {/* Enhancement Available Banner (for unenhanced docs on business plan) */}
        {permit.enhancementTier === "business" &&
          permit.generatedDocuments.some((doc) => !doc.enhanced) && (
            <div className="mb-6 p-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-amber-900 mb-1">
                    Enhancement Available (
                    {permit.generatedDocuments.filter((doc) => !doc.enhanced).length} document
                    {permit.generatedDocuments.filter((doc) => !doc.enhanced).length !== 1
                      ? "s"
                      : ""}
                    )
                  </p>
                  <p className="text-sm text-amber-800 mb-3">
                    Improve accuracy, verify compliance, and apply professional formatting — enhance
                    individually or all at once
                  </p>
                  <Button size="sm" className="gap-2 bg-amber-600 hover:bg-amber-700">
                    <Sparkles className="w-4 h-4" />
                    Enhance Remaining Documents
                  </Button>
                </div>
              </div>
            </div>
          )}

        {/* Document List */}
        <div className="space-y-3">
          {permit.generatedDocuments.map((doc) => (
            <div
              key={doc.id}
              className={`group border rounded-lg p-4 transition-all ${
                doc.enhanced
                  ? "bg-gradient-to-br from-blue-50/50 to-indigo-50/50 border-blue-200/60"
                  : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Document Icon */}
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>

                {/* Document Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                          {doc.name}
                        </h3>
                        {doc.enhanced ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-600 text-white text-xs font-medium rounded">
                            <Sparkles className="w-3 h-3" />
                            Enhanced
                          </span>
                        ) : (
                          permit.enhancementTier === "business" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-medium rounded border border-slate-200">
                              Standard
                            </span>
                          )
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{doc.fileSize}</span>
                        <span>•</span>
                        <span>{doc.pageCount} pages</span>
                        <span>•</span>
                        <span>Generated {formatDate(doc.generatedDate)}</span>
                        {doc.enhanced && doc.qualityScore && (
                          <>
                            <span>•</span>
                            <span className="text-blue-600 font-medium">
                              Quality: {doc.qualityScore}%
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Individual Enhancement Button */}
                    {!doc.enhanced && permit.enhancementTier === "business" && (
                      <Button
                        size="sm"
                        className="gap-2 bg-amber-600 hover:bg-amber-700 text-white"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Enhance
                      </Button>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <ButtonGroup>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Edit className="w-3.5 h-3.5" />
                        Edit
                      </Button>
                    </ButtonGroup>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>
                            <RefreshCw />
                            Regenerate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download />
                            Download as DOCX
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
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhancement Info (Business Tier) */}
        {permit.enhancementTier === "business" &&
          permit.generatedDocuments.some((doc) => doc.enhanced) && (
            <div className="mt-6 p-4 bg-gradient-to-br from-blue-50/80 to-indigo-50/80 border border-blue-200/60 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-900 mb-2">
                    Business Plan Enhancements{" "}
                    {permit.generatedDocuments.every((doc) => doc.enhanced)
                      ? "Applied"
                      : `(${permit.generatedDocuments.filter((doc) => doc.enhanced).length}/${
                          permit.generatedDocuments.length
                        })`}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-blue-800">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                      <span>Technical accuracy improved</span>
                    </div>
                    {permit.complianceVerified && (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>Compliance verified</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                      <span>Professional formatting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                      <span>Regulatory data fine-tuned</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>

      {/* Supporting Documents */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Supporting Documents</h2>
            <p className="text-sm text-slate-500 mt-1">
              Upload required documents to complete your application
            </p>
          </div>

          <Button variant="outline" size="sm" className="gap-2">
            <Upload className="w-4 h-4" />
            Upload Documents
          </Button>
        </div>

        {/* Requirements Checklist */}
        <div className="space-y-2 mb-6">
          {supportingDocs.map((doc, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {doc.status === "uploaded" ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{doc.name}</p>
                  {doc.uploadedDate ? (
                    <p className="text-xs text-slate-500">
                      Uploaded {formatDate(doc.uploadedDate)}
                    </p>
                  ) : (
                    <p className="text-xs text-amber-600">Required</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {doc.status === "uploaded" ? (
                  <ButtonGroup>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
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
                  <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="w-3.5 h-3.5" />
                    Upload
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Upload Zone */}
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors cursor-pointer">
          <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-900 mb-1">
            Drop files here or click to upload
          </p>
          <p className="text-xs text-slate-500">Supports PDF, DOC, DOCX, JPG, PNG up to 10MB</p>
        </div>
      </div>
    </div>
  )
}
