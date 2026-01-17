
import React, { useState } from 'react';
import { AppScreen } from './types';
import Home from './screens/Home';
import Vault from './screens/Vault';
import Assistant from './screens/Assistant';
import Community from './screens/Community';
import Profile from './screens/Profile';
import Pricing from './screens/Pricing';
import MarketStats from './screens/MarketStats';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<AppScreen>(AppScreen.HOME);

  const renderScreen = () => {
    switch (activeScreen) {
      case AppScreen.HOME: return <Home onNavigate={setActiveScreen} />;
      case AppScreen.VAULT: return <Vault />;
      case AppScreen.ASSISTANT: return <Assistant />;
      case AppScreen.COMMUNITY: return <Community />;
      case AppScreen.PROFILE: return <Profile />;
      case AppScreen.PRICING: return <Pricing />;
      case AppScreen.MARKET_STATS: return <MarketStats onNavigate={setActiveScreen} />;
      default: return <Home onNavigate={setActiveScreen} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark overflow-hidden">
      <main className="flex-1 relative overflow-y-auto no-scrollbar">
        {renderScreen()}
      </main>
      <Navigation active={activeScreen} onSelect={setActiveScreen} />
    </div>
  );
};

export default App;
