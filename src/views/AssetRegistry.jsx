import React from 'react';
import Badge from '../components/Badge';
import { registeredAssets } from '../data/mockData';
import { UploadCloud, Fingerprint, Hexagon } from 'lucide-react';

export default function AssetRegistry() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-2">Asset Registry</h2>
          <p className="text-gray-400">Manage and protect your media assets with forensic watermarking and polygon blockchain immutability.</p>
        </div>
        <button className="bg-electric text-navy hover:bg-electric-hover font-bold py-2.5 px-5 rounded-lg flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(0,212,255,0.4)]">
          <UploadCloud className="w-5 h-5" />
          Register New Asset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-4">
        {registeredAssets.map(asset => (
          <div key={asset.id} className="glass-panel overflow-hidden rounded-xl flex flex-col group border border-gray-800 hover:border-electric/50 transition-colors">
            <div className="h-48 relative overflow-hidden bg-navy-lighter">
              <img src={asset.image} alt={asset.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
              <div className="absolute top-3 right-3">
                <Badge type={asset.status} />
              </div>
              <div className="absolute bottom-3 left-3 flex gap-2">
                <span className="px-2 py-1 bg-navy/80 text-white text-xs rounded border border-navy-lighter font-display font-bold">
                  {asset.league}
                </span>
                <span className="px-2 py-1 bg-navy/80 text-gray-300 text-xs rounded border border-navy-lighter font-mono">
                  {asset.id}
                </span>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-white mb-4 line-clamp-1">{asset.title}</h3>
              
              <div className="space-y-3 flex-1 flex flex-col justify-end text-sm">
                <div className="flex items-center gap-3 text-gray-400 bg-navy-lighter p-2 rounded">
                  <Fingerprint className="w-4 h-4 text-electric shrink-0" />
                  <span className="font-mono text-xs text-gray-300 truncate">{asset.watermarkId}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 bg-navy-lighter p-2 rounded">
                  <Hexagon className="w-4 h-4 text-electric shrink-0" />
                  <span className="font-mono text-xs text-electric truncate">{asset.blockchainHash}</span>
                </div>
                <div className="pt-2 text-xs text-gray-500 flex justify-between border-t border-gray-800 mt-2">
                  <span>Registered:</span>
                  <span className="font-mono">{new Date(asset.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
