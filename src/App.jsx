import { useState } from 'react';
import './App.css';

function App() {
  const [date, setDate] = useState('2025-01-01');
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState([]);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // List of cities for dropdown
  const cities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
    'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Patna', 'Ludhiana', 'Agra', 'Nashik', 'Vadodara', 'Faridabad'
  ];

  // Mock places to visit for each city
  const cityPlaces = {
    Delhi: ['Red Fort', 'Qutub Minar', 'India Gate'],
    Mumbai: ['Gateway of India', 'Marine Drive', 'Elephanta Caves'],
    Bangalore: ['Lalbagh', 'Cubbon Park', 'Bangalore Palace'],
    Chennai: ['Marina Beach', 'Fort St. George', 'Kapaleeshwarar Temple'],
    Kolkata: ['Victoria Memorial', 'Howrah Bridge', 'Dakshineswar Temple'],
    Hyderabad: ['Charminar', 'Golconda Fort', 'Hussain Sagar'],
    Pune: ['Shaniwar Wada', 'Aga Khan Palace', 'Sinhagad Fort'],
    Ahmedabad: ['Sabarmati Ashram', 'Kankaria Lake', 'Adalaj Stepwell'],
    Jaipur: ['Amber Fort', 'Hawa Mahal', 'City Palace'],
    Lucknow: ['Bara Imambara', 'Rumi Darwaza', 'Hazratganj'],
    Kanpur: ['JK Temple', 'Allen Forest Zoo', 'Moti Jheel'],
    Nagpur: ['Deekshabhoomi', 'Futala Lake', 'Ambazari Lake'],
    Indore: ['Rajwada', 'Lal Bagh Palace', 'Sarafa Bazaar'],
    Bhopal: ['Upper Lake', 'Van Vihar', 'Taj-ul-Masajid'],
    Patna: ['Golghar', 'Patna Museum', 'Buddha Smriti Park'],
    Ludhiana: ['Punjab Agricultural University Museum', 'Nehru Rose Garden', 'Hardy’s World'],
    Agra: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh'],
    Nashik: ['Sula Vineyards', 'Trimbakeshwar Temple', 'Pandavleni Caves'],
    Vadodara: ['Laxmi Vilas Palace', 'Sayaji Baug', 'EME Temple'],
    Faridabad: ['Surajkund', 'Badkhal Lake', 'ISKCON Faridabad']
  };

  const fetchWeather = async (selectedDate, selectedCity) => {
    setLoading(true);
    setError('');
    setWeather([]);
    setPlaces([]);
    try {
      const res = await fetch(`http://localhost:5000/api/weather?date=${selectedDate}`);
      if (!res.ok) throw new Error('No weather data for this date.');
      const data = await res.json();
      let filtered = data;
      if (selectedCity) {
        filtered = data.filter((c) => c.city === selectedCity);
      }
      setWeather(filtered);
      if (selectedCity && cityPlaces[selectedCity]) {
        setPlaces(cityPlaces[selectedCity]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
    fetchWeather(e.target.value, city);
  };

  const handleCityChange = (e) => {
    setCity(e.target.value);
    fetchWeather(date, e.target.value);
  };

  const handleRefresh = () => {
    fetchWeather(date, city);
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
        <label htmlFor="city-select">City: </label>
        <select id="city-select" value={city} onChange={handleCityChange}>
          <option value="">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button onClick={handleRefresh} title="Refresh" style={{marginLeft: '0.5rem'}}>
          &#x21bb;
        </button>
      </div>
      {loading && <div className="weather-loading">Loading weather data...</div>}
      {error && <div className="weather-error">{error}</div>}
      <div className="weather-list">
        {weather.map((city, idx) => (
          <div className="weather-card" key={city.city + idx}>
            <h2>{city.city}</h2>
            <div style={{fontSize: '2rem', marginBottom: '0.3rem'}}>
              {city.condition === 'Sunny' && '☀️'}
              {city.condition === 'Cloudy' && '☁️'}
              {city.condition === 'Rainy' && '🌧️'}
              {city.condition === 'Thunderstorm' && '⛈️'}
              {city.condition === 'Foggy' && '🌫️'}
              {city.condition === 'Haze' && '🌁'}
            </div>
            <div>Condition: <b>{city.condition}</b></div>
            <div>Temperature: <b>{city.temperature}°C</b></div>
            <div>Humidity: <b>{city.humidity}%</b></div>
            <div>Wind: <b>{city.wind} km/h</b></div>
            <div>Precipitation: <b>{city.precipitation} mm</b></div>
            {places.length > 0 && city.city === city.city && (
              <div style={{marginTop: '0.5rem'}}>
                <b>Places to Visit:</b>
                <ul style={{margin: 0, paddingLeft: '1.2em'}}>
                  {places.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
