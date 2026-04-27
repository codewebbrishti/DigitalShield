import React from 'react';

const colors = {
  Protected: 'bg-success/20 text-success border-success/30',
  Violated: 'bg-danger/20 text-danger border-danger/30',
  'Under Review': 'bg-gold/20 text-gold border-gold/30',
  Critical: 'bg-danger/20 text-danger border-danger/30',
  High: 'bg-gold/20 text-gold border-gold/30',
  Medium: 'bg-electric/20 text-electric border-electric/30',
  Low: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
  Active: 'bg-danger/20 text-danger border-danger/30',
  'Takedown Issued': 'bg-success/20 text-success border-success/30'
};

export default function Badge({ type, children }) {
  const colorClass = colors[type] || colors.Low;
  return (
    <span className={`px-2 py-1 text-xs font-mono rounded-md border text-center ${colorClass}`}>
      {children || type}
    </span>
  );
}
