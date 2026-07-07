export const getWeatherTheme = (condition, city) => {
  const c = condition?.toLowerCase() || '';
  const cityName = city?.toLowerCase() || '';

  if (cityName === 'karachi') {
    return {
      bgImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop',
      gradient: 'from-blue-950/40 via-cyan-950/35 to-slate-950/50'
    };
  }
  
  // Lahore - New working HD image link
  if (cityName === 'lahore') {
    return {
      bgImage: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1920&auto=format&fit=crop',
      gradient: 'from-amber-950/45 via-orange-950/35 to-slate-950/50'
    };
  }

  if (cityName === 'islamabad') {
    return {
      bgImage: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?q=80&w=1920&auto=format&fit=crop',
      gradient: 'from-emerald-950/40 via-teal-950/35 to-slate-950/50'
    };
  }

  if (cityName === 'peshawar') {
    return {
      bgImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1920&auto=format&fit=crop',
      gradient: 'from-stone-950/45 via-neutral-900/35 to-zinc-950/50'
    };
  }

  if (cityName === 'muree') {
    return {
      bgImage: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1920&auto=format&fit=crop',
      gradient: 'from-sky-950/40 via-slate-900/35 to-blue-950/50'
    };
  }
  
  return {
    bgImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920&auto=format&fit=crop',
    gradient: 'from-slate-950/45 via-zinc-900/35 to-stone-950/50'
  };
};