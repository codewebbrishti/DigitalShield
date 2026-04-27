import React from 'react';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { ShieldAlert, EyeOff, IndianRupee, Gavel, Radio } from 'lucide-react';
import { statsOverview, mockAlerts, platformHeatmapData } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Assets Protected" value={statsOverview.totalAssetsProtected.toLocaleString()} icon={ShieldAlert} glowType="electric" />
        <StatCard title="Active Violations" value={statsOverview.activeViolations} icon={EyeOff} glowType="danger" />
        <StatCard title="Revenue at Risk" value={(statsOverview.revenueAtRisk / 10000000).toFixed(2) + ' Cr'} prefix="₹" icon={IndianRupee} glowType="gold" />
        <StatCard title="Takedowns Issued" value={statsOverview.takedownsIssued.toLocaleString()} icon={Gavel} glowType="electric" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        {/* Real-time Violation Feed */}
        <div className="lg:col-span-1 glass-panel rounded-xl p-6 flex flex-col h-full overflow-hidden">
          <div className="flex items-center justify-between mb-6 shrink-0">
            <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2">
              <Radio className="w-5 h-5 text-danger animate-pulse" />
              Live Detection Feed
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {mockAlerts.map(alert => (
              <div key={alert.id} className="p-4 rounded-lg bg-navy-lighter border border-gray-800 hover:border-gray-700 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <Badge type={alert.severity} />
                  <span className="text-xs text-gray-500 font-mono">{alert.time}</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed font-sans">
                  {alert.message}
                </p>
                <div className="mt-3 flex justify-end">
                  <button className="text-xs text-electric hover:text-white transition-colors uppercase tracking-wider font-semibold">Initiate Fast-track &rarr;</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Radar / Heatmap */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-6 flex flex-col h-full overflow-hidden">
          <h3 className="text-lg font-display font-semibold text-white mb-6 shrink-0">Violation Heatmap by Platform</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformHeatmapData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A2138" vertical={false} />
                <XAxis dataKey="platform" stroke="#6B7280" tick={{fill: '#9CA3AF', fontFamily: 'Inter'}} tickLine={false} />
                <YAxis stroke="#6B7280" tick={{fill: '#9CA3AF', fontFamily: 'Space Mono'}} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#1A2138'}}
                  contentStyle={{ backgroundColor: '#0A0F1E', borderColor: '#1A2138', fontFamily: 'Inter' }}
                  itemStyle={{ fontFamily: 'Space Mono', fontWeight: 'bold' }}
                />
                <Bar dataKey="violations" radius={[4, 4, 0, 0]}>
                  {platformHeatmapData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.severity === 'Critical' ? '#FF3366' : entry.severity === 'High' ? '#FFD700' : '#00D4FF'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
