'use client';

import React, { useState } from 'react';
import { fetchSimilarPlayers, SimilarityResponse, SimilarPlayer } from './services/api';
import { SearchHero } from './components/SearchHero';
import { PlayerCard } from './components/PlayerCard';
import { RadarComparison } from './components/RadarComparison';
import { StatBars } from './components/StatBars';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { Shield, Trophy, Activity, AlertCircle, BarChart3, PieChart, Sparkles } from 'lucide-react';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SimilarityResponse['data'] | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<SimilarPlayer | null>(null);
  const [viewMode, setViewMode] = useState<'radar' | 'bars'>('radar');

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchSimilarPlayers(query, 5);
      setData(response.data);
      if (response.data.similar_players.length > 0) {
        setSelectedPlayer(response.data.similar_players[0]);
      } else {
        setSelectedPlayer(null);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching similarity results.');
      setData(null);
      setSelectedPlayer(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Top Brand Header */}
      <header className="w-full border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-black text-sm tracking-tighter">
            AOS
          </div>
          <span className="font-bold text-sm tracking-wider uppercase text-neutral-200">
            AdvantageOS <span className="text-neutral-600 font-mono">/ SCOUTING</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Backend Active
          </span>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col items-center">
        {/* Search Hero Area */}
        <SearchHero onSearch={handleSearch} isLoading={isLoading} compact={!!data} />

        {/* Error Alert */}
        {error && (
          <div className="w-full max-w-2xl mt-4 p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 text-neutral-300 flex items-start gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Search Notice</p>
              <p className="text-neutral-400 mt-0.5">{error}</p>
              <p className="text-xs text-neutral-500 mt-2 font-mono">
                Tip: Try searching for "Saka", "Odegaard", "Salah", "Palmer", "Vinícius", or "Haaland".
              </p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && <LoadingSkeleton />}

        {/* Results View */}
        {!isLoading && data && (
          <div className="w-full mt-6 space-y-8 animate-fadeIn">
            {/* Target Benchmark Player Card */}
            <div className="w-full p-6 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10 pointer-events-none" />
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 mb-2 rounded bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                  Benchmark Player
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  {data.target_player.player_name}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 mt-2 font-medium">
                  <span className="flex items-center gap-1.5 text-neutral-300">
                    <Shield className="w-4 h-4 text-neutral-500" />
                    {data.target_player.team || 'Unknown Team'}
                  </span>
                  <span className="text-neutral-700">•</span>
                  <span className="flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-neutral-500" />
                    {data.target_player.league}
                  </span>
                  <span className="text-neutral-700">•</span>
                  <span className="flex items-center gap-1.5 font-mono">
                    <Activity className="w-4 h-4 text-neutral-500" />
                    Pos: {data.target_player.position}
                  </span>
                </div>
              </div>
              <div className="text-left md:text-right border-t md:border-t-0 md:border-l border-neutral-900 pt-3 md:pt-0 md:pl-6">
                <span className="text-xs font-mono text-neutral-500 block">Matches Returned</span>
                <span className="text-2xl font-black font-mono text-white">
                  {data.similar_players.length} Candidates
                </span>
              </div>
            </div>

            {/* Candidates Section Title & View Toggle */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Top Statistical Substitutes
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Select a candidate below to compare statistical radar profiles against {data.target_player.player_name}.
                </p>
              </div>

              {/* View Switcher Tabs */}
              <div className="flex items-center bg-neutral-900 p-1 rounded-lg border border-neutral-800 text-xs font-mono">
                <button
                  onClick={() => setViewMode('radar')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                    viewMode === 'radar'
                      ? 'bg-white text-black font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <PieChart className="w-3.5 h-3.5" />
                  Radar Chart
                </button>
                <button
                  onClick={() => setViewMode('bars')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
                    viewMode === 'bars'
                      ? 'bg-white text-black font-bold shadow'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Metrics List
                </button>
              </div>
            </div>

            {/* Top Match Player Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {data.similar_players.map((player, index) => (
                <PlayerCard
                  key={player.player_name + index}
                  player={player}
                  rank={index + 1}
                  isSelected={selectedPlayer?.player_name === player.player_name}
                  onSelect={(p) => setSelectedPlayer(p)}
                />
              ))}
            </div>

            {/* Comparative Breakdown Area */}
            {selectedPlayer && (
              <div className="w-full pt-4">
                {viewMode === 'radar' ? (
                  <RadarComparison target={data.target_player} candidate={selectedPlayer} />
                ) : (
                  <StatBars player={selectedPlayer} />
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-neutral-900 py-6 text-center text-xs text-neutral-600 font-mono">
        AdvantageOS Football Scouting Platform • Statistical Similarity Engine (Cosine Similarity)
      </footer>
    </main>
  );
}
