import { Button } from "@/components/ui/button"
import { CurrentSubscription as CurrentSubscriptionType } from "../mock-data"
import { IconSparkles, IconBuilding, IconCreditCard, IconCheck, IconTrendingUp } from "@tabler/icons-react"

interface CurrentSubscriptionProps {
  subscription: CurrentSubscriptionType
}

export function CurrentSubscription({
  subscription,
}: CurrentSubscriptionProps) {
  const getTierIcon = () => {
    switch (subscription.tier) {
      case "free":
        return IconSparkles
      case "business":
        return IconCreditCard
      case "enterprise":
        return IconBuilding
    }
  }

  const getTierColor = () => {
    switch (subscription.tier) {
      case "free":
        return "from-slate-50 to-slate-100"
      case "business":
        return "from-blue-50 to-blue-100"
      case "enterprise":
        return "from-purple-50 to-purple-100"
    }
  }

  const getTierName = () => {
    return subscription.tier.charAt(0).toUpperCase() + subscription.tier.slice(1)
  }

  const TierIcon = getTierIcon()
  const usagePercentage = (subscription.projectsUsed / subscription.projectsLimit) * 100

  return (
    <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${getTierColor()} border border-slate-200 p-6`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/80 backdrop-blur-sm flex items-center justify-center border border-slate-200">
            <TierIcon className="w-5 h-5 text-slate-700" stroke={2} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{getTierName()} Plan</h2>
            <p className="text-xs text-slate-600">Active since {subscription.activeSince}</p>
          </div>
        </div>

        {subscription.tier === "free" && (
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
            <IconTrendingUp className="w-3.5 h-3.5 mr-1.5" />
            Upgrade
          </Button>
        )}
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {/* Projects Usage */}
        <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-slate-200">
          <p className="text-xs text-slate-600 mb-1">Projects</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-slate-900">{subscription.projectsUsed}</span>
            <span className="text-sm text-slate-500">/ {subscription.projectsLimit}</span>
          </div>
          <div className="mt-2 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all"
              style={{ width: `${usagePercentage}%` }}
            />
          </div>
        </div>

        {/* Storage */}
        <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-slate-200">
          <p className="text-xs text-slate-600 mb-1">Storage</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-slate-900">1</span>
            <span className="text-sm text-slate-500">GB</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">0.3 GB used</p>
        </div>

        {/* Support */}
        <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-slate-200">
          <p className="text-xs text-slate-600 mb-1">Support</p>
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium text-slate-900">Email</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">24-48h response</p>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4 border border-slate-200">
        <h3 className="text-sm font-medium text-slate-900 mb-3">Plan Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {subscription.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <IconCheck className="w-3.5 h-3.5 text-emerald-600" stroke={2.5} />
              <span className="text-xs text-slate-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
