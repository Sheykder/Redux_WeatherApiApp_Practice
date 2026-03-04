import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeather, setLocation } from '../store/weatherSlice';

export default function SearchForm() {
  const dispatch = useDispatch();
  const favorite = useSelector((state) => state.settings.favoriteCity);

  const [city, setCity] = useState(favorite || '');
  const [country, setCountry] = useState('');

  // when favorite changes we fetch automatically
  useEffect(() => {
    if (favorite) {
      dispatch(setLocation({ city: favorite, country: '' }));
      dispatch(fetchWeather({ city: favorite, country: '' }));
    }
  }, [favorite, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city) return;
    dispatch(setLocation({ city, country }));
    dispatch(fetchWeather({ city, country }));
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="City"
      />
      <input
        type="text"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        placeholder="Country (optional)"
      />
      <button type="submit">Get weather</button>
    </form>
  );
}
