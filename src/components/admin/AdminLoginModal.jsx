import { useState } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Lock } from 'lucide-react';

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        setError('');
        onLoginSuccess();
        onClose();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.message || 'Incorrect password. Access denied.');
      }
    } catch {
      setError('Unable to connect to authentication service.');
    } finally {
      setLoading(false);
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
              <input
                type="text"
                name="username"
                autoComplete="username"
                className="hidden"
                tabIndex="-1"
                aria-hidden="true"
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="bg-zinc-800 border-zinc-700 text-white h-12 text-center text-lg tracking-widest"
              />
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[var(--primary-accent)] text-black py-3 text-base font-bold shadow-lg box-glow hover:scale-105 transition-transform disabled:opacity-50"
              >
                {loading ? 'Unlocking...' : 'Unlock'}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

AdminLoginModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onLoginSuccess: PropTypes.func.isRequired,
};