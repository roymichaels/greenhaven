import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Lock } from 'lucide-react';

// This is NOT secure. In a real app, this would be a backend call.
const ADMIN_PASSWORD = "greenhaven420";

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setError('');
      onLoginSuccess();
      onClose();
    } else {
      setError('Incorrect password. Access denied.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-4 backdrop-blur-lg"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-zinc-900 border border-[var(--primary-accent)]/20 rounded-2xl max-w-sm w-full shadow-2xl p-8"
          >
            <Button onClick={onClose} variant="ghost" size="icon" className="absolute top-4 right-4 text-zinc-400 hover:text-white hover:bg-zinc-800">
              <X className="w-5 h-5" />
            </Button>
            <div className="text-center mb-6">
              <Lock className="mx-auto w-12 h-12 p-3 rounded-full bg-zinc-800 border border-zinc-700 text-[var(--primary-accent)]" />
              <h2 className="text-2xl font-bold mt-4">Admin Access</h2>
              <p className="text-zinc-400 text-sm">Enter password to unlock edit mode.</p>
              <p className="text-xs text-amber-500/80 mt-2">Note: This is not a secure login method and is for demonstration purposes only.</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="bg-zinc-800 border-zinc-700 text-white h-12 text-center text-lg tracking-widest"
              />
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <Button type="submit" className="w-full bg-[var(--primary-accent)] text-black py-3 text-base font-bold shadow-lg box-glow hover:scale-105 transition-transform">
                Unlock
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}