import React from 'react';
import CryptoCard from './CryptoCard';
import TradingBotControl from './TradingBotControl';

const Dashboard = ({ crypto, stocks }) => {
  return (
    <div className="space-y-6 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">Crypto AI Analysis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {crypto.map((coin) => (
                <CryptoCard key={coin.symbol} asset={coin} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Major Indices & Stocks</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stocks.map((stock) => (
                <CryptoCard key={stock.symbol} asset={stock} compact={true} />
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <TradingBotControl />

          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-lg font-bold mb-4">Market Sentiment</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Fear & Greed</span>
                <span className="text-green-400">Greed (65)</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-sm text-gray-400">
                AI detects a bullish trend in the crypto sector, driven by institutional adoption news.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
