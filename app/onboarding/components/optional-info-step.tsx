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

interface OptionalInfoStepProps {
  form: UseFormReturn<OnboardingFormData>
}

export function OptionalInfoStep({ form }: OptionalInfoStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Additional Contacts</h2>
        <p className="text-sm text-gray-600">
          Optional: Provide additional contacts for better coordination and communication.
        </p>
      </div>

      <div className="space-y-6">
        {/* Managing Head Section */}
        <div className="border-b border-gray-200 pb-6">
          <h3 className="text-base font-medium text-gray-800 mb-4">Managing Head</h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="managingHeadEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="e.g., director@company.com"
                      {...field}
                      className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    Email of the department head or managing director
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="managingHeadContact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">Contact Number</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., +63 917 987 6543"
                      {...field}
                      className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    Phone number of the managing head
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* PCO Section */}
        <div>
          <h3 className="text-base font-medium text-gray-800 mb-4">
            Pollution Control Officer (PCO)
          </h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="pcoEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="e.g., pco@company.com"
                      {...field}
                      className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    Email of the designated Pollution Control Officer
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="pcoContact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">Contact Number</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., +63 917 555 1234"
                      {...field}
                      className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </FormControl>
                  <FormDescription className="text-xs text-gray-500">
                    Phone number of the PCO
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
