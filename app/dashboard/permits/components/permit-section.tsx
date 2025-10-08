import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { PermitItem } from "../mock-data"

interface PermitSectionProps {
  title: string
  icon: string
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
      case "In Review":
        return (
          <Button variant="outline" size="sm">
            Track →
          </Button>
        )
      case "Draft":
        return (
          <Button variant="outline" size="sm">
            Continue →
          </Button>
        )
      case "Active":
        if (type === "renewals") {
          return (
            <Button variant="outline" size="sm">
              {permit.permitType === "Business" ? "Renew" : "Schedule"}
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
        <TableRow className="bg-gray-50">
          <TableHead className="font-medium">Permit</TableHead>
          <TableHead className="font-medium">Project</TableHead>
          <TableHead className="font-medium">Status</TableHead>
          <TableHead className="font-medium">Due Date</TableHead>
          <TableHead className="font-medium">Action</TableHead>
        </TableRow>
      )
    } else if (type === "active") {
      return (
        <TableRow className="bg-gray-50">
          <TableHead className="font-medium">Permit</TableHead>
          <TableHead className="font-medium">Project</TableHead>
          <TableHead className="font-medium">Status</TableHead>
          <TableHead className="font-medium">Expires</TableHead>
          <TableHead className="font-medium">Action</TableHead>
        </TableRow>
      )
    } else {
      return (
        <TableRow className="bg-gray-50">
          <TableHead className="font-medium">Permit</TableHead>
          <TableHead className="font-medium">Project</TableHead>
          <TableHead className="font-medium">Expires</TableHead>
          <TableHead className="font-medium">Days Left</TableHead>
          <TableHead className="font-medium">Action</TableHead>
        </TableRow>
      )
    }
  }

  const getTableRow = (permit: PermitItem) => {
    if (type === "attention") {
      return (
        <TableRow key={permit.id}>
          <TableCell className="font-medium">{permit.permitType}</TableCell>
          <TableCell>{permit.project}</TableCell>
          <TableCell>
            <Badge variant="outline" className="gap-1">
              <span>{permit.icon}</span>
              <span>{permit.status}</span>
            </Badge>
          </TableCell>
          <TableCell>{permit.dueDate}</TableCell>
          <TableCell>{getActionButton(permit)}</TableCell>
        </TableRow>
      )
    } else if (type === "active") {
      return (
        <TableRow key={permit.id}>
          <TableCell className="font-medium">{permit.permitType}</TableCell>
          <TableCell>{permit.project}</TableCell>
          <TableCell>
            <Badge variant="outline" className="gap-1">
              <span>{permit.icon}</span>
              <span>{permit.status}</span>
            </Badge>
          </TableCell>
          <TableCell>{permit.expiresDate}</TableCell>
          <TableCell>{getActionButton(permit)}</TableCell>
        </TableRow>
      )
    } else {
      return (
        <TableRow key={permit.id}>
          <TableCell className="font-medium">{permit.permitType}</TableCell>
          <TableCell>{permit.project}</TableCell>
          <TableCell>{permit.expiresDate}</TableCell>
          <TableCell>{permit.daysLeft} days</TableCell>
          <TableCell>{getActionButton(permit)}</TableCell>
        </TableRow>
      )
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">
        {icon} {title} ({permits.length})
      </h2>
      <div className="overflow-hidden rounded-lg border border-gray-200">
        <Table>
          <TableHeader>{getTableHeaders()}</TableHeader>
          <TableBody>{permits.map((permit) => getTableRow(permit))}</TableBody>
        </Table>
      </div>
    </div>
  )
}
