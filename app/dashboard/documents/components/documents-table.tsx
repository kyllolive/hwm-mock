"use client"

import { FileText, Table, FileEdit, FileCode, Download, MoreHorizontal, Eye } from "lucide-react"

interface Document {
  id: string
  name: string
  extension: string
  type: string
  project: string
  uploadedDate: string
  size: string
  uploadedBy: string
}

interface DocumentsTableProps {
  documents: Document[]
}

export function DocumentsTable({ documents }: DocumentsTableProps) {
  // Get file icon based on extension
  const getFileIcon = (extension: string) => {
    const iconMap: Record<string, { icon: typeof FileText; color: string; bg: string }> = {
      pdf: { icon: FileText, color: "text-red-600", bg: "bg-red-50" },
      xlsx: { icon: Table, color: "text-emerald-600", bg: "bg-emerald-50" },
      docx: { icon: FileEdit, color: "text-blue-600", bg: "bg-blue-50" },
      dwg: { icon: FileCode, color: "text-purple-600", bg: "bg-purple-50" },
    }
    return iconMap[extension.toLowerCase()] || { icon: FileText, color: "text-slate-600", bg: "bg-slate-50" }
  }

  // Format relative time
  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMonths = Math.floor(diffDays / 30)

    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 30) return `${diffDays}d ago`
    return `${diffMonths}mo ago`
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      {documents.map((doc) => {
        const fileIcon = getFileIcon(doc.extension)
        const Icon = fileIcon.icon

        return (
          <div
            key={doc.id}
            className="group flex items-center gap-4 px-4 py-3 border-b border-slate-200 last:border-b-0 hover:bg-slate-50/50 transition-colors cursor-pointer"
          >
            {/* File Icon */}
            <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${fileIcon.bg} flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${fileIcon.color}`} />
            </div>

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-slate-900 truncate">{doc.name}</h3>
                <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${fileIcon.bg} ${fileIcon.color}`}>
                  {doc.extension.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
                <span>{doc.project}</span>
                <span className="text-slate-300">•</span>
                <span>{doc.type}</span>
                <span className="text-slate-300">•</span>
                <span>{doc.size}</span>
              </div>
            </div>

            {/* Metadata */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <div className="text-right">
                <div className="text-xs text-slate-400">{getRelativeTime(doc.uploadedDate)}</div>
                <div className="text-[11px] text-slate-400">by {doc.uploadedBy}</div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  className="p-1.5 hover:bg-slate-200 rounded transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                  title="Preview"
                >
                  <Eye className="w-4 h-4 text-slate-500" />
                </button>
                <button
                  className="p-1.5 hover:bg-slate-200 rounded transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                  title="Download"
                >
                  <Download className="w-4 h-4 text-slate-500" />
                </button>
                <button
                  className="p-1.5 hover:bg-slate-200 rounded transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                  title="More"
                >
                  <MoreHorizontal className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
