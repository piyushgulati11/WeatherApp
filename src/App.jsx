import { useState } from 'react';
import './App.css';

function App() {
  const [date, setDate] = useState('2025-01-01');
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (selectedDate) => {
    setLoading(true);
    setError('');
    setWeather([]);
    try {
      const res = await fetch(`http://localhost:5000/api/weather?date=${selectedDate}`);
      if (!res.ok) throw new Error('No weather data for this date.');
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
    fetchWeather(e.target.value);
  };

  return (
    <div className="weather-app-container">
      <h1 className="weather-title">Weather in India</h1>
      <div className="weather-controls">
        <label htmlFor="date-picker">Select Date: </label>
        <input
          id="date-picker"
          type="date"
          min="2025-01-01"
          max="2025-12-31"
          value={date}
          onChange={handleDateChange}
        />
      </div>
      {loading && <div className="weather-loading">Loading weather data...</div>}
      {error && <div className="weather-error">{error}</div>}
      <div className="weather-list">
        {weather.map((city, idx) => (
          <div className="weather-card" key={city.city + idx}>
            <h2>{city.city}</h2>
            <div>Condition: <b>{city.condition}</b></div>
            <div>Temperature: <b>{city.temperature}°C</b></div>
            <div>Humidity: <b>{city.humidity}%</b></div>
            <div>Wind: <b>{city.wind} km/h</b></div>
            <div>Precipitation: <b>{city.precipitation} mm</b></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
