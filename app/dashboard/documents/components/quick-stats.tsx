"use client"

export function QuickStats() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h3>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="text-2xl">📁</div>
          <div>
            <div className="text-sm font-medium text-gray-700">Total Files</div>
            <div className="text-2xl font-bold text-gray-900">47</div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="text-2xl">💾</div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-700 mb-2">Storage Used</div>
            <div className="text-sm font-semibold text-gray-900 mb-2">285 MB / 1 GB</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: "28.5%" }}></div>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="text-2xl">📤</div>
          <div>
            <div className="text-sm font-medium text-gray-700">Last Upload</div>
            <div className="text-sm text-gray-600">2 hours ago</div>
          </div>
        </div>
      </div>
    </div>
  )
}
