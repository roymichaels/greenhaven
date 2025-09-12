import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Save, X, Plus, Trash2, Upload, ChevronRight, ChevronDown, Edit3, Settings, Package, Languages, Palette } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import MediaUploader from './MediaUploader';

export default function EditMode({ 
  menuData, 
  setMenuData, 
  priceTiers, 
  setPriceTiers, 
  translations,
  setTranslations,
  settings,
  setSettings,
  onFinish,
  onCancel
}) {
  const [activeTab, setActiveTab] = useState('products');
  const [expandedCategories, setExpandedCategories] = useState({});
  const [newPricePoint, setNewPricePoint] = useState({});

  const t = translations[Object.keys(translations)[0]];

  const toggleCategory = (categoryKey) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }));
  };

  const addNewCategory = () => {
    const newCategoryKey = `category_${Date.now()}`;
    const newCategory = {
      nameKey: "new_category",
      icon: "🌟",
      subcategories: {
        general: {
          name: "General",
          products: []
        }
      }
    };

    setMenuData(prev => ({
      ...prev,
      [newCategoryKey]: newCategory
    }));

    setTranslations(prev => ({
      ...prev,
      he: {
        ...prev.he,
        "new_category": "קטגוריה חדשה"
      },
      en: {
        ...prev.en,
        "new_category": "New Category"
      }
    }));

    setExpandedCategories(prev => ({
      ...prev,
      [newCategoryKey]: true
    }));
  };

  const deleteCategory = (categoryKey) => {
    setMenuData(prev => {
      const updated = { ...prev };
      delete updated[categoryKey];
      return updated;
    });

    setExpandedCategories(prev => {
      const updated = { ...prev };
      delete updated[categoryKey];
      return updated;
    });
  };

  const addNewSubcategory = (categoryKey) => {
    const newSubKey = `sub_${Date.now()}`;
    setMenuData(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        subcategories: {
          ...prev[categoryKey].subcategories,
          [newSubKey]: {
            name: "New Subcategory",
            products: []
          }
        }
      }
    }));
  };

  const deleteSubcategory = (categoryKey, subcategoryKey) => {
    setMenuData(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        subcategories: Object.fromEntries(
          Object.entries(prev[categoryKey].subcategories).filter(
            ([key]) => key !== subcategoryKey
          )
        )
      }
    }));
  };

  const updateProductField = (productId, field, value) => {
    setMenuData(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      Object.keys(updated).forEach(catKey => {
        Object.keys(updated[catKey].subcategories).forEach(subKey => {
          const productIndex = updated[catKey].subcategories[subKey].products.findIndex(p => p.id === productId);
          if (productIndex !== -1) {
            updated[catKey].subcategories[subKey].products[productIndex][field] = value;
          }
        });
      });
      return updated;
    });
  };

  const updateCategoryField = (categoryKey, field, value) => {
    setMenuData(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        [field]: value
      }
    }));
  };

  const updateSubcategoryField = (categoryKey, subcategoryKey, field, value) => {
    setMenuData(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        subcategories: {
          ...prev[categoryKey].subcategories,
          [subcategoryKey]: {
            ...prev[categoryKey].subcategories[subcategoryKey],
            [field]: value
          }
        }
      }
    }));
  };

  const updateTranslation = (language, key, value) => {
    setTranslations(prev => ({
      ...prev,
      [language]: {
        ...prev[language],
        [key]: value
      }
    }));
  };

  const addNewProduct = (categoryKey, subcategoryKey) => {
    const newId = Date.now();
    const newProduct = {
      id: newId,
      name: "New Product",
      descriptionKey: "new_product_desc",
      thc: "20%",
      type: "Hybrid",
      media: [
        {
          id: 1,
          url: "https://images.unsplash.com/photo-1598930232513-7561b3c8a9ba?w=400&h=400&fit=crop&q=80",
          type: "image",
          isPrimary: true
        }
      ],
      tier: Object.keys(priceTiers)[0] || 'exotic_flower'
    };

    setMenuData(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        subcategories: {
          ...prev[categoryKey].subcategories,
          [subcategoryKey]: {
            ...prev[categoryKey].subcategories[subcategoryKey],
            products: [...prev[categoryKey].subcategories[subcategoryKey].products, newProduct]
          }
        }
      }
    }));

    if (!translations.he["new_product_desc"]) {
      setTranslations(prev => ({
        ...prev,
        he: { ...prev.he, "new_product_desc": "תיאור מוצר חדש" },
        en: { ...prev.en, "new_product_desc": "New product description" }
      }));
    }
  };

  const deleteProduct = (productId) => {
    setMenuData(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      Object.keys(updated).forEach(catKey => {
        Object.keys(updated[catKey].subcategories).forEach(subKey => {
          updated[catKey].subcategories[subKey].products = 
            updated[catKey].subcategories[subKey].products.filter(p => p.id !== productId);
        });
      });
      return updated;
    });
  };

  const updatePriceTierField = (tierKey, field, value) => {
    setPriceTiers(prev => ({
      ...prev,
      [tierKey]: { ...prev[tierKey], [field]: value }
    }));
  };

  const updatePriceTierValue = (tierKey, weight, price) => {
    setPriceTiers(prev => ({
      ...prev,
      [tierKey]: {
        ...prev[tierKey],
        tiers: { ...prev[tierKey].tiers, [weight]: parseFloat(price) || 0 }
      }
    }));
  };

  const addPricePointToTier = (tierKey) => {
    const { weight, price } = newPricePoint[tierKey] || {};
    if (!weight || !price) return;

    setPriceTiers(prev => ({
      ...prev,
      [tierKey]: {
        ...prev[tierKey],
        tiers: { ...prev[tierKey].tiers, [weight]: parseFloat(price) }
      }
    }));
    setNewPricePoint(prev => ({ ...prev, [tierKey]: { weight: '', price: '' } }));
  };
  
  const deletePricePoint = (tierKey, weight) => {
      const newTiers = { ...priceTiers[tierKey].tiers };
      delete newTiers[weight];
      setPriceTiers(prev => ({
        ...prev,
        [tierKey]: { ...prev[tierKey], tiers: newTiers }
      }));
  };

  const addNewPriceTier = () => {
    const newTierKey = `tier_${Date.now()}`;
    setPriceTiers(prev => ({
      ...prev,
      [newTierKey]: {
        nameKey: "new_tier_name",
        tiers: { "1": 50 },
        unit: "gram"
      }
    }));
    setTranslations(prev => ({
      ...prev,
      he: { ...prev.he, "new_tier_name": "דרגת מחיר חדשה" },
      en: { ...prev.en, "new_tier_name": "New Price Tier" }
    }));
  };
  
  const deletePriceTier = (tierKey) => {
    const updatedTiers = { ...priceTiers };
    delete updatedTiers[tierKey];
    setPriceTiers(updatedTiers);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900 text-white">
      {/* Header with Tabs */}
      <div className="sticky top-0 bg-zinc-900/95 backdrop-blur-lg border-b border-zinc-700 px-3 sm:px-6 pt-4 pb-4 z-20">
        <div className="grid grid-cols-4 bg-zinc-800 p-1 rounded-xl gap-1 w-full">
          <button
            onClick={() => setActiveTab('products')}
            className={`py-3 px-2 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-1 sm:gap-2 ${
              activeTab === 'products'
                ? 'bg-zinc-700 text-white shadow-lg'
                : 'text-zinc-400 hover:text-zinc-300'
            }`}
          >
            <Package className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Products</span>
            <span className="sm:hidden">Items</span>
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`py-3 px-2 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-1 sm:gap-2 ${
              activeTab === 'pricing'
                ? 'bg-zinc-700 text-white shadow-lg'
                : 'text-zinc-400 hover:text-zinc-300'
            }`}
          >
            <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
            Pricing
          </button>
          <button
            onClick={() => setActiveTab('translations')}
            className={`py-3 px-2 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-1 sm:gap-2 ${
              activeTab === 'translations'
                ? 'bg-zinc-700 text-white shadow-lg'
                : 'text-zinc-400 hover:text-zinc-300'
            }`}
          >
            <Languages className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Translations</span>
            <span className="sm:hidden">Lang</span>
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-2 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-1 sm:gap-2 ${
              activeTab === 'settings'
                ? 'bg-zinc-700 text-white shadow-lg'
                : 'text-zinc-400 hover:text-zinc-300'
            }`}
          >
            <Palette className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Settings</span>
            <span className="sm:hidden">Settings</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'products' && (
          <div className="p-4 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Categories & Products</h3>
                <p className="text-zinc-400 text-sm mt-1">Manage your product catalog</p>
              </div>
              <Button
                onClick={addNewCategory}
                className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl px-4 sm:px-6 py-2 sm:py-3 font-semibold shadow-lg text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </Button>
            </div>

            <div className="space-y-4">
              {Object.entries(menuData).map(([categoryKey, category]) => (
                <Card key={categoryKey} className="border-zinc-700 bg-zinc-800/60 rounded-xl overflow-hidden shadow-lg">
                  <CardHeader className="p-0">
                    <button
                      className="w-full p-4 sm:p-6 hover:bg-zinc-700/30 transition-colors text-left"
                      onClick={() => toggleCategory(categoryKey)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="flex items-center gap-2 sm:gap-3">
                            {expandedCategories[categoryKey] ? (
                              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400" />
                            ) : (
                              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400" />
                            )}
                            <div className="text-xl sm:text-2xl">{category.icon}</div>
                          </div>
                          <div>
                            <p className="font-bold text-white text-lg sm:text-xl">
                              {translations.he[category.nameKey] || category.nameKey}
                            </p>
                            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                              {Object.keys(category.subcategories).length} subcategories • {
                                Object.values(category.subcategories).reduce((total, subcat) => 
                                  total + subcat.products.length, 0
                                )} products
                            </p>
                          </div>
                        </div>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCategory(categoryKey);
                          }}
                          size="icon"
                          variant="destructive"
                          className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-red-600/80 hover:bg-red-700"
                        >
                          <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                    </button>
                  </CardHeader>

                  {expandedCategories[categoryKey] && (
                    <CardContent className="p-4 sm:p-6 pt-0 space-y-6">
                      {/* Category Settings */}
                      <div className="bg-zinc-900/60 rounded-xl p-4 sm:p-6 border border-zinc-700">
                        <h4 className="font-bold text-white mb-4 sm:mb-6 flex items-center gap-2 text-base sm:text-lg">
                          <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                          Category Settings
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-zinc-300 mb-2 sm:mb-3">Translation Key</label>
                            <Input
                              value={category.nameKey}
                              onChange={(e) => updateCategoryField(categoryKey, 'nameKey', e.target.value)}
                              className="bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-zinc-300 mb-2 sm:mb-3">Hebrew Name</label>
                            <Input
                              value={translations.he[category.nameKey] || ''}
                              onChange={(e) => updateTranslation('he', category.nameKey, e.target.value)}
                              className="bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs sm:text-sm font-medium text-zinc-300 mb-2 sm:mb-3">Icon</label>
                            <Input
                              value={category.icon}
                              onChange={(e) => updateCategoryField(categoryKey, 'icon', e.target.value)}
                              className="bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12 text-sm"
                              placeholder="🌿"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Subcategories */}
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <h4 className="font-bold text-white flex items-center gap-2 text-base sm:text-lg">
                            <Package className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                            Subcategories
                          </h4>
                          <Button
                            onClick={() => addNewSubcategory(categoryKey)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm"
                          >
                            <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                            Add Subcategory
                          </Button>
                        </div>

                        <div className="space-y-4">
                          {Object.entries(category.subcategories).map(([subKey, subcategory]) => (
                            <div key={subKey} className="bg-zinc-800/60 rounded-xl border border-zinc-600">
                              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 border-b border-zinc-600 gap-3 sm:gap-4">
                                <div className="flex-1 min-w-0">
                                  <Input
                                    value={subcategory.name}
                                    onChange={(e) => updateSubcategoryField(categoryKey, subKey, 'name', e.target.value)}
                                    className="font-bold bg-transparent border-zinc-600 p-2 sm:p-3 focus:ring-0 text-white text-base sm:text-xl"
                                  />
                                </div>
                                <div className="flex items-center gap-3 sm:gap-4">
                                  <span className="text-xs sm:text-sm text-zinc-400 bg-zinc-700 px-2 sm:px-3 py-1 sm:py-2 rounded-lg whitespace-nowrap">
                                    {subcategory.products.length} products
                                  </span>
                                  <Button
                                    onClick={() => addNewProduct(categoryKey, subKey)}
                                    size="sm"
                                    className="bg-amber-600 hover:bg-amber-700 text-white rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm whitespace-nowrap"
                                  >
                                    <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                                    Add Product
                                  </Button>
                                  <Button
                                    onClick={() => deleteSubcategory(categoryKey, subKey)}
                                    size="icon"
                                    variant="destructive"
                                    className="w-8 h-8 sm:w-10 sm:h-10"
                                  >
                                    <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                  </Button>
                                </div>
                              </div>

                              <div className="p-4 sm:p-6">
                                {subcategory.products.length === 0 ? (
                                  <div className="text-center py-8 sm:py-16 text-zinc-500 border-2 border-dashed border-zinc-700 rounded-xl">
                                    <Package className="w-12 h-12 sm:w-20 sm:h-20 mx-auto mb-4 opacity-30" />
                                    <p className="text-base sm:text-lg font-medium mb-2">No products yet</p>
                                    <p className="text-sm">Click "Add Product" to get started</p>
                                  </div>
                                ) : (
                                  <div className="grid grid-cols-1 gap-6">
                                    {subcategory.products.map((product) => (
                                      <div key={product.id} className="bg-zinc-900/70 border border-zinc-700 rounded-xl overflow-hidden shadow-lg">
                                        
                                        {/* Product Header */}
                                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-zinc-700">
                                          <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-600">
                                              {product.media?.[0] ? (
                                                <img 
                                                  src={product.media[0].url} 
                                                  alt={product.name}
                                                  className="w-full h-full object-cover"
                                                />
                                              ) : (
                                                <div className="w-full h-full flex items-center justify-center text-zinc-500 text-xs">
                                                  No Image
                                                </div>
                                              )}
                                            </div>
                                            <div>
                                              <h5 className="font-bold text-white text-base sm:text-lg">{product.name}</h5>
                                              <p className="text-xs sm:text-sm text-zinc-400">{product.thc} • {product.type}</p>
                                            </div>
                                          </div>
                                          <Button
                                            onClick={() => deleteProduct(product.id)}
                                            size="icon"
                                            variant="destructive"
                                            className="w-8 h-8 sm:w-10 sm:h-10"
                                          >
                                            <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                          </Button>
                                        </div>
                                        
                                        {/* Media Section & Product Fields */}
                                        <div className="p-4 sm:p-6">
                                          <div className="mb-4 sm:mb-6">
                                            <h6 className="font-bold text-white text-sm sm:text-base mb-3 sm:mb-4">Product Media</h6>
                                            <MediaUploader
                                              mediaFiles={product.media || []}
                                              onMediaChange={(newMedia) => updateProductField(product.id, 'media', newMedia)}
                                              productName={product.name}
                                            />
                                          </div>

                                          <div className="space-y-4">
                                            <div>
                                              <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider">Product Name</label>
                                              <Input
                                                value={product.name}
                                                onChange={(e) => updateProductField(product.id, 'name', e.target.value)}
                                                className="font-bold text-base sm:text-lg bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12"
                                                placeholder="Enter product name"
                                              />
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                              <div>
                                                <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider">THC %</label>
                                                <div className="relative">
                                                  <Input
                                                    value={product.thc.replace('%', '')}
                                                    onChange={(e) => updateProductField(product.id, 'thc', `${e.target.value}%`)}
                                                    placeholder="25"
                                                    className="bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12 pr-8 text-sm"
                                                  />
                                                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-zinc-400 text-sm font-medium">%</span>
                                                </div>
                                              </div>
                                              <div>
                                                <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider">Type</label>
                                                <Select
                                                  value={product.type}
                                                  onValueChange={(value) => updateProductField(product.id, 'type', value)}
                                                >
                                                  <SelectTrigger className="bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12 text-sm">
                                                    <SelectValue placeholder="Select type" />
                                                  </SelectTrigger>
                                                  <SelectContent className="bg-zinc-800 border-zinc-600 z-[200]">
                                                    {["Indica", "Sativa", "Hybrid", "Rosin", "Crystalline", "Terps", "Infused", "Hash", "Vape"].map(type => (
                                                      <SelectItem key={type} value={type} className="text-white hover:bg-zinc-700 focus:bg-zinc-700 text-sm">
                                                        {type}
                                                      </SelectItem>
                                                    ))}
                                                  </SelectContent>
                                                </Select>
                                              </div>
                                            </div>

                                            <div>
                                              <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-wider">Price Tier</label>
                                              <Select
                                                value={product.tier}
                                                onValueChange={(value) => updateProductField(product.id, 'tier', value)}
                                              >
                                                <SelectTrigger className="bg-zinc-800 border-zinc-600 text-white h-10 sm:h-12 text-sm">
                                                  <SelectValue placeholder="Select price tier" />
                                                </SelectTrigger>
                                                <SelectContent className="bg-zinc-800 border-zinc-600 z-[200]">
                                                  {Object.entries(priceTiers).map(([key, tier]) => (
                                                    <SelectItem key={key} value={key} className="text-white hover:bg-zinc-700 focus:bg-zinc-700 text-sm">
                                                      {translations.en[tier.nameKey] || tier.nameKey} (₪{tier.tiers[1]}/{tier.unit === 'gram' ? 'g' : 'item'})
                                                    </SelectItem>
                                                  ))}
                                                </SelectContent>
                                              </Select>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="p-4 sm:p-6 space-y-8">
             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Price Tier Configuration</h3>
                  <p className="text-zinc-400 text-sm mt-1">Set pricing for different product categories</p>
                </div>
                <Button onClick={addNewPriceTier} className="bg-green-600 hover:bg-green-700 shadow-lg rounded-xl px-4 sm:px-6 py-2 sm:py-3 text-sm">
                  <Plus className="w-4 h-4 mr-2" />Add New Tier
                </Button>
            </div>

            {Object.entries(priceTiers).map(([tierKey, tierInfo]) => (
              <Card key={tierKey} className="border-zinc-700 bg-zinc-800/60 rounded-xl shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                          <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                        </div>
                        <div>
                            <Input
                                value={translations.en[tierInfo.nameKey] || tierInfo.nameKey}
                                onChange={(e) => updateTranslation('en', tierInfo.nameKey, e.target.value)}
                                className="font-bold text-white text-xl sm:text-2xl bg-transparent border-0 p-0 h-auto focus:ring-0"
                            />
                            <p className="text-sm text-zinc-400 mt-2">Price per {tierInfo.unit}</p>
                        </div>
                    </div>
                     <Button onClick={() => deletePriceTier(tierKey)} variant="destructive" size="icon" className="w-8 h-8 sm:w-10 sm:h-10">
                        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5"/>
                     </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8 p-4 sm:p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                     <div>
                        <label className="text-xs sm:text-sm font-bold text-zinc-300 mb-2 sm:mb-3 block">Translation Key</label>
                        <Input
                            value={tierInfo.nameKey}
                            onChange={(e) => updatePriceTierField(tierKey, 'nameKey', e.target.value)}
                            className="bg-zinc-800 border-zinc-600 h-10 sm:h-12 text-sm"
                        />
                     </div>
                     <div>
                        <label className="text-xs sm:text-sm font-bold text-zinc-300 mb-2 sm:mb-3 block">Unit</label>
                        <Select value={tierInfo.unit} onValueChange={(val) => updatePriceTierField(tierKey, 'unit', val)}>
                            <SelectTrigger className="bg-zinc-800 border-zinc-600 h-10 sm:h-12"><SelectValue/></SelectTrigger>
                            <SelectContent className="z-[200] bg-zinc-800 border-zinc-600 text-white">
                              <SelectItem value="gram" className="text-white hover:bg-zinc-700 focus:bg-zinc-700">Gram</SelectItem>
                              <SelectItem value="item" className="text-white hover:bg-zinc-700 focus:bg-zinc-700">Item</SelectItem>
                            </SelectContent>
                        </Select>
                     </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="text-sm font-bold text-zinc-300">Price Points</label>
                    {Object.entries(tierInfo.tiers).map(([weight, price]) => (
                      <div key={weight} className="flex items-center gap-4 p-4 bg-zinc-900/60 rounded-xl">
                        <Input type="number" value={weight} readOnly className="w-24 bg-zinc-800 border-zinc-700 h-12 text-sm" />
                        <span className="text-zinc-400 font-medium">{tierInfo.unit === 'gram' ? 'g' : 'x'}</span>
                        <Input
                            type="number"
                            step="0.01"
                            value={price}
                            onChange={(e) => updatePriceTierValue(tierKey, weight, e.target.value)}
                            className="flex-1 bg-zinc-800 border-zinc-600 h-12 text-sm"
                        />
                        <span className="text-zinc-400 font-medium">₪</span>
                         <Button onClick={() => deletePricePoint(tierKey, weight)} variant="ghost" size="icon" className="w-8 h-8 sm:w-10 sm:h-10 text-red-500 hover:text-red-400">
                           <Trash2 className="w-4 h-4 sm:w-5 sm:h-5"/>
                         </Button>
                      </div>
                    ))}
                  </div>

                   <div className="flex items-end gap-2 sm:gap-4 border-t border-zinc-700 pt-4 sm:pt-6">
                        <div className="flex-1">
                            <label className="text-xs font-bold text-zinc-400 block mb-2">Amount</label>
                            <Input
                                type="number"
                                placeholder="e.g. 10"
                                value={newPricePoint[tierKey]?.weight || ''}
                                onChange={(e) => setNewPricePoint(p => ({...p, [tierKey]: {...p[tierKey], weight: e.target.value}}))}
                                className="bg-zinc-800 border-zinc-600 h-10 sm:h-12"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs font-bold text-zinc-400 block mb-2">Price (₪)</label>
                            <Input
                                type="number"
                                placeholder="e.g. 150"
                                value={newPricePoint[tierKey]?.price || ''}
                                onChange={(e) => setNewPricePoint(p => ({...p, [tierKey]: {...p[tierKey], price: e.target.value}}))}
                                className="bg-zinc-800 border-zinc-600 h-10 sm:h-12"
                            />
                        </div>
                        <Button onClick={() => addPricePointToTier(tierKey)} className="h-10 sm:h-12 bg-amber-600 hover:bg-amber-700 px-4 sm:px-6">
                          <Plus className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2"/>
                          <span className="hidden sm:inline">Add</span>
                        </Button>
                    </div>

                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'translations' && (
          <div className="p-4 sm:p-6 space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Translation Management</h3>
              <p className="text-zinc-400 text-sm mt-1">Manage text in different languages</p>
            </div>
            
            {Object.entries(translations).map(([lang, strings]) => (
              <Card key={lang} className="border-zinc-700 bg-zinc-800/60 rounded-xl shadow-lg">
                <CardHeader className="p-4 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <Languages className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg sm:text-xl">
                        {lang === 'he' ? 'Hebrew (עברית)' : 'English'}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-1">{Object.keys(strings).length} translations</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-4">
                    {Object.entries(strings).map(([key, value]) => (
                      <div key={key} className="bg-zinc-900/60 rounded-xl border border-zinc-700 p-4 sm:p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="md:col-span-1 flex items-center">
                            <span className="text-sm font-medium text-zinc-400 break-all">{key}</span>
                          </div>
                          <div className="md:col-span-2">
                            {value.length > 60 ? (
                              <Textarea
                                value={value}
                                onChange={(e) => updateTranslation(lang, key, e.target.value)}
                                className="bg-zinc-800 border-zinc-600 text-sm min-h-[100px] resize-none"
                                rows={3}
                              />
                            ) : (
                              <Input
                                value={value}
                                onChange={(e) => updateTranslation(lang, key, e.target.value)}
                                className="bg-zinc-800 border-zinc-600 text-sm h-10 sm:h-12"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="p-4 sm:p-6 space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Store Settings</h3>
              <p className="text-zinc-400 text-sm mt-1">Update app name and theme colors</p>
            </div>
            <Card className="border-zinc-700 bg-zinc-800/60 rounded-xl shadow-lg">
              <CardContent className="p-4 sm:p-6 space-y-6">
                <div>
                  <label className="text-xs sm:text-sm font-bold text-zinc-300 mb-2 block">App Name</label>
                  <Input
                    value={settings.appName}
                    onChange={(e) => setSettings({ ...settings, appName: e.target.value })}
                    className="bg-zinc-800 border-zinc-600 h-10 sm:h-12"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="text-xs sm:text-sm font-bold text-zinc-300 mb-2 block">Primary Color</label>
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                      className="w-full h-10 sm:h-12 bg-zinc-800 border border-zinc-600 rounded-md p-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-bold text-zinc-300 mb-2 block">Accent Color</label>
                    <input
                      type="color"
                      value={settings.accentColor}
                      onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                      className="w-full h-10 sm:h-12 bg-zinc-800 border border-zinc-600 rounded-md p-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 p-4 bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-700">
        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <Button 
            onClick={onCancel} 
            variant="outline" 
            className="w-full sm:flex-1 py-3 rounded-xl border-red-500/50 text-red-400 hover:bg-red-900/20 hover:text-red-300 font-bold text-sm"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button 
            onClick={onFinish} 
            className="w-full sm:flex-1 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg text-sm"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}