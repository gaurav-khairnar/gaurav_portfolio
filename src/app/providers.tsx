'use client';

import { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import SmoothScrollProvider from '@/components/providers/smooth-scroll-provider';
import CustomCursor from '@/components/ui/custom-cursor';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <div className="noise-overlay" aria-hidden="true" />
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(17, 24, 39, 0.9)',
            color: '#EAF2FF',
            border: '1px solid rgba(0, 209, 255, 0.2)',
            backdropFilter: 'blur(12px)',
            borderRadius: '12px',
          },
        }}
      />
    </SmoothScrollProvider>
  );
}
