import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function UpgradeCard() {
  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-medium text-gray-900">
          <span>💡</span>
          <span>Upgrade to Business</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm text-gray-700">
          <p className="font-medium">Let us handle the submission</p>
          <ul className="space-y-1.5">
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Expert document review</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Direct EMB submission</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Priority processing</span>
            </li>
          </ul>
        </div>
        <Button className="w-full bg-blue-600 hover:bg-blue-700">
          Upgrade Now →
        </Button>
      </CardContent>
    </Card>
  )
}
