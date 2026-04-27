import React from 'react';
import Badge from '../components/Badge';
import { violationsList } from '../data/mockData';
import { ExternalLink, ShieldOff, Search, Filter } from 'lucide-react';

export default function ViolationTracker() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-2">Violation Tracker</h2>
          <p className="text-gray-400">Monitor and take action against unauthorized media distribution.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search violations..." className="w-full bg-navy-lighter border border-gray-800 text-white text-sm rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-electric" />
          </div>
          <button className="bg-navy-lighter border border-gray-800 text-gray-300 hover:text-white px-3 py-2 rounded-lg flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">Filter</span>
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden border border-gray-800 pt-2">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-navy/80 text-gray-400 uppercase font-sans text-xs tracking-wider border-b border-gray-800">
              <tr>
                <th className="px-6 py-4 font-medium">Violation ID</th>
                <th className="px-6 py-4 font-medium">Asset Title</th>
                <th className="px-6 py-4 font-medium">Platform</th>
                <th className="px-6 py-4 font-medium">Similarity</th>
                <th className="px-6 py-4 font-medium">Date Detected</th>
                <th className="px-6 py-4 font-medium text-center">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {violationsList.map((violation) => (
                <tr key={violation.id} className="hover:bg-navy-lighter/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-300">{violation.id}</td>
                  <td className="px-6 py-4 text-white font-medium">
                    <div className="flex items-center gap-2">
                      <ShieldOff className={`w-4 h-4 ${violation.severity === 'Critical' ? 'text-danger' : 'text-gold'}`} />
                      <span className="truncate max-w-[200px]">{violation.assetTitle}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-300">{violation.platform}</span>
                      <a href={`https://${violation.url}`} target="_blank" rel="noreferrer" className="text-electric hover:text-white" title={violation.url}>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-navy border border-gray-800 rounded-full h-2 min-w-[60px]">
                        <div 
                          className={`h-2 rounded-full ${violation.similarity > 90 ? 'bg-danger' : 'bg-gold'}`} 
                          style={{ width: `${violation.similarity}%` }}
                        ></div>
                      </div>
                      <span className="font-mono text-xs">{violation.similarity}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-mono text-xs">{new Date(violation.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-center"><Badge type={violation.status} /></td>
                  <td className="px-6 py-4 text-right">
                    {violation.status === 'Active' ? (
                      <button className="bg-danger/10 hover:bg-danger text-danger hover:text-white border border-danger/30 hover:border-danger transition-colors text-xs font-bold py-1.5 px-3 rounded shadow-[0_0_10px_rgba(255,51,102,0.2)] hover:shadow-[0_0_15px_rgba(255,51,102,0.6)]">
                        ISSUE TAKEDOWN
                      </button>
                    ) : (
                      <span className="text-gray-500 font-mono text-xs tracking-wider uppercase">{violation.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
