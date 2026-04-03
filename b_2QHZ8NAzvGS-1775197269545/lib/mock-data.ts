/**
 * Mock Data Generation Utilities
 * For thesis demonstration and testing purposes
 */

export interface VitalSigns {
  timestamp: number
  hr: number // Heart Rate (bpm)
  spo2: number // Blood Oxygen (%)
  temp: number // Temperature (°C)
  ecg: number // ECG value (mV)
}

export interface RiskPrediction {
  timestamp: number
  normal: number
  atRisk: number
  critical: number
  emergency: number
  riskLevel: 'normal' | 'warning' | 'critical'
}

/**
 * Generate realistic vital signs data with physiological patterns
 */
export function generateVitalSigns(baseTime: number = Date.now()): VitalSigns {
  const now = new Date(baseTime)
  const hour = now.getHours()
  const minute = now.getMinutes()
  const second = now.getSeconds()

  // Circadian rhythm patterns
  const timeOfDay = hour + minute / 60
  const circadianFactor = Math.sin((timeOfDay - 6) * (Math.PI / 12)) // Peak at 12:00

  // Heart Rate (affected by time of day, with small random variations)
  const baseHR = 70 + circadianFactor * 5
  const hr = Math.round(baseHR + (Math.random() - 0.5) * 10)

  // Blood Oxygen (relatively stable, slight variations)
  const spo2 = Math.round(97 + (Math.random() - 0.5) * 4)

  // Body Temperature (circadian variation, stable overall)
  const baseTemp = 36.8 + circadianFactor * 0.3
  const temp = parseFloat((baseTemp + (Math.random() - 0.5) * 0.5).toFixed(1))

  // ECG value (simulated as mV)
  const ecg = Math.round(70 + (Math.random() - 0.5) * 10)

  return {
    timestamp: baseTime,
    hr: Math.max(50, Math.min(120, hr)),
    spo2: Math.max(90, Math.min(100, spo2)),
    temp: Math.max(35.0, Math.min(39.0, temp)),
    ecg: Math.max(50, Math.min(90, ecg)),
  }
}

/**
 * Generate risk predictions based on vital signs
 */
export function generateRiskPrediction(vitals: VitalSigns): RiskPrediction {
  // Risk assessment based on vital signs
  let riskScore = 0

  // Heart rate risk
  if (vitals.hr < 50 || vitals.hr > 100) riskScore += 0.2
  if (vitals.hr < 40 || vitals.hr > 120) riskScore += 0.2

  // SpO2 risk
  if (vitals.spo2 < 94) riskScore += 0.3
  if (vitals.spo2 < 90) riskScore += 0.3

  // Temperature risk
  if (vitals.temp > 38.0 || vitals.temp < 35.5) riskScore += 0.1
  if (vitals.temp > 38.5 || vitals.temp < 35.0) riskScore += 0.2

  // Add small random variations
  riskScore += (Math.random() - 0.5) * 0.1

  // Clamp risk score
  riskScore = Math.max(0, Math.min(1, riskScore))

  // Calculate probabilities for 4-class classification
  const normal = Math.max(0, 0.8 - riskScore + (Math.random() - 0.5) * 0.2)
  const atRisk = Math.max(0, 0.15 + riskScore * 0.5 + (Math.random() - 0.5) * 0.1)
  const critical = Math.max(0, riskScore * 0.3 + (Math.random() - 0.5) * 0.05)
  const emergency = Math.max(0, riskScore * 0.05 + (Math.random() - 0.5) * 0.02)

  // Normalize to sum to 1
  const total = normal + atRisk + critical + emergency
  const normalized = {
    normal: normal / total,
    atRisk: atRisk / total,
    critical: critical / total,
    emergency: emergency / total,
  }

  // Determine risk level
  let riskLevel: 'normal' | 'warning' | 'critical'
  if (normalized.emergency > 0.1 || normalized.critical > 0.3) {
    riskLevel = 'critical'
  } else if (normalized.atRisk > 0.3 || normalized.critical > 0.15) {
    riskLevel = 'warning'
  } else {
    riskLevel = 'normal'
  }

  return {
    timestamp: vitals.timestamp,
    normal: Math.round(normalized.normal * 100),
    atRisk: Math.round(normalized.atRisk * 100),
    critical: Math.round(normalized.critical * 100),
    emergency: Math.round(normalized.emergency * 100),
    riskLevel,
  }
}

/**
 * Generate a series of vital signs data for charting
 */
export function generateVitalSignsTimeSeries(
  points: number = 24,
  intervalMinutes: number = 60
): VitalSigns[] {
  const series: VitalSigns[] = []
  const now = Date.now()

  for (let i = 0; i < points; i++) {
    const timestamp = now - (points - i - 1) * intervalMinutes * 60 * 1000
    series.push(generateVitalSigns(timestamp))
  }

  return series
}

/**
 * Generate historical patient data for demonstration
 */
export function generatePatientHistory() {
  const vitalsHistory = generateVitalSignsTimeSeries(48, 30) // 48 points, 30-minute intervals (24 hours)

  return {
    vitals: vitalsHistory,
    predictions: vitalsHistory.map(generateRiskPrediction),
    averages: {
      hr: Math.round(vitalsHistory.reduce((sum, v) => sum + v.hr, 0) / vitalsHistory.length),
      spo2: Math.round(vitalsHistory.reduce((sum, v) => sum + v.spo2, 0) / vitalsHistory.length),
      temp: parseFloat(
        (vitalsHistory.reduce((sum, v) => sum + v.temp, 0) / vitalsHistory.length).toFixed(1)
      ),
    },
  }
}

/**
 * Format timestamp for display
 */
export function formatTime(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
}

/**
 * Format date for display
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/**
 * Determine status color based on vital sign
 */
export function getVitalStatus(
  type: 'hr' | 'spo2' | 'temp',
  value: number
): 'normal' | 'warning' | 'critical' {
  switch (type) {
    case 'hr':
      if (value < 50 || value > 100) return 'warning'
      if (value < 40 || value > 120) return 'critical'
      return 'normal'
    case 'spo2':
      if (value < 94) return 'critical'
      if (value < 95) return 'warning'
      return 'normal'
    case 'temp':
      if (value > 38.0 || value < 35.5) return 'warning'
      if (value > 38.5 || value < 35.0) return 'critical'
      return 'normal'
    default:
      return 'normal'
  }
}
