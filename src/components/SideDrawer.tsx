import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVault } from '../store/LeadContext';
import { X, Sparkles, MessageCircle, Send } from 'lucide-react';

interface SideDrawerProps {
  leadId: string | null;
  onClose: () => void;
}

const STAGGER_DELAY = 0.15;

export const SideDrawer: React.FC<SideDrawerProps> = ({ leadId, onClose }) => {
  const { leads, magicFillLead } = useVault();
  const [isFilling, setIsFilling] = useState(false);
  const [filledFields, setFilledFields] = useState<number>(0);

  const lead = leads.find((l) => l.id === leadId);

  // Reset state on open
  useEffect(() => {
    if (leadId) {
      setFilledFields(0);
      setIsFilling(false);
    }
  }, [leadId]);

  if (!lead) return null;

  const hasFormData = Object.keys(lead.formData || {}).length > 0;

  const handleMagicFill = () => {
    if (hasFormData || isFilling) return;
    
    setIsFilling(true);
    
    // Simulate AI parsing delay
    setTimeout(() => {
      // Staggered reveal of form fields
      const intervals = [1, 2, 3, 4, 5];
      intervals.forEach((i, index) => {
        setTimeout(() => {
          setFilledFields(i);
        }, index * STAGGER_DELAY * 1000);
      });

      // Finally save to context
      setTimeout(() => {
        magicFillLead(lead.id, {
          budget: '₹4,50,000',
          timeline: 'Q3 2024',
          painPoints: 'Current system is too manual and lacks visibility. Needs better reporting.',
          location: 'Mumbai, India',
          decisionMaker: 'CFO (Pending Approval)'
        });
        setIsFilling(false);
      }, intervals.length * STAGGER_DELAY * 1000 + 300);
    }, 800);
  };

  const getWhatsAppNudge = () => {
    if (lead.status === 'New') return `Hi ${lead.name}, received your inquiry about TechNova. When is a good time for a quick 5-min chat?`;
    if (lead.status === 'Cold') return `Hi ${lead.name}, checking in on your evaluation. Did you need any further specs to make a decision?`;
    if (lead.status === 'Prospect') return `Hi ${lead.name}, great news! The final terms for ${lead.company} are approved. Ready to proceed?`;
    return `Hi ${lead.name}, following up on our last conversation regarding your ${lead.formData?.timeline || 'timeline'} plans. Any updates?`;
  };

  const renderField = (index: number, label: string, value?: string, mockValue?: string) => {
    const isVisible = hasFormData || filledFields >= index;
    const isJustFilled = !hasFormData && filledFields >= index;

    return (
      <div className="mb-4">
        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">{label}</label>
        <motion.div
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: isVisible ? 1 : 0.3, y: isVisible ? 0 : 10, filter: isVisible ? 'blur(0px)' : 'blur(4px)' }}
          transition={{ duration: 0.4 }}
          className={`w-full p-3 rounded bg-surface border ${isVisible ? 'border-surfaceHover text-white' : 'border-transparent text-gray-600'} ${isJustFilled ? 'ring-1 ring-electric/50' : ''}`}
        >
          {isVisible ? (value || mockValue) : (isFilling && !isVisible ? 'Thinking...' : 'Not provided')}
        </motion.div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {leadId && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-vault/80 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-surfaceHover border-l border-white/5 z-50 flex flex-col shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="p-6 border-b border-surface flex justify-between items-start sticky top-0 bg-surfaceHover/95 backdrop-blur z-10">
              <div>
                <h2 className="text-xl font-bold flex items-center text-white">
                  {lead.name}
                  <span className="ml-3 text-xs px-2 py-1 rounded bg-electric/20 text-electric uppercase tracking-wider">
                    {lead.status}
                  </span>
                </h2>
                <p className="text-gray-400 text-sm mt-1">{lead.company}</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 -mr-2 text-gray-400 hover:text-white hover:bg-surface rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              
              {/* Magic Fill Section */}
              <div className="flex justify-between items-center mb-6 border border-electric/30 bg-electric/5 rounded-lg p-4">
                <div>
                  <h3 className="text-sm font-semibold text-electric flex items-center">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Magic Profiling
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">AI parsed from email thread</p>
                </div>
                {!hasFormData && (
                  <button
                    onClick={handleMagicFill}
                    disabled={isFilling}
                    className="px-4 py-2 bg-electric text-white rounded font-medium text-sm flex items-center hover:bg-electric/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isFilling ? (
                      <span className="animate-pulse">Parsing...</span>
                    ) : (
                      'Auto-Fill'
                    )}
                  </button>
                )}
              </div>

              {/* Form Fields */}
              <div className="flex-1">
                {renderField(1, 'Budget', lead.formData?.budget, '₹4,50,000')}
                {renderField(2, 'Timeline', lead.formData?.timeline, 'Q3 2024')}
                {renderField(3, 'Location', lead.formData?.location, 'Mumbai, India')}
                {renderField(4, 'Decision Maker', lead.formData?.decisionMaker, 'CFO (Pending Approval)')}
                
                <div className="mb-4">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">Pain Points</label>
                  <motion.div
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ 
                      opacity: (hasFormData || filledFields >= 5) ? 1 : 0.3, 
                      y: (hasFormData || filledFields >= 5) ? 0 : 10, 
                      filter: (hasFormData || filledFields >= 5) ? 'blur(0px)' : 'blur(4px)' 
                    }}
                    transition={{ duration: 0.4 }}
                    className={`w-full p-3 rounded bg-surface border min-h-[80px] ${
                      (hasFormData || filledFields >= 5) ? 'border-surfaceHover text-white' : 'border-transparent text-gray-600'
                    } ${(!hasFormData && filledFields >= 5) ? 'ring-1 ring-electric/50' : ''}`}
                  >
                    {(hasFormData || filledFields >= 5) 
                      ? (lead.formData?.painPoints || 'Current system is too manual and lacks visibility. Needs better reporting.') 
                      : (isFilling ? 'Thinking...' : 'Not provided')}
                  </motion.div>
                </div>
              </div>

              {/* WhatsApp Nudge Contextual Action */}
              <div className="mt-8 pt-6 border-t border-surface">
                <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                  <MessageCircle className="w-4 h-4 mr-2 text-emerald-500" />
                  Recommended Action
                </h4>
                <div className="bg-vault border border-surfaceHover rounded-lg p-4">
                  <p className="text-sm text-gray-300 italic mb-4">
                    "{getWhatsAppNudge()}"
                  </p>
                  <button className="w-full py-2.5 bg-[#25D366] hover:bg-[#20BE5B] text-white rounded-lg font-medium flex items-center justify-center transition-colors">
                    <Send className="w-4 h-4 mr-2" />
                    Send WhatsApp Nudge
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
