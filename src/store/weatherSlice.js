import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async ({ city, country }, { rejectWithValue }) => 
{
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      let query = city;
      if (country) query += `,${country}`;
      const resp = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          query,
        )}&units=metric&appid=${apiKey}`,
      );
      if (!resp.ok) {
        const err = await resp.json();
        return rejectWithValue(err.message || 'Failed to load weather');
      }
      const data = await resp.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const initialState = {
  city: '',
  country: '',
  data: null,
  loading: false,
  error: null,
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setLocation(state, action) {
      state.city = action.payload.city;
      state.country = action.payload.country;
    },
    clearWeather(state) {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setLocation, clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
