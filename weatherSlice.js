import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Fetch real weather from Open-Meteo (free, no API key needed)
export const fetchWeather = createAsyncThunk(
  'weather/fetch',
  async ({ lat, lon, city }, { rejectWithValue }) => {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&daily=precipitation_sum&timezone=auto&forecast_days=1`
      const res = await axios.get(url)
      const c = res.data.current
      return {
        city,
        temp: Math.round(c.temperature_2m),
        humidity: Math.round(c.relative_humidity_2m),
        wind: Math.round(c.wind_speed_10m),
        rainfall: parseFloat((c.precipitation || 0).toFixed(1)),
        forecast: c.temperature_2m > 35 ? 'Hot & Sunny' : c.relative_humidity_2m > 75 ? 'Humid' : 'Clear',
        uv: Math.min(10, Math.round(c.temperature_2m / 4)),
      }
    } catch (err) {
      return rejectWithValue('Could not fetch weather. Check your connection.')
    }
  }
)

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    data: { city: 'Gurugram', temp: 33, humidity: 65, wind: 14, rainfall: 3.8, forecast: 'Partly Cloudy', uv: 8 },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending,   (state) => { state.loading = true; state.error = null })
      .addCase(fetchWeather.fulfilled, (state, action) => { state.loading = false; state.data = action.payload })
      .addCase(fetchWeather.rejected,  (state, action) => { state.loading = false; state.error = action.payload })
  },
})

export default weatherSlice.reducer
