"use client"

import { DocumentsHeader } from "./components/documents-header"
import { DocumentsTable } from "./components/documents-table"
import { QuickStats } from "./components/quick-stats"
import { DocumentsToolbar } from "./components/documents-toolbar"

// Mock data
const mockDocuments = [
  {
    id: "1",
    name: "ECC_2024.pdf",
    type: "Certificate",
    project: "Batangas",
    date: "Feb 28",
    icon: "📜",
  },
  {
    id: "2",
    name: "PTO_Application.pdf",
    type: "Application",
    project: "Batangas",
    date: "Oct 5",
    icon: "📄",
  },
  {
    id: "3",
    name: "SMR_Q3_2024.xlsx",
    type: "Report",
    project: "All Projects",
    date: "Jul 15",
    icon: "📊",
  },
  {
    id: "4",
    name: "Site_Plan.dwg",
    type: "Technical",
    project: "Laguna",
    date: "Jan 10",
    icon: "🏗️",
  },
  {
    id: "5",
    name: "EIA_Report.pdf",
    type: "Assessment",
    project: "Batangas",
    date: "Jan 8",
    icon: "📋",
  },
  {
    id: "6",
    name: "Lab_Results.pdf",
    type: "Analysis",
    project: "Batangas",
    date: "Sep 20",
    icon: "🔬",
  },
  {
    id: "7",
    name: "Hazwaste_ID.pdf",
    type: "Certificate",
    project: "Laguna",
    date: "Mar 15",
    icon: "📑",
  },
  {
    id: "8",
    name: "DP_Draft.docx",
    type: "Draft",
    project: "Batangas",
    date: "Oct 5",
    icon: "📝",
  },
]

export default function DocumentsPage() {
  return (
    <div className="flex-1 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Document Vault Header */}
          <div className="lg:col-span-2">
            <DocumentsHeader />
          </div>

          {/* Quick Stats */}
          <div className="lg:col-span-1">
            <QuickStats />
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <DocumentsTable documents={mockDocuments} />

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">Showing 8 of 47 documents</div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700">
                1
              </button>
              <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded">
                2
              </button>
              <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded">
                3
              </button>
              <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded">
                4
              </button>
              <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded">
                5
              </button>
              <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded">
                6
              </button>
              <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded">
                →
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <DocumentsToolbar />
        </div>
      </div>
    </div>
  )
}
