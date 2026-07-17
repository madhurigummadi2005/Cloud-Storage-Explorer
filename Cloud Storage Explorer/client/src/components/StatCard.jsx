import React from 'react';

const StatCard = ({ icon: Icon, label, value, gradient, sub }) => (
  <div className="glass-card p-5 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-400 text-sm font-medium">{label}</p>
        <p className="text-white text-2xl font-bold mt-1">{value}</p>
        {sub && <p className="text-gray-500 text-xs mt-1">{sub}</p>}
      </div>
      <div className={`w-11 h-11 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
        <Icon className="text-white text-xl" />
      </div>
    </div>
  </div>
);

export default StatCard;
