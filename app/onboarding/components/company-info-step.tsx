"use client"

import { UseFormReturn } from "react-hook-form"
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import type { OnboardingFormData } from "../page"

interface CompanyInfoStepProps {
  form: UseFormReturn<OnboardingFormData>
}

export function CompanyInfoStep({ form }: CompanyInfoStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-6">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-slate-700">
                Company Name <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Acme Environmental Solutions Inc."
                  {...field}
                  className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </FormControl>
              <FormDescription className="text-xs text-slate-600 mt-1">
                Enter the full legal name of your company as registered with DTI or SEC
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="companyAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-slate-700">
                Company Address <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., 123 Main Street, Barangay San Roque, Quezon City, Metro Manila"
                  {...field}
                  className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </FormControl>
              <FormDescription className="text-xs text-slate-600 mt-1">
                Complete business address including barangay, city, and region
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
