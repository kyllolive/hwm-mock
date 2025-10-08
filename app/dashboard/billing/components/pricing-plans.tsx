import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PricingPlan } from "../mock-data"

interface PricingPlansProps {
  plans: PricingPlan[]
}

export function PricingPlans({ plans }: PricingPlansProps) {
  const getActionButton = (plan: PricingPlan) => {
    if (plan.isCurrentPlan) {
      return (
        <Button variant="outline" className="w-full" disabled>
          Current Plan
        </Button>
      )
    }

    if (plan.tier === "enterprise") {
      return (
        <Button variant="outline" className="w-full">
          Contact Sales
        </Button>
      )
    }

    return (
      <Button className="w-full bg-blue-600 hover:bg-blue-700">
        Upgrade →
      </Button>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Available Plans
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-lg border ${
                plan.popular
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-white"
              } p-6 shadow-sm`}
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                      <span>{plan.icon}</span>
                      <span>{plan.name}</span>
                    </h3>
                  </div>
                  {plan.popular && (
                    <Badge className="bg-blue-600 hover:bg-blue-700">
                      MOST POPULAR
                    </Badge>
                  )}
                </div>

                {/* Price */}
                <div className="text-3xl font-bold text-gray-900">
                  {plan.price}
                  <span className="text-sm font-normal text-gray-600">
                    /{plan.period}
                  </span>
                </div>

                {/* Features */}
                <div className="space-y-2 border-t border-gray-200 pt-4">
                  {plan.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 text-sm"
                    >
                      <span className="text-green-600">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <div className="pt-4">{getActionButton(plan)}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
