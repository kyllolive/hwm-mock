import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PermitItem } from "../mock-data"
import { StatusBadge } from "@/app/dashboard/components/badges"
import { AlertCircle, CheckCircle2, Clock, FileText } from "lucide-react"

interface PermitSectionProps {
  title: string
  icon: React.ReactNode
  permits: PermitItem[]
  type: "attention" | "active" | "renewals"
}

export function PermitSection({
  title,
  icon,
  permits,
  type,
}: PermitSectionProps) {
  const getActionButton = (permit: PermitItem) => {
    switch (permit.status) {
      case "under review":
      case "submitted":
        return (
          <Button variant="outline" size="sm">
            Track →
          </Button>
        )
      case "draft":
        return (
          <Button variant="outline" size="sm">
            Continue →
          </Button>
        )
      case "approved":
        if (type === "renewals") {
          return (
            <Button variant="outline" size="sm">
              {permit.actionType === "renew" ? "Renew" : "Schedule"}
            </Button>
          )
        }
        return (
          <Button variant="outline" size="sm">
            View
          </Button>
        )
      default:
        return (
          <Button variant="outline" size="sm">
            View
          </Button>
        )
    }
  }

  const getTableHeaders = () => {
    if (type === "attention") {
      return (
        <TableRow className="bg-slate-50">
          <TableHead className="font-medium text-slate-700">Permit</TableHead>
          <TableHead className="font-medium text-slate-700">Project</TableHead>
          <TableHead className="font-medium text-slate-700">Status</TableHead>
          <TableHead className="font-medium text-slate-700">Last Updated</TableHead>
          <TableHead className="font-medium text-slate-700">Action</TableHead>
        </TableRow>
      )
    } else if (type === "active") {
      return (
        <TableRow className="bg-slate-50">
          <TableHead className="font-medium text-slate-700">Permit</TableHead>
          <TableHead className="font-medium text-slate-700">Project</TableHead>
          <TableHead className="font-medium text-slate-700">Status</TableHead>
          <TableHead className="font-medium text-slate-700">Expires</TableHead>
          <TableHead className="font-medium text-slate-700">Action</TableHead>
        </TableRow>
      )
    } else {
      return (
        <TableRow className="bg-slate-50">
          <TableHead className="font-medium text-slate-700">Permit</TableHead>
          <TableHead className="font-medium text-slate-700">Project</TableHead>
          <TableHead className="font-medium text-slate-700">Expires</TableHead>
          <TableHead className="font-medium text-slate-700">Days Left</TableHead>
          <TableHead className="font-medium text-slate-700">Action</TableHead>
        </TableRow>
      )
    }
  }

  const getTableRow = (permit: PermitItem) => {
    const formatDate = (dateString?: string) => {
      if (!dateString) return "N/A"
      const date = new Date(dateString)
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    }

    if (type === "attention") {
      return (
        <TableRow key={permit.id}>
          <TableCell className="font-medium">{permit.permitName}</TableCell>
          <TableCell>{permit.projectName}</TableCell>
          <TableCell>
            <StatusBadge status={permit.status} size="sm" />
          </TableCell>
          <TableCell>{formatDate(permit.lastUpdated)}</TableCell>
          <TableCell>{getActionButton(permit)}</TableCell>
        </TableRow>
      )
    } else if (type === "active") {
      return (
        <TableRow key={permit.id}>
          <TableCell className="font-medium">{permit.permitName}</TableCell>
          <TableCell>{permit.projectName}</TableCell>
          <TableCell>
            <StatusBadge status={permit.status} size="sm" />
          </TableCell>
          <TableCell>{formatDate(permit.expiresDate)}</TableCell>
          <TableCell>{getActionButton(permit)}</TableCell>
        </TableRow>
      )
    } else {
      return (
        <TableRow key={permit.id}>
          <TableCell className="font-medium">{permit.permitName}</TableCell>
          <TableCell>{permit.projectName}</TableCell>
          <TableCell>{formatDate(permit.expiresDate)}</TableCell>
          <TableCell>{permit.daysUntilExpiry ?? "N/A"} days</TableCell>
          <TableCell>{getActionButton(permit)}</TableCell>
        </TableRow>
      )
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-semibold text-slate-900">
          {title} ({permits.length})
        </h2>
      </div>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <Table>
          <TableHeader>{getTableHeaders()}</TableHeader>
          <TableBody>{permits.map((permit) => getTableRow(permit))}</TableBody>
        </Table>
      </div>
    </div>
  )
}
