export const statsOverview = {
  totalAssetsProtected: 124580,
  activeViolations: 342,
  revenueAtRisk: 84500000, // In Rupees
  takedownsIssued: 1205
};

export const revenueImpactData = [
  { name: 'Jan', IPL: 4000, ISL: 2400, PKL: 2400, BCCI: 1500 },
  { name: 'Feb', IPL: 3000, ISL: 1398, PKL: 2210, BCCI: 1800 },
  { name: 'Mar', IPL: 2000, ISL: 9800, PKL: 2290, BCCI: 2100 },
  { name: 'Apr', IPL: 2780, ISL: 3908, PKL: 2000, BCCI: 2500 },
  { name: 'May', IPL: 1890, ISL: 4800, PKL: 2181, BCCI: 3000 },
  { name: 'Jun', IPL: 2390, ISL: 3800, PKL: 2500, BCCI: 3200 },
  { name: 'Jul', IPL: 3490, ISL: 4300, PKL: 2100, BCCI: 4000 },
];

export const platformHeatmapData = [
  { platform: 'YouTube', violations: 150, severity: 'High' },
  { platform: 'Instagram', violations: 80, severity: 'Medium' },
  { platform: 'Telegram', violations: 250, severity: 'Critical' },
  { platform: 'Twitter/X', violations: 45, severity: 'Low' },
];

export const mockAlerts = [
  { id: 1, message: 'IPL 2026 Match 44 Unauthorized Stream detected on Telegram', severity: 'Critical', time: 'Just now' },
  { id: 2, message: 'BCCI Archive Footage clip posted on YouTube', severity: 'High', time: '2 mins ago' },
  { id: 3, message: 'ISL Highlights uncredited usage on Instagram Reels', severity: 'Medium', time: '15 mins ago' },
];

export const registeredAssets = [
  {
    id: 'AST-9921',
    title: 'IPL Final 2025 Winning Moment',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=200&auto=format&fit=crop', // Generic stadium proxy
    watermarkId: 'wm-8x7a-9k21',
    blockchainHash: '0x8f2d...4a9c',
    timestamp: '2025-05-29 22:45:00',
    status: 'Protected',
    league: 'IPL'
  },
  {
    id: 'AST-9922',
    title: 'PKL Season 10 Eliminator Raid',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=200&auto=format&fit=crop', // Generic sports proxy
    watermarkId: 'wm-3b1v-8m54',
    blockchainHash: '0x3a1b...9d8e',
    timestamp: '2025-10-15 20:10:00',
    status: 'Violated',
    league: 'PKL'
  },
  {
    id: 'AST-9923',
    title: 'ISL Derby Goal Highlights',
    image: 'https://images.unsplash.com/photo-1518091043644-c1d44570a2c1?q=80&w=200&auto=format&fit=crop',
    watermarkId: 'wm-5k9p-2z11',
    blockchainHash: '0x5c4f...2b1a',
    timestamp: '2025-11-20 19:30:00',
    status: 'Under Review',
    league: 'ISL'
  },
];

export const violationsList = [
  { id: 'V-1001', assetTitle: 'IPL Final 2025 Winning Moment', platform: 'Telegram', url: 't.me/ipl_live_free', similarity: 98, date: '2026-04-07 14:20:00', status: 'Active', severity: 'Critical' },
  { id: 'V-1002', assetTitle: 'BCCI Ind vs Aus Day 3 Highlights', platform: 'YouTube', url: 'youtube.com/watch?v=fake123', similarity: 85, date: '2026-04-07 10:15:00', status: 'Takedown Issued', severity: 'High' },
  { id: 'V-1003', assetTitle: 'ISL Derby Goal', platform: 'Instagram', url: 'instagram.com/p/football_fan_99', similarity: 72, date: '2026-04-06 18:45:00', status: 'Under Review', severity: 'Medium' },
  { id: 'V-1004', assetTitle: 'PKL Final Raid', platform: 'Twitter/X', url: 'x.com/sports_pirate', similarity: 91, date: '2026-04-06 20:10:00', status: 'Active', severity: 'High' },
  { id: 'V-1005', assetTitle: 'IPL 2026 Match 44 Stream', platform: 'Telegram', url: 't.me/sports_hd_streams', similarity: 100, date: '2026-04-07 15:00:00', status: 'Active', severity: 'Critical' },
];
