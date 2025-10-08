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

interface ContactInfoStepProps {
  form: UseFormReturn<OnboardingFormData>
}

export function ContactInfoStep({ form }: ContactInfoStepProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <FormField
          control={form.control}
          name="contactName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-gray-700">
                Full Name <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., Maria Santos"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
                Name of the person who will be the primary point of contact
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contactPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-gray-700">
                Phone Number <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., +63 917 123 4567"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
                Mobile or landline number where the contact person can be reached
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="contactEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-gray-700">
                Email Address <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="e.g., maria.santos@company.com"
                  {...field}
                  className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-2">
                Email address for receiving updates and official communications from DENR
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
