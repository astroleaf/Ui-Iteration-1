'use client'

import { useEffect, useState } from 'react'
import { ClientOnly } from '@/components/client-only'
import { RealtimeVitalPanel } from '@/components/realtime-vital-panel'
import { XRayPanel } from '@/components/xray-panel'
import { ReportPanel } from '@/components/report-panel'
import { Spinner } from '@/components/ui/spinner'

// Force reload
const CACHE_BUST = Date.now()

export default function DashboardPage() {
  const [isConnected, setIsConnected] = useState(false)
  const [patientId, setPatientId] = useState('P-00123')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate connection check
    const timer = setTimeout(() => {
      setIsConnected(true)
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <ClientOnly>
      <div className="h-screen bg-[#0B0F19] text-white overflow-hidden">
        {/* Top Navbar */}
        <div className="h-16 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-8">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold">MedAI Monitor</h1>
            <div className="text-sm text-slate-400">
              Patient ID: <span className="text-white font-mono">{patientId}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm">{isConnected ? 'LIVE' : 'DISCONNECTED'}</span>
          </div>
        </div>

        {/* Main Layout */}
        {loading ? (
          <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
            <Spinner />
          </div>
        ) : (
          <div className="h-[calc(100vh-4rem)] grid grid-cols-[60%_40%] gap-4 p-4 overflow-hidden">
            {/* Left: Real-Time Vital Monitor */}
            <div className="overflow-y-auto">
              <RealtimeVitalPanel patientId={patientId} />
            </div>

            {/* Right: X-Ray AI Panel */}
            <div className="overflow-y-auto">
              <XRayPanel patientId={patientId} />
            </div>
          </div>
        )}

        {/* Bottom: Report Panel */}
        {!loading && (
          <div className="h-48 border-t border-slate-700 bg-slate-900 overflow-y-auto">
            <ReportPanel patientId={patientId} />
          </div>
        )}
      </div>
    </ClientOnly>
  )
}
