import React from 'react';
import { LayoutDashboard, Wallet, LineChart, Settings, Radio } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: LineChart, label: 'Market', active: false },
    { icon: Wallet, label: 'Portfolio', active: false },
    { icon: Radio, label: 'Signals', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className="w-20 lg:w-64 glass-panel m-4 mr-0 rounded-2xl flex flex-col items-center lg:items-start py-8 z-10 transition-all duration-300">
      <div className="mb-12 px-0 lg:px-6 w-full flex justify-center lg:justify-start">
        <div className="h-10 w-10 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="font-bold text-white text-xl">A</span>
        </div>
        <span className="ml-3 font-bold text-xl hidden lg:block tracking-wide">Aura.ai</span>
      </div>

      <nav className="flex-1 w-full space-y-2 px-2 lg:px-4">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center justify-center lg:justify-start p-3 lg:px-4 rounded-xl transition-all duration-200 group ${
              item.active
                ? 'bg-blue-500/20 text-blue-400 shadow-inner'
                : 'hover:bg-white/5 text-slate-400 hover:text-slate-100'
            }`}
          >
            <item.icon size={22} strokeWidth={item.active ? 2.5 : 2} />
            <span className={`ml-3 font-medium hidden lg:block ${item.active ? 'text-blue-400' : ''}`}>
              {item.label}
            </span>
            {item.active && (
              <div className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-auto w-full px-4 hidden lg:block">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/5 p-4 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"></div>
          <h4 className="font-bold text-sm mb-1">Pro Plan</h4>
          <p className="text-xs text-gray-400 mb-3">Get advanced AI signals</p>
          <button className="w-full py-2 text-xs font-bold bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/10">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
