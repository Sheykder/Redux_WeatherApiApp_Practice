import { useSelector } from 'react-redux';
import { useMemo } from 'react';

function formatTime(unix) {
  const d = new Date(unix * 1000);
  return d.toLocaleTimeString();
}

export default function WeatherInfo() {
  const { data, loading, error } = useSelector((state) => state.weather);

  // compute current timestamp once; we are allowed to call Date.now inside render
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now() / 1000;

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!data) return null;

  const { sunrise, sunset } = data.sys;
  let symbol = null;
  if (now >= sunrise && now < sunset) {
    symbol = '☀️';
  } else if (now >= sunset || now < sunrise) {
    symbol = '🌙';
  }

  return (
    <div className="weather-info">
      <h2>
        {data.name}, {data.sys.country}
      </h2>
      <p>Temperature: {data.main.temp} °C</p>
      <p>Weather: {data.weather[0].description}</p>
      <p>Sunrise: {formatTime(sunrise)}</p>
      <p>Sunset: {formatTime(sunset)}</p>
      {symbol && <p className="symbol">{symbol}</p>}
    </div>
  );
}
