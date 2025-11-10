"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AddLogModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddLogModal({ open, onOpenChange }: AddLogModalProps) {
  const [formData, setFormData] = useState({
    referenceNumber: "",
    volume: "",
    collectedBy: "",
    dateCollected: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Add logic to save the log entry
    console.log("New log entry:", formData)
    // Reset form and close modal
    setFormData({
      referenceNumber: "",
      volume: "",
      collectedBy: "",
      dateCollected: "",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Waste Log</DialogTitle>
          <DialogDescription>
            Enter the details for the new hazardous waste log entry.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {/* Reference Number */}
            <div className="space-y-2">
              <Label htmlFor="referenceNumber">Reference Number</Label>
              <Input
                id="referenceNumber"
                placeholder="e.g., REF004"
                value={formData.referenceNumber}
                onChange={(e) =>
                  setFormData({ ...formData, referenceNumber: e.target.value })
                }
                required
              />
            </div>

            {/* Volume */}
            <div className="space-y-2">
              <Label htmlFor="volume">Volume (m³)</Label>
              <Input
                id="volume"
                type="number"
                placeholder="e.g., 100"
                value={formData.volume}
                onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                required
              />
            </div>

            {/* Collected By */}
            <div className="space-y-2">
              <Label htmlFor="collectedBy">Collected By</Label>
              <Input
                id="collectedBy"
                placeholder="e.g., EZ Haulers Inc."
                value={formData.collectedBy}
                onChange={(e) => setFormData({ ...formData, collectedBy: e.target.value })}
                required
              />
            </div>

            {/* Date Collected */}
            <div className="space-y-2">
              <Label htmlFor="dateCollected">Date Collected (Optional)</Label>
              <Input
                id="dateCollected"
                type="date"
                value={formData.dateCollected}
                onChange={(e) =>
                  setFormData({ ...formData, dateCollected: e.target.value })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Add Log
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
