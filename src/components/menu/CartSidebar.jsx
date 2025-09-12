import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, Plus, Minus, MessageCircle, ShoppingBag, Clipboard } from "lucide-react";
import _ from 'lodash';

const TELEGRAM_USERNAME = "greenparadise420"; 

export default function CartSidebar({ isOpen, onClose, cart, updateQuantity, totalPrice, priceTiers, calculateTierPrice, translations, isRTL, onCopyOrder, showToast }) {
  const t = translations; 

  const handleTelegramOrder = () => {
    const orderText = cart.map(item =>
      `${item.name} x${item.quantity}`
    ).join('\n');
    
    const message = encodeURIComponent(
      `-- GREENHAVEN ORDER --\n\n${orderText}\n\nTOTAL: ${t.currency_symbol}${totalPrice.toFixed(2)}`
    );
    
    window.open(`https://t.me/${TELEGRAM_USERNAME}?text=${message}`, '_blank');
    if (showToast) {
      showToast(t.telegram_order_initiated, 'info'); // Assuming 'info' type for toast
    }
  };

  const groupedCart = _.groupBy(cart, 'tier');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: isRTL ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? "-100%" : "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 220 }}
            className={`fixed ${isRTL ? 'left-0' : 'right-0'} top-0 h-full w-full sm:w-full sm:max-w-md bg-[var(--background-secondary)]/95 sm:bg-[var(--background-secondary)]/90 backdrop-blur-2xl border-${isRTL ? 'r' : 'l'} border-[var(--border-primary)] z-50`}
          >
            <div className="flex flex-col h-full">
              <header className="p-4 sm:p-6 border-b border-[var(--border-primary)]">
                <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--primary-accent)] glow-effect" />
                    <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] uppercase tracking-wider">{t.your_order}</h2>
                  </div>
                  <Button
                    onClick={onClose}
                    variant="ghost"
                    size="icon"
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)] w-10 h-10"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </header>

              <div className="flex-1 overflow-y-auto p-3 sm:p-4 scrollbar-hide">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-[var(--text-secondary)] px-4">
                    <ShoppingBag className="w-12 h-12 sm:w-16 sm:h-16 mb-4 opacity-20" />
                    <p className="text-base sm:text-lg mb-2">{t.empty_cart}</p>
                    <p className="text-sm mt-1">{t.curate_selection}</p>
                  </div>
                ) : (
                  <div className="space-y-4 sm:space-y-6">
                    {Object.entries(groupedCart).map(([tierId, items]) => {
                       const tierInfo = priceTiers[tierId];
                       if (!tierInfo) return null;
                       const totalWeight = items.reduce((sum, item) => sum + item.quantity, 0);
                       const subTotal = calculateTierPrice(totalWeight, tierInfo);

                       const getTierTranslationKey = (tierId) => {
                         const tier = priceTiers[tierId];
                         return tier ? tier.nameKey : tierId;
                       };
                       const tierName = t[getTierTranslationKey(tierId)] || tierInfo.nameKey; // Simplified for correct translation access

                       return (
                         <div key={tierId} className="bg-[var(--background-tertiary)]/50 border border-[var(--border-primary)]/50 rounded-2xl p-3 sm:p-4">
                           <div className={`flex justify-between items-center mb-3 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                             <div>
                               <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">{tierName}</h3>
                               <p className="text-sm text-[var(--text-secondary)]">
                                 {t.mix_match} ({t.total_title} {totalWeight}
                                 {tierInfo.unit === 'gram' ? (totalWeight > 1 ? t.grams : t.gram) : (totalWeight > 1 ? t.items : t.item)})
                               </p>
                             </div>
                             <div className="text-lg sm:text-xl font-bold text-[var(--primary-accent)] glow-effect">{t.currency_symbol}{subTotal.toFixed(2)}</div>
                           </div>
                           
                           <div className="space-y-3 border-t border-[var(--border-primary)]/50 pt-3">
                              {items.map(item => (
                                <div key={item.id} className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <img src={item.media?.[0]?.url || item.image} alt={item.name} className="w-12 h-12 sm:w-10 sm:h-10 rounded-lg object-cover flex-shrink-0"/>
                                  <div className={`flex-1 min-w-0 ${isRTL ? 'text-right' : 'text-left'}`}>
                                    <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{item.name}</p>
                                    <p className="text-xs text-[var(--text-secondary)]">{t.currency_symbol}{priceTiers[item.tier] && priceTiers[item.tier].tiers[1] ? `${priceTiers[item.tier].tiers[1]}/${tierInfo.unit === 'gram' ? t.gram : t.item}` : 'N/A'}</p>
                                  </div>
                                  
                                  <div className={`flex items-center gap-1 sm:gap-2 ${isRTL ? 'flex-row-reverse' : ''} flex-shrink-0`}>
                                    <Button 
                                      size="icon" 
                                      variant="ghost" 
                                      onClick={() => {
                                        updateQuantity(item.id, item.quantity - 1);
                                        if (showToast) showToast(item.quantity - 1 === 0 ? t.item_removed_from_cart : t.item_quantity_updated, 'info');
                                      }} 
                                      className="w-8 h-8 hover:bg-[var(--background-tertiary)] rounded-full"
                                    >
                                      <Minus className="w-3 h-3"/>
                                    </Button>
                                    <span className="w-8 text-center font-semibold text-sm text-[var(--text-primary)]">{item.quantity}</span>
                                    <Button 
                                      size="icon" 
                                      variant="ghost" 
                                      onClick={() => {
                                        updateQuantity(item.id, item.quantity + 1);
                                        if (showToast) showToast(t.item_quantity_updated, 'info');
                                      }} 
                                      className="w-8 h-8 hover:bg-[var(--background-tertiary)] rounded-full"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                           </div>
                         </div>
                       );
                    })}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <footer className="border-t border-[var(--border-primary)] p-4 sm:p-6 bg-[var(--background-secondary)]/90 backdrop-blur-sm">
                  <div className={`flex items-center justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="text-base sm:text-lg font-semibold uppercase text-[var(--text-primary)]">{t.grand_total}</span>
                    <span className="text-xl sm:text-2xl font-bold text-[var(--primary-accent)] glow-effect">
                      {t.currency_symbol}{totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      onClick={() => onCopyOrder()}
                      variant="outline"
                      className="flex-1 border-[var(--border-primary)] bg-[var(--background-tertiary)] hover:bg-[var(--background-tertiary)]/70 py-3 sm:py-4 text-base font-bold transition-all text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Clipboard className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {t.copy_order}
                    </Button>
                    <Button
                      onClick={handleTelegramOrder}
                      className="flex-1 bg-[var(--primary-accent)] text-black py-3 sm:py-4 text-base font-bold shadow-lg glow-effect hover:bg-[var(--primary-accent-hover)] transition-all"
                    >
                      <MessageCircle className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {t.checkout_telegram}
                    </Button>
                  </div>
                </footer>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}