import { createSlice } from '@reduxjs/toolkit'

const CROPS_DATA = [
  { id: 1, name: 'Wheat',     emoji: '🌾', season: 'Rabi',   soil: 'Loamy',      water: 'Medium', fertilizer: 120, rate: 50 },
  { id: 2, name: 'Rice',      emoji: '🍚', season: 'Kharif', soil: 'Clay',       water: 'High',   fertilizer: 180, rate: 60 },
  { id: 3, name: 'Tomato',    emoji: '🍅', season: 'All',    soil: 'Sandy Loam', water: 'Medium', fertilizer: 90,  rate: 80 },
  { id: 4, name: 'Sugarcane', emoji: '🎋', season: 'Kharif', soil: 'Loamy',      water: 'High',   fertilizer: 200, rate: 45 },
  { id: 5, name: 'Cotton',    emoji: '🌿', season: 'Kharif', soil: 'Black',      water: 'Medium', fertilizer: 150, rate: 55 },
  { id: 6, name: 'Potato',    emoji: '🥔', season: 'Rabi',   soil: 'Sandy Loam', water: 'Medium', fertilizer: 100, rate: 70 },
  { id: 7, name: 'Maize',     emoji: '🌽', season: 'Kharif', soil: 'Loamy',      water: 'Medium', fertilizer: 130, rate: 48 },
  { id: 8, name: 'Mustard',   emoji: '🌻', season: 'Rabi',   soil: 'Loamy',      water: 'Low',    fertilizer: 80,  rate: 40 },
  { id: 9, name: 'Onion',     emoji: '🧅', season: 'Rabi',   soil: 'Sandy Loam', water: 'Medium', fertilizer: 95,  rate: 65 },
]

const cropSlice = createSlice({
  name: 'crops',
  initialState: {
    list: CROPS_DATA,
    search: '',
    season: 'All',
    soil: 'All',
    sortBy: 'name',
  },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload },
    setSeason: (state, action) => { state.season = action.payload },
    setSoil:   (state, action) => { state.soil = action.payload },
    setSortBy: (state, action) => { state.sortBy = action.payload },
  },
})

export const { setSearch, setSeason, setSoil, setSortBy } = cropSlice.actions

export const selectFilteredCrops = (state) => {
  const { list, search, season, soil, sortBy } = state.crops
  return [...list]
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    .filter(c => season === 'All' || c.season === season || c.season === 'All')
    .filter(c => soil === 'All' || c.soil.includes(soil))
    .sort((a, b) =>
      sortBy === 'name'       ? a.name.localeCompare(b.name) :
      sortBy === 'fertilizer' ? b.fertilizer - a.fertilizer :
                                b.rate - a.rate
    )
}

export default cropSlice.reducer
