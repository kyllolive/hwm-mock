"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { StatusBadge } from "@/app/dashboard/components/badges"
import {
  MoreVertical,
  Plus,
  Hash,
  Package,
  Truck,
  Calendar,
  CheckCircle2,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react"
import type { WasteLog } from "../mock-data"
import { AddLogModal } from "./add-log-modal"
import { WasteLogDetailsModal } from "./waste-log-details-modal"

interface WasteLogsTableProps {
  logs: WasteLog[]
}

export function WasteLogsTable({ logs }: WasteLogsTableProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [selectedLog, setSelectedLog] = useState<WasteLog | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)

  const handleViewDetails = (log: WasteLog) => {
    setSelectedLog(log)
    setIsDetailsModalOpen(true)
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
            <Package className="w-4 h-4 text-slate-600" />
          </div>
          <h2 className="text-base font-medium text-slate-900">Hazardous Waste Logs</h2>
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          size="sm"
          className="gap-1.5 h-8 text-xs font-medium bg-slate-900 hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Add log
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-slate-200 hover:bg-transparent">
              <TableHead className="text-slate-600 font-medium text-xs h-10">
                <div className="flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-slate-400" />
                  Reference
                </div>
              </TableHead>
              <TableHead className="text-slate-600 font-medium text-xs h-10">
                <div className="flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-slate-400" />
                  Volume (m³)
                </div>
              </TableHead>
              <TableHead className="text-slate-600 font-medium text-xs h-10">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-slate-400" />
                  Collected By
                </div>
              </TableHead>
              <TableHead className="text-slate-600 font-medium text-xs h-10">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Date Collected
                </div>
              </TableHead>
              <TableHead className="text-slate-600 font-medium text-xs h-10">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                  Treated Date
                </div>
              </TableHead>
              <TableHead className="text-slate-600 font-medium text-xs h-10">Status</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                      <Package className="w-5 h-5 text-slate-400" />
                    </div>
                    <p className="text-sm text-slate-500">No waste logs yet</p>
                    <p className="text-xs text-slate-400">Add your first log to get started</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              logs.map((log) => (
                <TableRow key={log.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <TableCell className="font-mono text-xs text-slate-900 py-3">
                    {log.referenceNumber}
                  </TableCell>
                  <TableCell className="text-sm text-slate-700 py-3">{log.volume}</TableCell>
                  <TableCell className="text-sm text-slate-700 py-3">{log.collectedBy}</TableCell>
                  <TableCell className="text-sm text-slate-600 py-3">
                    {log.dateCollected || <span className="text-slate-400">—</span>}
                  </TableCell>
                  <TableCell className="text-sm text-slate-600 py-3">
                    {log.treatedDate || <span className="text-slate-400">—</span>}
                  </TableCell>
                  <TableCell className="py-3">
                    <StatusBadge status={log.status} size="sm" />
                  </TableCell>
                  <TableCell className="py-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 hover:bg-slate-100 transition-colors"
                        >
                          <MoreVertical className="h-3.5 w-3.5 text-slate-500" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem
                          className="text-xs gap-2"
                          onClick={() => handleViewDetails(log)}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs gap-2">
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-xs gap-2 text-red-600 focus:text-red-600">
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add Log Modal */}
      <AddLogModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />

      {/* Details Modal */}
      <WasteLogDetailsModal
        log={selectedLog}
        open={isDetailsModalOpen}
        onOpenChange={setIsDetailsModalOpen}
      />
    </div>
  )
}
