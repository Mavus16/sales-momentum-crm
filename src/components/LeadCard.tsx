import React, { useMemo } from 'react';
import { type Lead, STATUS_ORDER, useVault, STATUS_EQUITY_VALUES } from '../store/LeadContext';
import { cn } from '../utils';
import { motion } from 'framer-motion';
import { Clock, User } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
  onClick: () => void;
}

export const LeadCard: React.FC<LeadCardProps> = ({ lead, onClick }) => {
  const { updateLeadStatus } = useVault();

  const isAtRisk = useMemo(() => {
    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    return (lead.status === 'Cold' || lead.status === 'Warm') && (now - lead.lastStatusUpdate > THREE_DAYS);
  }, [lead.status, lead.lastStatusUpdate]);

  const currentStatusIndex = STATUS_ORDER.indexOf(lead.status);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "bg-surface rounded-xl p-5 border cursor-pointer transition-shadow shadow-lg flex flex-col justify-between h-56",
        isAtRisk ? "border-amber-500/50 animate-amber-pulse shadow-amber-500/10" : "border-surfaceHover hover:border-electric/50"
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-lg text-white mb-1 flex items-center">
            <User className="w-4 h-4 mr-2 text-gray-400" />
            {lead.name}
          </h3>
          <p className="text-gray-400 text-sm">{lead.company}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Equity Value</p>
          <p className={cn(
            "text-lg font-bold",
            lead.status === 'Won' ? "text-emerald-500" : "text-electric"
          )}>
            ₹{STATUS_EQUITY_VALUES[lead.status].toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {isAtRisk && (
        <div className="flex items-center text-xs text-amber-500 mb-4 bg-amber-500/10 w-fit px-2 py-1 rounded">
          <Clock className="w-3 h-3 mr-1" />
          Value leaking - Needs follow up
        </div>
      )}

      {/* spacer */}
      <div className="flex-1" />

      {/* Progress Bar (Clickable) */}
      <div className="mt-auto pt-4 border-t border-surfaceHover" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between mb-2">
          {STATUS_ORDER.map((status, index) => {
            const isCompleted = index <= currentStatusIndex;
            const isCurrent = index === currentStatusIndex;
            
            return (
              <button
                key={status}
                onClick={() => updateLeadStatus(lead.id, status)}
                disabled={lead.status === 'Won' && index < currentStatusIndex}
                className="group relative flex flex-col items-center flex-1"
              >
                <div className={cn(
                  "h-2 w-full mx-1 rounded-full transition-colors duration-300",
                  isCompleted ? (status === 'Won' ? 'bg-emerald-500' : 'bg-electric') : 'bg-gray-700',
                  "group-hover:opacity-80",
                  isCurrent && "ring-2 ring-offset-2 ring-offset-surface ring-electric"
                )} />
                <span className={cn(
                  "text-[10px] uppercase font-bold tracking-wider mt-2 transition-colors",
                  isCurrent ? (status === 'Won' ? 'text-emerald-500' : 'text-electric') : 'text-gray-500',
                  "group-hover:text-gray-300"
                )}>
                  {status}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
