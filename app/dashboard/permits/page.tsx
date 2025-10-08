import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PermitSection } from "./components/permit-section"
import {
  attentionRequiredPermits,
  activePermits,
  upcomingRenewals,
} from "./mock-data"

export default function PermitsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">All Permits</h1>
        <div className="flex gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="review">In Review</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">Export</Button>
        </div>
      </div>

      {/* Permit Sections */}
      <div className="space-y-8">
        <PermitSection
          title="Attention Required"
          icon="⚠️"
          permits={attentionRequiredPermits}
          type="attention"
        />

        <PermitSection
          title="Active Permits"
          icon="✅"
          permits={activePermits}
          type="active"
        />

        <PermitSection
          title="Upcoming Renewals (Next 90 days)"
          icon="📅"
          permits={upcomingRenewals}
          type="renewals"
        />
      </div>
    </div>
  )
}
