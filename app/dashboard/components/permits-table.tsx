import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Permit } from "../mock-data"

interface PermitsTableProps {
  permits: Permit[]
}

export function PermitsTable({ permits }: PermitsTableProps) {
  const getStatusIcon = (status: Permit["status"]) => {
    switch (status) {
      case "Active":
        return "✅"
      case "Renewal":
        return "🔄"
      case "Draft":
        return "📝"
      case "Expired":
        return "❌"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Permits Overview</h2>
      <div className="overflow-hidden rounded-lg border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-medium">Permit Type</TableHead>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium">Valid Until</TableHead>
              <TableHead className="font-medium">Days Left</TableHead>
              <TableHead className="font-medium">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {permits.map((permit, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{permit.type}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="gap-1">
                    <span>{getStatusIcon(permit.status)}</span>
                    <span>{permit.status}</span>
                  </Badge>
                </TableCell>
                <TableCell>
                  {permit.validUntil || (
                    <span className="text-gray-400">---</span>
                  )}
                </TableCell>
                <TableCell>
                  {permit.daysLeft !== null ? (
                    permit.daysLeft
                  ) : (
                    <span className="text-gray-400">---</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    {permit.status === "Active" && (
                      <>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </>
                    )}
                    {permit.status === "Renewal" && (
                      <>
                        <Button variant="outline" size="sm">
                          Track
                        </Button>
                        <Button variant="outline" size="sm">
                          Update
                        </Button>
                      </>
                    )}
                    {permit.status === "Draft" && (
                      <>
                        <Button variant="outline" size="sm">
                          Continue
                        </Button>
                        <Button variant="outline" size="sm">
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
