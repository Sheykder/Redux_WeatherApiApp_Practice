import { createSlice } from '@reduxjs/toolkit';

// read persisted settings from localStorage if available
const persisted = (() => {
  try {
    const val = localStorage.getItem('settings');
    return val ? JSON.parse(val) : {}; 
  } catch {
    return {};
  }
})();

const initialState = {
  textColor: persisted.textColor || '#000000',
  backgroundColor: persisted.backgroundColor || '#ffffff',
  favoriteCity: persisted.favoriteCity || '',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTextColor(state, action) {
      state.textColor = action.payload;
    },
    setBackgroundColor(state, action) {
      state.backgroundColor = action.payload;
    },
    setFavoriteCity(state, action) {
      state.favoriteCity = action.payload;
    },
  },
});

// subscribe to changes and persist
export const { setTextColor, setBackgroundColor, setFavoriteCity } = settingsSlice.actions;
export default settingsSlice.reducer;
