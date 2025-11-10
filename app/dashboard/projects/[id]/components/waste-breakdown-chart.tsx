"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import type { WasteChartDataPoint } from "../mock-data"

interface WasteBreakdownChartProps {
  data: WasteChartDataPoint[]
}

const chartConfig = {
  antibiotics: {
    label: "Antibiotics",
    color: "hsl(243 75% 59%)", // indigo-500
  },
  veterinaryPhyto: {
    label: "Veterinary & Phytopharmaceuticals",
    color: "hsl(142 71% 45%)", // emerald-600
  },
  others: {
    label: "Others",
    color: "hsl(38 92% 50%)", // amber-500
  },
} satisfies ChartConfig

export function WasteBreakdownChart({ data }: WasteBreakdownChartProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">
          Hazardous Waste Breakdown
        </h2>
        <p className="text-sm text-slate-500">Monthly distribution by waste category</p>
      </div>

      {/* Chart */}
      <ChartContainer config={chartConfig} className="min-h-[400px] w-full">
        <BarChart data={data} accessibilityLayer>
          <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-slate-200" />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            className="text-xs"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => `${value}%`}
            domain={[0, 100]}
            className="text-xs"
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(value) => value}
                formatter={(value, name) => (
                  <div className="flex items-center justify-between gap-4 w-full">
                    <span className="text-xs text-slate-600 font-medium">
                      {chartConfig[name as keyof typeof chartConfig]?.label}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">{value}%</span>
                  </div>
                )}
              />
            }
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="antibiotics"
            stackId="a"
            fill="var(--color-antibiotics)"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="veterinaryPhyto"
            stackId="a"
            fill="var(--color-veterinaryPhyto)"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="others"
            stackId="a"
            fill="var(--color-others)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
