import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { calculateFertilizer } from '../utils/fertilizerCalc'
import styles from './FertilizerCalc.module.css'

const CROPS = ['Wheat','Rice','Tomato','Sugarcane','Cotton','Potato','Maize','Mustard','Onion']
const STATES = ['Punjab','Haryana','UP','Maharashtra','Karnataka','Bihar','MP','Rajasthan']
const SOILS  = ['Loamy','Clay','Sandy Loam','Black Cotton','Red Laterite']

export default function FertilizerCalc() {
  const [step, setStep]   = useState(0)
  const [form, setForm]   = useState({ name:'', state:'', crop:'', area:'', soilType:'', irrigated:'' })
  const [result, setResult] = useState(null)
  const [errors, setErrors] = useState({})

  const update = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validateStep0 = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.state)       e.state = 'Select a state'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.crop)            e.crop = 'Select a crop'
    if (!form.area || form.area <= 0) e.area = 'Enter valid area'
    if (!form.soilType)        e.soilType = 'Select soil type'
    if (!form.irrigated)       e.irrigated = 'Select irrigation type'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return
    if (step === 1) {
      if (!validateStep1()) return
      setResult(calculateFertilizer(form))
    }
    setStep(s => s + 1)
  }

  const reset = () => {
    setStep(0); setResult(null)
    setForm({ name:'', state:'', crop:'', area:'', soilType:'', irrigated:'' })
    setErrors({})
  }

  const steps = ['Farmer Info', 'Field Details', 'Results']

  return (
    <div className={styles.page}>
      {/* Step indicators */}
      <div className={styles.steps}>
        {steps.map((s, i) => (
          <div
            key={i}
            className={`${styles.step} ${step === i ? styles.active : ''} ${step > i ? styles.done : ''}`}
            onClick={() => step > i && setStep(i)}
          >
            <span className={styles.stepNum}>{step > i ? '✓' : i + 1}</span>
            {s}
          </div>
        ))}
      </div>

      {/* Step 0: Farmer Info */}
      {step === 0 && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Farmer Information</h3>
          <div className={styles.formGroup}>
            <label className={styles.label}>Full Name *</label>
            <input className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              placeholder="Enter your name" value={form.name} onChange={e => update('name', e.target.value)} />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>State *</label>
            <select className={`${styles.input} ${errors.state ? styles.inputError : ''}`}
              value={form.state} onChange={e => update('state', e.target.value)}>
              <option value="">Select state</option>
              {STATES.map(s => <option key={s}>{s}</option>)}
            </select>
            {errors.state && <span className={styles.error}>{errors.state}</span>}
          </div>
          <button className={styles.btnPrimary} onClick={handleNext}>Next Step →</button>
        </div>
      )}

      {/* Step 1: Field Details */}
      {step === 1 && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Field Details</h3>
          <div className={styles.formGroup}>
            <label className={styles.label}>Crop *</label>
            <select className={`${styles.input} ${errors.crop ? styles.inputError : ''}`}
              value={form.crop} onChange={e => update('crop', e.target.value)}>
              <option value="">Select crop</option>
              {CROPS.map(c => <option key={c}>{c}</option>)}
            </select>
            {errors.crop && <span className={styles.error}>{errors.crop}</span>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Land Area (acres) *</label>
            <input className={`${styles.input} ${errors.area ? styles.inputError : ''}`}
              type="number" min="0.1" step="0.5" placeholder="e.g. 2.5"
              value={form.area} onChange={e => update('area', e.target.value)} />
            {errors.area && <span className={styles.error}>{errors.area}</span>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Soil Type *</label>
            <select className={`${styles.input} ${errors.soilType ? styles.inputError : ''}`}
              value={form.soilType} onChange={e => update('soilType', e.target.value)}>
              <option value="">Select soil type</option>
              {SOILS.map(s => <option key={s}>{s}</option>)}
            </select>
            {errors.soilType && <span className={styles.error}>{errors.soilType}</span>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Irrigation *</label>
            <select className={`${styles.input} ${errors.irrigated ? styles.inputError : ''}`}
              value={form.irrigated} onChange={e => update('irrigated', e.target.value)}>
              <option value="">Select</option>
              <option value="yes">Yes — Irrigated (+15% yield)</option>
              <option value="no">No — Rainfed (–10% yield)</option>
            </select>
            {errors.irrigated && <span className={styles.error}>{errors.irrigated}</span>}
          </div>
          <div className={styles.btnRow}>
            <button className={styles.btnSecondary} onClick={() => setStep(0)}>← Back</button>
            <button className={styles.btnPrimary} onClick={handleNext}>Calculate 🌿</button>
          </div>
        </div>
      )}

      {/* Step 2: Results */}
      {step === 2 && result && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Fertilizer Recommendation ✅</h3>
          <p className={styles.subtitle}>For: <strong>{form.name}</strong> · {form.crop} · {form.area} acres · {form.state}</p>

          <div className={styles.resultBox}>
            <div className={styles.resultGrid}>
              <div className={styles.resultItem}>
                <span className={styles.rLabel}>Total Fertilizer</span>
                <span className={styles.rValue}>{result.total} kg</span>
              </div>
              <div className={styles.resultItem}>
                <span className={styles.rLabel}>Estimated Cost</span>
                <span className={`${styles.rValue} ${styles.highlight}`}>₹{result.cost.toLocaleString()}</span>
              </div>
            </div>
            <div className={styles.breakdown}>
              <h4 className={styles.breakdownTitle}>Breakdown</h4>
              {[['Urea (45%)', result.urea], ['DAP (30%)', result.dap], ['MOP (25%)', result.mop]].map(([k, v]) => (
                <div key={k} className={styles.breakRow}>
                  <span>{k}</span><span>{v} kg</span>
                </div>
              ))}
            </div>
          </div>

          <button className={styles.btnSecondary} onClick={reset} style={{ marginTop: 16 }}>
            New Calculation ↺
          </button>
        </div>
      )}
    </div>
  )
}
