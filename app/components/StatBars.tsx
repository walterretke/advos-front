'use client';

import React from 'react';
import { SimilarPlayer } from '../services/api';

interface StatBarsProps {
  player: SimilarPlayer;
}

export const StatBars: React.FC<StatBarsProps> = ({ player }) => {
  const m = player.metrics || {};

  const stats = [
    { label: 'Goals /90', val: m.goals_per90 || 0, max: 1.2 },
    { label: 'Assists /90', val: m.assists_per90 || 0, max: 0.8 },
    { label: 'xG /90', val: m.xg_per90 || 0, max: 1.0 },
    { label: 'xA /90', val: m.xa_per90 || 0, max: 0.8 },
    { label: 'Shots /90', val: m.shots_per90 || 0, max: 5.0 },
    { label: 'Shots on Target /90', val: m.shots_on_target_per90 || 0, max: 2.5 },
    { label: 'Key Passes /90', val: m.key_passes_per90 || 0, max: 4.0 },
    { label: 'Progressive Passes /90', val: m.progressive_passes_per90 || 0, max: 10.0 },
    { label: 'Pass Completion %', val: m.pass_completion_pct || 0, max: 100, isPct: true },
  ];

  return (
    <div className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-6 shadow-2xl">
      <h3 className="text-sm font-mono font-bold uppercase tracking-widest text-neutral-400 mb-6 flex items-center justify-between">
        <span>Detailed Metrics</span>
        <span className="text-xs font-normal text-neutral-500">Per 90 Minutes</span>
      </h3>

      <div className="space-y-4 font-mono">
        {stats.map((stat) => {
          const pct = Math.min(Math.round((stat.val / stat.max) * 100), 100);
          return (
            <div key={stat.label} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400 font-medium">{stat.label}</span>
                <span className="text-white font-bold">
                  {stat.isPct ? `${stat.val.toFixed(1)}%` : stat.val.toFixed(2)}
                </span>
              </div>
              <div className="w-full h-2 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/80">
                <div
                  className="h-full bg-white transition-all duration-500 rounded-full"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
