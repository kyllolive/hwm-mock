"use client"

import { Button } from "@/components/ui/button"
import { Zap, Shield, Rocket, CheckCircle2, ArrowRight, Sparkles } from "lucide-react"

export function UpgradeCard() {
  const features = [
    {
      icon: Shield,
      title: "Expert Review",
      description: "Professional document verification"
    },
    {
      icon: Rocket,
      title: "Direct Submission",
      description: "Straight to EMB processing"
    },
    {
      icon: Zap,
      title: "Priority Support",
      description: "24-hour response time"
    }
  ]

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(120,100,255,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(50,150,255,0.3),transparent_50%)]" />
      </div>

      {/* Content */}
      <div className="relative p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur opacity-75 animate-pulse" />
              <div className="relative w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>
            <h2 className="text-lg font-medium text-white">Upgrade to Business</h2>
          </div>
          <p className="text-sm text-slate-300">Let our experts handle your compliance</p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                      <h3 className="text-sm font-medium text-white">{feature.title}</h3>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{feature.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Pricing */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs text-slate-400">Starting from</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-semibold text-white">₱4,999</span>
                <span className="text-sm text-slate-400">/month</span>
              </div>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-full">
                Save 20%
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg shadow-blue-500/20 group">
            <span>Upgrade Now</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Bottom text */}
        <p className="text-center text-xs text-slate-500">
          Cancel anytime · No hidden fees
        </p>
      </div>
    </div>
  )
}