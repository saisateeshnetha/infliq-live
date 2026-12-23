/**
 * @module views/components/common/MotionModal.tsx
 * Reusable global UI component (MotionModal).
 */
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MotionModalProps {
  open: boolean;
  onClose?: () => void;
  className?: string;
  children: ReactNode;
}

export function MotionModal({ open, onClose, className = '', children }: MotionModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
