import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Pause, RefreshCw } from 'lucide-react';

const TradingBotControl = () => {
  const [active, setActive] = useState(false);
  const [portfolio, setPortfolio] = useState({ USDT: 0, holdings: {} });

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/bot/portfolio');
      setPortfolio(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleBot = async () => {
    try {
      await axios.post(`http://127.0.0.1:8000/bot/toggle?active=${!active}`);
      setActive(!active);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchPortfolio();
    const interval = setInterval(fetchPortfolio, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500">
            Auto Trader (Paper)
          </h3>
          <p className="text-xs text-gray-400">AI Executing Trades in Simulation Mode</p>
        </div>
        <button
          onClick={toggleBot}
          className={`p-3 rounded-full transition-all shadow-lg flex items-center space-x-2 px-6 ${
            active
              ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 ring-1 ring-red-500/50'
              : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 ring-1 ring-emerald-500/50'
          }`}
        >
          {active ? <><Pause size={18} /> <span>STOP</span></> : <><Play size={18} /> <span>START</span></>}
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between p-3 bg-white/5 rounded-lg border border-white/5">
          <span className="opacity-70">Total Balance</span>
          <span className="font-mono font-bold">${portfolio.USDT.toFixed(2)}</span>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-semibold opacity-70">Active Holdings</h4>
          {Object.entries(portfolio.holdings).length === 0 ? (
            <p className="text-xs text-center p-4 italic opacity-50">No active positions</p>
          ) : (
            Object.entries(portfolio.holdings).map(([symbol, amount]) => (
              <div key={symbol} className="flex justify-between text-sm">
                <span>{symbol}</span>
                <span className="font-mono opacity-80">{amount.toFixed(4)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TradingBotControl;
