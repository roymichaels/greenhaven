import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Eye, Zap, Edit2, Pencil, Star, Sparkles, Flame, Award } from "lucide-react"; 
import InlineEditor from "../admin/InlineEditor";

export default function ProductCategory({ category, onProductSelect, onAddToCart, priceTiers, translations, isRTL, isAdmin, onUpdateCategoryName }) {
  const [isEditingName, setIsEditingName] = useState(false);

  if (!category || !category.products) {
    return (
        <div className="text-center py-20 text-[var(--text-muted)]">
            <div className="relative">
              <Sparkles className="w-20 h-20 mx-auto mb-6 opacity-20" />
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-r from-[var(--primary-accent)] to-[var(--secondary-accent-2)] rounded-full opacity-10 blur-xl animate-pulse"></div>
            </div>
            <p className="text-xl font-medium">No products in this category yet.</p>
            <p className="text-sm mt-2 opacity-60">Check back soon for new arrivals.</p>
        </div>
    )
  }
  
  const handleNameUpdate = (value) => {
    onUpdateCategoryName(value);
    setIsEditingName(false);
  }

  const itemsText = category.products.length !== 1 ? translations.items : translations.item;

  return (
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--primary-accent)]/5 to-transparent h-px top-1/2"></div>
        
        <div className="relative bg-[var(--background-primary)] px-8 mx-auto inline-block">
          <div className="flex items-center justify-center gap-4 mb-6">
              {isEditingName && isAdmin ? (
                  <InlineEditor
                    value={category.name}
                    onSave={handleNameUpdate}
                    onCancel={() => setIsEditingName(false)}
                    className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-center text-gradient"
                  />
              ) : (
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-gradient relative">
                      {category.name}
                      <div className="absolute -inset-2 bg-gradient-to-r from-[var(--primary-accent)]/20 via-transparent to-[var(--secondary-accent-2)]/20 blur-xl -z-10"></div>
                  </h2>
              )}
            {isAdmin && !isEditingName && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-[var(--text-muted)] hover:text-[var(--primary-accent)] glass-card border-[var(--border-primary)] hover:border-[var(--primary-accent)]/50 hover:glow-effect transition-all"
                onClick={() => setIsEditingName(true)}
              >
                <Edit2 className="w-6 h-6" />
              </Button>
            )}
          </div>
          <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[var(--primary-accent)] to-transparent mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-[var(--text-secondary)] font-medium opacity-80">
            {`${translations.premium_collection_part1} ${category.products.length} ${itemsText} ${translations.premium_collection_part2}`}
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
        {category.products.map((product, index) => {
          const tierInfo = priceTiers[product.tier];
          const basePrice = tierInfo?.tiers[1] || 0;
          const primaryMedia = product.media?.find(m => m.isPrimary) || product.media?.[0];
          
          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: index * 0.2, 
                duration: 0.8, 
                ease: [0.25, 0.46, 0.45, 0.94] 
              }}
              className="group relative overflow-hidden rounded-3xl glass-card border border-[var(--border-primary)] hover:border-[var(--primary-accent)]/50 card-hover-effect"
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-accent)]/5 via-transparent to-[var(--secondary-accent-2)]/5 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              
              {/* Premium Corner Badge */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                <div className="absolute top-4 right-4 bg-gradient-to-br from-yellow-400 to-orange-500 text-black text-xs font-black px-2 py-1 rounded-full shadow-lg transform rotate-12">
                  <Award className="w-3 h-3 inline mr-1" />
                  VIP
                </div>
              </div>

              {/* Image Container - Updated for Media */}
              <div className="relative h-80 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-card)] via-transparent to-transparent z-10"></div>
                
                {primaryMedia?.type === 'video' ? (
                  <video
                    src={primaryMedia.url}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    muted
                    autoPlay
                    loop
                    playsInline
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1598930232513-7561b3c8a9ba?w=600&h=600&fit=crop&q=80"; // Fallback for video errors
                    }}
                  />
                ) : (
                  <img
                    src={primaryMedia?.url || "https://images.unsplash.com/photo-1598930232513-7561b3c8a9ba?w=600&h=600&fit=crop&q=80"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1598930232513-7561b3c8a9ba?w=600&h=600&fit=crop&q=80"; // Fallback for image errors
                    }}
                  />
                )}
                
                {/* Media Count Indicator */}
                {product.media && product.media.length > 1 && (
                  <div className="absolute bottom-6 right-6 bg-black/70 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm z-20">
                    +{product.media.length - 1} more
                  </div>
                )}
                
                {/* Floating Badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-3 z-20">
                  <Badge className="bg-gradient-to-r from-[var(--primary-accent)] to-[var(--primary-accent-light)] text-black font-black px-4 py-2 shadow-2xl glow-effect text-sm">
                    <Zap className="w-4 h-4 mr-2" />
                    {product.thc}
                  </Badge>
                  
                  <Badge className="glass-card border-white/20 text-white font-bold px-4 py-2 backdrop-blur-md text-sm">
                    <Flame className="w-4 h-4 mr-2" />
                    {product.type}
                  </Badge>
                </div>
              </div>

              {/* Content Section */}
              <div className="relative p-8 space-y-6 z-20">
                {/* Product Title */}
                <div>
                  <h3 className={`text-2xl lg:text-3xl font-black text-[var(--text-primary)] tracking-tight leading-tight mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                      {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className={`text-[var(--text-secondary)] text-base leading-relaxed ${isRTL ? 'text-right' : 'text-left'} opacity-90`}>
                    {translations[product.descriptionKey]}
                  </p>
                </div>
                
                {/* Price Section */}
                <div className="bg-[var(--background-tertiary)]/50 rounded-2xl p-6 border border-[var(--border-primary)]/50">
                  <div className={`flex items-center justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`${isRTL ? 'text-left' : 'text-right'} text-center`}>
                      <p className="text-sm text-[var(--text-muted)] font-medium mb-1">
                        {translations.starts_at}
                      </p>
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="text-3xl lg:text-4xl font-black text-gradient">
                          {translations.currency_symbol}{basePrice}
                        </span>
                        <span className="text-sm text-[var(--text-muted)] font-medium">
                          / {tierInfo?.unit === 'gram' ? translations.gram : translations.item}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''} pt-2`}>
                  {isAdmin && (
                    <Button
                      onClick={() => onProductSelect(product, true)}
                      size="icon"
                      className="w-12 h-12 glass-card border-amber-400/40 text-amber-300 hover:border-amber-400/80 hover:text-amber-200 hover:glow-effect transition-all"
                    >
                      <Pencil className="w-5 h-5" />
                    </Button>
                  )}
                  <Button
                    onClick={() => onProductSelect(product, false)}
                    size="icon"
                    className="w-12 h-12 glass-card border-[var(--border-primary)] text-[var(--text-secondary)] hover:border-[var(--primary-accent)]/50 hover:text-[var(--primary-accent)] hover:glow-effect transition-all"
                  >
                    <Eye className="w-5 h-5" />
                  </Button>
                  <Button
                    onClick={() => onAddToCart(product)}
                    className="flex-1 h-12 bg-gradient-to-r from-[var(--primary-accent)] to-[var(--primary-accent-light)] hover:from-[var(--primary-accent-hover)] hover:to-[var(--primary-accent)] text-black font-black shadow-2xl glow-effect transition-all group/btn text-base"
                  >
                    <Plus className={`w-5 h-5 ${isRTL ? 'ml-3' : 'mr-3'} transition-transform group-hover/btn:rotate-180`} />
                    <span className="font-black tracking-wide">{translations.add}</span>
                  </Button>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--primary-accent)]/0 via-[var(--primary-accent)]/10 to-[var(--secondary-accent-2)]/0 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none"></div>
            </motion.div>
          )
        })}
      </div>
    </div>
  );
}