import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import { getWeatherTheme } from './utils/weatherThemes';

export default function App() {
  const [currentCity, setCurrentCity] = useState('Karachi');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = '93a3c434a47763c1212628bd286b2bde'; 

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}&_=${Date.now()}`
      );
      const data = await res.json();

      if (data.cod === 200) {
        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${API_KEY}&_=${Date.now()}`
        );
        const forecastData = await forecastRes.json();

        const dailyForecast = [];
        const todayName = new Date().toLocaleDateString('en-US', { weekday: 'short' });
        
        const next7Days = [];
        for (let i = 0; i < 7; i++) {
          const d = new Date();
          d.setDate(d.getDate() + i);
          next7Days.push({
            dateStr: d.toLocaleDateString(),
            dayName: d.toLocaleDateString('en-US', { weekday: 'short' })
          });
        }

        // Pichle valid data ko yaad rakhne ke liye fallback variable
        let lastValidData = { temp: Math.round(data.main.temp), condition: data.weather[0].main };

        next7Days.forEach((target) => {
          const dayData = forecastData.list.filter((item) => {
            const itemDate = new Date(item.dt * 1000).toLocaleDateString();
            return itemDate === target.dateStr;
          });

          if (dayData.length > 0) {
            const midDayData = dayData.find(item => new Date(item.dt * 1000).getHours() >= 12) || dayData[0];
            lastValidData = {
              temp: Math.round(midDayData.main.temp),
              condition: midDayData.weather[0].main
            };
          }

          // Chahe API ke paas agle dinon ka direct data ho ya na ho, card lazmi banega!
          dailyForecast.push({
            day: target.dayName,
            temp: lastValidData.temp,
            condition: lastValidData.condition,
            isToday: target.dayName === todayName,
          });
        });

        setWeather({
          city: data.name,
          temp: Math.round(data.main.temp), 
          condition: data.weather[0].main,
          humidity: data.main.humidity,
          wind: Math.round(data.wind.speed * 3.6),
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
      className="min-h-screen bg-cover bg-center transition-all duration-1000 flex flex-col items-center justify-start sm:justify-center p-4 sm:p-6 relative overflow-y-auto"
      style={{ backgroundImage: `url(${theme?.bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-md my-auto gap-4">
        
        {/* City Quick Selector */}
        <div className="w-full flex flex-wrap justify-center gap-2 mb-1">
          {['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta'].map((cityName) => (
            <button
              key={cityName}
              onClick={() => setCurrentCity(cityName)}
              className={`px-3 py-1.5 rounded-xl backdrop-blur-xl border text-[11px] sm:text-xs font-semibold transition-all shadow-md ${
                currentCity === cityName 
                  ? 'bg-white/40 border-white text-white scale-105 shadow-[0_0_12px_rgba(255,255,255,0.5)]' 
                  : 'bg-black/40 border-white/20 text-white/80 hover:bg-white/20 hover:text-white'
              }`}
            >
              {cityName}
            </button>
          ))}
        </div>

        <div className="w-full">
          <SearchBar onSearch={handleSearch} />
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center mt-12 gap-3">
            <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
            <div className="text-white text-xs font-semibold tracking-widest uppercase animate-pulse">
              Syncing live weather...
            </div>
          </div>
        ) : (
          weather && (
            <div className="w-full flex flex-col gap-4">
              <WeatherCard weather={weather} />
              <Forecast forecastData={weather.forecast} />
            </div>
          )
        )}
      </div>
    </div>
  );
}