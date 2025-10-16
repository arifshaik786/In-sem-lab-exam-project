import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

// --- Mock API Function (Replace with OpenWeatherMap API call) ---

/**
 * Mocks an asynchronous call to a weather API.
 * @param {string} city - The name of the city.
 * @returns {Promise<Object>} - A promise that resolves with mock weather data.
 */
const fetchWeather = async (city) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const lowerCity = city.toLowerCase();

  // Mock data based on city name
  let weatherData = null;

  if (lowerCity === 'london') {
    weatherData = {
      temp: 15,
      humidity: 80,
      condition: 'Cloudy',
      city: 'London'
    };
  } else if (lowerCity === 'new york') {
    weatherData = {
      temp: 22,
      humidity: 65,
      condition: 'Clear',
      city: 'New York'
    };
  } else if (lowerCity === 'tokyo') {
    weatherData = {
      temp: 10,
      humidity: 90,
      condition: 'Rainy',
      city: 'Tokyo'
    };
  }

  if (weatherData) {
    return { success: true, data: weatherData };
  } else {
    // Simulate city not found error for other inputs
    return { success: false, error: 'City not found or data unavailable.' };
  }

  /*
    // --- INTEGRATION WITH REAL OPENWEATHERMAP API ---
    // 1. Get an API Key from OpenWeatherMap.
    // 2. Replace 'YOUR_API_KEY' and use a proper endpoint.
    
    const API_KEY = 'YOUR_API_KEY';
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
      const response = await fetch(URL);
      const data = await response.json();

      if (response.ok) {
        // Extract relevant data
        const weather = {
          temp: Math.round(data.main.temp),
          humidity: data.main.humidity,
          condition: data.weather[0].main, // e.g., 'Clouds', 'Clear'
          city: data.name
        };
        return { success: true, data: weather };
      } else {
        return { success: false, error: data.message || 'Error fetching weather data.' };
      }
    } catch (error) {
      console.error("Fetch error:", error);
      return { success: false, error: 'Network error occurred.' };
    }
  */
};

// ----------------------------------------------------------------

function App() {
  const [cityInput, setCityInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetchWeather = useCallback(async (e) => {
    e.preventDefault(); // Prevent default form submission

    if (!cityInput.trim()) {
      setError('Please enter a city name.');
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null); // Clear previous data

    try {
      // Call the mock/real API function
      const result = await fetchWeather(cityInput.trim());

      if (result.success) {
        setWeatherData(result.data);
        setError('');
      } else {
        setError(result.error);
        setWeatherData(null);
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }, [cityInput]);

  // Effect to display mock instruction
  useEffect(() => {
    console.log("Try searching for: London, New York, or Tokyo.");
  }, []);


  return (
    <div className="weather-app">
      <header className="header">
        <h1>React Weather App 🌤️</h1>
      </header>
      
      <form onSubmit={handleFetchWeather} className="search-form">
        <input
          type="text"
          placeholder="Enter city name (e.g., London)"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          className="city-input"
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Get Weather'}
        </button>
      </form>

      {/* Conditional Rendering of Results/Loading/Error */}
      
      <div className="weather-display">
        {loading && <p className="message">Fetching weather data...</p>}

        {error && <p className="error-message">Error: {error}</p>}

        {weatherData && (
          <div className="weather-card">
            <h2>{weatherData.city}</h2>
            <p className="temperature">
              {weatherData.temp}°C
            </p>
            <div className="details">
              <p>Condition: <strong>{weatherData.condition}</strong></p>
              <p>Humidity: <strong>{weatherData.humidity}%</strong></p>
            </div>
          </div>
        )}

        {!loading && !error && !weatherData && (
          <p className="message instructions">
            Type a city name and click 'Get Weather' to see details.
          </p>
        )}
      </div>

    </div>
  );
}

export default App;