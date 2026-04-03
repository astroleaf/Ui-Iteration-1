'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Activity, Heart, Droplets, Thermometer, AlertCircle } from 'lucide-react'

interface VitalData {
  ecgData: Array<{ time: number; value: number }>
  heartRate: number
  spO2: number
  temperature: number
  riskLevel: 'NORMAL' | 'RISK' | 'CRITICAL'
  deviceConnected: boolean
  mqttActive: boolean
}

export function RealtimeVitalPanel({ patientId }: { patientId: string }) {
  const [vitals, setVitals] = useState<VitalData>({
    ecgData: [],
    heartRate: 0,
    spO2: 0,
    temperature: 0,
    riskLevel: 'NORMAL',
    deviceConnected: false,
    mqttActive: false,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    // Fetch vitals from API: GET /api/vitals/{patientId}
    const fetchVitals = async () => {
      try {
        // Mock data - replace with actual API call
        const mockData: VitalData = {
          ecgData: Array.from({ length: 60 }, (_, i) => ({
            time: i,
            value: 75 + Math.sin(i / 10) * 10 + Math.random() * 5,
          })),
          heartRate: 72,
          spO2: 98,
          temperature: 36.8,
          riskLevel: 'NORMAL',
          deviceConnected: true,
          mqttActive: true,
        }
        setVitals(mockData)
        setLoading(false)
      } catch (error) {
        console.error('[v0] Failed to fetch vitals:', error)
        setLoading(false)
      }
    }

    fetchVitals()

    // Poll every 5 seconds
    const interval = setInterval(fetchVitals, 5000)
    return () => clearInterval(interval)
  }, [patientId])

  const getRiskColor = () => {
    switch (vitals.riskLevel) {
      case 'NORMAL':
        return 'bg-green-600'
      case 'RISK':
        return 'bg-yellow-600'
      case 'CRITICAL':
        return 'bg-red-600 animate-pulse'
      default:
        return 'bg-slate-600'
    }
  }

  if (loading) {
    return <div className="text-center py-4">Loading vitals...</div>
  }

  return (
    <div className="space-y-4">
      {/* ECG Graph */}
      <Card className="bg-slate-900 border-slate-700 p-4">
        <h2 className="text-lg font-semibold mb-4">ECG Waveform</h2>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={vitals.ecgData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[50, 100]} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3b82f6"
              dot={false}
              strokeWidth={2}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Vital Cards */}
      <div className="grid grid-cols-3 gap-3">
        {/* Heart Rate */}
        <Card className="bg-slate-900 border-slate-700 p-3">
          <div className="flex items-center gap-2 mb-2">
            <Heart size={16} className="text-red-500" />
            <span className="text-xs text-slate-400">HR</span>
          </div>
          <div className="text-2xl font-bold">{vitals.heartRate}</div>
          <div className="text-xs text-slate-500">bpm</div>
        </Card>

        {/* SpO2 */}
        <Card className="bg-slate-900 border-slate-700 p-3">
          <div className="flex items-center gap-2 mb-2">
            <Droplets size={16} className="text-blue-500" />
            <span className="text-xs text-slate-400">SpO₂</span>
          </div>
          <div className="text-2xl font-bold">{vitals.spO2}</div>
          <div className="text-xs text-slate-500">%</div>
        </Card>

        {/* Temperature */}
        <Card className="bg-slate-900 border-slate-700 p-3">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer size={16} className="text-orange-500" />
            <span className="text-xs text-slate-400">Temp</span>
          </div>
          <div className="text-2xl font-bold">{vitals.temperature}</div>
          <div className="text-xs text-slate-500">°C</div>
        </Card>
      </div>

      {/* Risk Indicator */}
      <Card className={`${getRiskColor()} border-0 p-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle size={20} />
            <div>
              <div className="font-semibold">Risk Classification (AI Model Output)</div>
              <div className="text-sm opacity-90">{vitals.riskLevel}</div>
            </div>
          </div>
          <div className="text-sm font-mono">Confidence: 94%</div>
        </div>
      </Card>

      {/* Device Status */}
      <Card className="bg-slate-900 border-slate-700 p-4">
        <h3 className="font-semibold mb-3">Edge Device Status</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Pico W Connected</span>
            <div className={`w-2 h-2 rounded-full ${vitals.deviceConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">MQTT Active</span>
            <div className={`w-2 h-2 rounded-full ${vitals.mqttActive ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">TinyML Model</span>
            <span className="font-mono text-xs">v2.1.0</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Inference Latency</span>
            <span className="font-mono text-xs">42ms</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
