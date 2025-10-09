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
  activeSince: "January 5, 2025",
  projectsLimit: 3,
  projectsUsed: 2,
  features: [
    "Up to 3 projects",
    "Basic permit templates",
    "Email support (24-48h response)",
    "1 GB document storage",
    "Community resources access",
  ],
}

// Pricing Plans
export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    tier: "free",
    icon: "",
    price: "₱0",
    period: "month",
    features: [
      "Up to 3 projects",
      "Basic permit templates",
      "Email support (24-48h)",
      "1 GB document storage",
      "Community resources",
    ],
    isCurrentPlan: true,
  },
  {
    id: "business",
    name: "Business",
    tier: "business",
    icon: "",
    price: "₱9,999",
    period: "month",
    features: [
      "Unlimited projects",
      "Advanced templates & automation",
      "Expert document review",
      "Direct EMB submission",
      "Priority support (4-8h)",
      "10 GB storage",
      "API access",
      "Compliance alerts",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tier: "enterprise",
    icon: "",
    price: "₱29,999",
    period: "month",
    features: [
      "Everything in Business",
      "Dedicated account manager",
      "Full-service permit handling",
      "Custom integrations & workflows",
      "Unlimited storage",
      "White-label options",
      "On-site training",
      "SLA guarantees",
    ],
  },
]

// Payment Methods (empty for free tier)
export const paymentMethods: PaymentMethod[] = []

// Transaction History (empty for new user)
export const transactions: Transaction[] = []
