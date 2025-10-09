"use client"

import { Button } from "@/components/ui/button"
import { FileText, File, Image, Sheet, Download, Eye, RefreshCw, Sparkles, Upload } from "lucide-react"
import { Document } from "../mock-data"

interface DocumentsTabProps {
  documents: Document[]
}

export function DocumentsTab({ documents }: DocumentsTabProps) {
  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case "pdf":
        return <FileText className="w-4 h-4 text-red-600" />
      case "docx":
        return <File className="w-4 h-4 text-blue-600" />
      case "xlsx":
        return <Sheet className="w-4 h-4 text-emerald-600" />
      case "image":
        return <Image className="w-4 h-4 text-purple-600" />
      default:
        return <File className="w-4 h-4 text-slate-600" />
    }
  }

  // Group documents by type
  const aiArtifacts = documents.filter(doc => doc.type === "ai-artifact")
  const projectDocs = documents.filter(doc => doc.type === "project-doc")
  const referenceDocs = documents.filter(doc => doc.type === "reference-doc")

  const renderDocumentRow = (doc: Document) => (
    <div
      key={doc.id}
      className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {getFileIcon(doc.fileType)}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-slate-900 truncate">{doc.name}</p>
            {doc.usedForPermit && (
              <span className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded border border-blue-200">
                {doc.usedForPermit}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-slate-500">{doc.size}</span>
            {doc.category && (
              <>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500">{doc.category}</span>
              </>
            )}
            {doc.generatedDate && (
              <>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500">Generated {doc.generatedDate}</span>
              </>
            )}
            {doc.uploadedDate && (
              <>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500">Uploaded {doc.uploadedDate}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Download className="w-4 h-4" />
        </Button>
        {doc.canRegenerate && (
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <RefreshCw className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* AI-Generated Artifacts */}
      {aiArtifacts.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                AI-Generated Documents
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Reports and documents automatically created by AI
              </p>
            </div>
            <Button variant="outline" size="sm" className="h-7 text-xs gap-2">
              <Sparkles className="w-3 h-3" />
              Generate New
            </Button>
          </div>
          <div className="space-y-2">
            {aiArtifacts.map(renderDocumentRow)}
          </div>
        </div>
      )}

      {/* Project Documents */}
      {projectDocs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Project Documents</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Documents uploaded when creating this project
              </p>
            </div>
            <Button variant="outline" size="sm" className="h-7 text-xs gap-2">
              <Upload className="w-3 h-3" />
              Upload
            </Button>
          </div>
          <div className="space-y-2">
            {projectDocs.map(renderDocumentRow)}
          </div>
        </div>
      )}

      {/* Reference Documents */}
      {referenceDocs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Reference Documents</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Guidelines, templates, and past applications used for AI generation
              </p>
            </div>
            <Button variant="outline" size="sm" className="h-7 text-xs gap-2">
              <Upload className="w-3 h-3" />
              Add Reference
            </Button>
          </div>
          <div className="space-y-2">
            {referenceDocs.map(renderDocumentRow)}
          </div>
        </div>
      )}

      {/* Empty State */}
      {documents.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-900 mb-1">No documents yet</p>
          <p className="text-xs text-slate-500 mb-4">
            Upload project documents or generate reports using AI
          </p>
          <div className="flex items-center justify-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Upload className="w-3 h-3" />
              Upload Document
            </Button>
            <Button size="sm" className="gap-2">
              <Sparkles className="w-3 h-3" />
              Generate with AI
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
