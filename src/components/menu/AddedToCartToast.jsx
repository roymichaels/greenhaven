import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle, X } from "lucide-react";

export default function AddedToCartToast({ item, onClose, translations, isRTL }) {
  const primaryMedia = item?.media?.find(m => m.isPrimary) || item?.media?.[0];
  
  return (
    <div className={`fixed bottom-5 ${isRTL ? 'left-5' : 'right-5'} z-[100]`}>
        <AnimatePresence>
            {item && (
                <motion.div
                    layout
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                    className="glass-card gradient-border flex items-center gap-4 p-4 rounded-2xl shadow-2xl max-w-sm glow-effect"
                >
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-[var(--glass-border)]">
                         <img 
                            src={primaryMedia?.url || "https://images.unsplash.com/photo-1598930232513-7561b3c8a9ba?w=100&h=100&fit=crop&q=80"} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className={`flex-grow ${isRTL ? 'text-right' : 'text-left'}`}>
                        <p className="font-bold text-base text-[var(--text-primary)]">{item.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                            <CheckCircle className="w-4 h-4 text-[var(--primary-accent)]" />
                            <p className="text-sm text-[var(--text-secondary)]">{translations.added_to_cart}</p>
                        </div>
                    </div>
                     <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={onClose}
                        className="w-8 h-8 flex-shrink-0 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/10"
                    >
                        <X className="w-4 h-4" />
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
}