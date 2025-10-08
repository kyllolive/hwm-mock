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
    <div className="space-y-8">
      <div className="bg-blue-50 border border-blue-200 rounded-sm p-5">
        <p className="text-sm text-blue-800">
          <strong>Optional:</strong> These contacts are not required but can help with better coordination and communication throughout the permit process.
        </p>
      </div>

      <div className="space-y-8">
        {/* Managing Head Section */}
        <div className="border-b border-gray-200 pb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-5">Managing Head</h3>
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="managingHeadEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium text-gray-700">Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="e.g., director@company.com"
                      {...field}
                      className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                    />
                  </FormControl>
                  <FormDescription className="text-sm text-gray-500 mt-2">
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
                  <FormLabel className="text-base font-medium text-gray-700">Contact Number</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., +63 917 987 6543"
                      {...field}
                      className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                    />
                  </FormControl>
                  <FormDescription className="text-sm text-gray-500 mt-2">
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
          <h3 className="text-lg font-semibold text-gray-900 mb-5">
            Pollution Control Officer (PCO)
          </h3>
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="pcoEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium text-gray-700">Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="e.g., pco@company.com"
                      {...field}
                      className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                    />
                  </FormControl>
                  <FormDescription className="text-sm text-gray-500 mt-2">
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
                  <FormLabel className="text-base font-medium text-gray-700">Contact Number</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., +63 917 555 1234"
                      {...field}
                      className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
                    />
                  </FormControl>
                  <FormDescription className="text-sm text-gray-500 mt-2">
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
