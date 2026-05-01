import { configureStore } from '@reduxjs/toolkit'
import cropReducer from './slices/cropSlice'
import weatherReducer from './slices/weatherSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    crops: cropReducer,
    weather: weatherReducer,
    ui: uiReducer,
  },
})
