import { Card } from "@/components/ui/card"
import { UserInfo } from "../mock-data"

interface WelcomeSectionProps {
  userInfo: UserInfo
}

export function WelcomeSection({ userInfo }: WelcomeSectionProps) {
  return (
    <Card className="p-6">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, {userInfo.name.split(" ")[0]}!
        </h1>
        <p className="text-sm text-gray-600">{userInfo.company}</p>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">
            📊 Compliance Score:
          </span>
          <span className="text-lg font-semibold text-blue-600">
            {userInfo.complianceScore}%
          </span>
        </div>
      </div>
    </Card>
  )
}
