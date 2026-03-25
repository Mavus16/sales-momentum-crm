import React, { createContext, useContext, useState, useMemo, type ReactNode } from 'react';
import confetti from 'canvas-confetti';

export type LeadStatus = 'New' | 'Cold' | 'Warm' | 'Hot' | 'Prospect' | 'Won';

export interface LeadFormData {
  budget?: string;
  timeline?: string;
  painPoints?: string;
  location?: string;
  decisionMaker?: string;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  status: LeadStatus;
  lastStatusUpdate: number;
  formData: LeadFormData;
}

export const STATUS_EQUITY_VALUES: Record<LeadStatus, number> = {
  New: 500,
  Cold: 1000,
  Warm: 3000,
  Hot: 5000,
  Prospect: 8500,
  Won: 10000,
};

export const STATUS_ORDER: LeadStatus[] = ['New', 'Cold', 'Warm', 'Hot', 'Prospect', 'Won'];

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info';
}

interface VaultContextType {
  leads: Lead[];
  unrealizedEarnings: number;
  realizedEarnings: number;
  updateLeadStatus: (id: string, newStatus: LeadStatus) => void;
  magicFillLead: (id: string, formData: LeadFormData) => void;
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'info') => void;
  removeToast: (id: string) => void;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Arjun Mehta', company: 'TechNova', status: 'New', lastStatusUpdate: Date.now(), formData: {} },
  { id: '2', name: 'Priya Sharma', company: 'Global Solutions', status: 'Warm', lastStatusUpdate: Date.now() - 86400000 * 2, formData: {} },
  { id: '3', name: 'Rahul Patel', company: 'InnovateX', status: 'Cold', lastStatusUpdate: Date.now() - 86400000 * 5, formData: {} },
  { id: '4', name: 'Neha Gupta', company: 'CloudSync', status: 'Prospect', lastStatusUpdate: Date.now(), formData: {} },
  { id: '5', name: 'Vikram Singh', company: 'DataFlow', status: 'Hot', lastStatusUpdate: Date.now(), formData: {} },
  { id: '6', name: 'Anjali Desai', company: 'SecureNet', status: 'New', lastStatusUpdate: Date.now(), formData: {} },
];

export const VaultProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateLeadStatus = (id: string, newStatus: LeadStatus) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id === id) {
          const oldIndex = STATUS_ORDER.indexOf(lead.status);
          const newIndex = STATUS_ORDER.indexOf(newStatus);
          
          if (newIndex > oldIndex) {
            const addedValue = STATUS_EQUITY_VALUES[newStatus] - STATUS_EQUITY_VALUES[lead.status];
            if (newStatus === 'Won') {
              confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 }
              });
              addToast(`Deal closed! +₹${STATUS_EQUITY_VALUES[newStatus].toLocaleString('en-IN')} moved to realized!`, 'success');
            } else {
              addToast(`+₹${addedValue.toLocaleString('en-IN')} added to potential earnings`, 'success');
            }
          }
          return { ...lead, status: newStatus, lastStatusUpdate: Date.now() };
        }
        return lead;
      })
    );
  };

  const magicFillLead = (id: string, formData: LeadFormData) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, formData } : lead))
    );
    addToast('Magic Summary applied!', 'info');
  };

  const unrealizedEarnings = useMemo(() => {
    return leads
      .filter((l) => l.status !== 'Won')
      .reduce((sum, lead) => sum + STATUS_EQUITY_VALUES[lead.status], 0);
  }, [leads]);

  const realizedEarnings = useMemo(() => {
    return leads
      .filter((l) => l.status === 'Won')
      .reduce((sum, lead) => sum + STATUS_EQUITY_VALUES[lead.status], 0);
  }, [leads]);

  return (
    <VaultContext.Provider
      value={{
        leads,
        unrealizedEarnings,
        realizedEarnings,
        updateLeadStatus,
        magicFillLead,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </VaultContext.Provider>
  );
};

export const useVault = () => {
  const context = useContext(VaultContext);
  if (context === undefined) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return context;
};
