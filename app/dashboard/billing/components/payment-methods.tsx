import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PaymentMethod } from "../mock-data"

interface PaymentMethodsProps {
  methods: PaymentMethod[]
}

export function PaymentMethods({ methods }: PaymentMethodsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          💳 Payment Methods
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {methods.length === 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              No payment method on file for Free tier
            </p>
            <Button variant="outline" className="w-full">
              + Add Payment Method
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {methods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">💳</div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {method.brand} •••• {method.last4}
                    </p>
                    <p className="text-sm text-gray-500">
                      Expires {method.expiryDate}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    Remove
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              + Add Payment Method
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
