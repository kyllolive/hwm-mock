"use client"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Shield,
  CheckCircle2,
  Clock,
  Download,
  FileCheck,
  User,
  Upload,
  History,
  Eye,
} from "lucide-react"
import { PermitDetail } from "../../../mock-data"
import { DocumentStatusBadge } from "@/app/dashboard/components/badges"
import { useState } from "react"

interface SignedSealedTabProps {
  permit: PermitDetail
}

// Component for individual document under review
function DocumentUnderReview({ doc }: { doc: any }) {
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [wasEdited, setWasEdited] = useState<"no_edits" | "edited" | null>(null)

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  return (
    <div className="border border-slate-200 rounded-lg">
      {/* Document Header */}
      <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-3 flex-1">
          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-slate-900 truncate">{doc.name}</p>
              {doc.documentStatus && (
                <DocumentStatusBadge status={doc.documentStatus} size="xs" />
              )}
            </div>
            <p className="text-xs text-slate-500">
              Originally generated on {formatDate(doc.generatedDate)} • {doc.fileSize} • {doc.pageCount} pages
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-3.5 h-3.5" />
            Download Original
          </Button>
          <Button
            size="sm"
            className="gap-2"
            onClick={() => setShowUploadForm(!showUploadForm)}
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Sealed Version
          </Button>
        </div>
      </div>

      {/* Upload Form (collapsible) */}
      {showUploadForm && (
        <div className="p-6 space-y-6 bg-white">
          <div className="space-y-4">
            {/* File Upload */}
            <div>
              <Label className="text-sm font-medium text-slate-900 mb-2 block">
                Upload Sealed PDF
              </Label>
              <Input
                type="file"
                accept=".pdf"
                className="cursor-pointer"
              />
              <p className="text-xs text-slate-500 mt-1">
                Upload the professionally sealed version of this document
              </p>
            </div>

            {/* Was Document Edited? */}
            <div>
              <Label className="text-sm font-medium text-slate-900 mb-3 block">
                Was the document edited before sealing?
              </Label>
              <div className="space-y-2">
                <div
                  className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                    wasEdited === "no_edits"
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setWasEdited("no_edits")}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      wasEdited === "no_edits"
                        ? "border-blue-600"
                        : "border-slate-300"
                    }`}>
                      {wasEdited === "no_edits" && (
                        <div className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">No edits - Sealed as-is</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      The AI-generated document was reviewed and sealed without modifications
                    </p>
                  </div>
                </div>

                <div
                  className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                    wasEdited === "edited"
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setWasEdited("edited")}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      wasEdited === "edited"
                        ? "border-blue-600"
                        : "border-slate-300"
                    }`}>
                      {wasEdited === "edited" && (
                        <div className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">Edited before sealing</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      The engineer made changes to the AI-generated content before sealing
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Engineer Details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="engineer-name" className="text-sm font-medium text-slate-900 mb-2 block">
                  Sealed By (Professional Engineer)
                </Label>
                <Input
                  id="engineer-name"
                  placeholder="Engr. Maria Santos, PEE"
                  className="text-sm"
                />
              </div>

              <div>
                <Label htmlFor="license-number" className="text-sm font-medium text-slate-900 mb-2 block">
                  Professional License Number
                </Label>
                <Input
                  id="license-number"
                  placeholder="PRC-123456"
                  className="text-sm"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowUploadForm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                className="flex-1 gap-2"
                disabled={!wasEdited}
              >
                <Upload className="w-3.5 h-3.5" />
                Replace with Sealed Document
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function SignedSealedTab({ permit }: SignedSealedTabProps) {
  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  // If not a paid user, show upgrade prompt
  if (!permit.canSubmitToDENR) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">
            Professional Signed & Sealed Documents
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Get your documents professionally reviewed and sealed by a licensed engineer. This
            feature is available on the Business plan.
          </p>
          <Button className="gap-2">
            <Shield className="w-4 h-4" />
            Upgrade to Business Plan
          </Button>
        </div>
      </div>
    )
  }

  // If signed & sealed has been requested and delivered
  if (permit.signedSealedRequested && permit.signedSealedStatus === "delivered") {
    return (
      <div className="space-y-6">
        {/* Delivered Status */}
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg p-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-emerald-900 mb-2">
                Documents Delivered
              </h2>
              <p className="text-sm text-emerald-800 mb-4">
                Your professionally signed and sealed documents are ready for download.
              </p>
              <Button className="gap-2 bg-emerald-700 hover:bg-emerald-800">
                <Download className="w-4 h-4" />
                Download Signed Documents
              </Button>
            </div>
          </div>
        </div>

        {/* Document List */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Sealed Documents</h3>
          <div className="space-y-3">
            {permit.generatedDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <FileCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-slate-900 truncate">{doc.name}</p>
                      {doc.documentStatus && (
                        <DocumentStatusBadge status={doc.documentStatus} size="xs" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500">
                      {doc.sealedBy ? (
                        <>Sealed by {doc.sealedBy} on {formatDate(doc.sealedDate)} • {doc.fileSize}</>
                      ) : (
                        <>Professionally signed & sealed • {doc.fileSize}</>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </Button>
                  {doc.versionHistory && doc.versionHistory.length > 1 && (
                    <Button variant="ghost" size="sm" className="gap-2">
                      <History className="w-3.5 h-3.5" />
                      History
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // If signed & sealed is in progress
  if (permit.signedSealedRequested && permit.signedSealedStatus) {
    const getStatusConfig = () => {
      switch (permit.signedSealedStatus) {
        case "pending":
          return {
            title: "Request Received",
            description: "Your request has been received and is waiting for engineer assignment.",
            color: "amber",
          }
        case "in_review":
          return {
            title: "Under Professional Review",
            description: "A licensed engineer is reviewing and sealing your documents.",
            color: "blue",
          }
        case "ready":
          return {
            title: "Documents Ready",
            description: "Your professionally signed and sealed documents are ready for download.",
            color: "emerald",
          }
        default:
          return {
            title: "Processing",
            description: "Your request is being processed.",
            color: "slate",
          }
      }
    }

    const status = getStatusConfig()

    return (
      <div className="space-y-6">
        {/* Status Card */}
        <div className={`bg-gradient-to-br from-${status.color}-50 to-${status.color}-100 border border-${status.color}-200 rounded-lg p-8`}>
          <div className="flex items-start gap-4">
            <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-${status.color}-600 flex items-center justify-center`}>
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className={`text-xl font-semibold text-${status.color}-900 mb-2`}>
                {status.title}
              </h2>
              <p className={`text-sm text-${status.color}-800 mb-4`}>{status.description}</p>

              {permit.signedSealedTurnaroundDays && permit.signedSealedStatus !== "ready" && (
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-${status.color}-100 rounded-lg text-xs text-${status.color}-700 font-medium`}>
                  <Clock className="w-3.5 h-3.5" />
                  Estimated turnaround: {permit.signedSealedTurnaroundDays} business days
                </div>
              )}

              {permit.signedSealedStatus === "ready" && (
                <Button className="gap-2 mt-2">
                  <Download className="w-4 h-4" />
                  Download Documents
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Request Timeline</h3>

          <div className="space-y-6">
            {/* Requested */}
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <div className="w-0.5 h-12 bg-emerald-300" />
              </div>
              <div className="flex-1 pb-4">
                <p className="text-sm font-semibold text-slate-900">Request Submitted</p>
                <p className="text-xs text-slate-500 mt-1">
                  Your request was received and is being processed
                </p>
              </div>
            </div>

            {/* Assigned / In Review */}
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  ["in_review", "ready"].includes(permit.signedSealedStatus || "")
                    ? "bg-emerald-600"
                    : "bg-slate-300"
                }`}>
                  {["in_review", "ready"].includes(permit.signedSealedStatus || "") ? (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  ) : (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <div className={`w-0.5 h-12 ${
                  permit.signedSealedStatus === "ready" ? "bg-emerald-300" : "bg-slate-200"
                }`} />
              </div>
              <div className="flex-1 pb-4">
                <p className={`text-sm font-semibold ${
                  ["in_review", "ready"].includes(permit.signedSealedStatus || "")
                    ? "text-slate-900"
                    : "text-slate-500"
                }`}>
                  Professional Review
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Licensed engineer reviews and seals your documents
                </p>
                {permit.signedSealedStatus === "in_review" && (
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-semibold rounded mt-2">
                    IN PROGRESS
                  </div>
                )}
              </div>
            </div>

            {/* Ready */}
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  permit.signedSealedStatus === "ready"
                    ? "bg-emerald-600"
                    : "bg-slate-300"
                }`}>
                  {permit.signedSealedStatus === "ready" ? (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  ) : (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${
                  permit.signedSealedStatus === "ready" ? "text-slate-900" : "text-slate-500"
                }`}>
                  Documents Ready
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Sealed documents available for download
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Documents Under Review - Upload Sealed Versions */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Documents Under Review</h3>
          <p className="text-sm text-slate-600 mb-6">
            Upload the professionally sealed versions of these documents to replace the AI-generated originals.
          </p>

          <div className="space-y-4">
            {permit.generatedDocuments.map((doc) => (
              <DocumentUnderReview key={doc.id} doc={doc} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // If not requested yet, show request form
  return (
    <div className="space-y-6">
      {/* Service Overview */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Professional Signed & Sealed Documents
            </h2>
            <p className="text-sm text-slate-600">
              Get your documents professionally reviewed and sealed by a licensed environmental engineer.
              Required for official submission to DENR.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-slate-600" />
              <p className="text-xs font-semibold text-slate-900">Licensed Engineer</p>
            </div>
            <p className="text-xs text-slate-600">
              Reviewed by PRC-licensed environmental professionals
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-slate-600" />
              <p className="text-xs font-semibold text-slate-900">Fast Turnaround</p>
            </div>
            <p className="text-xs text-slate-600">
              Completed within {permit.signedSealedTurnaroundDays || 3} business days
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-slate-600" />
              <p className="text-xs font-semibold text-slate-900">DENR Compliant</p>
            </div>
            <p className="text-xs text-slate-600">
              Meets all DENR requirements and standards
            </p>
          </div>
        </div>
      </div>

      {/* Request Form */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Request Signed & Sealed Documents</h3>

        <div className="space-y-6">
          {/* Document Selection */}
          <div>
            <Label className="text-sm font-medium text-slate-900 mb-3 block">
              Select Documents to Seal
            </Label>
            <div className="space-y-2">
              {permit.generatedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <Checkbox id={`doc-${doc.id}`} defaultChecked />
                  <label
                    htmlFor={`doc-${doc.id}`}
                    className="flex-1 text-sm font-medium text-slate-900 cursor-pointer"
                  >
                    {doc.name}
                  </label>
                  <span className="text-xs text-slate-500">
                    {doc.fileSize} • {doc.pageCount} pages
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <Label htmlFor="instructions" className="text-sm font-medium text-slate-900 mb-2 block">
              Special Instructions (Optional)
            </Label>
            <Textarea
              id="instructions"
              placeholder="Add any special instructions or notes for the reviewing engineer..."
              className="h-24"
            />
          </div>

          {/* Turnaround Time */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900 mb-1">
                  Estimated Turnaround Time
                </p>
                <p className="text-sm text-blue-800">
                  Your documents will be professionally reviewed and sealed within{" "}
                  <span className="font-semibold">{permit.signedSealedTurnaroundDays || 3} business days</span>.
                  You'll receive an email notification when they're ready.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button className="w-full gap-2" size="lg">
            <Shield className="w-4 h-4" />
            Request Signed & Sealed Documents
          </Button>
        </div>
      </div>
    </div>
  )
}
