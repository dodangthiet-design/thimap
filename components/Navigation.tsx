
import React from 'react';
import { AppScreen } from '../types';

interface NavigationProps {
  active: AppScreen;
  onSelect: (screen: AppScreen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ active, onSelect }) => {
  const items = [
    { id: AppScreen.HOME, icon: 'home', label: 'Trang chủ' },
    { id: AppScreen.VAULT, icon: 'shield', label: 'Hầm số' },
    { id: AppScreen.ASSISTANT, icon: 'smart_toy', label: 'Trợ lý AI' },
    { id: AppScreen.PROFILE, icon: 'person', label: 'Cá nhân' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#0B1120]/95 backdrop-blur-xl border-t border-white/5 z-50 flex justify-around items-center h-20 pb-4 px-6">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${
            active === item.id ? 'text-primary' : 'text-gray-500 hover:text-white'
          }`}
        >
          <span className={`material-symbols-outlined text-2xl ${active === item.id ? 'fill-1' : ''}`}>
            {item.icon}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          {active === item.id && (
            <div className="w-1 h-1 bg-primary rounded-full absolute -top-1"></div>
          )}
        </button>
      ))}
      <button 
        onClick={() => onSelect(AppScreen.CREATE_WILL)}
        className="absolute -top-8 left-1/2 -translate-x-1/2 size-16 rounded-full bg-gold shadow-[0_8px_25px_rgba(212,175,55,0.4)] flex items-center justify-center border-4 border-background-dark hover:scale-110 transition-transform active:scale-95"
      >
        <span className="material-symbols-outlined text-black font-bold text-3xl">add</span>
      </button>
    </nav>
  );
};

export default Navigation;
