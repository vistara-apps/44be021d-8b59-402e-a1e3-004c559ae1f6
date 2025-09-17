'use client';

import { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto bg-surface min-h-screen shadow-lg">
        {children}
      </div>
    </div>
  );
}
