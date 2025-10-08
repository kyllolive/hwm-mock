// Mock data for Billing Page

export interface CurrentSubscription {
  tier: "free" | "business" | "enterprise"
  activeSince: string
  projectsLimit: number
  projectsUsed: number
  features: string[]
}

export interface PricingPlan {
  id: string
  name: string
  tier: "free" | "business" | "enterprise"
  icon: string
  price: string
  period: string
  features: string[]
  popular?: boolean
  isCurrentPlan?: boolean
}

export interface PaymentMethod {
  id: string
  type: "card" | "bank"
  last4: string
  brand: string
  expiryDate: string
}

export interface Transaction {
  id: string
  date: string
  description: string
  amount: string
  status: "completed" | "pending" | "failed"
}

// Current Subscription
export const currentSubscription: CurrentSubscription = {
  tier: "free",
  activeSince: "January 5, 2024",
  projectsLimit: 3,
  projectsUsed: 2,
  features: [
    "3 Projects (2/3 used)",
    "Unlimited permit generation",
    "1 GB document storage",
    "Email support",
  ],
}

// Pricing Plans
export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "FREE",
    tier: "free",
    icon: "🆓",
    price: "₱0",
    period: "month",
    features: [
      "3 projects",
      "Basic templates",
      "Email support",
      "1 GB storage",
    ],
    isCurrentPlan: true,
  },
  {
    id: "business",
    name: "BUSINESS",
    tier: "business",
    icon: "💼",
    price: "₱9,999",
    period: "month",
    features: [
      "Unlimited projects",
      "Document review",
      "EMB submission",
      "Priority support",
      "10 GB storage",
      "API access",
      "Advanced templates",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "ENTERPRISE",
    tier: "enterprise",
    icon: "🏢",
    price: "₱29,999",
    period: "month",
    features: [
      "Everything in Business",
      "Dedicated account mgr",
      "Full service handling",
      "Custom integrations",
      "Unlimited storage",
      "White-label options",
      "Training & onboarding",
    ],
  },
]

// Payment Methods (empty for free tier)
export const paymentMethods: PaymentMethod[] = []

// Transaction History (empty for new user)
export const transactions: Transaction[] = []
