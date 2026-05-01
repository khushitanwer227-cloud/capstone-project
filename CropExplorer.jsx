import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setSearch, setSeason, setSoil, setSortBy, selectFilteredCrops } from '../store/slices/cropSlice'
import { useDebounce } from '../hooks/useDebounce'
import styles from './CropExplorer.module.css'

export default function CropExplorer() {
  const dispatch  = useDispatch()
  const { season, soil, sortBy } = useSelector(s => s.crops)
  const [inputVal, setInputVal] = useState('')

  // Debounced search — dispatches to Redux after 400ms
  const debounced = useDebounce(inputVal, 400)
  React.useEffect(() => { dispatch(setSearch(debounced)) }, [debounced])

  const crops = useSelector(selectFilteredCrops)

  const waterClass = (w) => w === 'High' ? styles.blue : w === 'Low' ? styles.amber : styles.green

  return (
    <div>
      <div className={styles.searchBar}>
        <input
          className={styles.input}
          placeholder="🔍 Search crops... (debounced 400ms)"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
        />
        <select className={styles.select} value={season} onChange={e => dispatch(setSeason(e.target.value))}>
          {['All','Kharif','Rabi'].map(s => <option key={s} value={s}>Season: {s}</option>)}
        </select>
        <select className={styles.select} value={soil} onChange={e => dispatch(setSoil(e.target.value))}>
          {['All','Loamy','Clay','Sandy Loam','Black'].map(s => <option key={s} value={s}>Soil: {s}</option>)}
        </select>
        <select className={styles.select} value={sortBy} onChange={e => dispatch(setSortBy(e.target.value))}>
          <option value="name">Sort: Name A–Z</option>
          <option value="fertilizer">Sort: Fertilizer ↓</option>
          <option value="rate">Sort: Yield Rate ↓</option>
        </select>
      </div>

      <p className={styles.count}>{crops.length} crop{crops.length !== 1 ? 's' : ''} found</p>

      {crops.length === 0 ? (
        <div className={styles.empty}>No crops match your filters. Try adjusting search or filters.</div>
      ) : (
        <div className={styles.grid}>
          {crops.map(c => (
            <div key={c.id} className={styles.card}>
              <div className={styles.icon}>{c.emoji}</div>
              <div className={styles.name}>{c.name}</div>
              <div className={styles.sub}>{c.season} · {c.soil} soil</div>
              <div className={styles.tags}>
                <span className={`${styles.tag} ${waterClass(c.water)}`}>💧 {c.water}</span>
                <span className={`${styles.tag} ${styles.amber}`}>🌿 {c.fertilizer} kg/acre</span>
              </div>
              <div className={styles.rate}>₹{c.rate}k/acre avg yield</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
