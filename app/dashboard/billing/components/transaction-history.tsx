import { Transaction } from "../mock-data"
import { StatusBadge, type ApplicationStatus } from "@/app/dashboard/components/badges"
import { IconReceipt, IconDownload } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

interface TransactionHistoryProps {
  transactions: Transaction[]
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">Transaction History</h2>
        <p className="text-xs text-slate-600 mt-0.5">View your billing transactions</p>
      </div>

      <div className="space-y-2">
        {transactions.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
              <IconReceipt className="w-5 h-5 text-slate-500" stroke={2} />
            </div>
            <p className="text-sm text-slate-600 mb-1">No transactions yet</p>
            <p className="text-xs text-slate-500">Your billing history will appear here</p>
          </div>
        ) : (
          <>
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                    <IconReceipt className="w-4 h-4 text-slate-600" stroke={2} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{transaction.description}</p>
                    <p className="text-xs text-slate-500">{transaction.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">{transaction.amount}</p>
                    <StatusBadge status={transaction.status as ApplicationStatus} size="sm" />
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <IconDownload className="w-3.5 h-3.5 text-slate-500" stroke={2} />
                  </Button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
