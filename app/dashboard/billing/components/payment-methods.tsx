import { Button } from "@/components/ui/button"
import { PaymentMethod } from "../mock-data"
import { IconCreditCard, IconPlus, IconBrandVisa, IconBrandMastercard } from "@tabler/icons-react"

interface PaymentMethodsProps {
  methods: PaymentMethod[]
}

export function PaymentMethods({ methods }: PaymentMethodsProps) {
  const getCardIcon = (brand: string) => {
    const lowerBrand = brand.toLowerCase()
    if (lowerBrand.includes('visa')) return IconBrandVisa
    if (lowerBrand.includes('mastercard')) return IconBrandMastercard
    return IconCreditCard
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">Payment Methods</h2>
        <p className="text-xs text-slate-600 mt-0.5">Manage your billing payment methods</p>
      </div>

      <div className="space-y-3">
        {methods.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
              <IconCreditCard className="w-5 h-5 text-slate-500" stroke={2} />
            </div>
            <p className="text-sm text-slate-600 mb-3">No payment method on file</p>
            <p className="text-xs text-slate-500 mb-4">Add a payment method to upgrade your plan</p>
            <Button variant="outline" size="sm" className="border-slate-300 hover:border-slate-400">
              <IconPlus className="w-3.5 h-3.5 mr-1.5" />
              Add Payment Method
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              {methods.map((method) => {
                const CardIcon = getCardIcon(method.brand)
                return (
                  <div
                    key={method.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-3 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                        <CardIcon className="w-5 h-5 text-slate-700" stroke={2} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {method.brand} •••• {method.last4}
                        </p>
                        <p className="text-xs text-slate-500">Expires {method.expiryDate}</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 text-xs text-red-600 hover:text-red-700 hover:bg-red-50">
                        Remove
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
            <Button variant="outline" size="sm" className="w-full border-slate-300 hover:border-slate-400">
              <IconPlus className="w-3.5 h-3.5 mr-1.5" />
              Add Payment Method
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
