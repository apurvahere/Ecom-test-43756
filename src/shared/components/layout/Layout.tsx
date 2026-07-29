import React, { type ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';

import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA]">
      <Toaster position="top-center" />
      <Header />
      <main className="flex-1 w-full mx-auto">{children}</main>
    </div>
  );
};
