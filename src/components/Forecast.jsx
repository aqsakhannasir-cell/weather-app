export default function Forecast({ forecastData }) {
  return (
    <div className="w-full flex flex-col gap-2">
      <h3 className="text-white/70 text-[10px] sm:text-xs font-semibold tracking-wider uppercase px-1">
        Forecast
      </h3>
      {/* grid-cols-7 lagane se pure 7 days aik row mein aayenge */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 overflow-x-auto pb-1">
        {forecastData.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-between p-1.5 sm:p-2 rounded-2xl backdrop-blur-xl border transition-all ${
              item.isToday
                ? 'bg-white/35 border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.5)] scale-105 z-10'
                : 'bg-black/40 border-white/10 text-white/80 hover:bg-black/60'
            }`}
          >
            <span className="text-[10px] sm:text-[11px] font-bold">{item.day}</span>
            <span className="text-xs my-1">☁️</span>
            <span className="text-xs sm:text-sm font-extrabold">{item.temp}°</span>
            <span className="text-[8px] sm:text-[9px] text-white/60 truncate max-w-[36px]">
              {item.condition}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}