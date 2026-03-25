import React from 'react';
import { useVault } from '../store/LeadContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useVault();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            onClick={() => removeToast(toast.id)}
            className={`
              flex items-center px-4 py-3 rounded-lg shadow-xl border cursor-pointer backdrop-blur-md
              ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-electric/10 border-electric/30 text-electric'}
            `}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 mr-3" />
            ) : (
              <Info className="w-5 h-5 mr-3" />
            )}
            <span className="font-medium">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
