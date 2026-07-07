import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSearch(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 w-full max-w-md flex gap-2">
      <div className="relative flex-1">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-white/60" />
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search city..." 
          className="w-full pl-12 pr-4 py-3 rounded-2xl backdrop-blur-md bg-white/10 border border-white/25 focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/60 shadow-xl transition-all hover:border-white/40"
        />
      </div>
      <button 
        type="submit" 
        className="px-6 py-3 rounded-2xl backdrop-blur-md bg-white/20 border border-white/25 font-semibold hover:bg-white/30 active:scale-95 transition-all shadow-xl"
      >
        Search
      </button>
    </form>
  );
}