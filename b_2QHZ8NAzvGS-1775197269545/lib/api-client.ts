// API Client for backend communication

export async function fetchVitals(patientId: string) {
  const response = await fetch(`/api/vitals/${patientId}`)
  if (!response.ok) throw new Error('Failed to fetch vitals')
  return response.json()
}

export async function uploadXRay(patientId: string, file: File) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('patient_id', patientId)
  
  const response = await fetch('/api/xray/upload', {
    method: 'POST',
    body: formData,
  })
  if (!response.ok) throw new Error('Failed to upload X-ray')
  return response.json()
}

export async function generateReport(patientId: string) {
  const response = await fetch('/api/report/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ patient_id: patientId }),
  })
  if (!response.ok) throw new Error('Failed to generate report')
  return response.json()
}
