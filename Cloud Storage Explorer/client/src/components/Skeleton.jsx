import React from 'react';

export const SkeletonCard = () => (
  <div className="glass-card p-4 animate-pulse">
    <div className="h-28 bg-white/5 rounded-xl mb-4" />
    <div className="h-4 bg-white/5 rounded-lg w-3/4 mb-2" />
    <div className="h-3 bg-white/5 rounded-lg w-1/2" />
  </div>
);

export const SkeletonRow = () => (
  <tr className="border-b border-white/5">
    {[...Array(5)].map((_, i) => (
      <td key={i} className="px-4 py-3">
        <div className="h-4 bg-white/5 rounded-lg animate-pulse" />
      </td>
    ))}
  </tr>
);

export const SkeletonStat = () => (
  <div className="glass-card p-5 animate-pulse">
    <div className="flex items-start justify-between">
      <div className="space-y-2">
        <div className="h-3 bg-white/5 rounded w-20" />
        <div className="h-7 bg-white/5 rounded w-16" />
      </div>
      <div className="w-11 h-11 bg-white/5 rounded-xl" />
    </div>
  </div>
);
