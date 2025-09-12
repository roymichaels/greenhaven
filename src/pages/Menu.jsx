
import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import ProductCategory from "../components/menu/ProductCategory";
import CartSidebar from "../components/menu/CartSidebar";
import ProductModal from "../components/menu/ProductModal";
import LanguageSwitcher from "../components/menu/LanguageSwitcher";
import AdminLoginModal from "../components/admin/AdminLoginModal";
import AdminPanel from "../components/admin/AdminPanel";
import menuConfig from "../components/data/menu.jsx";
import AddedToCartToast from "../components/menu/AddedToCartToast";
import ActionToast from "../components/shared/ActionToast";
import { useDragToScroll } from '../components/hooks/useDragToScroll';

const calculateTierPrice = (weight, tierInfo) => {
  if (!tierInfo || !tierInfo.tiers) return 0;

  const tierWeights = Object.keys(tierInfo.tiers).map(parseFloat).sort((a, b) => b - a);
  let remainingWeight = weight;
  let totalPrice = 0;

  for (const tierWeight of tierWeights) {
    if (remainingWeight >= tierWeight) {
      const count = Math.floor(remainingWeight / tierWeight);
      totalPrice += count * tierInfo.tiers[tierWeight];
      remainingWeight -= count * tierWeight;
    }
  }

  const basePricePerUnit = tierInfo.tiers[1] || 0;
  totalPrice += remainingWeight * basePricePerUnit;

  return totalPrice;
};

const hexToHsl = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `${h} ${s}% ${l}%`;
};

export default function Menu() {
  const [menuData, setMenuData] = useState(menuConfig.menuData);
  const [priceTiers, setPriceTiers] = useState(menuConfig.priceTiers);
  const [translations, setTranslations] = useState(menuConfig.translations);
  const [settings, setSettings] = useState(menuConfig.settings);

  const [activeCategory, setActiveCategory] = useState(Object.keys(menuData)[0]);
  const [activeSubcategory, setActiveSubcategory] = useState(
    Object.keys(menuData[Object.keys(menuData)[0]].subcategories)[0]
  );
  
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productContext, setProductContext] = useState({ category: null, subcategory: null });
  const [isProductModalEditMode, setIsProductModalEditMode] = useState(false);
  const [language, setLanguage] = useState("he");

  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [pendingChanges, setPendingChanges] = useState({});
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);
  const [actionToast, setActionToast] = useState(null);

  const categorySliderRef = useDragToScroll();
  const subcategorySliderRef = useDragToScroll();

  // New refs for drag detection to prevent button clicks during drag-to-scroll
  const lastMouseDownPos = useRef({ x: 0, y: 0 });
  const DRAG_THRESHOLD = 5; // Pixels to consider it a drag

  const t = translations[language];
  const isRTL = language === "he";

  useEffect(() => {
    if (menuData[activeCategory] && Object.keys(menuData[activeCategory].subcategories).length > 0) {
      setActiveSubcategory(Object.keys(menuData[activeCategory].subcategories)[0]);
    } else {
      // If a category has no subcategories, clear the active subcategory
      setActiveSubcategory(null);
    }
  }, [activeCategory, menuData]);
  
  useEffect(() => {
    const savedChanges = localStorage.getItem('cannabis-menu-pending-changes');
    if (savedChanges) {
      const changes = JSON.parse(savedChanges);
      setPendingChanges(changes);
      setHasPendingChanges(Object.keys(changes).length > 0);
      
      if (changes.menuData) {
        setMenuData(changes.menuData);
      }
      if (changes.priceTiers) {
        setPriceTiers(changes.priceTiers);
      }
      if (changes.translations) {
        setTranslations(changes.translations);
      }
      if (changes.settings) {
        setSettings(changes.settings);
      }
    }
  }, []);

  const showActionToast = (message, type = 'info') => {
    setActionToast({ message, type });
  };

  const savePendingChanges = (changes) => {
    const updatedChanges = { ...pendingChanges, ...changes };
    setPendingChanges(updatedChanges);
    setHasPendingChanges(Object.keys(updatedChanges).length > 0);
    localStorage.setItem('cannabis-menu-pending-changes', JSON.stringify(updatedChanges));
  };

  const clearPendingChanges = () => {
    setPendingChanges({});
    setHasPendingChanges(false);
    localStorage.removeItem('cannabis-menu-pending-changes');
  };

  useEffect(() => {
    if (settings?.primaryColor) {
      document.documentElement.style.setProperty('--primary', hexToHsl(settings.primaryColor));
      document.documentElement.style.setProperty('--primary-accent', settings.primaryColor);
    }
    if (settings?.accentColor) {
      document.documentElement.style.setProperty('--accent', hexToHsl(settings.accentColor));
      document.documentElement.style.setProperty('--secondary-accent-2', settings.accentColor);
    }
    if (settings?.appName) {
      document.title = settings.appName;
    }
  }, [settings]);

  const handleLogoClick = () => {
    const newCount = adminClickCount + 1;
    setAdminClickCount(newCount);

    if (newCount >= 5) {
      setShowLoginModal(true);
      setAdminClickCount(0);
    }
    setTimeout(() => {
        setAdminClickCount(0);
    }, 2000);
  };

  const handleProductSelect = (product, isEditMode = false, categoryKey, subcategoryKey) => {
    setSelectedProduct(product);
    setIsProductModalEditMode(isEditMode);
    setProductContext({ category: categoryKey, subcategory: subcategoryKey });
  };

  const handleCloseProductModal = () => {
    setSelectedProduct(null);
    setIsProductModalEditMode(false);
    setProductContext({ category: null, subcategory: null });
  };

  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
    
    setLastAddedItem({ ...product, quantity });
    setTimeout(() => {
        setLastAddedItem(null);
    }, 3000);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const updateProductInline = (updatedProduct) => {
    const updatedMenuData = JSON.parse(JSON.stringify(menuData));
    let productFound = false;
    for (const catKey in updatedMenuData) {
      if (updatedMenuData.hasOwnProperty(catKey)) {
        for (const subKey in updatedMenuData[catKey].subcategories) {
          if (updatedMenuData[catKey].subcategories.hasOwnProperty(subKey)) {
            const productIndex = updatedMenuData[catKey].subcategories[subKey].products.findIndex(p => p.id === updatedProduct.id);
            if (productIndex !== -1) {
              updatedMenuData[catKey].subcategories[subKey].products[productIndex] = updatedProduct;
              productFound = true;
              break;
            }
          }
        }
      }
      if (productFound) break;
    }

    setMenuData(updatedMenuData);
    savePendingChanges({ menuData: updatedMenuData });
    setSelectedProduct(updatedProduct);
    showActionToast(t.product_updated || 'Product updated!', 'success');
  };

  const moveProduct = (productToMove, fromCat, fromSub, toCat, toSub) => {
    const updatedMenuData = JSON.parse(JSON.stringify(menuData));
    
    if (updatedMenuData[fromCat] && updatedMenuData[fromCat].subcategories[fromSub]) {
      const oldProducts = updatedMenuData[fromCat].subcategories[fromSub].products;
      const productIndex = oldProducts.findIndex(p => p.id === productToMove.id);
      if (productIndex > -1) {
        oldProducts.splice(productIndex, 1);
      }
    }

    if (updatedMenuData[toCat] && updatedMenuData[toCat].subcategories[toSub]) {
      const targetProducts = updatedMenuData[toCat].subcategories[toSub].products;
      if (!targetProducts.some(p => p.id === productToMove.id)) {
        targetProducts.push(productToMove);
        showActionToast(t.product_moved || 'Product moved!', 'success');
      } else {
        showActionToast(t.product_already_exists || 'Product already exists in target category.', 'warning');
      }
    } else {
      console.error(`Target category/subcategory not found: ${toCat}/${toSub}`);
      showActionToast(t.move_failed || 'Failed to move product. Target not found.', 'error');
      return;
    }

    setMenuData(updatedMenuData);
    savePendingChanges({ menuData: updatedMenuData });
    
    setProductContext({ category: toCat, subcategory: toSub });
    setSelectedProduct(productToMove);
  };

  const updateCategoryName = (categoryKey, newNameKey) => {
    const updatedMenuData = { ...menuData };
    if (updatedMenuData[categoryKey]) {
      updatedMenuData[categoryKey].nameKey = newNameKey;
      setMenuData(updatedMenuData);
      savePendingChanges({ menuData: updatedMenuData });
      showActionToast(t.category_updated || 'Category name updated!', 'success');
    } else {
      showActionToast(t.category_not_found || 'Category not found.', 'error');
    }
  };

  const updateSubcategoryName = (categoryKey, subcategoryKey, newName) => {
    const updatedMenuData = { ...menuData };
    if (updatedMenuData[categoryKey] && updatedMenuData[categoryKey].subcategories[subcategoryKey]) {
      updatedMenuData[categoryKey].subcategories[subcategoryKey].name = newName;
      setMenuData(updatedMenuData);
      savePendingChanges({ menuData: updatedMenuData });
      showActionToast(t.subcategory_updated || 'Subcategory name updated!', 'success');
    } else {
      showActionToast(t.subcategory_not_found || 'Subcategory not found.', 'error');
    }
  };

  const cartTotalPrice = useMemo(() => {
    const groupedByTier = cart.reduce((acc, item) => {
      if (!item.tier) {
          console.warn(`Product ID ${item.id} (${item.name}) is missing a 'tier' property. Cannot calculate price.`);
          return acc;
      }
      acc[item.tier] = acc[item.tier] || { items: [], totalWeight: 0 };
      acc[item.tier].items.push(item);
      acc[item.tier].totalWeight += item.quantity;
      return acc;
    }, {});

    return Object.values(groupedByTier).reduce((total, tierGroup) => {
      const tierKey = tierGroup.items[0].tier;
      const tierInfo = priceTiers[tierKey];
      if (!tierInfo) {
          console.warn(`Price tier '${tierKey}' not found in PRICE_TIERS. Cannot calculate price for this group.`);
          return total;
      }
      return total + calculateTierPrice(tierGroup.totalWeight, tierInfo);
    }, 0);
  }, [cart, priceTiers]);

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCopyOrder = async () => {
    if (cart.length === 0) {
      showActionToast(t.cart_empty || 'Cart is empty!', 'warning');
      return;
    }

    const groupedCart = cart.reduce((acc, item) => {
      const tier = item.tier || 'default';
      if (!acc[tier]) {
        acc[tier] = { items: [], totalQuantity: 0 };
      }
      acc[tier].items.push(item);
      acc[tier].totalQuantity += item.quantity;
      return acc;
    }, {});

    const getTierTranslationKey = (tierId) => {
      const tier = priceTiers[tierId];
      return tier ? tier.nameKey : tierId;
    };

    const orderDetails = Object.entries(groupedCart).map(([tierId, group]) => {
      const tierInfo = priceTiers[tierId];
      if (!tierInfo) return null;

      const subTotal = calculateTierPrice(group.totalQuantity, tierInfo);
      const tierName = t[getTierTranslationKey(tierId)] || tierId;
      
      const unit = tierInfo.unit === 'gram' 
        ? (group.totalQuantity > 1 ? t.grams : t.gram)
        : (group.totalQuantity > 1 ? t.items : t.item);

      const itemsText = group.items.map(item => `- ${item.name}: ${item.quantity}`).join('\n');
      
      return `**${tierName}** (${t.total_title}: ${group.totalQuantity}${unit ? ' ' + unit : ''} - ${t.currency_symbol}${subTotal.toFixed(2)})\n${itemsText}`;
    }).filter(Boolean).join('\n\n');

    const header = `--- ${t.order_from} ---`;
    const footer = `${t.grand_total} ${t.currency_symbol}${cartTotalPrice.toFixed(2)}`;
    const fullOrderText = `${header}\n\n${orderDetails}\n\n--------------------\n${footer}\n\n${t.checkout_telegram}`;

    try {
      await navigator.clipboard.writeText(fullOrderText);
      showActionToast(t.copied || 'Order copied to clipboard!', 'success');
    } catch (err) {
      console.error('Failed to copy order text: ', err);
      showActionToast('Failed to copy order', 'error');
    }
  };

  // Handler to record mouse down position
  const handleMouseDown = (e) => {
    lastMouseDownPos.current = { x: e.clientX, y: e.clientY };
  };

  // Wrapper for onClick to check if it was a drag based on mouse movement
  const handleClickWrapper = (e, callback) => {
    const dx = Math.abs(e.clientX - lastMouseDownPos.current.x);
    const dy = Math.abs(e.clientY - lastMouseDownPos.current.y);

    if (dx < DRAG_THRESHOLD && dy < DRAG_THRESHOLD) {
      callback(); // It was a click, not a drag
    }
    // Otherwise, it was a drag, so do nothing.
  };

  return (
    <>
      <style>{`
        :root {
          --primary-accent: #f59e0b; /* amber-500 */
          --primary-accent-hover: #fbbf24; /* amber-400 */
          --primary-accent-light: #fcd34d; /* amber-300 */
          
          --secondary-accent-1: #facc15; /* yellow-400 */
          --secondary-accent-2: #f97316; /* orange-500 */

          --background-primary: #0a0a0f;
          --background-secondary: #141420;
          --background-tertiary: #1e1e2e;
          --background-card: #0f0f1a;
          --text-primary: #f8fafc;
          --text-secondary: #cbd5e1;
          --text-muted: #94a3b8;
          --border-primary: #2d3748;
          --border-secondary: #4a5568;

          --glass-bg: rgba(20, 20, 32, 0.85);
          --glass-border: rgba(255, 255, 255, 0.1);
        }
        
        .glass-card {
          background: var(--glass-bg);
          backdrop-filter: blur(24px);
          border: 1px solid var(--glass-border);
        }
        
        .gradient-border {
          background: linear-gradient(135deg, var(--primary-accent), var(--secondary-accent-2)) padding-box,
                      linear-gradient(135deg, var(--primary-accent), var(--secondary-accent-2)) border-box;
          border: 2px solid transparent;
        }
        
        .text-gradient {
          background: linear-gradient(135deg, var(--primary-accent-light), var(--primary-accent), var(--secondary-accent-2));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glow-effect {
          box-shadow: 0 0 40px rgba(245, 158, 11, 0.4),
                      0 0 80px rgba(245, 158, 11, 0.1);
        }
        
        .card-hover-effect {
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover-effect:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6),
                      0 0 50px rgba(245, 158, 11, 0.3);
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .float-animation {
          animation: float 6s ease-in-out infinite;
        }

        .draggable-slider {
          cursor: grab;
          user-select: none; /* Prevents text selection during drag */
        }
        .draggable-slider.active-drag {
          cursor: grabbing;
        }
      `}</style>
      <div className={`min-h-screen font-sans bg-gradient-to-br from-[var(--background-primary)] via-[var(--background-secondary)] to-[var(--background-primary)] text-[var(--text-primary)] relative overflow-hidden ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-[var(--primary-accent)]/30 to-[var(--secondary-accent-2)]/20 rounded-full blur-3xl float-animation"></div>
          <div className="absolute -bottom-40 -left-40 w-[32rem] h-[32rem] bg-gradient-to-r from-[var(--secondary-accent-1)]/20 to-[var(--primary-accent)]/15 rounded-full blur-3xl float-animation" style={{ animationDelay: '-3s' }}></div>
          <div className="absolute top-1/2 left/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gradient-to-r from-[var(--secondary-accent-2)]/5 to-[var(--primary-accent)]/5 rounded-full blur-3xl float-animation" style={{ animationDelay: '-1.5s' }}></div>
        </div>

        <header className="sticky top-0 z-30 glass-card border-b border-[var(--border-primary)]">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 py-5 sm:py-6">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-4 sm:gap-6 ${isRTL ? 'flex-row-reverse' : ''}`} onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
                 <div className="relative group">
                   <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-2xl gradient-border glow-effect group-hover:glow-effect transition-all">
                     <span className="text-3xl sm:text-4xl font-black text-gradient">G</span>
                   </div>
                   <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[var(--primary-accent)] to-[var(--secondary-accent-2)] opacity-20 blur-xl group-hover:opacity-40 transition-all"></div>
                 </div>
                <div className={`${isRTL ? 'text-right' : 'text-left'} hidden sm:block`}>
                  <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-gradient">
                    {settings.appName}
                  </h1>
                  <p className="text-sm text-[var(--text-muted)] tracking-wider font-medium">{t.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {isAdmin && (
                  <Button
                    onClick={() => setShowAdminPanel(true)}
                    className="glass-card border-amber-400/30 hover:border-amber-400/60 text-amber-300 hover:text-amber-200 relative hidden sm:flex group hover:glow-effect transition-all"
                  >
                    <Edit className="w-4 h-4 sm:mr-2 transition-transform group-hover:rotate-12" />
                    <span className="hidden sm:inline font-semibold">Admin</span>
                    {hasPendingChanges && (
                      <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold px-2 py-1 text-xs animate-pulse">
                        !
                      </Badge>
                    )}
                  </Button>
                )}
                <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
                <Button
                  onClick={() => setShowCart(true)}
                  className="relative glass-card border-[var(--border-primary)] hover:border-[var(--primary-accent)]/60 hover:glow-effect transition-all group px-4 py-2"
                >
                  <ShoppingCart className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'} text-[var(--primary-accent)] group-hover:scale-110 transition-transform`} />
                  <span className="hidden sm:inline font-semibold text-[var(--text-primary)]">{t.cart}</span>
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-[var(--primary-accent)] to-[var(--primary-accent-light)] text-black font-bold px-2.5 py-1 text-xs glow-effect animate-bounce">
                      {getTotalItems()}
                    </Badge>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </header>

        {isAdmin && (
          <div className="sm:hidden fixed bottom-6 left-6 z-30">
            <Button
              onClick={() => setShowAdminPanel(true)}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-2xl glow-effect relative group"
            >
              <Edit className="w-6 h-6 transition-transform group-hover:rotate-12" />
              {hasPendingChanges && (
                <Badge className="absolute -top-1 -right-1 bg-red-500 text-white font-bold px-1.5 py-0.5 text-xs animate-pulse">
                  !
                </Badge>
              )}
            </Button>
          </div>
        )}

        <nav className="glass-card border-b border-[var(--border-primary)] relative">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 space-y-6">
            <div ref={categorySliderRef} className="flex gap-4 overflow-x-auto scrollbar-hide pb-3 draggable-slider">
              {Object.entries(menuData).map(([key, category]) => (
                <motion.button
                  key={key}
                  onMouseDown={handleMouseDown} // Attach mouse down listener
                  onClick={(e) => handleClickWrapper(e, () => setActiveCategory(key))} // Wrap click logic
                  className={`relative flex-shrink-0 px-8 py-4 rounded-2xl font-bold text-lg transition-colors duration-300 outline-none min-w-[160px] group
                    ${activeCategory === key
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  style={{ zIndex: 1 }}
                >
                  <span className={`relative z-10 text-2xl ${isRTL ? 'ml-3' : 'mr-3'} transition-transform group-hover:scale-125`}>{category.icon}</span>
                  <span className="relative z-10">{t[category.nameKey]}</span>
                  
                  {activeCategory === key && (
                    <motion.div
                      layoutId="active-category-highlight"
                      className="absolute inset-0 rounded-2xl glass-card gradient-border glow-effect"
                      style={{ borderRadius: '1rem', zIndex: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
            
            {menuData[activeCategory] && Object.keys(menuData[activeCategory].subcategories).length > 0 && (
              <div ref={subcategorySliderRef} className="flex gap-3 overflow-x-auto scrollbar-hide border-t border-[var(--border-primary)]/30 pt-6 draggable-slider">
                {Object.entries(menuData[activeCategory].subcategories).map(([key, subcat]) => (
                  <button 
                    key={key} 
                    onMouseDown={handleMouseDown} // Attach mouse down listener
                    onClick={(e) => handleClickWrapper(e, () => setActiveSubcategory(key))} // Wrap click logic
                    className={`flex-shrink-0 px-6 py-3 text-base rounded-xl font-semibold transition-all duration-300 min-w-[120px] text-center ${
                      activeSubcategory === key 
                        ? 'glass-card border-[var(--primary-accent)]/60 text-[var(--text-primary)] glow-effect' 
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] glass-card border-[var(--border--primary)] hover:border-[var(--border-secondary)] hover:glow-effect'
                    }`}
                  >
                    {subcat.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <main className="relative z-0 max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + activeSubcategory}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {menuData[activeCategory] && menuData[activeCategory].subcategories[activeSubcategory] && (
                <ProductCategory
                  category={menuData[activeCategory].subcategories[activeSubcategory]}
                  onProductSelect={(product, isEdit) => handleProductSelect(product, isEdit, activeCategory, activeSubcategory)}
                  onAddToCart={addToCart}
                  priceTiers={priceTiers}
                  translations={t}
                  isRTL={isRTL}
                  isAdmin={isAdmin}
                  onUpdateProduct={updateProductInline}
                  onUpdateCategoryName={(newName) => updateSubcategoryName(activeCategory, activeSubcategory, newName)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
        
        <CartSidebar
          isOpen={showCart}
          onClose={() => setShowCart(false)}
          cart={cart}
          updateQuantity={updateQuantity}
          totalPrice={cartTotalPrice}
          priceTiers={priceTiers}
          calculateTierPrice={calculateTierPrice}
          translations={t}
          isRTL={isRTL}
          onCopyOrder={handleCopyOrder}
        />
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseProductModal}
          onAddToCart={addToCart}
          priceTiers={priceTiers}
          calculateTierPrice={calculateTierPrice}
          translations={t}
          isRTL={isRTL}
          isAdmin={isAdmin}
          onUpdateProduct={updateProductInline}
          onMoveProduct={moveProduct}
          startInEditMode={isProductModalEditMode}
          menuData={menuData}
          initialCategory={productContext.category}
          initialSubcategory={productContext.subcategory}
        />
        <AdminLoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={() => {
            setIsAdmin(true);
            setShowLoginModal(false);
            showActionToast(t.admin_login_success || 'Logged in as Admin!', 'success');
          }}
        />
        {isAdmin && (
          <AdminPanel 
            isOpen={showAdminPanel}
            onClose={() => setShowAdminPanel(false)}
            menuData={menuData} 
            setMenuData={setMenuData} 
            priceTiers={priceTiers}
            setPriceTiers={setPriceTiers}
            translations={translations}
            setTranslations={setTranslations}
            settings={settings}
            setSettings={setSettings}
            pendingChanges={pendingChanges}
            onClearChanges={clearPendingChanges}
            onSavePendingChanges={savePendingChanges}
            onShowToast={showActionToast}
          />
        )}
        <AddedToCartToast
            item={lastAddedItem}
            onClose={() => setLastAddedItem(null)}
            translations={t}
            isRTL={isRTL}
        />
        <ActionToast toast={actionToast} onClose={() => setActionToast(null)} />
      </div>
    </>
  );
}
