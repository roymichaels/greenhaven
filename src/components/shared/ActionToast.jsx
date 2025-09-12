import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info, XCircle, X } from 'lucide-react';

const icons = {
  success: <CheckCircle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
  error: <XCircle className="w-5 h-5" />,
};

const colors = {
  success: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white',
  info: 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white',
  error: 'bg-gradient-to-r from-red-500 to-rose-600 text-white',
};

export default function ActionToast({ toast, onClose }) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  return (
    <div className="fixed top-5 right-5 z-[100]">
      <AnimatePresence>
        {toast && (
          <motion.div
            layout
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className={`glass-card flex items-center gap-4 p-4 pr-10 rounded-2xl shadow-2xl max-w-sm glow-effect relative border-0 ${colors[toast.type] || colors.info}`}
          >
            {icons[toast.type] || icons.info}
            <p className="font-semibold text-base">{toast.message}</p>
            <button
              onClick={onClose}
              className="absolute top-1/2 -translate-y-1/2 right-2 p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}