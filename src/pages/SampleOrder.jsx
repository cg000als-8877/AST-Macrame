import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Minus, X, ArrowRight } from 'lucide-react';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

import { useCartWishlist, calculateTierPriceBDT } from '../context/CartWishlistContext';
import { PRODUCTS, calculateAdultTierPriceBDT, calculateKidsTierPriceBDT } from '../data/products';

const Accordion = ({ title, isOpen, onClick, children }) => (
  <div className="bg-[#FAF8F5] rounded-2xl mb-3 last:mb-0 overflow-hidden p-4 sm:p-5">
    <button 
      type="button"
      onClick={onClick}
      className="w-full flex justify-between items-center text-left cursor-pointer group select-none"
    >
      <span className="font-serif text-sm sm:text-base md:text-lg text-[#111111] font-medium group-hover:text-[#131E33] transition-colors duration-200">{title}</span>
      {isOpen ? <Minus className="w-4 h-4 text-[#555558]" strokeWidth={1.5} /> : <Plus className="w-4 h-4 text-[#555558]" strokeWidth={1.5} />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="pt-3.5 text-[#555558] text-xs sm:text-sm leading-relaxed">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const SampleOrder = () => {
  const { 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setIsCartOpen,
    openCartTemporarily,
    currencySymbol,
    exchangeRate,
    userCountry,
    getShippingQuote
  } = useCartWishlist();
  
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');
  const [activeProductId, setActiveProductId] = useState(() => {
    return (productParam && PRODUCTS[productParam.toLowerCase()]) ? productParam.toLowerCase() : 'adult';
  });

  const activeProduct = PRODUCTS[activeProductId] || PRODUCTS.adult;
  const colors = activeProduct.colors;
  const defaultSizeForProduct = activeProduct.defaultSize || activeProduct.sizes[0] || 'One';

  const [selectedColor, setSelectedColor] = useState(activeProduct.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(defaultSizeForProduct);
  const [quantity, setQuantity] = useState(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [openAccordions, setOpenAccordions] = useState({
    description: true,
    materials: true,
    custom: true
  });
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isSamplePolicyOpen, setIsSamplePolicyOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  useEffect(() => {
    const prodParam = searchParams.get('product');
    const colorParam = searchParams.get('color');

    let currentProdId = activeProductId;
    if (prodParam && PRODUCTS[prodParam.toLowerCase()]) {
      currentProdId = prodParam.toLowerCase();
      setActiveProductId(currentProdId);
    }

    const currentProd = PRODUCTS[currentProdId] || PRODUCTS.adult;
    const defSize = currentProd.defaultSize || currentProd.sizes[0] || 'One';

    if (colorParam) {
      const matched = currentProd.colors.find(c => c.name.toLowerCase() === colorParam.toLowerCase());
      if (matched) {
        setSelectedColor(matched.name);
      } else {
        setSelectedColor(currentProd.colors[0].name);
      }
    } else {
      setSelectedColor(currentProd.colors[0].name);
    }

    setSelectedSize(defSize);
    setActiveIndex(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [searchParams]);

  useEffect(() => {
    document.title = `Sample Order | ${activeProduct.title} - AST Macramé`;
  }, [activeProduct]);

  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [lightboxImage]);

  const allColorGalleryItems = useMemo(() => {
    return (activeProduct.colors || []).flatMap(c => 
      (c.images || []).map((img, idx) => ({ color: c.name, img, subIndex: idx }))
    );
  }, [activeProduct]);

  const images = useMemo(() => {
    const matchedColor = (activeProduct.colors || []).find(c => c.name === selectedColor) || activeProduct.colors[0];
    return matchedColor?.images || [];
  }, [activeProduct, selectedColor]);

  const scrollRef = React.useRef(null);
  const scrollTimeoutRef = React.useRef(null);

  const handleColorChange = (colorName) => {
    setSelectedColor(colorName);
    const targetIdx = allColorGalleryItems.findIndex(item => item.color === colorName);
    if (targetIdx !== -1) {
      setActiveIndex(targetIdx);
      if (scrollRef.current) {
        const itemWidth = scrollRef.current.clientWidth || scrollRef.current.offsetWidth;
        scrollRef.current.scrollTo({
          left: itemWidth * targetIdx,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleSizeChange = (newSize) => {
    setSelectedSize(newSize);
  };

  const handleQuantityUpdate = (newQty) => {
    setQuantity(Math.max(1, Math.min(20, newQty)));
  };

  const singlePriceBDT = activeProduct.singlePriceBDT || 850;
  const regularPriceBDT = singlePriceBDT * quantity;
  const totalPriceBDT = activeProduct.calculateTierPrice 
    ? activeProduct.calculateTierPrice(quantity) 
    : (activeProductId === 'kids' ? calculateKidsTierPriceBDT(quantity) : calculateTierPriceBDT(quantity));
  const savingsBDT = Math.max(0, regularPriceBDT - totalPriceBDT);

  const unitPriceLocal = quantity > 0 ? (totalPriceBDT / quantity) * exchangeRate : singlePriceBDT * exchangeRate;
  const totalPriceLocal = totalPriceBDT * exchangeRate;
  const regularPriceLocal = regularPriceBDT * exchangeRate;
  const savingsLocal = savingsBDT * exchangeRate;
  const currentShipping = getShippingQuote(quantity);

  const nextTierInfo = activeProductId === 'kids' ? {
    1: { targetQty: 2, priceBDT: 1090, saveBDT: 110 },
    2: { targetQty: 3, priceBDT: 1560, saveBDT: 240 },
    3: { targetQty: 4, priceBDT: 1980, saveBDT: 420 },
    4: { targetQty: 5, priceBDT: 2350, saveBDT: 650 },
  }[quantity] : (activeProductId === 'women' ? {
    1: { targetQty: 2, priceBDT: 1080, saveBDT: 100 },
    2: { targetQty: 3, priceBDT: 1530, saveBDT: 240 },
    3: { targetQty: 4, priceBDT: 1960, saveBDT: 400 },
    4: { targetQty: 5, priceBDT: 2350, saveBDT: 600 },
  }[quantity] : {
    1: { targetQty: 2, priceBDT: 1490, saveBDT: 210 },
    2: { targetQty: 3, priceBDT: 2090, saveBDT: 460 },
    3: { targetQty: 4, priceBDT: 2650, saveBDT: 750 },
    4: { targetQty: 5, priceBDT: 3150, saveBDT: 1100 },
  }[quantity]);

  const handleAddToCart = () => {
    addToCart({
      productId: activeProductId,
      title: activeProduct.title,
      color: selectedColor,
      size: selectedSize,
      priceBDT: singlePriceBDT
    }, quantity);
    openCartTemporarily(4000);
  };

  const isWishlisted = isInWishlist(selectedColor, selectedSize);

  const handleToggleWishlistClick = () => {
    toggleWishlist({
      productId: activeProductId,
      title: activeProduct.title,
      color: selectedColor,
      size: selectedSize,
      priceBDT: singlePriceBDT
    });
  };

  const toggleAccordion = (title) => {
    setOpenAccordions(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const handleScroll = (e) => {
    const container = e.target;
    if (!container) return;
    const { scrollLeft, clientWidth } = container;
    if (clientWidth > 0 && allColorGalleryItems.length > 0) {
      const newIndex = Math.round(scrollLeft / clientWidth);
      if (newIndex >= 0 && newIndex < allColorGalleryItems.length) {
        if (newIndex !== activeIndex) {
          setActiveIndex(newIndex);
        }
        const item = allColorGalleryItems[newIndex];
        if (item && item.color !== selectedColor) {
          if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
          scrollTimeoutRef.current = setTimeout(() => {
            setSelectedColor(item.color);
          }, 80);
        }
      }
    }
  };

  const scrollToSubIndex = (subIdx) => {
    const currentColor = selectedColor || 'Black';
    const targetIdx = allColorGalleryItems.findIndex(
      item => item.color === currentColor && item.subIndex === subIdx
    );
    if (targetIdx !== -1) {
      setActiveIndex(targetIdx);
      if (scrollRef.current) {
        const itemWidth = scrollRef.current.clientWidth || scrollRef.current.offsetWidth;
        scrollRef.current.scrollTo({
          left: itemWidth * targetIdx,
          behavior: 'smooth'
        });
      }
    }
  };

  const currentSubIndex = allColorGalleryItems[activeIndex]?.subIndex ?? 0;

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndEvent = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNextImage();
    }
    if (isRightSwipe) {
      handlePrevImage();
    }
  };

  const handleNextImage = (e) => {
    if (e) e.stopPropagation();
    const currentIdx = allColorGalleryItems.findIndex(item => item.img === lightboxImage);
    if (currentIdx !== -1) {
      setLightboxImage(allColorGalleryItems[(currentIdx + 1) % allColorGalleryItems.length].img);
    }
  };

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation();
    const currentIdx = allColorGalleryItems.findIndex(item => item.img === lightboxImage);
    if (currentIdx !== -1) {
      setLightboxImage(allColorGalleryItems[(currentIdx - 1 + allColorGalleryItems.length) % allColorGalleryItems.length].img);
    }
  };

  return (
    <div className="w-full bg-white min-h-screen pt-[50px] sm:pt-[76px] md:pt-[96px]">
      <div className="max-w-7xl mx-auto px-0 lg:px-12">
        
        {/* Product Hero & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-3 sm:gap-y-5 lg:gap-y-0 lg:gap-x-10 items-start mb-4 sm:mb-6 lg:mb-8">
          
          <motion.div 
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative px-0 lg:px-0 lg:col-span-7"
          >
            {/* Mobile Product Gallery */}
            <div className="lg:hidden w-full px-0 pt-0 mb-3 sm:mb-4">
              <div className="relative w-full overflow-hidden">
                <div 
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="w-full flex overflow-x-auto snap-x snap-mandatory gap-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden overscroll-x-contain"
                  style={{ 
                    scrollSnapType: 'x mandatory',
                    WebkitOverflowScrolling: 'touch'
                  }}
                >
                  {allColorGalleryItems.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="relative w-full min-w-full shrink-0 aspect-square bg-[#FAF8F5] overflow-hidden snap-start snap-always rounded-none select-none"
                      style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
                    >
                      <img 
                        src={item.img} 
                        alt={`Macrame Belt ${item.color} view ${item.subIndex + 1}`} 
                        onClick={() => setLightboxImage(item.img)}
                        className="w-full h-full object-cover object-center cursor-zoom-in select-none pointer-events-auto"
                        draggable="false"
                        loading={idx < 4 ? "eager" : "lazy"}
                      />
                    </div>
                  ))}
                </div>

                {/* Zoom Hint (Mobile) */}
                <div className="absolute bottom-3 right-3 pointer-events-none bg-black/60 text-white text-[11px] px-2.5 py-1 rounded font-medium z-10">
                  Tap to zoom
                </div>
              </div>

              {/* Thumbnails Underneath Product Image */}
              <div className="flex gap-1.5 sm:gap-2 mt-2 px-3 w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {images.map((img, idx) => {
                  const isActive = currentSubIndex === idx;
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => scrollToSubIndex(idx)}
                      className={`relative aspect-square w-[calc((100%-5*0.375rem)/6)] shrink-0 overflow-hidden transition-opacity duration-200 rounded-none cursor-pointer ${
                        isActive
                          ? 'opacity-100'
                          : 'opacity-45 hover:opacity-100'
                      }`}
                      aria-label={`Select product image ${idx + 1}`}
                    >
                      <img 
                        src={img} 
                        alt={`Thumbnail ${idx + 1}`} 
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop 2-Column Grid */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-full aspect-square bg-[#FAF8F5] overflow-hidden group rounded-none">
                  <motion.img 
                    key={selectedColor + idx}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    src={img} 
                    alt={`Macrame Belt ${selectedColor} view ${idx + 1}`} 
                    onClick={() => setLightboxImage(img)}
                    className="absolute inset-0 w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500 cursor-zoom-in"
                  />
                  {idx === 0 && (
                    <div className="absolute bottom-3 left-3 pointer-events-none bg-black/60 text-white text-[11px] px-2.5 py-1 rounded font-medium z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Click to zoom
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col px-4 sm:px-6 lg:px-0 lg:pt-0 lg:col-span-5"
          >
            {/* Header / Title */}
            <p className="text-xs font-sans font-medium text-[#C85A32] mb-1.5">{activeProduct.subtitle}</p>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-serif text-[#111111] mb-2 font-medium">{activeProduct.title}</h1>
            <p className="text-xs sm:text-sm text-[#555558] mb-5 leading-relaxed">
              {activeProduct.shortDesc}
            </p>
            
            {/* Price Display */}
            <div className="mb-5">
              <div className="flex items-center gap-2.5 flex-wrap tabular-nums">
                <span className="text-2xl md:text-3xl font-serif text-[#111111] font-semibold">
                  {currencySymbol}{Math.round(totalPriceLocal).toLocaleString()}
                </span>
                {quantity > 1 && (
                  <span className="text-sm md:text-base line-through text-[#71717A]">
                    {currencySymbol}{Math.round(regularPriceLocal).toLocaleString()}
                  </span>
                )}

                {nextTierInfo ? (
                  <button
                    type="button"
                    onClick={() => setQuantity(nextTierInfo.targetQty)}
                    className="inline-flex items-center gap-1.5 bg-[#FAF2EE] hover:bg-[#F4E6DF] text-[#C85A32] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer"
                    title={`Select ${nextTierInfo.targetQty} belts to unlock tier pricing`}
                  >
                    <span>
                      Buy {nextTierInfo.targetQty} for {currencySymbol}{Math.round(nextTierInfo.priceBDT * exchangeRate).toLocaleString()} (Save {currencySymbol}{Math.round(nextTierInfo.saveBDT * exchangeRate).toLocaleString()})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                  </button>
                ) : (
                  savingsBDT > 0 && (
                    <span className="text-xs font-medium text-[#C85A32] bg-[#FAF2EE] px-2.5 py-1 rounded-lg">
                      Save {currencySymbol}{Math.round(savingsLocal).toLocaleString()}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Color & Size Selector Row (Side-by-side) */}
            <div className="flex flex-wrap sm:flex-nowrap justify-start items-end gap-6 sm:gap-8 w-full mb-5">
              
              {/* Color Selection */}
              <div>
                <span className="block text-xs font-medium text-[#111111] mb-2.5">
                  Color - <span className="text-[#555558] font-normal">{selectedColor}</span>
                </span>
                <div className="flex flex-nowrap gap-2">
                  {colors.map((color) => {
                    const isSelected = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => handleColorChange(color.name)}
                        className={`w-9 h-9 md:w-10 md:h-10 rounded-full transition-opacity duration-200 shrink-0 cursor-pointer ${
                          isSelected 
                            ? 'bg-[#111111] p-[2px]' 
                            : 'p-[2px] opacity-65 hover:opacity-100'
                        }`}
                        aria-label={`Select ${color.name}`}
                      >
                        <span className={isSelected ? 'block w-full h-full rounded-full bg-white p-[1.5px]' : 'block w-full h-full rounded-full'}>
                          <span className="block w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="text-xs font-medium text-[#111111] shrink-0">
                    Size - <span className="text-[#555558] font-normal">{selectedSize}</span>
                  </span>
                  <button 
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-xs font-medium text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer shrink-0 underline underline-offset-4"
                  >
                    Size guide
                  </button>
                </div>
                <div className="flex flex-nowrap gap-2">
                  {activeProduct.sizes.map((s) => {
                    const isSelected = selectedSize === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSizeChange(s)}
                        className={`w-9 h-9 md:w-10 md:h-10 rounded-lg text-center font-medium text-xs md:text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#131E33] text-white'
                            : 'bg-[#FAF8F5] text-[#111111] hover:bg-[#EAE7E1]'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Action Buttons: Quantity Stepper (Left) + Add to Cart Button (Right) */}
            <div className="flex items-center gap-3 w-full mb-4">
              {/* Quantity Stepper */}
              <div className="flex items-center h-12 md:h-[52px] bg-[#FAF8F5] rounded-xl px-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleQuantityUpdate(quantity - 1)}
                  disabled={quantity <= 1}
                  className="w-8 md:w-9 h-full text-[#111111] hover:text-[#C85A32] flex items-center justify-center transition-colors duration-200 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
                <div className="w-8 md:w-10 text-center font-medium text-sm text-[#111111] tabular-nums select-none">
                  {quantity}
                </div>
                <button
                  type="button"
                  onClick={() => handleQuantityUpdate(quantity + 1)}
                  disabled={quantity >= 20}
                  className="w-8 md:w-9 h-full text-[#111111] hover:text-[#C85A32] flex items-center justify-center transition-colors duration-200 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Primary Add to Cart CTA */}
              <button 
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 md:h-[52px] flex items-center justify-center gap-2 bg-[#131E33] text-white px-5 md:px-6 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#1C2841] transition-colors duration-200 cursor-pointer"
              >
                <span>Add to cart</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              </button>
            </div>

            {/* Shipping Status & Sample Order Policy Link */}
            <div className="flex flex-col items-center gap-1.5 mb-6 md:mb-8 text-center">
              <p className="text-xs font-medium text-[#555558] tabular-nums">
                {currentShipping.carrier} to {userCountry} ({currentShipping.transit}) - {currencySymbol}{currentShipping.costLocal.toFixed(2)}
              </p>

              <button 
                type="button"
                onClick={() => setIsSamplePolicyOpen(true)}
                className="text-xs font-medium text-[#131E33] hover:text-[#C85A32] transition-colors duration-200 cursor-pointer underline underline-offset-4"
              >
                Sample order policy
              </button>
            </div>

            {/* Expandable Accordions */}
            <div className="space-y-3 mb-0">
              <Accordion 
                title="Description" 
                isOpen={!!openAccordions['description']} 
                onClick={() => toggleAccordion('description')}
              >
                <div className="space-y-2.5 leading-relaxed text-[#555558]">
                  <p>
                    Expertly hand-knotted by skilled Bangladeshi artisans using 100% premium cotton cord. Designed to adapt naturally to your waist without the stiff discomfort of traditional belts, finished with a heavy-duty, anti-rust zinc-alloy buckle.
                  </p>
                  <p>
                    Whether paired with denim, chinos, or casual ethnic wear, it adds a textured, quiet finish to your everyday wardrobe.
                  </p>
                </div>
              </Accordion>

              <Accordion 
                title="Materials & Specifications" 
                isOpen={!!openAccordions['materials']} 
                onClick={() => toggleAccordion('materials')}
              >
                <div className="space-y-2.5 pt-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-24">Cord</span>
                    <span className="text-[#555558]">100% natural, eco-friendly high-grade braided cotton</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-24">Hardware</span>
                    <span className="text-[#555558]">Rust-resistant metal pin buckle with matte brushed finish</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-24">Width</span>
                    <span className="text-[#555558]">{activeProduct.sizeGuide?.width || '1.5"'} fits standard trouser & denim loops</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-24">Flexibility</span>
                    <span className="text-[#555558]">Micro-adjustable weave - fasten the buckle prong at any point along the belt</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-24">Origin</span>
                    <span className="text-[#555558]">Handcrafted in Bangladesh</span>
                  </div>
                </div>
              </Accordion>

              <Accordion 
                title="Customization & OEM Capabilities" 
                isOpen={!!openAccordions['custom']} 
                onClick={() => toggleAccordion('custom')}
              >
                <div className="space-y-3 pt-0.5">
                  <p className="leading-relaxed text-[#555558]">
                    Our workshop provides full OEM/ODM manufacturing and private-label customization for brands, boutiques, and corporate buyers:
                  </p>
                  <div className="space-y-2.5 pt-0.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                      <span className="font-medium text-[#111111] shrink-0 sm:w-38">Bespoke Colorways</span>
                      <span className="text-[#555558]">Pantone-accurate color dyeing, multi-tone weave patterns, and seasonal palette runs.</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                      <span className="font-medium text-[#111111] shrink-0 sm:w-38">Hardware & Logo</span>
                      <span className="text-[#555558]">Custom buckle finishes (Matte Black, Antique Brass, Brushed Nickel, Gunmetal) with laser-engraved brand logos.</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                      <span className="font-medium text-[#111111] shrink-0 sm:w-38">Custom Dimensions</span>
                      <span className="text-[#555558]">Tailored widths (3.0 cm to 5.0 cm) and extended waist size gradings tailored to your market.</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                      <span className="font-medium text-[#111111] shrink-0 sm:w-38">Private Label & Pack</span>
                      <span className="text-[#555558]">Custom woven brand tags, embossed kraft gift boxes, organic cotton dust pouches, and retail barcode hangtags.</span>
                    </div>
                  </div>
                </div>
              </Accordion>
            </div>
          </motion.div>
        </div>
        
      </div>
      
      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute inset-0 bg-soft-black/50 backdrop-blur-xs"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white w-full max-w-sm p-6 relative z-10 rounded-2xl text-center"
            >
              <button 
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-[#555558] hover:text-[#111111] hover:bg-[#FAF8F5] transition-colors duration-200 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
              
              <img src="/logo_black.png" alt="AST Logo" className="h-5 w-auto mx-auto mb-3 object-contain opacity-80" />
              
              <h2 className="text-xl font-serif font-medium text-[#111111] mb-4">{activeProduct.sizeGuide?.title || 'Sizing Guide'}</h2>
              
              <div className="w-full bg-[#FAF8F5] rounded-xl overflow-hidden mb-3 tabular-nums">
                <div className="grid grid-cols-3 bg-[#EAE7E1] py-2.5 text-xs font-medium text-[#555558]">
                  <span>Size</span>
                  <span>Waist</span>
                  <span>Length</span>
                </div>
                {(activeProduct.sizeGuide?.rows || []).map((row) => (
                  <div key={row.size} className="grid grid-cols-3 py-2.5 text-sm">
                    <span className="font-medium text-[#111111]">{row.size}</span>
                    <span className="text-[#555558]">{row.waist}</span>
                    <span className="text-[#555558]">{row.length}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center px-4 py-3 bg-[#FAF8F5] rounded-xl mb-4 tabular-nums">
                <span className="text-xs font-medium text-[#555558]">Belt width</span>
                <span className="text-xs font-medium text-[#111111]">{activeProduct.sizeGuide?.width || '1.5"'}</span>
              </div>
              
              <p className="text-[#555558] text-xs leading-relaxed px-2">
                Our macramé weave is naturally flexible for a comfortable, pin-anywhere fit.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sample Policy Modal */}
      <AnimatePresence>
        {isSamplePolicyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSamplePolicyOpen(false)}
              className="absolute inset-0 bg-soft-black/50 backdrop-blur-xs"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white w-full max-w-md p-6 relative z-10 rounded-2xl text-center max-h-[90vh] overflow-y-auto"
            >
              <button 
                type="button"
                onClick={() => setIsSamplePolicyOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-[#555558] hover:text-[#111111] hover:bg-[#FAF8F5] transition-colors duration-200 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>

              <img src="/logo_black.png" alt="AST Logo" className="h-5 w-auto mx-auto mb-3 object-contain opacity-80" />
              
              <h2 className="text-xl font-serif text-[#111111] mb-1 font-medium">Sample Order Policy</h2>
              <p className="text-xs text-[#555558] mb-5">
                Commercial evaluation terms for brand buyers and partners.
              </p>

              <div className="space-y-2.5 text-left mb-4">
                <div className="bg-[#FAF8F5] rounded-xl p-3.5">
                  <span className="text-xs font-medium text-[#131E33] block mb-1">100% Sample rebate</span>
                  <p className="text-xs text-[#555558] leading-relaxed">
                    The full sample purchase cost is credited back towards your first wholesale bulk order invoice.
                  </p>
                </div>

                <div className="bg-[#FAF8F5] rounded-xl p-3.5 tabular-nums">
                  <span className="text-xs font-medium text-[#131E33] block mb-1">Tiered sample pricing</span>
                  <p className="text-xs text-[#555558] leading-relaxed">
                    1 pc {currencySymbol}{Math.round(850 * (exchangeRate || 1)).toLocaleString()} - 2 pcs {currencySymbol}{Math.round(1490 * (exchangeRate || 1)).toLocaleString()} - 3 pcs {currencySymbol}{Math.round(2090 * (exchangeRate || 1)).toLocaleString()} - 5 pcs {currencySymbol}{Math.round(3150 * (exchangeRate || 1)).toLocaleString()}. Volume savings apply automatically.
                  </p>
                </div>

                <div className="bg-[#FAF8F5] rounded-xl p-3.5">
                  <span className="text-xs font-medium text-[#131E33] block mb-1">Delivery &amp; payment</span>
                  <p className="text-xs text-[#555558] leading-relaxed">
                    Cash on Delivery nationwide in Bangladesh. Express courier dispatch for international destinations.
                  </p>
                </div>

                <div className="bg-[#FAF8F5] rounded-xl p-3.5">
                  <span className="text-xs font-medium text-[#131E33] block mb-1">Evaluation terms</span>
                  <p className="text-xs text-[#555558] leading-relaxed">
                    Samples are provided for physical quality inspection prior to volume manufacturing.
                  </p>
                </div>
              </div>
              
              <p className="text-[#555558] text-xs leading-relaxed px-2">
                Evaluate weave, buckle weight, and dye accuracy before confirming your bulk order.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <div 
            className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black/95 px-2 sm:px-4 py-3 sm:py-4 overflow-hidden select-none"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEndEvent}
          >
            {/* Top Bar with Counter & Close */}
            <div className="w-full flex items-center justify-between px-2 sm:px-6 z-[120]">
              <div className="text-white/75 text-xs sm:text-sm font-mono tabular-nums">
                {images.indexOf(lightboxImage) + 1} / {images.length}
              </div>
              <button 
                type="button"
                onClick={() => setLightboxImage(null)}
                className="text-white/80 hover:text-white transition-colors duration-200 p-2 cursor-pointer bg-white/10 hover:bg-white/20 rounded-lg"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Main Zoomable Image View */}
            <div className="relative flex items-center justify-center w-full flex-1 max-h-[70vh] sm:max-h-[75vh] md:max-h-[78vh] my-auto">
              <button 
                type="button"
                onClick={handlePrevImage}
                className="absolute left-2 sm:left-4 md:left-8 text-white z-[110] p-2.5 bg-black/50 hover:bg-black/75 rounded-lg transition-colors duration-200 cursor-pointer"
                aria-label="Previous Image"
              >
                <ArrowRight className="w-5 h-5 rotate-180" strokeWidth={1.5} />
              </button>
              
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <TransformWrapper
                  initialScale={1}
                  minScale={1}
                  maxScale={4}
                  centerOnInit={true}
                  doubleClick={{ mode: "toggle" }}
                  wheel={{ step: 0.1 }}
                >
                  {({ zoomIn, zoomOut, resetTransform }) => (
                    <React.Fragment>
                      <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                        <img 
                          src={lightboxImage} 
                          alt="Product Zoom"
                          className="w-full h-full object-contain cursor-grab active:cursor-grabbing bg-transparent select-none"
                          draggable="false"
                        />
                      </TransformComponent>
                      
                      {/* Zoom Controls */}
                      <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 z-[110] bg-black/80 px-4 py-2 rounded-xl">
                        <button type="button" onClick={() => zoomOut()} className="text-white/80 hover:text-white transition-colors p-1 cursor-pointer" title="Zoom Out" aria-label="Zoom out">
                          <Minus className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <button type="button" onClick={() => resetTransform()} className="text-xs text-white/90 font-medium hover:text-white transition-colors px-2 py-0.5 cursor-pointer" title="Reset View">
                          Reset
                        </button>
                        <button type="button" onClick={() => zoomIn()} className="text-white/80 hover:text-white transition-colors p-1 cursor-pointer" title="Zoom In" aria-label="Zoom in">
                          <Plus className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </React.Fragment>
                  )}
                </TransformWrapper>
              </div>

              <button 
                type="button"
                onClick={handleNextImage}
                className="absolute right-2 sm:right-4 md:right-8 text-white z-[110] p-2.5 bg-black/50 hover:bg-black/75 rounded-lg transition-colors duration-200 cursor-pointer"
                aria-label="Next Image"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="w-full h-16 sm:h-20 flex items-center justify-center gap-2 sm:gap-3 px-4 z-[110]">
               {images.map((img, idx) => (
                  <button 
                    type="button"
                    key={idx} 
                    onClick={() => setLightboxImage(img)}
                    className={`w-12 h-12 sm:w-14 sm:h-14 aspect-square shrink-0 rounded-none overflow-hidden transition-opacity duration-200 cursor-pointer ${
                      lightboxImage === img 
                        ? 'opacity-100' 
                        : 'opacity-45 hover:opacity-80'
                    }`}
                    aria-label={`View thumbnail ${idx + 1}`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt={`Thumbnail ${idx + 1}`} />
                  </button>
               ))}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Workshop Pillars */}
      <section className="py-12 md:py-16 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
            <div className="bg-[#FAF8F5] rounded-2xl overflow-hidden">
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img src="/premium_materials_bento.jpg" alt="Premium Materials" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-serif font-medium text-[#111111] mb-2">Premium Materials</h3>
                <p className="text-[#555558] text-xs sm:text-sm leading-relaxed">
                  High-grade combed cotton macramé cord paired with rust-resistant, solid zinc-alloy hardware.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF8F5] rounded-2xl overflow-hidden">
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img src="/oem_private_label_bento.jpg" alt="OEM & Private Label" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-serif font-medium text-[#111111] mb-2">OEM &amp; Private Label</h3>
                <p className="text-[#555558] text-xs sm:text-sm leading-relaxed">
                  Full customization covering custom tags, kraft packaging, Pantone dye runs, and specific waist grading.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF8F5] rounded-2xl overflow-hidden">
              <div className="aspect-[3/2] w-full overflow-hidden">
                <img src="/quality_assured_bento.jpg" alt="Quality Assured" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-serif font-medium text-[#111111] mb-2">Quality Assured</h3>
                <p className="text-[#555558] text-xs sm:text-sm leading-relaxed">
                  Every belt is individually checked for knot tension, dimension tolerance, and buckle strength.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SampleOrder;
