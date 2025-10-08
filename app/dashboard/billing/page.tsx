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
    <div className="flex flex-col gap-6 p-6">
      {/* Current Subscription */}
      <CurrentSubscription subscription={currentSubscription} />

      {/* Available Plans */}
      <PricingPlans plans={pricingPlans} />

      {/* Payment Methods */}
      <PaymentMethods methods={paymentMethods} />

      {/* Transaction History */}
      <TransactionHistory transactions={transactions} />
    </div>
  )
}
