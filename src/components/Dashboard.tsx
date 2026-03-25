import React, { useState, useMemo } from 'react';
import { useVault } from '../store/LeadContext';
import { LeadCard } from './LeadCard';
import { SideDrawer } from './SideDrawer';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { leads } = useVault();
  const [sortByRisk, setSortByRisk] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  // Sorting logic based on 'at risk' state
  const displayLeads = useMemo(() => {
    let sorted = [...leads];
    if (sortByRisk) {
      const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
      const now = Date.now();
      sorted.sort((a, b) => {
        const aRisk = (a.status === 'Cold' || a.status === 'Warm') && (now - a.lastStatusUpdate > THREE_DAYS) ? 1 : 0;
        const bRisk = (b.status === 'Cold' || b.status === 'Warm') && (now - b.lastStatusUpdate > THREE_DAYS) ? 1 : 0;
        
        // Secondary sort by equity value if both are at risk or not
        if (aRisk === bRisk) return 0;
        return bRisk - aRisk; // At risk leads float to the top
      });
    }
    return sorted;
  }, [leads, sortByRisk]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Active Pipeline</h2>
          <p className="text-gray-400">Manage and progress your opportunities.</p>
        </div>
        <button
          onClick={() => setSortByRisk(!sortByRisk)}
          className={`px-5 py-2.5 rounded-lg font-medium flex items-center transition-all ${
            sortByRisk 
              ? 'bg-amber-500/20 text-amber-500 border border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
              : 'bg-surface text-gray-300 border border-surfaceHover hover:border-gray-500 hover:text-white'
          }`}
        >
          <Filter className="w-4 h-4 mr-2" />
          {sortByRisk ? 'Sorted by Risk' : 'Sort by Risk'}
        </button>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {displayLeads.map((lead) => (
            <LeadCard 
              key={lead.id} 
              lead={lead} 
              onClick={() => setSelectedLeadId(lead.id)} 
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <SideDrawer 
        leadId={selectedLeadId} 
        onClose={() => setSelectedLeadId(null)} 
      />
    </div>
  );
};
