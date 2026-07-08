import React from 'react';
import { Sun, CloudSun, CloudRain, Snowflake, Wind, Droplets } from 'lucide-react';

export default function WeatherCard({ weather }) {
  const getWeatherIcon = (condition) => {
    const c = condition?.toLowerCase() || '';
    // Mobile par icon size thoda chota (w-16 h-16) aur desktop par w-20 h-20 kiya hai
    if (c.includes('sun') || c.includes('clear')) return <Sun className="w-16 h-16 sm:w-20 sm:h-20 text-amber-300 animate-spin-slow drop-shadow-[0_0_25px_rgba(252,211,77,0.6)]" />;
    if (c.includes('rain') || c.includes('humid')) return <CloudRain className="w-16 h-16 sm:w-20 sm:h-20 text-blue-300 drop-shadow-[0_0_25px_rgba(147,197,253,0.5)]" />;
    if (c.includes('snow')) return <Snowflake className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-[0_0_25px_rgba(186,230,253,0.5)]" />;
    return <CloudSun className="w-16 h-16 sm:w-20 sm:h-20 text-slate-100 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]" />;
  };

  return (
    <div className="relative w-full max-w-md group animate-float">
      {/* Ambient background glow behind the card */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-white/30 to-white/0 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>

      {/* Padding mobile par p-5 aur desktop par p-8 kiya hai */}
      <div className="relative backdrop-blur-2xl bg-white/10 border border-white/30 rounded-3xl p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-white/50 transition-all duration-500">
        <div className="flex justify-between items-start gap-2">
          <div>
            {/* Font sizes ko responsive kiya taake text wrap na ho */}
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white drop-shadow-md">{weather.city}</h2>
            <p className="text-white/70 text-xs sm:text-sm font-medium mt-1 tracking-wide">{weather.condition}</p>
          </div>
          <div className="transform group-hover:scale-105 transition-transform duration-500 shrink-0">
            {getWeatherIcon(weather.condition)}
          </div>
        </div>

        {/* Margin mobile par my-4 aur desktop par my-8 kiya */}
        <div className="my-4 sm:my-8 flex items-baseline">
          <span className="text-5xl sm:text-7xl font-black tracking-tighter text-white drop-shadow-lg">{weather.temp}°C</span>
        </div>

        {/* Stats Row: Mobile par vertical layout (flex-col) ya short wrap, desktop par normal row */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-5 border-t border-white/20">
          
          {/* Humidity Card */}
          <div className="flex flex-col xs:flex-row items-center xs:items-start sm:items-center text-center xs:text-left gap-2 sm:gap-3 bg-white/5 hover:bg-white/15 p-3 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300">
            <Droplets className="w-5 h-5 text-blue-300 shrink-0 mt-0.5 sm:mt-0" />
            <div className="min-w-0 w-full">
              <p className="text-[9px] sm:text-[11px] uppercase tracking-wider text-white/60 font-semibold truncate">Humidity</p>
              <p className="font-bold text-white text-xs sm:text-sm mt-0.5 xs:mt-0">{weather.humidity}%</p>
            </div>
          </div>

          {/* Wind Speed Card */}
          <div className="flex flex-col xs:flex-row items-center xs:items-start sm:items-center text-center xs:text-left gap-2 sm:gap-3 bg-white/5 hover:bg-white/15 p-3 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300">
            <Wind className="w-5 h-5 text-sky-300 shrink-0 mt-0.5 sm:mt-0" />
            <div className="min-w-0 w-full">
              <p className="text-[9px] sm:text-[11px] uppercase tracking-wider text-white/60 font-semibold truncate">Wind Speed</p>
              <p className="font-bold text-white text-xs sm:text-sm mt-0.5 xs:mt-0">{weather.wind} km/h</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}