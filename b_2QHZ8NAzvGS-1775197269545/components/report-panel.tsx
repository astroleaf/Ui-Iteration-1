'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Loader2, Download } from 'lucide-react'

interface HealthReport {
  timestamp: string
  patientId: string
  vitals: {
    heartRate: number
    spO2: number
    temperature: number
  }
  xrayFindings: string
  riskAssessment: string
  recommendations: string[]
}

export function ReportPanel({ patientId }: { patientId: string }) {
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState<HealthReport | null>(null)

  const handleGenerateReport = async () => {
    setLoading(true)
    try {
      setTimeout(() => {
        const mockReport: HealthReport = {
          timestamp: new Date().toISOString(),
          patientId,
          vitals: {
            heartRate: 72,
            spO2: 98,
            temperature: 36.8,
          },
          xrayFindings: 'Chest X-ray shows infiltrates consistent with pneumonia in right lower lobe',
          riskAssessment: 'MODERATE RISK - Patient requires clinical intervention',
          recommendations: [
            'Initiate antibiotic therapy',
            'Monitor oxygen saturation every 2 hours',
            'Chest CT scan recommended for confirmation',
            'Follow-up X-ray in 48 hours',
          ],
        }
        setReport(mockReport)
        setLoading(false)
      }, 2000)
    } catch (error) {
      console.error('[v0] Report generation failed:', error)
      setLoading(false)
    }
  }

  const handleDownloadPDF = () => {
    if (!report) return
    console.log('[v0] Downloading PDF for report:', report)
  }

  return (
    <div className="px-4 py-3 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Health Report Generator</h2>
        {!report && (
          <Button
            onClick={handleGenerateReport}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin mr-2" />
                Generating...
              </>
            ) : (
              'Generate Report'
            )}
          </Button>
        )}
      </div>

      {report ? (
        <Card className="bg-slate-900 border-slate-700 p-4">
          <div className="space-y-4">
            <div className="flex justify-between items-start pb-4 border-b border-slate-700">
              <div>
                <div className="text-xs text-slate-500">Patient ID</div>
                <div className="font-mono text-sm">{report.patientId}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Generated</div>
                <div className="text-xs">{new Date(report.timestamp).toLocaleString()}</div>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold mb-2">Current Vitals</div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-800 p-2 rounded">
                  <div className="text-slate-400">Heart Rate</div>
                  <div className="font-mono">{report.vitals.heartRate} bpm</div>
                </div>
                <div className="bg-slate-800 p-2 rounded">
                  <div className="text-slate-400">SpO₂</div>
                  <div className="font-mono">{report.vitals.spO2}%</div>
                </div>
                <div className="bg-slate-800 p-2 rounded">
                  <div className="text-slate-400">Temperature</div>
                  <div className="font-mono">{report.vitals.temperature}°C</div>
                </div>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold mb-2">X-Ray Findings</div>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800 p-2 rounded">
                {report.xrayFindings}
              </p>
            </div>

            <div>
              <div className="text-sm font-semibold mb-2 text-yellow-400">Risk Assessment</div>
              <p className="text-xs text-slate-300 bg-slate-800 p-2 rounded">
                {report.riskAssessment}
              </p>
            </div>

            <div>
              <div className="text-sm font-semibold mb-2">Clinical Recommendations</div>
              <ul className="text-xs space-y-1">
                {report.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex gap-2 text-slate-300">
                    <span className="text-blue-400">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              onClick={handleDownloadPDF}
              className="w-full bg-blue-600 hover:bg-blue-700 mt-4"
            >
              <Download size={14} className="mr-2" />
              Download PDF
            </Button>
          </div>
        </Card>
      ) : (
        <div className="text-sm text-slate-400 text-center py-4">
          Click "Generate Report" to merge vital signs and X-ray analysis
        </div>
      )}
    </div>
  )
}
