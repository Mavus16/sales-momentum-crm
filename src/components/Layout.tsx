import React, { type ReactNode } from 'react';
import { VaultHeader } from './VaultHeader';
import { ToastContainer } from './ToastContainer';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-vault text-white font-sans selection:bg-electric selection:text-white">
      <VaultHeader />
      <main className="pt-32 pb-12 px-8 max-w-[1600px] mx-auto min-h-screen">
        {children}
      </main>
      <ToastContainer />
    </div>
  );
};
