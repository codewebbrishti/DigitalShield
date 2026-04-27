import React from 'react';
import { Shield, Activity, Database, AlertTriangle, TrendingDown, Menu, Bell } from 'lucide-react';

export default function Layout({ children, activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'registry', label: 'Asset Registry', icon: Database },
    { id: 'tracker', label: 'Violation Tracker', icon: AlertTriangle },
    { id: 'revenue', label: 'Revenue Impact', icon: TrendingDown },
  ];

  return (
    <div className="flex h-screen bg-navy text-gray-200 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 glass-panel border-r border-y-0 border-l-0 flex flex-col z-20 shrink-0">
        <div className="p-6 flex items-center gap-3">
          <Shield className="w-8 h-8 text-electric" />
          <h1 className="text-xl font-display font-bold tracking-wider text-white">
            Digital<span className="text-electric">Shield</span>
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-electric/10 text-electric border border-electric/30 box-glow' 
                    : 'text-gray-400 hover:text-gray-200 hover:bg-navy-lighter'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-electric' : ''}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-4 m-4 rounded-lg bg-navy-lighter border border-gray-800 text-xs text-gray-400 text-center">
          v2.0.4 Security Ops Terminal
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Topbar / Alert Center */}
        <header className="h-16 glass-panel border-b border-x-0 border-t-0 flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-2">
            <Menu className="w-5 h-5 text-gray-400 lg:hidden cursor-pointer" />
            <h2 className="text-lg font-display font-semibold text-white truncate hidden md:block">
              {navItems.find(n => n.id === activeTab)?.label}
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-danger/10 px-4 py-1.5 rounded-full border border-danger/30 box-glow-danger animate-pulse">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-danger"></span>
              </span>
              <span className="text-sm font-medium text-danger">3 Critical Alerts</span>
            </div>
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-electric rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-navy-lighter border border-gray-700 flex items-center justify-center">
              <span className="text-xs font-bold font-display text-electric">JD</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6 md:p-8 relative z-0">
          {/* Subtle grid background effect */}
          <div className="absolute inset-0 pointer-events-none opacity-5" 
               style={{ backgroundImage: 'linear-gradient(theme("colors.electric.DEFAULT") 1px, transparent 1px), linear-gradient(90deg, theme("colors.electric.DEFAULT") 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          ></div>
          <div className="relative z-10 h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
