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
    <div className="space-y-8">
      <div className="space-y-6">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-gray-700">
                Company Name <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Acme Environmental Solutions Inc."
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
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
              <FormLabel className="text-base font-medium text-gray-700">
                Company Address <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., 123 Main Street, Barangay San Roque, Quezon City, Metro Manila"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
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
