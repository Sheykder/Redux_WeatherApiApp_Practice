import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from './weatherSlice';
import settingsReducer from './settingsSlice';

const store = configureStore({
  reducer: {
    weather: weatherReducer,
    settings: settingsReducer,
  },
});

store.subscribe(() => {
  const { settings } = store.getState();
  try {
    localStorage.setItem('settings', JSON.stringify(settings));
  } catch {
    // ignore write errors
  }
});

export default store;
