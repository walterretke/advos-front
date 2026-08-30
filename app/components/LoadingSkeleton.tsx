'use client';

import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 space-y-8 animate-pulse">
      {/* Target Player Banner Skeleton */}
      <div className="h-28 bg-neutral-900 border border-neutral-800 rounded-xl" />

      {/* Grid of Player Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 bg-neutral-900/60 border border-neutral-800 rounded-xl" />
        ))}
      </div>

      {/* Radar Comparison Skeleton */}
      <div className="h-[400px] bg-neutral-900/40 border border-neutral-800 rounded-xl" />
    </div>
  );
};
