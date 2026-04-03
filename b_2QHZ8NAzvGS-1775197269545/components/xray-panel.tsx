'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, Loader2, BarChart3 } from 'lucide-react'

interface XRayResult {
  probabilities: Record<string, number>
  heatmapUrl?: string
  diagnosis: string
  confidence: number
}

export function XRayPanel({ patientId }: { patientId: string }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<XRayResult | null>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
        setStep(2)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleAnalyze = async () => {
    if (!file) return

    setLoading(true)
    try {
      // POST /api/xray/upload
      const formData = new FormData()
      formData.append('file', file)
      formData.append('patient_id', patientId)

      // Mock response - replace with actual API call
      setTimeout(() => {
        const mockResult: XRayResult = {
          probabilities: {
            'Normal': 0.12,
            'Pneumonia': 0.78,
            'Tuberculosis': 0.08,
            'COVID-19': 0.02,
          },
          diagnosis: 'Pneumonia detected with high confidence. Recommends immediate clinical evaluation.',
          confidence: 0.78,
        }
        setResult(mockResult)
        setStep(3)
        setLoading(false)
      }, 2000)
    } catch (error) {
      console.error('[v0] X-ray analysis failed:', error)
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Step 1: Upload Image */}
      {step === 1 && (
        <Card className="bg-slate-900 border-slate-700 p-6 border-2 border-dashed">
          <label className="cursor-pointer flex flex-col items-center gap-3">
            <Upload size={32} className="text-blue-400" />
            <div className="text-center">
              <div className="font-semibold">Upload X-Ray Image</div>
              <div className="text-xs text-slate-400">PNG, JPG (max 10MB)</div>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </Card>
      )}

      {/* Step 2: Show Preview */}
      {step >= 2 && preview && (
        <Card className="bg-slate-900 border-slate-700 p-4">
          <h3 className="font-semibold mb-3">Image Preview</h3>
          <img
            src={preview}
            alt="X-ray preview"
            className="w-full h-48 object-cover rounded bg-black"
          />
          {step === 2 && (
            <Button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                'Analyze with CNN'
              )}
            </Button>
          )}
        </Card>
      )}

      {/* Step 3: Prediction Bars */}
      {step >= 3 && result && (
        <Card className="bg-slate-900 border-slate-700 p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <BarChart3 size={16} />
            CNN Predictions
          </h3>
          <div className="space-y-3">
            {Object.entries(result.probabilities)
              .sort((a, b) => b[1] - a[1])
              .map(([label, value]) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300">{label}</span>
                    <span className="font-mono text-blue-400">{(value * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-700 rounded overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                      style={{ width: `${value * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </Card>
      )}

      {/* Step 5: AI Diagnosis Text */}
      {step >= 3 && result && (
        <Card className="bg-slate-900 border-slate-700 p-4 border-l-4 border-l-blue-500">
          <h3 className="font-semibold mb-3">RL Agent Diagnosis</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {result.diagnosis}
          </p>
          <div className="mt-3 text-xs text-slate-500">
            Model Confidence: <span className="text-blue-400">{(result.confidence * 100).toFixed(1)}%</span>
          </div>
        </Card>
      )}

      {/* Reset Button */}
      {step >= 2 && (
        <Button
          onClick={() => {
            setStep(1)
            setFile(null)
            setPreview('')
            setResult(null)
          }}
          variant="outline"
          className="w-full"
        >
          Analyze Another Image
        </Button>
      )}
    </div>
  )
}
