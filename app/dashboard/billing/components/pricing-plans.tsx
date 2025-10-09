import { Button } from "@/components/ui/button"
import { PricingPlan } from "../mock-data"
import { IconSparkles, IconCreditCard, IconBuilding, IconCheck, IconStar } from "@tabler/icons-react"

interface PricingPlansProps {
  plans: PricingPlan[]
}

export function PricingPlans({ plans }: PricingPlansProps) {
  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "free":
        return IconSparkles
      case "business":
        return IconCreditCard
      case "enterprise":
        return IconBuilding
      default:
        return IconSparkles
    }
  }

  const getActionButton = (plan: PricingPlan) => {
    if (plan.isCurrentPlan) {
      return (
        <Button
          variant="outline"
          className="w-full border-slate-300 text-slate-600"
          disabled
        >
          Current Plan
        </Button>
      )
    }

    if (plan.tier === "enterprise") {
      return (
        <Button variant="outline" className="w-full border-slate-300 hover:border-slate-400">
          Contact Sales
        </Button>
      )
    }

    return (
      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
        Upgrade Plan
      </Button>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Choose Your Plan</h2>
        <p className="text-sm text-slate-600 mt-1">Scale your compliance operations as you grow</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => {
          const TierIcon = getTierIcon(plan.tier)
          return (
            <div
              key={plan.id}
              className={`relative rounded-lg border transition-all ${
                plan.popular
                  ? "border-blue-500 bg-blue-50/50 shadow-sm"
                  : plan.isCurrentPlan
                  ? "border-emerald-500 bg-emerald-50/30"
                  : "border-slate-200 bg-white hover:border-slate-300"
              } p-5`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 px-3 py-0.5 bg-blue-600 text-white rounded-full text-[10px] font-medium">
                    <IconStar className="w-3 h-3" fill="currentColor" />
                    MOST POPULAR
                  </div>
                </div>
              )}

              {/* Current Plan Badge */}
              {plan.isCurrentPlan && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1 px-3 py-0.5 bg-emerald-600 text-white rounded-full text-[10px] font-medium">
                    <IconCheck className="w-3 h-3" />
                    ACTIVE
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                    <TierIcon className="w-5 h-5 text-slate-700" stroke={2} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{plan.name}</h3>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-sm text-slate-600">/{plan.period}</span>
                </div>

                {/* Features */}
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  {plan.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2"
                    >
                      <IconCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" stroke={2.5} />
                      <span className="text-xs text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <div className="pt-2">{getActionButton(plan)}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
