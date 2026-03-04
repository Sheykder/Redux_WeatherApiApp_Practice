import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import './App.css';
import SearchForm from './components/SearchForm.jsx';
import WeatherInfo from './components/WeatherInfo.jsx';
import Settings from './components/Settings.jsx';

function App() {
  const { textColor, backgroundColor } = useSelector((s) => s.settings);

  useEffect(() => {
    // apply styles to document body
    document.body.style.color = textColor;
    document.body.style.backgroundColor = backgroundColor;
  }, [textColor, backgroundColor]);

  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchForm />
      <WeatherInfo />
      <Settings />
    </div>
  );
}

export default App;
