import React from 'react';
import { revenueImpactData } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function RevenueImpact() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-white mb-2">Revenue Impact Dashboard</h2>
        <p className="text-gray-400">Estimated value loss over time segmented by sports league.</p>
      </div>

      <div className="glass-panel p-6 rounded-xl border border-gray-800 h-[500px] flex flex-col">
        <h3 className="text-lg font-display font-semibold text-white mb-6">Cumulative Revenue Loss Timeline (₹ Thousands)</h3>
        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueImpactData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIPL" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorISL" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFD700" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPKL" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF3366" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#FF3366" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#6B7280" tick={{fill: '#9CA3AF', fontFamily: 'Inter'}} />
              <YAxis stroke="#6B7280" tick={{fill: '#9CA3AF', fontFamily: 'Space Mono'}} />
              <CartesianGrid strokeDasharray="3 3" stroke="#1A2138" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0A0F1E', borderColor: '#1A2138', fontFamily: 'Inter' }}
                itemStyle={{ fontFamily: 'Space Mono', fontWeight: 'bold' }}
              />
              <Legend wrapperStyle={{ fontFamily: 'Inter', paddingTop: '20px' }} />
              <Area type="monotone" dataKey="IPL" stroke="#00D4FF" fillOpacity={1} fill="url(#colorIPL)" />
              <Area type="monotone" dataKey="ISL" stroke="#FFD700" fillOpacity={1} fill="url(#colorISL)" />
              <Area type="monotone" dataKey="PKL" stroke="#FF3366" fillOpacity={1} fill="url(#colorPKL)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
