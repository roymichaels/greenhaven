
const menuConfig = {
  "settings": {
    "appName": "Green Haven",
    "primaryColor": "#16a34a",
    "accentColor": "#f59e0b"
  },
  "translations": {
    "he": {
      "title": "גרין הייבן",
      "subtitle": "קולקציות אקסקלוסיביות",
      "currency_symbol": "₪",
      "cart": "הזמנה",
      "exotic_flower": "פרח אקזוטי",
      "artisanal_extracts": "תמציות אומנותיות",
      "designer_stash": "אוסף מעצבים",
      "designer_vapes": "וייפים פרימיום",
      "galactic_runtz": "היברידי מתוק ופירותי עם אופוריה מעולמות אחרים.",
      "black_diamond_og": "אינדיקה חזקה עם אפקטי הרגעה עמוקים וארומה עשירה וארצית.",
      "quantum_kush": "סאטיבה מרוממת ששולחת את המוח שלך לחלל היפר יצירתי.",
      "live_rosin_jam": "תמצית מלא-ספקטרום, ללא ממסים עם עקביות דמוית ריבה.",
      "thca_diamonds": "THCA גבישי טהור לחוויה אולטרא-חזקה ונקייה.",
      "liquid_terpenes": "טרפנים טהורים הנגזרים מקנביס לשדרוג כל סשן.",
      "moonrock_comets": "פרח מהמדף העליון, שמן חשיש וציפוי עבה של קייף זהוב.",
      "hashish_temple_ball": "חשיש מגולגל ביד באופן מסורתי עם פרופיל מתובל ומורכב.",
      "gold_plated_vape": "עט וייפ חד-פעמי מצופה זהב 24 קראט במהדורה מוגבלת.",
      "your_order": "ההזמנה שלך",
      "empty_cart": "העגלה שלך ריקה.",
      "curate_selection": "בחר את הפריטים שלך מהתפריט.",
      "mix_match": "מיקס אנד מאץ'",
      "grand_total": "סה\"כ לתשלום:",
      "checkout_telegram": "המשך להזמנה בטלגרם",
      "copy_order": "העתק הזמנה",
      "copied": "ההזמנה הועתקה!",
      "pricing_tiers": "דרגות מחיר",
      "quantity": "כמות",
      "total_price": "מחיר כולל",
      "add_to_order": "הוסף להזמנה",
      "starts_at": "החל מ-",
      "gram": "גרם",
      "grams": "גרם",
      "item": "פריט",
      "items": "פריטים",
      "close": "סגור",
      "details": "פרטים",
      "add": "הוסף",
      "add_to_cart": "נוסף להזמנה",
      "added_to_cart": "נוסף להזמנה!",
      "total_title": "סה\"כ:",
      "order_from": "הזמנה מ-Green Haven",
      "premium_collection_part1": "קולקציית פרימיום של",
      "premium_collection_part2": ""
    },
    "en": {
      "title": "Green Haven",
      "subtitle": "Exclusive Curations",
      "currency_symbol": "₪",
      "cart": "Order",
      "exotic_flower": "Exotic Flower",
      "artisanal_extracts": "Artisanal Extracts",
      "designer_stash": "Designer Stash",
      "designer_vapes": "Designer Vapes",
      "galactic_runtz": "A sweet and fruity hybrid with otherworldly euphoria.",
      "black_diamond_og": "A potent indica with deep relaxation effects and a rich, earthy aroma.",
      "quantum_kush": "A soaring sativa that launches your mind into creative hyperspace.",
      "live_rosin_jam": "Full-spectrum, solventless extract with a jam-like consistency.",
      "thca_diamonds": "Pure, crystalline THCA for an ultra-potent and clean experience.",
      "liquid_terpenes": "Pure, cannabis-derived terpenes to enhance any session.",
      "moonrock_comets": "Top-shelf flower, hash oil, and a thick coat of golden kief.",
      "hashish_temple_ball": "Traditionally hand-rolled hashish with a spicy, complex profile.",
      "gold_plated_vape": "A limited edition, 24k gold-plated disposable vape pen.",
      "your_order": "Your Order",
      "empty_cart": "Your bag is empty.",
      "curate_selection": "Curate your selection from the menu.",
      "mix_match": "Mix & Match",
      "grand_total": "Grand Total:",
      "checkout_telegram": "Checkout via Telegram",
      "copy_order": "Copy Order",
      "copied": "Order Copied!",
      "pricing_tiers": "Pricing Tiers",
      "quantity": "Quantity",
      "total_price": "Total Price",
      "add_to_order": "Add to Order",
      "starts_at": "Starts at",
      "gram": "gram",
      "grams": "grams",
      "item": "item",
      "items": "items",
      "close": "Close",
      "details": "Details",
      "add": "Add",
      "add_to_cart": "Added to order",
      "added_to_cart": "Added to order!",
      "total_title": "Total:",
      "order_from": "Green Haven Order",
      "premium_collection_part1": "Premium collection of",
      "premium_collection_part2": ""
    }
  },
  "priceTiers": {
    "exotic_flower": {
      "nameKey": "exotic_flower",
      "tiers": {
        "1": 80,
        "3.5": 260,
        "7": 500,
        "14": 950,
        "28": 1800
      },
      "unit": "gram"
    },
    "artisanal_extract": {
      "nameKey": "artisanal_extracts",
      "tiers": {
        "1": 280,
        "3.5": 900,
        "7": 1600
      },
      "unit": "gram"
    },
    "designer_stash": {
      "nameKey": "designer_stash",
      "tiers": {
        "1": 160
      },
      "unit": "item"
    },
    "designer_vape": {
      "nameKey": "designer_vapes",
      "tiers": {
        "1": 450
      },
      "unit": "item"
    }
  },
  "menuData": {
    "flower": {
      "nameKey": "exotic_flower",
      "icon": "🌿",
      "subcategories": {
        "top_shelf": {
          "name": "Top Shelf",
          "products": [
            {
              "id": 1,
              "name": "Galactic Runtz",
              "descriptionKey": "galactic_runtz",
              "thc": "28%",
              "type": "Hybrid",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1598930232513-7561b3c8a9ba?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "exotic_flower"
            },
            {
              "id": 2,
              "name": "Black Diamond OG",
              "descriptionKey": "black_diamond_og",
              "thc": "26%",
              "type": "Indica",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1611270622354-9457f8a77bab?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "exotic_flower"
            }
          ]
        },
        "boutique": {
          "name": "Boutique",
          "products": [
            {
              "id": 3,
              "name": "Quantum Kush",
              "descriptionKey": "quantum_kush",
              "thc": "27%",
              "type": "Sativa",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1609265726215-5120f2184d0a?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "exotic_flower"
            }
          ]
        }
      }
    },
    "concentrates": {
      "nameKey": "artisanal_extracts",
      "icon": "💎",
      "subcategories": {
        "extracts": {
          "name": "Extracts",
          "products": [
            {
              "id": 4,
              "name": "Live Rosin Jam",
              "descriptionKey": "live_rosin_jam",
              "thc": "88%",
              "type": "Rosin",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1628135899986-1601e3559384?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "artisanal_extract"
            },
            {
              "id": 5,
              "name": "THCA Diamonds",
              "descriptionKey": "thca_diamonds",
              "thc": "99.9%",
              "type": "Crystalline",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1617415444985-58580554c0da?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "artisanal_extract"
            }
          ]
        },
        "terpenes": {
          "name": "Terpenes",
          "products": [
            {
              "id": 6,
              "name": "Liquid Terpenes",
              "descriptionKey": "liquid_terpenes",
              "thc": "0%",
              "type": "Terps",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1628135899986-1601e3559384?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "artisanal_extract"
            }
          ]
        }
      }
    },
    "premium": {
      "nameKey": "designer_stash",
      "icon": "✨",
      "subcategories": {
        "infused": {
          "name": "Infused",
          "products": [
            {
              "id": 7,
              "name": "Moonrock Comets",
              "descriptionKey": "moonrock_comets",
              "thc": "55%",
              "type": "Infused",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1575556635035-ac1d4e4b500b?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "designer_stash"
            },
            {
              "id": 8,
              "name": "Hashish Temple Ball",
              "descriptionKey": "hashish_temple_ball",
              "thc": "60%",
              "type": "Hash",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1608303598002-b320dc3be50f?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "designer_stash"
            }
          ]
        },
        "vapes": {
          "name": "Vapes",
          "products": [
            {
              "id": 9,
              "name": "Gold-Plated Vape",
              "descriptionKey": "gold_plated_vape",
              "thc": "92%",
              "type": "Vape",
              "media": [
                {
                  "id": 1,
                  "url": "https://images.unsplash.com/photo-1628135899986-1601e3559384?w=400&h=400&fit=crop&q=80",
                  "type": "image",
                  "isPrimary": true
                }
              ],
              "tier": "designer_vape"
            }
          ]
        }
      }
    }
  }
};

export default menuConfig;
