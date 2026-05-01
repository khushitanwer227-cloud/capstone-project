import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { toggleDarkMode } from '../store/slices/uiSlice'
import styles from './Topbar.module.css'

export default function Topbar({ title }) {
  const darkMode = useSelector(s => s.ui.darkMode)
  const weather  = useSelector(s => s.weather.data)
  const dispatch = useDispatch()

  return (
    <header className={styles.topbar}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.right}>
        <div className={styles.weatherBadge}>
          🌡 {weather.temp}°C · {weather.forecast}
        </div>
        <button
          className={styles.toggle}
          onClick={() => dispatch(toggleDarkMode())}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  )
}
