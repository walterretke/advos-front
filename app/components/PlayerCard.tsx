'use client';

import React from 'react';
import { SimilarPlayer } from '../services/api';
import { Shield, Trophy, Activity, Check } from 'lucide-react';

interface PlayerCardProps {
  player: SimilarPlayer;
  isSelected: boolean;
  onSelect: (player: SimilarPlayer) => void;
  rank: number;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  isSelected,
  onSelect,
  rank,
}) => {
  return (
    <div
      onClick={() => onSelect(player)}
      className={`relative cursor-pointer p-5 rounded-xl border transition-all duration-300 ${
        isSelected
          ? 'bg-neutral-900 border-white shadow-[0_0_25px_rgba(255,255,255,0.15)] ring-1 ring-white'
          : 'bg-neutral-950/70 border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900/40'
      }`}
    >
      {/* Rank Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800">
          Match #{rank}
        </span>
        <div className="flex items-center gap-1.5">
          <div
            className={`text-sm font-extrabold px-2.5 py-1 rounded-full font-mono ${
              player.similarity_percentage >= 80
                ? 'bg-white text-black'
                : player.similarity_percentage >= 60
                ? 'bg-neutral-200 text-black'
                : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
            }`}
          >
            {player.similarity_percentage}% Match
          </div>
          {isSelected && (
            <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          )}
        </div>
      </div>

      {/* Player Header Info */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white tracking-tight mb-1 group-hover:text-neutral-200">
          {player.player_name}
        </h3>
        <div className="flex items-center gap-3 text-xs text-neutral-400 font-medium">
          <span className="flex items-center gap-1 text-neutral-300">
            <Shield className="w-3.5 h-3.5 text-neutral-500" />
            {player.team || 'Unknown Team'}
          </span>
          <span className="text-neutral-600">•</span>
          <span className="flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-neutral-500" />
            {player.league}
          </span>
        </div>
      </div>

      {/* Quick Metrics Preview */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-neutral-900 text-center font-mono">
        <div className="p-2 rounded bg-neutral-900/60 border border-neutral-800/50">
          <div className="text-[10px] text-neutral-500 uppercase">Gls /90</div>
          <div className="text-xs font-bold text-white mt-0.5">
            {player.metrics.goals_per90.toFixed(2)}
          </div>
        </div>
        <div className="p-2 rounded bg-neutral-900/60 border border-neutral-800/50">
          <div className="text-[10px] text-neutral-500 uppercase">Ast /90</div>
          <div className="text-xs font-bold text-white mt-0.5">
            {player.metrics.assists_per90.toFixed(2)}
          </div>
        </div>
        <div className="p-2 rounded bg-neutral-900/60 border border-neutral-800/50">
          <div className="text-[10px] text-neutral-500 uppercase">Pass Cmp</div>
          <div className="text-xs font-bold text-white mt-0.5">
            {player.metrics.pass_completion_pct ? `${player.metrics.pass_completion_pct.toFixed(1)}%` : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
};
