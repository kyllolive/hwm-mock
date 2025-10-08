import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RequiredAction } from "../mock-data"

interface RequiredActionsProps {
  actions: RequiredAction[]
}

export function RequiredActions({ actions }: RequiredActionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Required Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => (
            <div key={action.id} className="flex items-start gap-2 text-sm">
              <span className="text-base">{action.icon}</span>
              <span className="text-gray-700">{action.description}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
