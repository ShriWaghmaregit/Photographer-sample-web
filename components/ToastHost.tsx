'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Info, AlertCircle, X } from 'lucide-react';
import { useDemoStore } from '@/lib/store/DemoStoreProvider';

export function ToastHost() {
  const { toasts, dismissToast } = useDemoStore();

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none no-print"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 rounded-md border border-[#EAE4DA] bg-[#191919] px-4 py-3 text-sm text-[#F8F6F1] shadow-lg"
          >
            {toast.tone === 'success' && <Check className="h-4 w-4 text-[#B89A69] shrink-0" />}
            {toast.tone === 'warning' && <AlertCircle className="h-4 w-4 text-[#B89A69] shrink-0" />}
            {(!toast.tone || toast.tone === 'neutral') && <Info className="h-4 w-4 text-[#B89A69] shrink-0" />}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#F8F6F1]/70 hover:text-white transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
