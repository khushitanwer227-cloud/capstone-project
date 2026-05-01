import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { Bar, Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, Title, Tooltip, Legend, Filler,
} from 'chart.js'
import styles from './Dashboard.module.css'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, Filler)

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const FERTILIZER = [45,50,80,110,120,100,90,140,160,130,80,60]
const RAINFALL    = [10,15,8,5,2,35,90,120,80,40,15,8]

const CROPS_PREVIEW = [
  { name:'Wheat',emoji:'🌾',season:'Rabi',water:'Medium' },
  { name:'Rice', emoji:'🍚',season:'Kharif',water:'High' },
  { name:'Tomato',emoji:'🍅',season:'All',water:'Medium' },
  { name:'Maize',emoji:'🌽',season:'Kharif',water:'Medium' },
  { name:'Potato',emoji:'🥔',season:'Rabi',water:'Medium' },
  { name:'Mustard',emoji:'🌻',season:'Rabi',water:'Low' },
]

const chartOpts = (label) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { mode: 'index' } },
  scales: {
    x: { ticks: { color: '#8aaa8c' }, grid: { color: 'rgba(255,255,255,0.04)' } },
    y: { ticks: { color: '#8aaa8c' }, grid: { color: 'rgba(255,255,255,0.04)' } },
  },
})

export default function Dashboard() {
  const crops = useSelector(s => s.crops.list)

  const fertData = {
    labels: MONTHS,
    datasets: [{ label: 'Fertilizer (kg)', data: FERTILIZER, backgroundColor: 'rgba(74,181,80,0.75)', borderRadius: 4 }],
  }

  const rainData = {
    labels: MONTHS,
    datasets: [{
      label: 'Rainfall (mm)', data: RAINFALL,
      borderColor: '#4a9fd4', backgroundColor: 'rgba(74,159,212,0.12)',
      fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#4a9fd4',
    }],
  }

  return (
    <div className={styles.page}>
      <div className={styles.statsGrid}>
        {[
          { label: 'Total Crops Tracked', value: '9',      change: '+2 this season', up: true  },
          { label: 'Avg Fertilizer Use',  value: '110 kg', change: '+8% vs last yr',  up: false },
          { label: 'Rainfall (Jun–Sep)',  value: '325 mm', change: '+12% normal',      up: true  },
          { label: 'Active Fields',       value: '4',      change: '2 harvested',      up: true  },
        ].map((s, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={`${styles.statChange} ${s.up ? styles.up : styles.down}`}>
              {s.up ? '▲' : '▼'} {s.change}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.chartGrid}>
        <div className={styles.card}>
          <div className={styles.cardTitle}>
            Monthly Fertilizer Usage
            <span className={styles.badge}>2024–25</span>
          </div>
          <div className={styles.chartWrap}>
            <Bar data={fertData} options={chartOpts('Fertilizer')} aria-label="Monthly fertilizer usage bar chart" />
          </div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardTitle}>
            Rainfall Trend
            <span className={styles.badge}>Annual</span>
          </div>
          <div className={styles.chartWrap}>
            <Line data={rainData} options={chartOpts('Rainfall')} aria-label="Monthly rainfall line chart" />
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTitle}>Quick Crop Overview</div>
        <div className={styles.cropsGrid}>
          {CROPS_PREVIEW.map((c, i) => (
            <div key={i} className={styles.cropCard}>
              <div className={styles.cropIcon}>{c.emoji}</div>
              <div className={styles.cropName}>{c.name}</div>
              <div className={styles.cropSub}>{c.season}</div>
              <span className={`${styles.tag} ${c.water === 'High' ? styles.blue : c.water === 'Low' ? styles.amber : styles.green}`}>
                💧 {c.water} Water
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
