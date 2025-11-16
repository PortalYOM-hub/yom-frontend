
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TechnicalVisitForm from './components/TechnicalVisitForm';
import AdminDashboard from './components/AdminDashboard';
import LeadCaptureForm from './components/LeadCaptureForm';
import InstallationChecklist from './components/InstallationChecklist';

export type View = 'dashboard' | 'lead' | 'visit' | 'install' | 'admin';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'lead':
        return <LeadCaptureForm />;
      case 'visit':
        return <TechnicalVisitForm />;
      case 'install':
        return <InstallationChecklist />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-yom-bg-dark text-yom-text-light font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
