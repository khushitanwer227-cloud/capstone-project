import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useDebounce } from '../hooks/useDebounce'
import styles from './PlantDatabase.module.css'

// Mock data simulating Trefle API response
const MOCK_PLANTS = [
  { id:1, common:'Wheat',     sci:'Triticum aestivum',  family:'Poaceae',     edible:true,  tags:['Rabi','Cereal','High Yield']    },
  { id:2, common:'Rice',      sci:'Oryza sativa',        family:'Poaceae',     edible:true,  tags:['Kharif','Staple','Water-heavy'] },
  { id:3, common:'Tomato',    sci:'Solanum lycopersicum',family:'Solanaceae',  edible:true,  tags:['Vegetable','Summer','Commercial'] },
  { id:4, common:'Maize',     sci:'Zea mays',            family:'Poaceae',     edible:true,  tags:['Kharif','Cereal','Fodder']      },
  { id:5, common:'Cotton',    sci:'Gossypium hirsutum',  family:'Malvaceae',   edible:false, tags:['Cash Crop','Kharif','Fiber']    },
  { id:6, common:'Sugarcane', sci:'Saccharum officinarum',family:'Poaceae',    edible:true,  tags:['Perennial','Industrial']        },
  { id:7, common:'Potato',    sci:'Solanum tuberosum',   family:'Solanaceae',  edible:true,  tags:['Rabi','Tuber','Vegetable']      },
  { id:8, common:'Mustard',   sci:'Brassica juncea',     family:'Brassicaceae',edible:true,  tags:['Rabi','Oilseed','Cold-tolerant'] },
  { id:9, common:'Onion',     sci:'Allium cepa',         family:'Amaryllidaceae',edible:true, tags:['Rabi','Bulb','Commercial']     },
]

export default function PlantDatabase() {
  const [query,   setQuery]   = useState('')
  const [plants,  setPlants]  = useState(MOCK_PLANTS)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const debounced = useDebounce(query, 400)

  useEffect(() => {
    setLoading(true)
    setError(null)
    // Simulates API call — replace with real Trefle API if you have a key
    // Real URL: `https://trefle.io/api/v1/plants/search?q=${debounced}&token=YOUR_KEY`
    const timer = setTimeout(() => {
      const results = MOCK_PLANTS.filter(p =>
        p.common.toLowerCase().includes(debounced.toLowerCase()) ||
        p.sci.toLowerCase().includes(debounced.toLowerCase()) ||
        debounced === ''
      )
      setPlants(results)
      setLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [debounced])

  return (
    <div>
      <div className={styles.searchWrap}>
        <input
          className={styles.input}
          placeholder="🔬 Search plants by common or scientific name... (debounced)"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <p className={styles.hint}>
          Data source: Botanical Database (Trefle API) · Debounced at 400ms
        </p>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          Fetching plant data...
        </div>
      ) : plants.length === 0 ? (
        <div className={styles.empty}>No plants found for "{query}"</div>
      ) : (
        <div className={styles.list}>
          {plants.map(p => (
            <div key={p.id} className={styles.plantItem}>
              <div className={styles.plantIcon}>{p.edible ? '🌿' : '🌱'}</div>
              <div className={styles.plantInfo}>
                <div className={styles.plantName}>{p.common}</div>
                <div className={styles.plantSci}>{p.sci} · {p.family}</div>
                <div className={styles.tags}>
                  {p.tags.map(t => (
                    <span key={t} className={styles.tagGreen}>{t}</span>
                  ))}
                  {p.edible
                    ? <span className={styles.tagAmber}>✓ Edible</span>
                    : <span className={styles.tagRed}>✗ Non-edible</span>
                  }
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
