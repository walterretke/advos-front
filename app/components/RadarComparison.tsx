'use client';

import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from 'recharts';
import { TargetPlayer, SimilarPlayer, PlayerMetrics } from '../services/api';

interface RadarComparisonProps {
  target: TargetPlayer & { metrics?: PlayerMetrics };
  candidate: SimilarPlayer;
}

export const RadarComparison: React.FC<RadarComparisonProps> = ({
  target,
  candidate,
}) => {
  // Normalize metrics to 0 - 100 relative scale for clean radar visualization
  const prepareChartData = () => {
    const cMetrics = candidate.metrics || ({} as PlayerMetrics);

    // Dynamic metrics or fallback defaults for target if unavailable in response
    const metricsList = [
      { key: 'goals_per90', label: 'Goals /90', scale: 1.0 },
      { key: 'assists_per90', label: 'Assists /90', scale: 0.8 },
      { key: 'xg_per90', label: 'xG /90', scale: 1.0 },
      { key: 'key_passes_per90', label: 'Key Passes', scale: 4.0 },
      { key: 'progressive_passes_per90', label: 'Prog Passes', scale: 10.0 },
      { key: 'shots_per90', label: 'Shots /90', scale: 5.0 },
      { key: 'pass_completion_pct', label: 'Pass Acc %', scale: 100.0 },
    ];

    return metricsList.map((m) => {
      const cVal = cMetrics[m.key as keyof PlayerMetrics] || 0;
      // Normalization cap to 100
      const normCandidate = Math.min(Math.round((cVal / m.scale) * 100), 100);

      // Estimate benchmark or relative metric comparison
      return {
        metric: m.label,
        [candidate.player_name]: normCandidate,
        rawCandidate: cVal,
      };
    });
  };

  const chartData = prepareChartData();

  return (
    <div className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-6 shadow-2xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-neutral-900 gap-4 mb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">
            Statistical Profile Comparison
          </span>
          <h2 className="text-xl font-extrabold text-white tracking-tight mt-0.5">
            {target.player_name} <span className="text-neutral-500 font-normal">vs</span> {candidate.player_name}
          </h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-white" />
            <span className="text-neutral-300 font-semibold">{candidate.player_name} ({candidate.similarity_percentage}%)</span>
          </div>
        </div>
      </div>

      <div className="w-full h-[360px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
            <PolarGrid stroke="#333333" strokeDasharray="3 3" />
            <PolarAngleAxis
              dataKey="metric"
              tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name={candidate.player_name}
              dataKey={candidate.player_name}
              stroke="#ffffff"
              fill="#ffffff"
              fillOpacity={0.25}
              strokeWidth={2}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0a0a',
                borderColor: '#262626',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '12px',
                fontFamily: 'monospace',
              }}
            />
            <Legend
              wrapperStyle={{
                fontSize: '12px',
                fontFamily: 'monospace',
                paddingTop: '10px',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
