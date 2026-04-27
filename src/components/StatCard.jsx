import React from 'react';

export default function StatCard({ title, value, icon: Icon, glowType = 'electric', prefix = '' }) {
  const glowClass = `box-glow${glowType !== 'electric' ? `-${glowType}` : ''}`;
  
  return (
    <div className={`glass-panel p-6 rounded-xl flex flex-col ${glowClass} hover:scale-105 transition-transform duration-300`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-gray-400 font-sans text-sm uppercase tracking-wider">{title}</h3>
        {Icon && <Icon className={`w-5 h-5 text-${glowType === 'danger' ? 'danger' : glowType === 'gold' ? 'gold' : 'electric'}`} />}
      </div>
      <div className="text-3xl font-display font-bold text-white tracking-tight">
        {prefix}{value}
      </div>
    </div>
  );
}
