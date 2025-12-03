import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import OnboardingModal from './components/OnboardingModal';
import Overview from './screens/Overview';
import SpendInsights from './screens/SpendInsights';
import Goals from './screens/Goals';
import BuyVsWait from './screens/BuyVsWait';
import AIChat from './screens/AIChat';
import { TabType } from './types';
import { mockTransactions, mockGoals, monthlyForecasts } from './mockData';
import { getCategoryBreakdown, getCurrentMonthTransactions } from './utils/calculations';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [showOnboarding, setShowOnboarding] = useState(true);

  const currentMonthTransactions = getCurrentMonthTransactions(mockTransactions);
  const categoryBreakdown = getCategoryBreakdown(currentMonthTransactions);
  const currentForecast = monthlyForecasts[0];

  const essentials = (categoryBreakdown.Rent || 0) + (categoryBreakdown.Bills || 0);
  const fixedSavings = categoryBreakdown.Investments || 0;
  const safeToSpend = currentForecast.projectedIncome - essentials - fixedSavings - 10000;

  const handleOnboardingComplete = (_data: any) => {
    setShowOnboarding(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview transactions={mockTransactions} />;
      case 'insights':
        return <SpendInsights transactions={mockTransactions} />;
      case 'goals':
        return <Goals goals={mockGoals} safeToSpend={safeToSpend} />;
      case 'buyvsWait':
        return <BuyVsWait safeToSpend={safeToSpend} />;
      case 'chat':
        return <AIChat transactions={mockTransactions} safeToSpend={safeToSpend} />;
      default:
        return <Overview transactions={mockTransactions} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {showOnboarding && <OnboardingModal onComplete={handleOnboardingComplete} />}

      <Navbar
        onMenuClick={() => setSidebarOpen(true)}
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
      />

      <div className="flex">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] mx-auto w-full">
          <div className="animate-fadeIn">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
