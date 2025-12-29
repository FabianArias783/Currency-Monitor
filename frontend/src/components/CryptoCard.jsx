import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';

const CryptoCard = ({ asset, compact = false }) => {
  const isPositive = asset.change_24h >= 0;
  const analysis = asset.analysis || { score: 50, signal: 'NEUTRAL', reasons: [] };

  // Format history for chart
  const chartData = asset.history ? asset.history.map(h => ({
    price: h.close
  })) : [];

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-400';
    if (score <= 30) return 'text-red-400';
    return 'text-yellow-400';
  };

  return (
    <div className="glass-card p-4 rounded-xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-lg">{asset.symbol}</h3>
          <p className="text-sm opacity-70">
            ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
        <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span className="font-mono text-sm">{asset.change_24h.toFixed(2)}%</span>
        </div>
      </div>

      {!compact && (
        <div className="mb-4 h-16 w-full opacity-50">
           <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`gradient-${asset.symbol}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isPositive ? "#4ade80" : "#f87171"} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={isPositive ? "#4ade80" : "#f87171"} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <YAxis hide domain={['auto', 'auto']} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={isPositive ? "#4ade80" : "#f87171"}
                fill={`url(#gradient-${asset.symbol})`}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="border-t border-white/10 pt-3 mt-2">
        <div className="flex justify-between items-center">
          <span className="text-xs uppercase tracking-wider opacity-60">AI Signal</span>
          <span className={`font-bold text-sm ${getScoreColor(analysis.score)}`}>
            {analysis.signal} ({analysis.score})
          </span>
        </div>
        {!compact && analysis.reasons && analysis.reasons.length > 0 && (
          <p className="text-xs text-gray-400 mt-1 truncate">
            {analysis.reasons[0]}
          </p>
        )}
      </div>
    </div>
  );
};

export default CryptoCard;
