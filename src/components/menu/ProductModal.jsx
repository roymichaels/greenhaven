import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Minus, Zap, DollarSign, Edit2, Save, Upload, Image as ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadFile } from "@/api/integrations";

const PRODUCT_TYPES = ["Indica", "Sativa", "Hybrid", "Rosin", "Crystalline", "Terps", "Infused", "Hash", "Vape"];

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  priceTiers,
  calculateTierPrice,
  translations,
  isRTL,
  isAdmin,
  onUpdateProduct,
  startInEditMode,
  menuData,
  onMoveProduct,
  initialCategory,
  initialSubcategory,
}) {
  const [quantity, setQuantity] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProduct, setEditedProduct] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [targetCategory, setTargetCategory] = useState(null);
  const [targetSubcategory, setTargetSubcategory] = useState(null);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      const shouldStartEditing = startInEditMode && isAdmin;
      setIsEditing(shouldStartEditing);
      if (shouldStartEditing) {
        // Deep copy product to editedProduct and normalize 'image' field to 'media' array if necessary
        const productCopy = JSON.parse(JSON.stringify(product));
        if (productCopy.image && !productCopy.media) {
            productCopy.media = [{ id: Date.now(), url: productCopy.image, type: 'image', isPrimary: true }];
            delete productCopy.image; // Remove the old image field
        } else if (!productCopy.media) {
            productCopy.media = []; // Ensure media array exists even if empty
        }
        setEditedProduct(productCopy);
        setTargetCategory(initialCategory);
        setTargetSubcategory(initialSubcategory);
      } else {
        setEditedProduct(null);
        setTargetCategory(null);
        setTargetSubcategory(null);
      }
    }
  }, [product, startInEditMode, isAdmin, initialCategory, initialSubcategory]);

  if (!product) return null;

  const enterEditMode = () => {
    // Deep copy product to editedProduct and normalize 'image' field to 'media' array if necessary
    const productCopy = JSON.parse(JSON.stringify(product));
    if (productCopy.image && !productCopy.media) {
        productCopy.media = [{ id: Date.now(), url: productCopy.image, type: 'image', isPrimary: true }];
        delete productCopy.image; // Remove the old image field
    } else if (!productCopy.media) {
        productCopy.media = []; // Ensure media array exists even if empty
    }
    setEditedProduct(productCopy);
    setTargetCategory(initialCategory);
    setTargetSubcategory(initialSubcategory);
    setIsEditing(true);
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };
  
  const handleSave = () => {
    const isMoving = targetCategory !== initialCategory || targetSubcategory !== initialSubcategory;
    if (isMoving) {
        onMoveProduct(editedProduct, initialCategory, initialSubcategory, targetCategory, targetSubcategory);
    } else {
        onUpdateProduct(editedProduct);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedProduct(null); 
  };

  const handleFieldChange = (field, value) => {
    setEditedProduct(prev => ({ ...prev, [field]: value }));
  };
  
  const handleMediaUrlChange = (newUrl, type = 'image') => {
    setEditedProduct(prev => {
        // 'prev.media' should always exist and be an array due to 'useEffect'/'enterEditMode' initialization.
        let newMedia = [...prev.media]; // Shallow copy the array
        
        let primaryIndex = newMedia.findIndex(m => m.isPrimary);
        
        if (primaryIndex !== -1) {
            // Update existing primary media item
            newMedia[primaryIndex].url = newUrl;
            newMedia[primaryIndex].type = type;
        } else if (newMedia.length > 0) {
            // If no primary is explicitly set but media exists, make the first one primary and update it
            newMedia = newMedia.map((m, index) => ({
                ...m,
                isPrimary: index === 0 ? true : false, // Make first item primary, others not
                url: index === 0 ? newUrl : m.url, // Update URL of first item
                type: index === 0 ? type : m.type, // Update type of first item
            }));
        } else {
            // If media array is empty, add the new item as primary
            newMedia.push({ id: Date.now(), url: newUrl, type: type, isPrimary: true });
        }
        
        // The 'image' field should have been handled during initialization, so no need to delete it here.
        return { ...prev, media: newMedia };
    });
  };

  const handleCategoryChange = (newCatKey) => {
    setTargetCategory(newCatKey);
    // Find the first subcategory key for the new category, or null if none
    const firstSubcatKey = menuData[newCatKey]?.subcategories ? Object.keys(menuData[newCatKey].subcategories)[0] : null;
    setTargetSubcategory(firstSubcatKey);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
        const { file_url } = await UploadFile({ file }); // Assuming UploadFile returns { file_url }
        const mediaType = file.type.startsWith('video/') ? 'video' : 'image';
        handleMediaUrlChange(file_url, mediaType);
    } catch (error) {
        console.error("Upload failed", error);
    }
    setIsUploading(false);
  };

  const productToDisplay = isEditing ? editedProduct : product;

  if (!productToDisplay) {
    return null;
  }

  // Determine the primary media for display.
  // It will prioritize explicitly primary media, then the first in the array.
  // This is robust because editedProduct always has a 'media' array after edit mode starts,
  // and the original 'product' might have its 'image' field converted to 'media' if needed.
  let primaryMedia = productToDisplay.media?.find(m => m.isPrimary) || productToDisplay.media?.[0];
  // Fallback for original products that might still only have an 'image' field and no 'media' array (legacy data)
  if (!primaryMedia && productToDisplay.image) {
    primaryMedia = { url: productToDisplay.image, type: 'image', isPrimary: true };
  }

  const tierInfo = priceTiers[productToDisplay.tier];
  const currentTotal = tierInfo ? calculateTierPrice(quantity, tierInfo) : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-3 sm:p-4 backdrop-blur-lg"
        style={{ zIndex: 9999 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[var(--background-secondary)] border border-[var(--border-subtle)] rounded-2xl w-full max-w-lg sm:max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
          style={{ zIndex: 10000 }}
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl">
              <img src={primaryMedia?.url} alt={productToDisplay.name} className="w-full h-full object-cover opacity-10 blur-md scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-secondary)] via-[var(--background-secondary)]/90 to-[var(--background-secondary)]/70" />
          </div>

          <div className="relative flex-1 flex flex-col overflow-y-auto scrollbar-hide" style={{ zIndex: 10001 }}>
            <header className="p-4 flex justify-end items-center flex-shrink-0">
               {isAdmin && !isEditing && (
                    <Button onClick={enterEditMode} variant="outline" size="icon" className="text-amber-400 border-amber-400/30 bg-amber-500/10 hover:bg-amber-500/20 mr-2 w-9 h-9">
                        <Edit2 className="w-4 h-4"/>
                    </Button>
                )}
               <Button onClick={onClose} variant="ghost" size="icon" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-tertiary)] w-9 h-9">
                  <X className="w-5 h-5" />
              </Button>
            </header>

            <div className={`px-6 pb-6 md:px-8 md:pb-8 grid md:grid-cols-2 gap-6 md:gap-8 items-start`}>
              <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden border-2 border-[var(--border-subtle)] aspect-square">
                    {primaryMedia?.type === 'video' ? (
                      <video 
                        src={primaryMedia.url} 
                        className="w-full h-full object-cover"
                        muted
                        autoPlay
                        loop
                        playsInline
                        key={primaryMedia.url} // Add key to force re-render on URL change
                      />
                    ) : (
                      <img 
                        src={primaryMedia?.url} 
                        alt={productToDisplay.name} 
                        className="w-full h-full object-cover"
                        key={primaryMedia?.url} // Add key to force re-render on URL change
                      />
                    )}
                     {isEditing && (
                        <Button asChild variant="outline" className="absolute bottom-2 right-2 h-8 bg-[var(--background-tertiary)] border-[var(--border-subtle)]" disabled={isUploading}>
                            <label className="cursor-pointer">
                                <Upload className="w-4 h-4 mr-2"/>
                                {isUploading ? "..." : "Upload"}
                                <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*,video/*"/> {/* Updated accept attribute */}
                            </label>
                        </Button>
                     )}
                  </div>
                 
                  {isEditing && (
                     <div>
                        <label className="text-xs text-[var(--text-secondary)] mb-1 block">Image URL</label>
                        <Input value={primaryMedia?.url || ''} onChange={(e) => handleMediaUrlChange(e.target.value)} className="bg-[var(--background-tertiary)] border-[var(--border-subtle)] text-[var(--text-secondary)] text-xs"/>
                    </div>
                  )}

                  {!isEditing && (
                    <div className="flex gap-2">
                        <Badge className="bg-[var(--primary-accent)] text-black font-bold inline-flex items-center gap-1 text-sm">
                            <Zap className="w-3 h-3" />
                            {productToDisplay.thc}
                        </Badge>
                         <Badge variant="outline" className="bg-[var(--background-tertiary)] border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm">
                            {productToDisplay.type}
                        </Badge>
                    </div>
                  )}
              </div>

              <div className="space-y-4 sm:space-y-6">
                {isEditing ? (
                  <div className="space-y-3">
                    <Input value={productToDisplay.name} onChange={(e) => handleFieldChange('name', e.target.value)} className="text-2xl sm:text-3xl font-bold bg-[var(--background-tertiary)] border-[var(--border-subtle)] h-auto p-2" />
                    
                    <div className="grid grid-cols-2 gap-3">
                        <div className="relative">
                            <Input 
                                type="number"
                                value={parseFloat(productToDisplay.thc)}
                                onChange={(e) => handleFieldChange('thc', `${e.target.value}%`)} 
                                className="w-full bg-[var(--background-tertiary)] border-[var(--border-subtle)] pr-6" 
                                placeholder="THC"
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none">%</span>
                        </div>
                      <Select value={productToDisplay.type} onValueChange={(value) => handleFieldChange('type', value)}>
                        <SelectTrigger className="bg-[var(--background-tertiary)] border-[var(--border-subtle)]">
                          <SelectValue placeholder="Type"/>
                        </SelectTrigger>
                        <SelectContent style={{ zIndex: 10002 }} className="bg-[var(--background-secondary)] border-[var(--border-subtle)] shadow-2xl">
                          {PRODUCT_TYPES.map(type => (
                            <SelectItem 
                              key={type} 
                              value={type}
                              className="text-white hover:bg-[var(--background-tertiary)] focus:bg-[var(--background-tertiary)]"
                            >
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Select value={targetCategory} onValueChange={handleCategoryChange}>
                            <SelectTrigger className="bg-[var(--background-tertiary)] border-[var(--border-subtle)]">
                              <SelectValue placeholder="Category"/>
                            </SelectTrigger>
                            <SelectContent style={{ zIndex: 10002 }} className="bg-[var(--background-secondary)] border-[var(--border-subtle)] shadow-2xl">
                                {Object.entries(menuData).map(([key, cat]) => (
                                  <SelectItem 
                                    key={key} 
                                    value={key}
                                    className="text-white hover:bg-[var(--background-tertiary)] focus:bg-[var(--background-tertiary)]"
                                  >
                                    {translations[cat.nameKey]}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {targetCategory && menuData[targetCategory]?.subcategories && (
                            <Select value={targetSubcategory} onValueChange={setTargetSubcategory}>
                                <SelectTrigger className="bg-[var(--background-tertiary)] border-[var(--border-subtle)]">
                                  <SelectValue placeholder="Subcategory"/>
                                </SelectTrigger>
                                <SelectContent style={{ zIndex: 10002 }} className="bg-[var(--background-secondary)] border-[var(--border-subtle)] shadow-2xl">
                                    {Object.entries(menuData[targetCategory].subcategories).map(([key, sub]) => (
                                      <SelectItem 
                                        key={key} 
                                        value={key}
                                        className="text-white hover:bg-[var(--background-tertiary)] focus:bg-[var(--background-tertiary)]"
                                      >
                                        {sub.name}
                                      </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    </div>

                    <Select
                      value={productToDisplay.tier}
                      onValueChange={(value) => handleFieldChange('tier', value)}
                    >
                      <SelectTrigger className="bg-[var(--background-tertiary)] border-[var(--border-subtle)]">
                        <SelectValue placeholder="Price Tier"/>
                      </SelectTrigger>
                      <SelectContent style={{ zIndex: 10002 }} className="bg-[var(--background-secondary)] border-[var(--border-subtle)] shadow-2xl">
                        {Object.entries(priceTiers).map(([key, tier]) => (
                          <SelectItem 
                            key={key} 
                            value={key}
                            className="text-white hover:bg-[var(--background-tertiary)] focus:bg-[var(--background-tertiary)]"
                          >
                            {translations[tier.nameKey]} (₪{tier.tiers[1]}/{tier.unit === 'gram' ? 'g' : 'item'})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Textarea 
                      value={productToDisplay.descriptionKey || ''}
                      onChange={(e) => handleFieldChange('descriptionKey', e.target.value)} 
                      className="text-[var(--text-secondary)] text-sm bg-[var(--background-tertiary)] border-[var(--border-subtle)] h-24"
                      placeholder="Enter description translation key..."
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h2 className="text-2xl sm:text-4xl font-bold text-[var(--text-primary)] mb-1">{productToDisplay.name}</h2>
                    <p className="text-[var(--text-secondary)] text-base">{translations[productToDisplay.descriptionKey]}</p>
                  </div>
                )}
                
                {isEditing ? (
                    <div className="flex gap-2 sm:gap-4 pt-4">
                        <Button onClick={handleCancelEdit} variant="outline" className="w-full h-12 border-[var(--border-subtle)] bg-[var(--background-tertiary)]">Cancel</Button>
                        <Button onClick={handleSave} className="w-full h-12 bg-[var(--primary-accent)] hover:bg-[var(--primary-accent-hover)] text-black">
                            <Save className="w-4 h-4 mr-2"/> Save Changes
                        </Button>
                    </div>
                ) : (
                  <div className="space-y-6 pt-4">
                      {tierInfo && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
                            {Object.entries(tierInfo.tiers).map(([weight, price]) => (
                                <div key={weight} className="p-2 bg-[var(--background-tertiary)] border border-[var(--border-subtle)] rounded-md">
                                <span className="font-semibold text-[var(--text-primary)] text-lg">₪{price.toFixed(2)}</span>
                                <span className="text-[var(--text-secondary)] text-xs block">
                                    {weight}{tierInfo.unit === 'gram' ? 'g' : (parseInt(weight)>1 ? ' items' : ' item')}
                                </span>
                                </div>
                            ))}
                        </div>
                      )}
                      
                      <div className={`flex items-center gap-3 p-2 bg-[var(--background-tertiary)] border border-[var(--border-subtle)] rounded-md ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <label className="text-sm font-semibold text-[var(--text-secondary)] flex-shrink-0">
                              {translations.quantity}
                          </label>
                          <div className="flex-1 flex justify-end items-center gap-1">
                            <Button size="icon" variant="ghost" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:bg-[var(--background-secondary)] w-8 h-8 rounded-full">
                              <Minus className="w-4 h-4" />
                            </Button>
                            <input 
                              type="number" 
                              value={quantity} 
                              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} 
                              className="text-lg font-bold w-12 text-center bg-transparent outline-none text-[var(--text-primary)]"
                            />
                            <Button size="icon" variant="ghost" onClick={() => setQuantity(quantity + 1)} className="hover:bg-[var(--background-secondary)] w-8 h-8 rounded-full">
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                      </div>
                      
                      <div className="flex flex-col items-center gap-4">
                          <div className="text-center">
                              <label className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider block mb-1">{translations.total_price}</label>
                              <span className="text-3xl font-bold text-[var(--primary-accent)] text-glow">
                                ₪{currentTotal.toFixed(2)}
                              </span>
                          </div>
                          <Button
                              onClick={handleAddToCart}
                              className="w-full bg-[var(--primary-accent)] text-black h-14 text-lg font-bold shadow-lg box-glow hover:bg-[var(--primary-accent-hover)] transition-all"
                          >
                              {translations.add_to_order}
                          </Button>
                      </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}