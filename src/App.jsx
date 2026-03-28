import { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import DashboardView from './views/DashboardView';

function App() {
  const [activeTab, setActiveTab] = useState('Tổng Hợp');

  const renderContent = () => {
    switch(activeTab) {
      case 'Tổng Hợp':
        return <DashboardView />;
      default:
        return (
          <div className="placeholder-view layout-fade-in" style={{ padding: '60px 20px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '12px', boxShadow: 'var(--box-shadow)' }}>
            <h2 style={{ color: 'var(--primary)', marginBottom: '8px' }}>{activeTab}</h2>
            <p style={{ color: 'var(--text-light)' }}>Tính năng này đang được phát triển...</p>
          </div>
        );
    }
  };

  return (
    <>
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="app-container" style={{ marginTop: '24px' }}>
        {renderContent()}
      </main>
    </>
  );
}

export default App;
