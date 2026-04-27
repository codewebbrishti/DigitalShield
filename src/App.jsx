import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import AssetRegistry from './views/AssetRegistry';
import ViolationTracker from './views/ViolationTracker';
import RevenueImpact from './views/RevenueImpact';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'registry':
        return <AssetRegistry />;
      case 'tracker':
        return <ViolationTracker />;
      case 'revenue':
        return <RevenueImpact />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;
