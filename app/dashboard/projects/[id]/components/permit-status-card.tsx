import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PermitDetail } from "../mock-data"

interface PermitStatusCardProps {
  permit: PermitDetail
}

export function PermitStatusCard({ permit }: PermitStatusCardProps) {
  const getStatusBadge = () => {
    switch (permit.status) {
      case "Approved":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            {permit.icon} APPROVED
          </Badge>
        )
      case "Under Review":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            {permit.icon} UNDER REVIEW
          </Badge>
        )
      case "Draft":
        return (
          <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
            {permit.icon} DRAFT
          </Badge>
        )
      case "Expired":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            {permit.icon} EXPIRED
          </Badge>
        )
    }
  }

  const getActions = () => {
    switch (permit.status) {
      case "Approved":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              View
            </Button>
            <Button variant="outline" size="sm">
              Download
            </Button>
            <Button variant="outline" size="sm">
              Renew
            </Button>
          </div>
        )
      case "Under Review":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Track Status
            </Button>
            <Button variant="outline" size="sm">
              Add Note
            </Button>
          </div>
        )
      case "Draft":
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Continue
            </Button>
            <Button variant="outline" size="sm">
              Delete
            </Button>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">{permit.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {getStatusBadge()}

        {permit.validUntil && (
          <p className="text-sm text-gray-600">
            Valid until: {permit.validUntil}
          </p>
        )}

        {permit.submittedDate && (
          <p className="text-sm text-gray-600">
            Submitted: {permit.submittedDate}
          </p>
        )}

        {permit.lastSaved && (
          <p className="text-sm text-gray-600">Last saved: {permit.lastSaved}</p>
        )}

        {permit.progress !== undefined && (
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-700">
              {permit.status === "Draft"
                ? `${permit.progress}% Complete`
                : `Progress: ${permit.progress}%`}
            </p>
            <div className="h-2 w-full rounded-full bg-gray-200">
              <div
                className="h-2 rounded-full bg-blue-600"
                style={{ width: `${permit.progress}%` }}
              />
            </div>
          </div>
        )}

        {getActions()}
      </CardContent>
    </Card>
  )
}
