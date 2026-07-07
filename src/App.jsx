import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import { getWeatherTheme } from './utils/weatherThemes';

export default function App() {
  const [currentCity, setCurrentCity] = useState('Karachi');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  // Aap yahan apni free API key dal sakte hain (OpenWeatherMap)
  const API_KEY = '93a3c434a47763c1212628bd286b2bde';

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      // Current Weather Fetch
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      if (data.cod === 200) {
        // 5-day / 3-hour Forecast Fetch
        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${API_KEY}`
        );
        const forecastData = await forecastRes.json();

        // Unique days filter for forecast
        const dailyForecast = forecastData.list
          .filter((_, idx) => idx % 8 === 0)
          .map((item) => ({
            day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
            temp: Math.round(item.main.temp),
            condition: item.weather[0].main,
          }));

        setWeather({
          city: data.name,
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
          humidity: data.main.humidity,
          wind: Math.round(data.wind.speed * 3.6), // m/s to km/h
          forecast: dailyForecast,
        });
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(currentCity);
  }, [currentCity]);

  const handleSearch = (cityName) => {
    if (cityName.trim()) {
      setCurrentCity(cityName);
    }
  };

  const theme = getWeatherTheme(weather?.condition, weather?.city);

  return (
    <div 
      className="min-h-screen bg-cover bg-center transition-all duration-1000 flex flex-col items-center justify-center p-6 relative overflow-hidden"
      style={{ backgroundImage: `url(${theme?.bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        {/* City Quick Selector */}
        <div className="mb-5 flex flex-wrap justify-center gap-1.5">
          {['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta'].map((cityName) => (
            <button
              key={cityName}
              onClick={() => setCurrentCity(cityName)}
              className={`px-3 py-1 rounded-xl backdrop-blur-xl border text-xs font-semibold transition-all shadow-md ${
                currentCity === cityName 
                  ? 'bg-white/40 border-white text-white scale-105 shadow-[0_0_12px_rgba(255,255,255,0.5)]' 
                  : 'bg-black/40 border-white/20 text-white/80 hover:bg-white/20 hover:text-white'
              }`}
            >
              {cityName}
            </button>
          ))}
        </div>

        <SearchBar onSearch={handleSearch} />
        
        {loading ? (
          <div className="text-white mt-10 text-sm font-semibold tracking-wider animate-pulse">Loading live weather...</div>
        ) : (
          weather && (
            <>
              <WeatherCard weather={weather} />
              <Forecast forecastData={weather.forecast} />
            </>
          )
        )}
      </div>
    </div>
  );
}