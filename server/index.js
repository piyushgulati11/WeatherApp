// Express backend for Weather App
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock weather data for all Indian cities for a year
const cities = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Patna', 'Ludhiana', 'Agra', 'Nashik', 'Vadodara', 'Faridabad'
];

// Generate mock weather data for each city for each day of the year
const weatherData = {};
const startDate = new Date('2025-01-01');
for (let d = 0; d < 365; d++) {
  const date = new Date(startDate.getTime() + d * 24 * 60 * 60 * 1000);
  const dateStr = date.toISOString().slice(0, 10);
  weatherData[dateStr] = cities.map(city => ({
    city,
    temperature: (Math.random() * 25 + 10).toFixed(1), // 10°C to 35°C
    humidity: Math.floor(Math.random() * 60 + 20), // 20% to 80%
    wind: (Math.random() * 20 + 2).toFixed(1), // 2 to 22 km/h
    precipitation: (Math.random() * 20).toFixed(1), // 0 to 20 mm
    condition: ['Sunny', 'Cloudy', 'Rainy', 'Thunderstorm', 'Foggy', 'Haze'][Math.floor(Math.random() * 6)]
  }));
}

// API to get weather for a date
app.get('/api/weather', (req, res) => {
  const { date } = req.query;
  if (!date || !weatherData[date]) {
    return res.status(404).json({ error: 'No weather data for this date.' });
  }
  res.json(weatherData[date]);
});

app.listen(PORT, () => {
  console.log(`Weather backend running on http://localhost:${PORT}`);
});
