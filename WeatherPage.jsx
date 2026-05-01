import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWeather } from '../store/slices/weatherSlice'
import styles from './WeatherPage.module.css'

const CITIES = [
  { name:'Gurugram',    lat:28.4595, lon:77.0266 },
  { name:'Amritsar',   lat:31.6340, lon:74.8723 },
  { name:'Lucknow',    lat:26.8467, lon:80.9462 },
  { name:'Nagpur',     lat:21.1458, lon:79.0882 },
  { name:'Mumbai',     lat:19.0760, lon:72.8777 },
  { name:'Jaipur',     lat:26.9124, lon:75.7873 },
  { name:'Patna',      lat:25.5941, lon:85.1376 },
  { name:'Bhopal',     lat:23.2599, lon:77.4126 },
]

function Advisory({ data }) {
  const tips = []
  if (data.temp > 35)      tips.push({ icon:'🔴', msg:'High temperature — consider early morning irrigation to reduce evaporation.' })
  if (data.humidity > 75)  tips.push({ icon:'🟡', msg:'High humidity — monitor crops for fungal diseases. Apply preventive fungicide.' })
  if (data.rainfall > 8)   tips.push({ icon:'🔵', msg:'Heavy rainfall expected — ensure proper drainage to prevent waterlogging.' })
  if (data.uv > 7)         tips.push({ icon:'☀️', msg:'High UV index — young seedlings may need shade nets (11am–3pm).' })
  if (data.wind > 18)      tips.push({ icon:'💨', msg:'Strong winds forecast — secure tall crops like sugarcane with stakes.' })
  if (tips.length === 0)   tips.push({ icon:'✅', msg:'Conditions are favorable. Good time for field preparation and sowing.' })

  return (
    <div className={styles.advisory}>
      <h3 className={styles.advTitle}>🌾 Farming Advisory for {data.city}</h3>
      {tips.map((t, i) => (
        <p key={i} className={styles.advTip}>{t.icon} {t.msg}</p>
      ))}
    </div>
  )
}

export default function WeatherPage() {
  const dispatch = useDispatch()
  const { data, loading, error } = useSelector(s => s.weather)
  const [cityInput, setCityInput] = useState('')

  const handleCity = (city) => {
    dispatch(fetchWeather({ lat: city.lat, lon: city.lon, city: city.name }))
    setCityInput('')
  }

  const weatherItems = [
    { label:'Temperature', value:`${data.temp}°C`,       icon:'🌡' },
    { label:'Humidity',    value:`${data.humidity}%`,    icon:'💧' },
    { label:'Wind Speed',  value:`${data.wind} km/h`,    icon:'💨' },
    { label:'Rainfall',    value:`${data.rainfall} mm`,  icon:'🌧' },
    { label:'UV Index',    value:`${data.uv}/10`,         icon:'☀️' },
    { label:'Condition',   value:data.forecast,           icon:'🌤' },
  ]

  return (
    <div>
      <div className={styles.cityRow}>
        {CITIES.map(c => (
          <button
            key={c.name}
            className={`${styles.cityBtn} ${data.city === c.name ? styles.cityActive : ''}`}
            onClick={() => handleCity(c)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner} /> Fetching live weather data...
        </div>
      ) : (
        <>
          <div className={styles.currentCity}>
            <span className={styles.cityName}>{data.city}</span>
            <span className={styles.cityNote}>Live data via Open-Meteo API (no key needed)</span>
          </div>
          <div className={styles.grid}>
            {weatherItems.map((item, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardIcon}>{item.icon}</div>
                <div className={styles.cardLabel}>{item.label}</div>
                <div className={styles.cardValue}>{item.value}</div>
              </div>
            ))}
          </div>
          <Advisory data={data} />
        </>
      )}
    </div>
  )
}
