import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: { darkMode: true },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
      document.body.classList.toggle('light', !state.darkMode)
    },
  },
})

export const { toggleDarkMode } = uiSlice.actions
export default uiSlice.reducer
