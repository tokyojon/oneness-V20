import React from 'react';
import { useNavigate } from 'react-router-dom';

interface NavigationProps {
  activeTab: 'family' | 'dashboard' | 'marketplace' | 'wallet' | 'tasks' | 'community' | 'profile' | 'settings' | 'system';
}

const Navigation: React.FC<NavigationProps> = ({ activeTab }) => {
  const navigate = useNavigate();

  const tabs = [
    { id: 'family', label: 'つながり (Connections)', icon: 'diversity_1', path: '/family' },
    { id: 'dashboard', label: 'ハブ (Hub)', icon: 'auto_awesome_motion', path: '/dashboard' },
    { id: 'marketplace', label: 'マーケット (Market)', icon: 'storefront', path: '/marketplace' },
    { id: 'wallet', label: 'ウォレット (Wallet)', icon: 'account_balance_wallet', path: '/wallet' },
    { id: 'tasks', label: 'タスク (Tasks)', icon: 'spa', path: '/tasks' },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex justify-between items-center bg-[#faf9f6]/70 backdrop-blur-[24px] w-[92%] max-w-lg rounded-[3rem] px-6 py-3 shadow-[0_48px_48px_rgba(26,28,26,0.06)] border border-white/40">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => navigate(tab.path)}
          className={`flex flex-col items-center justify-center transition-all duration-500 rounded-full ${
            activeTab === tab.id 
              ? 'bg-primary text-white w-12 h-12 scale-110 shadow-lg' 
              : 'text-[#4d463c] opacity-60 hover:opacity-100 hover:scale-110 p-2'
          }`}
        >
          <span className={`material-symbols-outlined text-2xl ${activeTab === tab.id ? 'fill-current' : ''}`} style={activeTab === tab.id ? { fontVariationSettings: "'FILL' 1" } : {}}>
            {tab.icon}
          </span>
          {activeTab !== tab.id && (
            <span className="font-headline text-[8px] font-bold uppercase tracking-widest mt-0.5">{tab.label}</span>
          )}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
