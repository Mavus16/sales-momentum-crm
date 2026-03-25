import React, { useMemo } from 'react';
import { useVault, STATUS_EQUITY_VALUES } from '../store/LeadContext';
import { AnimatedCounter } from './AnimatedCounter';
import { ShieldAlert, TrendingUp } from 'lucide-react';

export const VaultHeader: React.FC = () => {
  const { unrealizedEarnings, realizedEarnings, leads } = useVault();

  // Calculate 'at risk' based on Cold or Warm for > 3 days
  const atRiskAmount = useMemo(() => {
    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    return leads
      .filter((l) => (l.status === 'Cold' || l.status === 'Warm') && (now - l.lastStatusUpdate > THREE_DAYS))
      .reduce((sum, l) => sum + STATUS_EQUITY_VALUES[l.status], 0);
  }, [leads]);

  return (
    <header className="fixed top-0 left-0 right-0 h-24 bg-vault/90 backdrop-blur-md border-b border-surfaceHover z-40 flex items-center px-8 shadow-2xl">
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-xl font-medium text-gray-400 mb-1 tracking-wider uppercase text-sm">Unrealized Earnings (The Vault)</h1>
        <div className="text-4xl font-bold text-electric flex items-center space-x-4">
          <AnimatedCounter value={unrealizedEarnings} />
          {atRiskAmount > 0 && (
            <div className="flex items-center text-sm font-medium text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-full ml-4 border border-amber-500/20">
              <ShieldAlert className="w-4 h-4 mr-2" />
              <span>₹{atRiskAmount.toLocaleString('en-IN')} at risk (Needs Follow-up)</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex flex-col items-end justify-center">
        <h2 className="text-sm font-medium text-gray-400 mb-1 tracking-wider uppercase">Realized Income</h2>
        <div className="text-2xl font-bold text-emerald-500 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2" />
          <AnimatedCounter value={realizedEarnings} />
        </div>
      </div>
    </header>
  );
};
