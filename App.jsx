import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar  from './components/Topbar'
import styles  from './App.module.css'

// Lazy loading for performance optimization
const Dashboard      = lazy(() => import('./pages/Dashboard'))
const CropExplorer   = lazy(() => import('./pages/CropExplorer'))
const FertilizerCalc = lazy(() => import('./pages/FertilizerCalc'))
const PlantDatabase  = lazy(() => import('./pages/PlantDatabase'))
const WeatherPage    = lazy(() => import('./pages/WeatherPage'))

const PAGE_TITLES = {
  '/':           'Dashboard',
  '/crops':      'Crop Explorer',
  '/calculator': 'Fertilizer Calculator',
  '/plants':     'Plant Database',
  '/weather':    'Weather',
}

function Layout({ title, children }) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <Topbar title={title} />
        <div className={styles.content}>
          <Suspense fallback={<div className={styles.loader}>Loading...</div>}>
            {children}
          </Suspense>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout title="Dashboard"><Dashboard /></Layout>} />
        <Route path="/crops" element={<Layout title="Crop Explorer"><CropExplorer /></Layout>} />
        <Route path="/calculator" element={<Layout title="Fertilizer Calculator"><FertilizerCalc /></Layout>} />
        <Route path="/plants" element={<Layout title="Plant Database"><PlantDatabase /></Layout>} />
        <Route path="/weather" element={<Layout title="Weather"><WeatherPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
