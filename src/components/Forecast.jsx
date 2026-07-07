import React from 'react';
import { Sun, CloudSun, CloudRain, Snowflake, Wind, Cloud } from 'lucide-react';

export default function Forecast({ forecastData }) {
  const getSmallIcon = (condition) => {
    const c = condition?.toLowerCase() || '';
    if (c.includes('sun') || c.includes('clear')) return <Sun className="w-4 h-4 text-amber-400" />;
    if (c.includes('rain') || c.includes('humid')) return <CloudRain className="w-4 h-4 text-blue-400" />;
    if (c.includes('wind')) return <Wind className="w-4 h-4 text-sky-300" />;
    if (c.includes('snow')) return <Snowflake className="w-4 h-4 text-sky-200" />;
    return <CloudSun className="w-4 h-4 text-slate-200" />;
  };

  return (
    <div className="w-full max-w-md mt-5">
      <p className="text-[11px] uppercase tracking-widest text-white/70 mb-2 font-bold px-1">7-Day Complete Forecast</p>
      <div className="grid grid-cols-7 gap-1.5 pb-2">
        {forecastData?.map((item, idx) => (
          <div 
            key={idx} 
            className="backdrop-blur-xl bg-black/55 border border-white/20 rounded-xl py-2.5 px-1 text-center hover:bg-white/25 hover:border-white/50 transition-all duration-300 group cursor-pointer shadow-lg"
          >
            <p className="text-[10px] text-white/80 font-bold">{item.day}</p>
            <div className="my-1.5 flex justify-center group-hover:scale-110 transition-transform">
              {getSmallIcon(item.condition)}
            </div>
            <p className="text-xs font-black text-white">{item.temp}°</p>
            <p className="text-[8px] text-white/55 mt-0.5 truncate">{item.condition}</p>
          </div>
        ))}
      </div>
    </div>
  );
}