import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { calculateShippingQuote, BELT_WEIGHT_GRAMS, PACKAGING_WEIGHT_GRAMS } from '../utils/shippingCalculator';

import b1 from '../assets/products/Black/1.webp';
import n1 from '../assets/products/Navy/1.webp';
import br1 from '../assets/products/Brown/1.webp';
import m1 from '../assets/products/Maroon/1.webp';
import k1 from '../assets/products/Khaki/1.webp';
import wp1 from '../assets/products/Women/Pink/1.webp';
import wpu1 from '../assets/products/Women/Purple/1.webp';

export const colorImageMap = {
  Black: b1,
  Navy: n1,
  Brown: br1,
  Maroon: m1,
  Khaki: k1,
  'Lime Rush': '/AST Macrame Kids/Neon Green/1.webp',
  'Red Blaze': '/AST Macrame Kids/Red/1.webp',
  'Shadow Black': '/AST Macrame Kids/Black/1.webp',
  'Ocean Navy': '/AST Macrame Kids/Navy/1.webp',
  'Neon Green': '/AST Macrame Kids/Neon Green/1.webp',
  Red: '/AST Macrame Kids/Red/1.webp',
  'Kids-Black': '/AST Macrame Kids/Black/1.webp',
  'Kids-Navy': '/AST Macrame Kids/Navy/1.webp',
  'Kids-Neon Green': '/AST Macrame Kids/Neon Green/1.webp',
  'Kids-Red': '/AST Macrame Kids/Red/1.webp',
  Pink: wp1,
  Purple: wpu1,
  'Blush Pink': wp1,
  'Royal Purple': wpu1,
  'Women-Pink': wp1,
  'Women-Purple': wpu1,
};

const CartWishlistContext = createContext();

export const useCartWishlist = () => {
  const context = useContext(CartWishlistContext);
  if (!context) {
    throw new Error('useCartWishlist must be used within a CartWishlistProvider');
  }
  return context;
};

// Strategic volume pricing formula for Adult Belt (850 base price, 2 for 1490)
export const calculateTierPriceBDT = (totalQty) => {
  if (totalQty <= 0) return 0;
  if (totalQty === 1) return 850;
  if (totalQty === 2) return 1490; // 745/pc (Save 210)
  if (totalQty === 3) return 2090; // 697/pc (Save 460)
  if (totalQty === 4) return 2650; // 662.5/pc (Save 750)
  if (totalQty === 5) return 3150; // 630/pc (Save 1100)
  return totalQty * 630;           // 630/pc for 6+
};

// Strategic volume pricing formula for Women's Waist Belt (590 base price, 2 for 1080)
export const calculateWomenTierPriceBDT = (totalQty) => {
  if (totalQty <= 0) return 0;
  if (totalQty === 1) return 590;
  if (totalQty === 2) return 1080; // 540/pc (Save 420)
  if (totalQty === 3) return 1530; // 510/pc (Save 720)
  if (totalQty === 4) return 1960; // 490/pc (Save 1040)
  if (totalQty === 5) return 2350; // 470/pc (Save 1400)
  return totalQty * 470;           // 470/pc for 6+
};

// Strategic volume pricing formula for Kids Belt (600 base price, 2 for 1090)
export const calculateKidsTierPriceBDT = (totalQty) => {
  if (totalQty <= 0) return 0;
  if (totalQty === 1) return 600;
  if (totalQty === 2) return 1090; // 545/pc (Save 610)
  if (totalQty === 3) return 1560; // 520/pc (Save 990)
  if (totalQty === 4) return 1980; // 495/pc (Save 1420)
  if (totalQty === 5) return 2350; // 470/pc (Save 1900)
  return totalQty * 470;           // 470/pc for 6+
};

export const CartWishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('ast_sample_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [retailCart, setRetailCart] = useState(() => {
    try {
      const savedRetail = localStorage.getItem('ast_retail_cart');
      if (savedRetail !== null) return JSON.parse(savedRetail);
      const legacy = localStorage.getItem('ast_sample_cart');
      const parsed = legacy ? JSON.parse(legacy) : [];
      return Array.isArray(parsed) ? parsed.filter((i) => !!i.isRetail) : [];
    } catch {
      return [];
    }
  });

  const [sampleCart, setSampleCart] = useState(() => {
    try {
      const legacy = localStorage.getItem('ast_sample_cart');
      const parsed = legacy ? JSON.parse(legacy) : [];
      return Array.isArray(parsed) ? parsed.filter((i) => !i.isRetail) : [];
    } catch {
      return [];
    }
  });

  const [activeCartTab, setActiveCartTab] = useState(() => {
    try {
      const savedRetail = localStorage.getItem('ast_retail_cart');
      const legacy = localStorage.getItem('ast_sample_cart');
      const retailList = savedRetail !== null
        ? JSON.parse(savedRetail)
        : (legacy ? JSON.parse(legacy).filter((i) => !!i.isRetail) : []);
      const sampleList = legacy ? JSON.parse(legacy).filter((i) => !i.isRetail) : [];
      return retailList.length > 0 && sampleList.length === 0 ? 'retail' : 'sample';
    } catch {
      return 'sample';
    }
  });

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const autoCloseTimerRef = useRef(null);

  const cancelCartAutoClose = useCallback(() => {
    if (autoCloseTimerRef.current) {
      clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
    }
  }, []);

  const openCartTemporarily = useCallback((durationMs = 4000) => {
    cancelCartAutoClose();
    setIsCartOpen(true);
    autoCloseTimerRef.current = setTimeout(() => {
      setIsCartOpen(false);
      autoCloseTimerRef.current = null;
    }, durationMs);
  }, [cancelCartAutoClose]);

  const openCart = useCallback(() => {
    cancelCartAutoClose();
    setIsCartOpen(true);
  }, [cancelCartAutoClose]);

  const closeCart = useCallback(() => {
    cancelCartAutoClose();
    setIsCartOpen(false);
  }, [cancelCartAutoClose]);

  // Localization state
  const [localCurrency, setLocalCurrency] = useState('BDT');
  const [currencySymbol, setCurrencySymbol] = useState('৳');
  const [exchangeRate, setExchangeRate] = useState(1);
  const [userCountry, setUserCountry] = useState('Bangladesh');
  const [userCountryCode, setUserCountryCode] = useState('BD');
  const [userContinentCode, setUserContinentCode] = useState('AS');
  const [userCallingCode, setUserCallingCode] = useState('+880');

  useEffect(() => {
    try {
      localStorage.setItem('ast_sample_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('ast_retail_cart', JSON.stringify(retailCart));
    } catch (e) {
      console.error('Failed to save retail cart', e);
    }
  }, [retailCart]);

  useEffect(() => {
    try {
      localStorage.setItem('ast_sample_cart', JSON.stringify(sampleCart));
    } catch (e) {
      console.error('Failed to save sample cart', e);
    }
  }, [sampleCart]);

  // Fetch localization with caching & graceful fallback
  useEffect(() => {
    let isMounted = true;
    const fetchLocalization = async () => {
      try {
        // 1. Check cached localization
        const cached = sessionStorage.getItem('ast_user_localization');
        if (cached) {
          try {
            const data = JSON.parse(cached);
            if (isMounted && data) {
              setUserCountry(data.country || 'Bangladesh');
              setUserCountryCode(data.countryCode || 'BD');
              setUserContinentCode(data.continentCode || 'AS');
              setUserCallingCode(data.callingCode || '+880');
              setLocalCurrency(data.currencyCode || 'BDT');
              setCurrencySymbol(data.symbol || '৳');
              setExchangeRate(data.rate || 1);
              return;
            }
          } catch (_) {}
        }

        const symbolMap = { 
          'USD': '$', 
          'EUR': '€', 
          'GBP': '£', 
          'BDT': '৳', 
          'CAD': 'CA$', 
          'AUD': 'AU$', 
          'AED': 'AED ', 
          'SAR': 'SAR ', 
          'QAR': 'QAR ', 
          'KWD': 'KWD ', 
          'BHD': 'BHD ', 
          'OMR': 'OMR ', 
          'INR': '₹', 
          'SGD': 'S$', 
          'MYR': 'RM ', 
          'JPY': '¥', 
          'CNY': '¥' 
        };

        let currencyCode = 'BDT';
        let country = 'Bangladesh';
        let countryCode = 'BD';
        let continentCode = 'AS';
        let callingCode = '+880';

        // Try primary IP service with 4s timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        try {
          const ipRes = await fetch('https://ipwho.is/', { signal: controller.signal });
          clearTimeout(timeoutId);
          if (ipRes.ok) {
            const ipData = await ipRes.json();
            if (ipData.success !== false) {
              currencyCode = ipData.currency || ipData.currency_code || 'BDT';
              country = ipData.country || 'Bangladesh';
              countryCode = ipData.country_code || 'BD';
              continentCode = ipData.continent_code || 'AS';
              callingCode = ipData.calling_code ? `+${ipData.calling_code.replace('+', '')}` : '+880';
            }
          }
        } catch (_) {
          // Fallback to ipapi.co if needed
          try {
            const fallbackRes = await fetch('https://ipapi.co/json/');
            if (fallbackRes.ok) {
              const fallbackData = await fallbackRes.json();
              currencyCode = fallbackData.currency || 'BDT';
              country = fallbackData.country_name || 'Bangladesh';
              countryCode = fallbackData.country_code || 'BD';
              continentCode = fallbackData.continent_code || 'AS';
              callingCode = fallbackData.country_calling_code || '+880';
            }
          } catch (_) {}
        }

        const symbol = symbolMap[currencyCode] || currencyCode + ' ';

        if (!isMounted) return;
        setUserCountry(country);
        setUserCountryCode(countryCode);
        setUserContinentCode(continentCode);
        setUserCallingCode(callingCode);
        setLocalCurrency(currencyCode);
        setCurrencySymbol(symbol);

        let rate = 1;
        if (currencyCode !== 'BDT') {
          try {
            const erRes = await fetch('https://api.exchangerate-api.com/v4/latest/BDT');
            if (erRes.ok) {
              const erData = await erRes.json();
              rate = erData.rates?.[currencyCode] || 1;
            }
          } catch (_) {}
        }

        if (!isMounted) return;
        setExchangeRate(rate);

        // Cache result for session
        sessionStorage.setItem('ast_user_localization', JSON.stringify({
          country,
          countryCode,
          continentCode,
          callingCode,
          currencyCode,
          symbol,
          rate
        }));
      } catch (err) {
        // Fallback default is BDT
      }
    };

    fetchLocalization();
    return () => { isMounted = false; };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2600);
  };

  // Wishlist actions
  const addToWishlist = (item) => {
    const isKids = item.productId === 'kids' || (item.title && item.title.toLowerCase().includes('kids'));
    const isWomen = item.productId === 'women' || (item.title && (item.title.toLowerCase().includes('women') || item.title.toLowerCase().includes('waist')));
    const resolvedProductId = isKids ? 'kids' : isWomen ? 'women' : 'adult';
    const defaultTitle = isKids ? 'AST Handmade Macramé Kids Belt' : isWomen ? 'AST Women’s Handmade Macramé Waist Belt' : 'AST Handmade Macramé Belt';
    const defaultBasePrice = isKids ? 600 : isWomen ? 590 : 850;
    const defaultRegularPrice = isKids ? 850 : isWomen ? 750 : 1050;
    const id = item.id || `${resolvedProductId !== 'adult' ? resolvedProductId + '-' : ''}${item.color || (isKids ? 'Neon Green' : isWomen ? 'Pink' : 'Black')}-${item.size || (isKids ? 'One' : 'M')}`;
    const exists = wishlist.some(w => w.id === id);
    if (!exists) {
      const newItem = {
        id,
        productId: resolvedProductId,
        title: item.title || defaultTitle,
        color: item.color || (isKids ? 'Neon Green' : isWomen ? 'Pink' : 'Black'),
        size: item.size || (isKids ? 'One' : 'M'),
        priceBDT: item.priceBDT || defaultBasePrice,
        regularPriceBDT: item.regularPriceBDT || defaultRegularPrice,
        image: item.image || colorImageMap[item.color] || (isWomen ? wp1 : isKids ? '/AST Macrame Kids/Neon Green/1.webp' : b1),
        addedAt: Date.now()
      };
      setWishlist(prev => [newItem, ...prev]);
      showToast('Added to Wishlist ❤️');
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(w => w.id !== id));
    showToast('Removed from Wishlist');
  };

  const isInWishlist = (color, size, productId = 'adult') => {
    const prefix = productId !== 'adult' ? `${productId}-` : '';
    const id = `${prefix}${color}-${size}`;
    return wishlist.some(w => w.id === id || (w.color === color && w.size === size && (w.productId || 'adult') === productId));
  };

  const toggleWishlist = (item) => {
    const isKids = item.productId === 'kids' || (item.title && item.title.toLowerCase().includes('kids'));
    const isWomen = item.productId === 'women' || (item.title && (item.title.toLowerCase().includes('women') || item.title.toLowerCase().includes('waist')));
    const resolvedProductId = isKids ? 'kids' : isWomen ? 'women' : 'adult';
    const id = item.id || `${resolvedProductId !== 'adult' ? resolvedProductId + '-' : ''}${item.color || (isKids ? 'Neon Green' : isWomen ? 'Pink' : 'Black')}-${item.size || (isKids ? 'One' : 'M')}`;
    if (wishlist.some(w => w.id === id)) {
      removeFromWishlist(id);
      return false;
    } else {
      addToWishlist(item);
      return true;
    }
  };

  // Cart actions (isolated Retail and Sample carts)
  const addToCart = (item, qty = 1) => {
    const isRetail = !!item.isRetail;
    const isKids = item.productId === 'kids' || (item.title && item.title.toLowerCase().includes('kids'));
    const isWomen = item.productId === 'women' || (item.title && (item.title.toLowerCase().includes('women') || item.title.toLowerCase().includes('waist')));
    const resolvedProductId = isKids ? 'kids' : isWomen ? 'women' : 'adult';
    const defaultTitle = isKids ? 'AST Handmade Macramé Kids Belt' : isWomen ? 'AST Women’s Handmade Macramé Waist Belt' : 'AST Handmade Macramé Belt';
    const defaultBasePrice = isKids ? 600 : isWomen ? 590 : 850;
    const defaultRegularPrice = isKids ? 850 : isWomen ? 750 : 1050;
    const id = item.id || `${resolvedProductId !== 'adult' ? resolvedProductId + '-' : ''}${item.color || (isKids ? 'Neon Green' : isWomen ? 'Pink' : 'Black')}-${item.size || (isKids ? 'One' : 'M')}`;

    const upsert = (prev) => {
      const existingIndex = prev.findIndex(c => c.id === id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty
        };
        return updated;
      }
      const newItem = {
        id,
        productId: resolvedProductId,
        title: item.title || defaultTitle,
        color: item.color || (isKids ? 'Neon Green' : isWomen ? 'Pink' : 'Black'),
        size: item.size || (isKids ? 'One' : 'M'),
        quantity: qty,
        basePriceBDT: item.basePriceBDT || item.priceBDT || defaultBasePrice,
        regularPriceBDT: item.regularPriceBDT || defaultRegularPrice,
        image: item.image || colorImageMap[item.color] || (isWomen ? wp1 : isKids ? '/AST Macrame Kids/Neon Green/1.webp' : b1),
        isRetail,
        orderType: item.orderType || 'single',
        comboColor1: item.comboColor1,
        comboSize1: item.comboSize1,
        comboColor2: item.comboColor2,
        comboSize2: item.comboSize2
      };
      return [...prev, newItem];
    };

    if (isRetail) {
      setRetailCart(upsert);
      setActiveCartTab('retail');
    } else {
      setSampleCart(upsert);
      setActiveCartTab('sample');
    }
  };

  const removeFromCart = (id, mode) => {
    if (mode === 'retail') {
      setRetailCart(prev => prev.filter(item => item.id !== id));
    } else if (mode === 'sample') {
      setSampleCart(prev => prev.filter(item => item.id !== id));
    } else {
      setRetailCart(prev => prev.filter(item => item.id !== id));
      setSampleCart(prev => prev.filter(item => item.id !== id));
    }
    showToast('Removed from Cart');
  };

  const updateCartQuantity = (id, newQty, mode) => {
    if (newQty <= 0) {
      removeFromCart(id, mode);
      return;
    }
    const updateList = prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item);
    if (mode === 'retail') {
      setRetailCart(updateList);
    } else if (mode === 'sample') {
      setSampleCart(updateList);
    } else {
      setRetailCart(updateList);
      setSampleCart(updateList);
    }
  };

  const clearCart = (mode) => {
    if (mode === 'retail') {
      setRetailCart([]);
    } else if (mode === 'sample') {
      setSampleCart([]);
    } else {
      setRetailCart([]);
      setSampleCart([]);
    }
  };

  const moveToCartFromWishlist = (item) => {
    addToCart(item, 1);
    removeFromWishlist(item.id);
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  // Dynamic shipping calculation helper
  const getShippingQuote = useCallback((qty = 1) => {
    return calculateShippingQuote(qty, userCountryCode, userContinentCode, exchangeRate);
  }, [userCountryCode, userContinentCode, exchangeRate]);

  // Aggregated calculations across isolated carts
  const retailCartQuantity = retailCart.reduce((sum, item) => sum + item.quantity, 0);
  const sampleCartQuantity = sampleCart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartQuantity = retailCartQuantity + sampleCartQuantity;
  const totalWishlistCount = wishlist.length;

  const hasBothCarts = retailCart.length > 0 && sampleCart.length > 0;
  const resolvedCartTab =
    activeCartTab === 'retail' && retailCart.length > 0
      ? 'retail'
      : activeCartTab === 'sample' && sampleCart.length > 0
        ? 'sample'
        : retailCart.length > 0
          ? 'retail'
          : 'sample';

  const cart = resolvedCartTab === 'retail' ? retailCart : sampleCart;
  const isRetailCart = resolvedCartTab === 'retail' && retailCart.length > 0;
  const activeCartQuantity = isRetailCart ? retailCartQuantity : sampleCartQuantity;

  // Sample Cart Calculations (Tiered by product)
  const adultSampleItems = sampleCart.filter(i => i.productId !== 'kids' && i.productId !== 'women');
  const womenSampleItems = sampleCart.filter(i => i.productId === 'women');
  const kidsSampleItems = sampleCart.filter(i => i.productId === 'kids');
  const adultSampleQty = adultSampleItems.reduce((s, i) => s + i.quantity, 0);
  const womenSampleQty = womenSampleItems.reduce((s, i) => s + i.quantity, 0);
  const kidsSampleQty = kidsSampleItems.reduce((s, i) => s + i.quantity, 0);

  const totalPriceBDT = calculateTierPriceBDT(adultSampleQty) + calculateWomenTierPriceBDT(womenSampleQty) + calculateKidsTierPriceBDT(kidsSampleQty);
  const regularPriceBDT = (adultSampleQty * 850) + (womenSampleQty * 750) + (kidsSampleQty * 850);
  const savingsBDT = Math.max(0, regularPriceBDT - totalPriceBDT);

  const totalPriceLocal = totalPriceBDT * exchangeRate;
  const regularPriceLocal = regularPriceBDT * exchangeRate;
  const savingsLocal = savingsBDT * exchangeRate;
  const unitPriceLocal = sampleCartQuantity > 0 ? totalPriceLocal / sampleCartQuantity : 850 * exchangeRate;

  // Retail Cart Calculations
  const adultSingleRetail = retailCart.filter(i => i.orderType === 'single' && i.productId !== 'kids' && i.productId !== 'women');
  const womenSingleRetail = retailCart.filter(i => i.orderType === 'single' && i.productId === 'women');
  const kidsSingleRetail = retailCart.filter(i => i.orderType === 'single' && i.productId === 'kids');
  
  const adultComboRetail = retailCart.filter(i => i.orderType === 'combo' && i.productId !== 'kids' && i.productId !== 'women');
  const womenComboRetail = retailCart.filter(i => i.orderType === 'combo' && i.productId === 'women');
  const kidsComboRetail = retailCart.filter(i => i.orderType === 'combo' && i.productId === 'kids');

  const adultSingleQty = adultSingleRetail.reduce((s, i) => s + i.quantity, 0);
  const womenSingleQty = womenSingleRetail.reduce((s, i) => s + i.quantity, 0);
  const kidsSingleQty = kidsSingleRetail.reduce((s, i) => s + i.quantity, 0);
  
  const adultComboQty = adultComboRetail.reduce((s, i) => s + i.quantity, 0);
  const womenComboQty = womenComboRetail.reduce((s, i) => s + i.quantity, 0);
  const kidsComboQty = kidsComboRetail.reduce((s, i) => s + i.quantity, 0);

  const singleItemsCount = adultSingleQty + womenSingleQty + kidsSingleQty;
  const comboItemsCount = adultComboQty + womenComboQty + kidsComboQty;

  const singleSellingTotalBDT = calculateTierPriceBDT(adultSingleQty) + calculateWomenTierPriceBDT(womenSingleQty) + calculateKidsTierPriceBDT(kidsSingleQty);
  const singleRegularTotalBDT = (adultSingleQty * 1050) + (womenSingleQty * 750) + (kidsSingleQty * 850);

  const comboSellingTotalBDT = (adultComboQty * 1490) + (womenComboQty * 1080) + (kidsComboQty * 1090);
  const comboRegularTotalBDT = (adultComboQty * 2100) + (womenComboQty * 1500) + (kidsComboQty * 1700);

  const retailRegularTotalBDT = singleRegularTotalBDT + comboRegularTotalBDT;
  const retailSellingTotalBDT = singleSellingTotalBDT + comboSellingTotalBDT;
  const retailSavingsTotalBDT = Math.max(0, retailRegularTotalBDT - retailSellingTotalBDT);

  // Dynamic Shipping for Sample Cart
  const cartShippingQuote = getShippingQuote(sampleCartQuantity || 1);
  const shippingCostLocal = cartShippingQuote.costLocal;

  return (
    <CartWishlistContext.Provider
      value={{
        wishlist,
        cart,
        retailCart,
        sampleCart,
        activeCartTab: resolvedCartTab,
        setActiveCartTab,
        hasBothCarts,
        retailCartQuantity,
        sampleCartQuantity,
        activeCartQuantity,
        isWishlistOpen,
        setIsWishlistOpen,
        isCartOpen,
        setIsCartOpen,
        openCartTemporarily,
        cancelCartAutoClose,
        openCart,
        closeCart,
        toastMessage,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        moveToCartFromWishlist,
        totalCartQuantity,
        totalWishlistCount,
        isRetailCart,
        totalPriceBDT,
        regularPriceBDT,
        savingsBDT,
        totalPriceLocal,
        regularPriceLocal,
        savingsLocal,
        unitPriceLocal,
        singleItemsCount,
        comboItemsCount,
        adultSingleQty,
        womenSingleQty,
        kidsSingleQty,
        adultComboQty,
        womenComboQty,
        kidsComboQty,
        adultSampleQty,
        womenSampleQty,
        kidsSampleQty,
        singleSellingTotalBDT,
        retailRegularTotalBDT,
        retailSellingTotalBDT,
        retailSavingsTotalBDT,
        localCurrency,
        currencySymbol,
        exchangeRate,
        userCountry,
        userCountryCode,
        userContinentCode,
        userCallingCode,
        getShippingQuote,
        cartShippingQuote,
        shippingCostLocal,
        showToast
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
};

