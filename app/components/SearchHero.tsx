'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, User, Shield } from 'lucide-react';
import { searchPlayerSuggestions, PlayerSuggestion } from '../services/api';

interface SearchHeroProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  compact?: boolean;
}

export const SearchHero: React.FC<SearchHeroProps> = ({
  onSearch,
  isLoading,
  compact = false,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PlayerSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length >= 1) {
        setIsSearchingSuggestions(true);
        const results = await searchPlayerSuggestions(query);
        setSuggestions(results);
        setIsSearchingSuggestions(false);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle clicking outside of dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      onSearch(query.trim());
    }
  };

  const handleSelectSuggestion = (player: PlayerSuggestion) => {
    setQuery(player.player_name);
    setShowSuggestions(false);
    onSearch(player.player_name);
  };

  return (
    <div
      className={`w-full transition-all duration-500 ease-in-out ${
        compact ? 'py-4' : 'py-16 flex flex-col items-center justify-center text-center'
      }`}
    >
      {!compact && (
        <div className="mb-6 max-w-2xl px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-400 font-mono tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            AI-POWERED PLAYER SIMILARITY ENGINE
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            The Ideal Substitute
          </h1>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            Find player similarity matches based on advanced statistical per-90 profiles across top leagues.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-2xl px-4 transition-all duration-300"
      >
        <div className="relative group" ref={dropdownRef}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            placeholder="Type player name (e.g., Sak, Ode, Vin)..."
            disabled={isLoading}
            className="w-full h-14 pl-12 pr-32 bg-neutral-900/80 border border-neutral-800 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all shadow-2xl disabled:opacity-50 text-sm font-medium"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-white transition-colors" />

          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 h-10 bg-white text-black font-semibold text-xs rounded-lg hover:bg-neutral-200 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              'Find Matches'
            )}
          </button>

          {/* Autocomplete Dropdown */}
          {showSuggestions && (
            <div className="absolute left-0 right-0 top-full mt-2 mx-4 bg-neutral-950/95 border border-neutral-800 rounded-xl shadow-2xl overflow-hidden z-50 backdrop-blur-lg animate-in fade-in slide-in-from-top-2 duration-200">
              {isSearchingSuggestions ? (
                <div className="p-4 text-xs font-mono text-neutral-500 text-center flex items-center justify-center gap-2">
                  <span className="w-3 h-3 border-2 border-neutral-400 border-t-transparent rounded-full animate-spin" />
                  Searching players...
                </div>
              ) : suggestions.length > 0 ? (
                <ul className="max-h-64 overflow-y-auto divide-y divide-neutral-900 text-left">
                  {suggestions.map((player, idx) => (
                    <li key={player.player_name + idx}>
                      <button
                        type="button"
                        onClick={() => handleSelectSuggestion(player)}
                        className="w-full px-4 py-3 text-left hover:bg-neutral-900 flex items-center justify-between transition-colors group/item"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-neutral-900 group-hover/item:bg-white group-hover/item:text-black text-neutral-400 flex items-center justify-center text-xs transition-colors">
                            <User className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-white block">
                              {player.player_name}
                            </span>
                            <span className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                              <Shield className="w-3 h-3" />
                              {player.team} • {player.league}
                            </span>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 border border-neutral-800 text-neutral-400">
                          {player.position}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-4 text-xs font-mono text-neutral-500 text-center">
                  No matching players found
                </div>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
