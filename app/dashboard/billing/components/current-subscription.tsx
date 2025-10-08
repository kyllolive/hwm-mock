import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CurrentSubscription as CurrentSubscriptionType } from "../mock-data"

interface CurrentSubscriptionProps {
  subscription: CurrentSubscriptionType
}

export function CurrentSubscription({
  subscription,
}: CurrentSubscriptionProps) {
  const getTierIcon = () => {
    switch (subscription.tier) {
      case "free":
        return "🆓"
      case "business":
        return "💼"
      case "enterprise":
        return "🏢"
    }
  }

  const getTierName = () => {
    return subscription.tier.toUpperCase() + " TIER"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Current Subscription
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
              <span>{getTierIcon()}</span>
              <span>{getTierName()}</span>
            </h2>
            <div className="mt-2 h-1 w-32 bg-gray-300" />
          </div>
          <div className="text-right text-sm text-gray-600">
            Active since: {subscription.activeSince}
          </div>
        </div>

        <div className="space-y-2 pt-2">
          {subscription.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <span className="text-green-600">•</span>
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
