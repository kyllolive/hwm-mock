import { CurrentSubscription } from "./components/current-subscription"
import { PricingPlans } from "./components/pricing-plans"
import { PaymentMethods } from "./components/payment-methods"
import { TransactionHistory } from "./components/transaction-history"
import {
  currentSubscription,
  pricingPlans,
  paymentMethods,
  transactions,
} from "./mock-data"

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-light text-slate-900 mb-1">Billing & Subscription</h1>
          <p className="text-sm text-slate-600">Manage your plan, billing, and payment methods</p>
        </div>

        {/* Content Grid */}
        <div className="space-y-6">
          {/* Current Subscription */}
          <CurrentSubscription subscription={currentSubscription} />

          {/* Available Plans */}
          <PricingPlans plans={pricingPlans} />

          {/* Two Column Layout for Payment & Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PaymentMethods methods={paymentMethods} />
            <TransactionHistory transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  )
}
