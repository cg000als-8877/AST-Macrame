import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Minus, X, ArrowRight, ShoppingCart, Check } from 'lucide-react';
import RetailOrderModal from '../components/RetailOrderModal';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useStoreConfig } from '../context/StoreConfigContext';
import { useCartWishlist } from '../context/CartWishlistContext';
import { recordTrafficVisit } from '../services/storeService';
import { PRODUCTS, getProductById } from '../data/products';

import b1 from '../assets/products/Black/1.webp';
import b2 from '../assets/products/Black/2.webp';
import b3 from '../assets/products/Black/3.webp';
import b4 from '../assets/products/Black/4.webp';
import b5 from '../assets/products/Black/5.webp';
import b6 from '../assets/products/Black/6.webp';
import n1 from '../assets/products/Navy/1.webp';
import n2 from '../assets/products/Navy/2.webp';
import n3 from '../assets/products/Navy/3.webp';
import n4 from '../assets/products/Navy/4.webp';
import n5 from '../assets/products/Navy/5.webp';
import n6 from '../assets/products/Navy/6.webp';
import br1 from '../assets/products/Brown/1.webp';
import br2 from '../assets/products/Brown/2.webp';
import br3 from '../assets/products/Brown/3.webp';
import br4 from '../assets/products/Brown/4.webp';
import br5 from '../assets/products/Brown/5.webp';
import br6 from '../assets/products/Brown/6.webp';
import m1 from '../assets/products/Maroon/1.webp';
import m2 from '../assets/products/Maroon/2.webp';
import m3 from '../assets/products/Maroon/3.webp';
import m4 from '../assets/products/Maroon/4.webp';
import m5 from '../assets/products/Maroon/5.webp';
import m6 from '../assets/products/Maroon/6.webp';
import k1 from '../assets/products/Khaki/1.webp';
import k2 from '../assets/products/Khaki/2.webp';
import k3 from '../assets/products/Khaki/3.webp';
import k4 from '../assets/products/Khaki/4.webp';
import k5 from '../assets/products/Khaki/5.webp';
import k6 from '../assets/products/Khaki/6.webp';

import styleLookbookImg from '../assets/editorial/style_lookbook.jpg';
import comparisonImg from '../assets/editorial/comparison_detail.jpg';
import unboxingImg from '../assets/editorial/unboxing_guarantee.jpg';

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
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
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

const RetailPage = () => {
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [orderType, setOrderType] = useState('single');
  const [comboColor1, setComboColor1] = useState(activeProduct.colors[0].name);
  const [comboColor2, setComboColor2] = useState(activeProduct.colors[1]?.name || activeProduct.colors[0].name);
  const [comboSize1, setComboSize1] = useState(defaultSizeForProduct);
  const [comboSize2, setComboSize2] = useState(defaultSizeForProduct);
  const [openAccordions, setOpenAccordions] = useState({
    description: true,
    materials: false,
    shipping: false,
    disclaimer: false
  });
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCareGuideOpen, setIsCareGuideOpen] = useState(false);
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [comparisonTab, setComparisonTab] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  
  const [isForeignUser, setIsForeignUser] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const optionsRef = useRef(null);
  const ctaRef = useRef(null);

  const { storeConfig } = useStoreConfig();
  const { addToCart, setIsCartOpen, openCartTemporarily, cancelCartAutoClose } = useCartWishlist();
  const [isCartedAnimation, setIsCartedAnimation] = useState(false);
  const cartAnimationTimeoutRef = useRef(null);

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
        setComboColor1(matched.name);
        setComboColor2(currentProd.colors[1]?.name || matched.name);
      } else {
        setSelectedColor(currentProd.colors[0].name);
        setComboColor1(currentProd.colors[0].name);
        setComboColor2(currentProd.colors[1]?.name || currentProd.colors[0].name);
      }
    } else {
      setSelectedColor(currentProd.colors[0].name);
      setComboColor1(currentProd.colors[0].name);
      setComboColor2(currentProd.colors[1]?.name || currentProd.colors[0].name);
    }

    setSelectedSize(defSize);
    setComboSize1(defSize);
    setComboSize2(defSize);
    setActiveIndex(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [searchParams]);

  // Lock body scroll and notify BottomNav when Size Guide or Care Guide modal is open
  useEffect(() => {
    if (isSizeGuideOpen || isCareGuideOpen) {
      document.body.classList.add('modal-open');
      return () => document.body.classList.remove('modal-open');
    }
  }, [isSizeGuideOpen, isCareGuideOpen]);

  const currentSinglePrice = activeProductId === 'adult' 
    ? (storeConfig?.singlePrice ?? activeProduct.singlePriceBDT) 
    : activeProduct.singlePriceBDT;

  const currentSingleRegularPrice = activeProductId === 'adult' 
    ? (storeConfig?.singleRegularPrice ?? activeProduct.singleRegularPriceBDT) 
    : activeProduct.singleRegularPriceBDT;

  const currentComboPrice = activeProductId === 'adult' 
    ? (storeConfig?.comboPrice ?? activeProduct.comboPriceBDT) 
    : activeProduct.comboPriceBDT;

  const currentComboRegularPrice = activeProductId === 'adult' 
    ? (storeConfig?.comboRegularPrice ?? activeProduct.comboRegularPriceBDT) 
    : activeProduct.comboRegularPriceBDT;

  const currentPrice = orderType === 'single' ? currentSinglePrice : currentComboPrice;
  const currentRegularPrice = orderType === 'single' ? currentSingleRegularPrice : currentComboRegularPrice;
  const currentSavings = Math.max(0, currentRegularPrice - currentPrice);

  useEffect(() => {
    recordTrafficVisit('retail');
  }, []);

  useEffect(() => {
    const handleScrollVisibility = () => {
      if (ctaRef.current) {
        const rect = ctaRef.current.getBoundingClientRect();
        // Show sticky bar when the user has scrolled past the main CTA button
        setShowStickyBar(rect.bottom < 0);
      }
    };

    window.addEventListener('scroll', handleScrollVisibility, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const handleStickyOrderClick = () => {
    if (optionsRef.current) {
      const yOffset = -90;
      const y = optionsRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleAddToCartClick = () => {
    if (orderType === 'single') {
      if (!selectedColor || !selectedSize) {
        if (optionsRef.current) {
          const yOffset = -90;
          const y = optionsRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
        return;
      }
      addToCart({
        id: `retail-single-${activeProductId}-${selectedColor}-${selectedSize}`,
        productId: activeProductId,
        title: activeProduct.title,
        color: selectedColor,
        size: selectedSize,
        priceBDT: currentSinglePrice,
        regularPriceBDT: currentSingleRegularPrice,
        isRetail: true,
        orderType: 'single'
      }, 1);
    } else {
      if (!comboColor1 || !comboColor2 || !comboSize1 || !comboSize2) {
        if (optionsRef.current) {
          const yOffset = -90;
          const y = optionsRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
        return;
      }
      addToCart({
        id: `retail-combo-${activeProductId}-${comboColor1}-${comboSize1}-${comboColor2}-${comboSize2}`,
        productId: activeProductId,
        title: `${activeProduct.title} Combo (2 Belts)`,
        color: `${comboColor1} & ${comboColor2}`,
        size: `${comboSize1} & ${comboSize2}`,
        comboColor1,
        comboSize1,
        comboColor2,
        comboSize2,
        priceBDT: currentComboPrice,
        regularPriceBDT: currentComboRegularPrice,
        isRetail: true,
        orderType: 'combo'
      }, 1);
    }

    setIsCartedAnimation(true);
    openCartTemporarily(4000);

    if (cartAnimationTimeoutRef.current) {
      clearTimeout(cartAnimationTimeoutRef.current);
    }

    cartAnimationTimeoutRef.current = setTimeout(() => {
      setIsCartedAnimation(false);
    }, 4000);
  };

  useEffect(() => {
    document.title = `Retail Store | ${activeProduct.title} (Cash on Delivery) - AST Macramé`;
  }, [activeProduct]);

  useEffect(() => {
    const checkLocation = async () => {
      try {
        const response = await fetch('https://api.country.is');
        const data = await response.json();
        if (data.country !== 'BD') {
          setIsForeignUser(true);
        }
      } catch (error) {
        // location fetch fallback
      }
    };
    checkLocation();
  }, []);

  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = 'hidden';
    } else if (!isOrderFormOpen) {
      document.body.style.overflow = 'auto';
    }
  }, [lightboxImage, isOrderFormOpen]);

  const allColorGalleryItems = colors.flatMap((c) =>
    c.images.map((img, idx) => ({ color: c.name, img, subIndex: idx }))
  );

  // Safely fallback to first color images if no color is selected yet
  const displayColor = selectedColor || colors[0].name;
  const currentMatchedColorObj = colors.find(c => c.name === displayColor) || colors[0];
  const images = currentMatchedColorObj.images;

  const scrollRef = React.useRef(null);
  const scrollTimeoutRef = React.useRef(null);
  const isProgrammaticScrollRef = React.useRef(false);

  const handleColorChange = (colorName) => {
    setSelectedColor(colorName);
    const targetIdx = allColorGalleryItems.findIndex(item => item.color === colorName);
    if (targetIdx !== -1) {
      isProgrammaticScrollRef.current = true;
      setActiveIndex(targetIdx);
      if (scrollRef.current) {
        const itemWidth = scrollRef.current.clientWidth || scrollRef.current.offsetWidth;
        scrollRef.current.scrollTo({
          left: itemWidth * targetIdx,
          behavior: 'smooth'
        });
      }
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 500);
    }
  };

  const toggleAccordion = (title) => {
    setOpenAccordions(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const handleScroll = (e) => {
    if (isProgrammaticScrollRef.current) return;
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
            if (!isProgrammaticScrollRef.current) {
              setSelectedColor(item.color);
            }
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
      isProgrammaticScrollRef.current = true;
      setActiveIndex(targetIdx);
      if (scrollRef.current) {
        const itemWidth = scrollRef.current.clientWidth || scrollRef.current.offsetWidth;
        scrollRef.current.scrollTo({
          left: itemWidth * targetIdx,
          behavior: 'smooth'
        });
      }
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 500);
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
      setZoomLevel(1);
    }
  };

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation();
    const currentIdx = allColorGalleryItems.findIndex(item => item.img === lightboxImage);
    if (currentIdx !== -1) {
      setLightboxImage(allColorGalleryItems[(currentIdx - 1 + allColorGalleryItems.length) % allColorGalleryItems.length].img);
      setZoomLevel(1);
    }
  };

  let orderButtonContent = "Order now";
  let isOrderReady = false;

  if (orderType === 'single') {
    if (!selectedColor && !selectedSize) {
      orderButtonContent = "Select color & size";
    } else if (selectedColor && !selectedSize) {
      orderButtonContent = "Select size";
    } else if (!selectedColor && selectedSize) {
      orderButtonContent = "Select color";
    } else {
      orderButtonContent = "Order now";
      isOrderReady = true;
    }
  } else {
    // combo
    if (!comboColor1 || !comboColor2 || !comboSize1 || !comboSize2) {
      orderButtonContent = "Select combo options";
    } else {
      orderButtonContent = "Order now";
      isOrderReady = true;
    }
  }

  return (
    <>
      {isForeignUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-soft-black/75 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-sm md:max-w-md w-full text-center">
              <h2 className="text-xl md:text-2xl font-serif font-medium text-[#111111] mb-2 md:mb-3">
                Region Restricted
              </h2>
              <p className="text-[#555558] mb-6 md:mb-7 text-sm leading-relaxed">
                This retail section is exclusively available for customers in <strong className="font-medium text-[#111111]">Bangladesh</strong>. 
                For international orders, please visit our wholesale section or order a sample.
              </p>
              <Link 
                to="/product" 
                className="inline-flex items-center justify-center gap-2 w-full bg-[#131E33] text-white px-6 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#1C2841] transition-colors duration-200"
              >
                <span>Go to sample &amp; wholesale page</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              </Link>
          </div>
        </div>
      )}

      <div className="w-full bg-white min-h-screen pt-[77px] sm:pt-24 md:pt-28 lg:pt-36">
      <div className="max-w-7xl mx-auto px-0 lg:px-12">
        
        {/* Product Hero & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-3 lg:gap-y-0 lg:gap-x-10 items-start mb-8 lg:mb-16">
          
          <div className="relative px-0 lg:px-0 lg:col-span-7">
            {/* Mobile Product Gallery */}
            <div className="lg:hidden w-full px-0 pt-0 mb-3">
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
                        decoding="async"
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
                      aria-label={`Select product view ${idx + 1}`}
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
                  <img 
                    key={selectedColor + idx}
                    src={img} 
                    alt={`Macrame Belt ${selectedColor} view ${idx + 1}`} 
                    onClick={() => setLightboxImage(img)}
                    className="absolute inset-0 w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500 cursor-zoom-in"
                    loading={idx < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  {idx === 0 && (
                    <div className="absolute bottom-3 left-3 pointer-events-none bg-black/60 text-white text-[11px] px-2.5 py-1 rounded font-medium z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Click to zoom
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col px-4 sm:px-6 lg:px-0 lg:pt-0 lg:col-span-5">
            
            <p className="text-xs font-sans font-medium text-[#C85A32] mb-1.5">{activeProduct.subtitle}</p>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-serif font-medium text-[#111111] mb-3">{activeProduct.title}</h1>
            
            {/* Price Row */}
            <div className="mb-5 flex items-center gap-3 flex-wrap tabular-nums">
              <span className="text-2xl md:text-3xl font-serif font-semibold text-[#111111] leading-none">
                {orderType === 'single' ? `${currentSinglePrice.toLocaleString()} BDT` : `${currentComboPrice.toLocaleString()} BDT`}
              </span>
              <span className="text-sm md:text-base text-[#71717A] line-through whitespace-nowrap leading-none">
                {orderType === 'single' ? `${currentSingleRegularPrice.toLocaleString()} BDT` : `${currentComboRegularPrice.toLocaleString()} BDT`}
              </span>
              <span className="inline-flex items-center justify-center bg-[#FAF2EE] text-[#C85A32] text-xs font-medium px-2.5 py-1 rounded-lg whitespace-nowrap leading-none">
                {orderType === 'single' 
                  ? `Save ${(currentSingleRegularPrice - currentSinglePrice).toLocaleString()} Tk` 
                  : `Save ${(currentComboRegularPrice - currentComboPrice).toLocaleString()} Tk`}
              </span>
            </div>

            {/* Order Type Selection */}
            <div ref={optionsRef} className="mb-5 scroll-mt-28">
              <div className="flex gap-2.5 w-full max-w-md">
                <button 
                  type="button"
                  onClick={() => setOrderType('single')}
                  className={`flex-1 py-2.5 px-3 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer ${
                    orderType === 'single'
                      ? 'bg-[#131E33] text-white'
                      : 'bg-[#FAF8F5] text-[#111111] hover:bg-[#EAE7E1]'
                  }`}
                >
                  Single Belt
                </button>
                <button 
                  type="button"
                  onClick={() => setOrderType('combo')}
                  className={`flex-1 py-2.5 px-3 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer ${
                    orderType === 'combo'
                      ? 'bg-[#131E33] text-white'
                      : 'bg-[#FAF8F5] text-[#111111] hover:bg-[#EAE7E1]'
                  }`}
                >
                  Combo - 2 Belts
                </button>
              </div>
            </div>

            {orderType === 'single' ? (
              <div className="mb-6 max-w-md space-y-5">
                {/* Guide Links */}
                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsCareGuideOpen(true)}
                    className="text-xs font-medium text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer underline underline-offset-4"
                  >
                    Care guide
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-xs font-medium text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer underline underline-offset-4"
                  >
                    Size guide
                  </button>
                </div>

                {/* Color and Size Row */}
                <div className="flex flex-wrap sm:flex-nowrap justify-start items-end gap-6 sm:gap-8 w-full">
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
                    <span className="block text-xs font-medium text-[#111111] mb-2.5">
                      Size - <span className="text-[#555558] font-normal">{selectedSize}</span>
                    </span>
                    <div className="flex gap-2 justify-start">
                      {activeProduct.sizes.map((size) => {
                        const isSelected = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`min-w-[36px] h-9 md:h-10 px-2.5 rounded-lg text-center font-medium text-xs md:text-sm transition-colors duration-200 cursor-pointer flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-[#131E33] text-white'
                                : 'bg-[#FAF8F5] text-[#111111] hover:bg-[#EAE7E1]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-6 max-w-md space-y-4">
                {/* Guide Links */}
                <div className="flex items-center gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsCareGuideOpen(true)}
                    className="text-xs font-medium text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer underline underline-offset-4"
                  >
                    Care guide
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-xs font-medium text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer underline underline-offset-4"
                  >
                    Size guide
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Belt 1 */}
                  <div className="flex flex-wrap sm:flex-nowrap justify-start items-end gap-5 w-full p-3.5 rounded-2xl bg-[#FAF8F5]">
                    {/* Belt 1 Color */}
                    <div>
                      <span className="block text-xs font-medium text-[#111111] mb-2">
                        1st belt - <span className="text-[#555558] font-normal">{comboColor1}</span>
                      </span>
                      <div className="flex flex-nowrap gap-1.5">
                        {colors.map((color) => {
                          const isSelected = comboColor1 === color.name;
                          return (
                            <button
                              key={color.name}
                              type="button"
                              onClick={() => { setComboColor1(color.name); handleColorChange(color.name); }}
                              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-opacity duration-200 shrink-0 cursor-pointer ${
                                isSelected 
                                  ? 'bg-[#111111] p-[2px]' 
                                  : 'p-[2px] opacity-65 hover:opacity-100'
                              }`}
                              title={color.name}
                              aria-label={`Belt 1 ${color.name}`}
                            >
                              <span className={isSelected ? 'block w-full h-full rounded-full bg-white p-[1.5px]' : 'block w-full h-full rounded-full'}>
                                <span className="block w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Belt 1 Size */}
                    <div>
                      <span className="block text-xs font-medium text-[#111111] mb-2">
                        Size - <span className="text-[#555558] font-normal">{comboSize1}</span>
                      </span>
                      <div className="flex gap-1.5 justify-start">
                        {activeProduct.sizes.map((size) => {
                          const isSelected = comboSize1 === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setComboSize1(size)}
                              className={`min-w-[32px] h-8 sm:h-9 px-2 rounded-lg text-center font-medium text-xs transition-colors duration-200 cursor-pointer flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-[#131E33] text-white'
                                  : 'bg-white text-[#111111] hover:bg-[#EAE7E1]'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Belt 2 */}
                  <div className="flex flex-wrap sm:flex-nowrap justify-start items-end gap-5 w-full p-3.5 rounded-2xl bg-[#FAF8F5]">
                    {/* Belt 2 Color */}
                    <div>
                      <span className="block text-xs font-medium text-[#111111] mb-2">
                        2nd belt - <span className="text-[#555558] font-normal">{comboColor2}</span>
                      </span>
                      <div className="flex flex-nowrap gap-1.5">
                        {colors.map((color) => {
                          const isSelected = comboColor2 === color.name;
                          return (
                            <button
                              key={color.name}
                              type="button"
                              onClick={() => { setComboColor2(color.name); handleColorChange(color.name); }}
                              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-opacity duration-200 shrink-0 cursor-pointer ${
                                isSelected 
                                  ? 'bg-[#111111] p-[2px]' 
                                  : 'p-[2px] opacity-65 hover:opacity-100'
                              }`}
                              title={color.name}
                              aria-label={`Belt 2 ${color.name}`}
                            >
                              <span className={isSelected ? 'block w-full h-full rounded-full bg-white p-[1.5px]' : 'block w-full h-full rounded-full'}>
                                <span className="block w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Belt 2 Size */}
                    <div>
                      <span className="block text-xs font-medium text-[#111111] mb-2">
                        Size - <span className="text-[#555558] font-normal">{comboSize2}</span>
                      </span>
                      <div className="flex gap-1.5 justify-start">
                        {activeProduct.sizes.map((size) => {
                          const isSelected = comboSize2 === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setComboSize2(size)}
                              className={`min-w-[32px] h-8 sm:h-9 px-2 rounded-lg text-center font-medium text-xs transition-colors duration-200 cursor-pointer flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-[#131E33] text-white'
                                  : 'bg-white text-[#111111] hover:bg-[#EAE7E1]'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-xs text-[#555558] text-center pt-1">
                    Select colors and sizes for both belts in your combo set.
                  </p>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col mb-8 md:mb-10">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3 w-full">
                  <button 
                    type="button"
                    onClick={() => setIsOrderFormOpen(true)}
                    disabled={!isOrderReady}
                    className={`flex-1 h-12 md:h-[52px] flex items-center justify-center gap-2 bg-[#131E33] text-white px-5 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 ${
                      !isOrderReady 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:bg-[#1C2841] cursor-pointer'
                    }`}
                  >
                    <span>{orderButtonContent}</span>
                    {isOrderReady && <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />}
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToCartClick}
                    disabled={!isOrderReady}
                    className={`flex-1 h-12 md:h-[52px] flex items-center justify-center px-5 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 ${
                      isCartedAnimation
                        ? 'bg-[#C85A32] text-white'
                        : 'bg-[#FAF8F5] text-[#111111] hover:bg-[#EAE7E1] cursor-pointer'
                    } ${!isOrderReady ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title="Add to Cart"
                    aria-label="Add to Cart"
                  >
                    <span>
                      {isCartedAnimation ? 'Added to cart' : 'Add to cart'}
                    </span>
                  </button>
                </div>

                {/* WhatsApp Secondary Action */}
                <a 
                  href="https://wa.me/8801940689061"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 md:h-[52px] flex items-center justify-center gap-2.5 bg-[#FAF2EE] text-[#A84420] hover:bg-[#F3E4DC] px-6 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                  <span>Order on WhatsApp</span>
                </a>
              </div>
              <p className="text-xs text-[#555558] mt-3 text-center px-2 leading-relaxed max-w-md mx-auto">
                Need custom sizing or bulk corporate orders? Message our workshop directly on WhatsApp.
              </p>
            </div>

            {/* Expandable Accordions */}
            <div className="space-y-3 mb-0">
              <Accordion 
                title="Description" 
                isOpen={!!openAccordions['description']} 
                onClick={() => toggleAccordion('description')}
              >
                <div className="space-y-3 leading-relaxed text-[#555558]">
                  <p>{activeProduct.shortDesc}</p>
                  <p>{activeProduct.retailDesc}</p>
                </div>
              </Accordion>

              <Accordion 
                title="Materials & Specifications" 
                isOpen={!!openAccordions['materials']} 
                onClick={() => toggleAccordion('materials')}
              >
                <div className="space-y-2.5 text-[#555558]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-28">Cord</span>
                    <span>100% natural, high-grade combed braided cotton</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-28">Hardware</span>
                    <span>Rust-resistant zinc-alloy pin buckle with matte brushed finish</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-28">Dimensions</span>
                    <span>{activeProduct.dimensionsText}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-28">Flexibility</span>
                    <span>Micro-adjustable weave - fasten the buckle prong anywhere along the belt</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-28">Origin</span>
                    <span>Handcrafted in Bangladesh</span>
                  </div>
                </div>
              </Accordion>

              <Accordion 
                title="Shipping" 
                isOpen={!!openAccordions['shipping']} 
                onClick={() => toggleAccordion('shipping')}
              >
                <div className="space-y-2.5 leading-relaxed text-[#555558]">
                  <p>
                    Orders dispatch nationwide via express courier with full tracking:
                  </p>
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                      <span className="font-medium text-[#111111] shrink-0 sm:w-32">Express delivery</span>
                      <span>2 to 4 working days across Bangladesh</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                      <span className="font-medium text-[#111111] shrink-0 sm:w-32">Delivery charge</span>
                      <span>৳100 flat nationwide</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#71717A] pt-1">
                    SMS and phone confirmation are sent upon dispatch.
                  </p>
                </div>
              </Accordion>

              <Accordion 
                title="Open-Box Check & Disclaimer" 
                isOpen={!!openAccordions['disclaimer']} 
                onClick={() => toggleAccordion('disclaimer')}
              >
                <div className="space-y-2.5 leading-relaxed text-[#555558]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-32">Open-box check</span>
                    <span>Inspect your belt in front of the delivery rider before making payment.</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-32">Instant return</span>
                    <span>If any size issue or defect appears during doorstep inspection, return it on the spot.</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2">
                    <span className="font-medium text-[#111111] shrink-0 sm:w-32">Color note</span>
                    <span>Minor shade differences can occur across different screens and ambient lighting.</span>
                  </div>
                </div>
              </Accordion>
            </div>

            {/* Craftsmanship Metrics */}
            <div className="mt-3 px-4 py-4 bg-[#FAF8F5] rounded-2xl">
              <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                <div className="px-1">
                  <span className="block text-base sm:text-lg font-medium text-[#111111] leading-tight">1,400+</span>
                  <span className="text-xs text-[#555558] block mt-0.5">Hand knots</span>
                </div>
                <div className="px-1">
                  <span className="block text-base sm:text-lg font-medium text-[#111111] leading-tight">100%</span>
                  <span className="text-xs text-[#555558] block mt-0.5">Pure cotton</span>
                </div>
                <div className="px-1">
                  <span className="block text-base sm:text-lg font-medium text-[#111111] leading-tight">50 kg+</span>
                  <span className="text-xs text-[#555558] block mt-0.5">Tested load</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>

      {/* 1. Comparison Section - Adult Belt */}
      {activeProductId === 'adult' && (
        <section className="w-full bg-[#FAF8F5] py-12 md:py-16 mt-4 md:mt-10 font-sans">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            
            {/* Section Header */}
            <div className="mb-8 md:mb-10 text-center md:text-left">
              <span className="text-xs font-medium text-[#C85A32] block mb-2">
                Engineered for comfort and durability
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-[#111111] tracking-tight">
                Why Macramé vs Traditional Belts
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
              
              {/* Photo */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden bg-white aspect-[4/3] lg:aspect-auto lg:h-[440px]">
                  <img 
                    src={comparisonImg} 
                    alt="Traditional Belt vs AST Macramé Comparison" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Comparison Content */}
              <div className="lg:col-span-7">
                
                {/* Mobile Tabs */}
                <div className="block lg:hidden">
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EAE7E1] rounded-xl mb-4">
                    <button
                      type="button"
                      onClick={() => setComparisonTab(0)}
                      className={`py-2 px-2 text-xs font-medium transition-colors duration-200 rounded-lg text-center cursor-pointer ${
                        comparisonTab === 0
                          ? 'bg-[#131E33] text-white'
                          : 'text-[#555558] hover:text-[#111111]'
                      }`}
                    >
                      Comfort
                    </button>

                    <button
                      type="button"
                      onClick={() => setComparisonTab(1)}
                      className={`py-2 px-2 text-xs font-medium transition-colors duration-200 rounded-lg text-center cursor-pointer ${
                        comparisonTab === 1
                          ? 'bg-[#131E33] text-white'
                          : 'text-[#555558] hover:text-[#111111]'
                      }`}
                    >
                      Fit &amp; holes
                    </button>

                    <button
                      type="button"
                      onClick={() => setComparisonTab(2)}
                      className={`py-2 px-2 text-xs font-medium transition-colors duration-200 rounded-lg text-center cursor-pointer ${
                        comparisonTab === 2
                          ? 'bg-[#131E33] text-white'
                          : 'text-[#555558] hover:text-[#111111]'
                      }`}
                    >
                      Climate
                    </button>
                  </div>

                  {/* Mobile Active Tab Card */}
                  <AnimatePresence mode="wait">
                    {comparisonTab === 0 && (
                      <motion.div
                        key="mob-0"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                        className="bg-white p-4 rounded-2xl"
                      >
                        <h3 className="text-sm font-medium text-[#111111] mb-3">
                          Dynamic waist comfort vs rigid pinching
                        </h3>
                        <div className="space-y-2.5 text-xs">
                          <div className="p-3.5 bg-[#F2F0EC] rounded-xl">
                            <div className="font-medium text-[#555558] mb-1">Traditional leather / faux</div>
                            <p className="text-[#555558] leading-relaxed">
                              Stiff structure pinches your abdomen when sitting or after meals.
                            </p>
                          </div>
                          <div className="p-3.5 bg-[#FAF8F5] rounded-xl">
                            <div className="font-medium text-[#131E33] mb-1">AST hand-knotted macramé</div>
                            <p className="text-[#111111] leading-relaxed">
                              Natural knot matrix breathes and flexes with your waist throughout the day.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {comparisonTab === 1 && (
                      <motion.div
                        key="mob-1"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                        className="bg-white p-4 rounded-2xl"
                      >
                        <h3 className="text-sm font-medium text-[#111111] mb-3">
                          Millimeter precision vs 5 fixed holes
                        </h3>
                        <div className="space-y-2.5 text-xs">
                          <div className="p-3.5 bg-[#F2F0EC] rounded-xl">
                            <div className="font-medium text-[#555558] mb-1">Traditional punch holes</div>
                            <p className="text-[#555558] leading-relaxed">
                              Fixed 1-inch spacing leaves most people between two holes - either too tight or too loose.
                            </p>
                          </div>
                          <div className="p-3.5 bg-[#FAF8F5] rounded-xl">
                            <div className="font-medium text-[#131E33] mb-1">AST pin-anywhere fit</div>
                            <p className="text-[#111111] leading-relaxed">
                              Fasten the prong through any knot anywhere along the braid for an exact custom fit.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {comparisonTab === 2 && (
                      <motion.div
                        key="mob-2"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                        className="bg-white p-4 rounded-2xl"
                      >
                        <h3 className="text-sm font-medium text-[#111111] mb-3">
                          Built for monsoon humidity
                        </h3>
                        <div className="space-y-2.5 text-xs">
                          <div className="p-3.5 bg-[#F2F0EC] rounded-xl">
                            <div className="font-medium text-[#555558] mb-1">Faux leather peeling</div>
                            <p className="text-[#555558] leading-relaxed">
                              Traps sweat and heat, cracking into flakes within months in warm humidity.
                            </p>
                          </div>
                          <div className="p-3.5 bg-[#FAF8F5] rounded-xl">
                            <div className="font-medium text-[#131E33] mb-1">100% combed cotton</div>
                            <p className="text-[#111111] leading-relaxed">
                              Breathable organic cotton cord and rust-resistant zinc-alloy buckle made for daily wear.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Desktop View: 3 Comparison Cards */}
                <div className="hidden lg:block space-y-4">
                  <div className="bg-white p-5 rounded-2xl">
                    <h3 className="text-sm font-medium text-[#111111] mb-3">
                      Dynamic waist comfort vs rigid pinching
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-4 bg-[#F2F0EC] rounded-xl">
                        <div className="font-medium text-[#555558] mb-1">Traditional leather</div>
                        <p className="text-[#555558] leading-relaxed">
                          Stiff structure pinches your waist and abdomen when sitting or after meals.
                        </p>
                      </div>
                      <div className="p-4 bg-[#FAF8F5] rounded-xl">
                        <div className="font-medium text-[#131E33] mb-1">AST hand-knotted</div>
                        <p className="text-[#111111] leading-relaxed">
                          Interlocking cotton knots breathe and flex dynamically with natural movement.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl">
                    <h3 className="text-sm font-medium text-[#111111] mb-3">
                      Millimeter precision without fixed holes
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-4 bg-[#F2F0EC] rounded-xl">
                        <div className="font-medium text-[#555558] mb-1">Traditional holes</div>
                        <p className="text-[#555558] leading-relaxed">
                          Limited to 5 fixed punch holes 1 inch apart - always either too tight or too loose.
                        </p>
                      </div>
                      <div className="p-4 bg-[#FAF8F5] rounded-xl">
                        <div className="font-medium text-[#131E33] mb-1">Pin-anywhere adjustment</div>
                        <p className="text-[#111111] leading-relaxed">
                          Insert the buckle prong through any knot along the belt for an exact waist fit.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl">
                    <h3 className="text-sm font-medium text-[#111111] mb-3">
                      Built for Bangladesh heat and monsoon
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-4 bg-[#F2F0EC] rounded-xl">
                        <div className="font-medium text-[#555558] mb-1">Faux leather cracking</div>
                        <p className="text-[#555558] leading-relaxed">
                          Traps sweat and heat, peeling into flakes within months in coastal humidity.
                        </p>
                      </div>
                      <div className="p-4 bg-[#FAF8F5] rounded-xl">
                        <div className="font-medium text-[#131E33] mb-1">100% combed cotton</div>
                        <p className="text-[#111111] leading-relaxed">
                          Breathable natural cotton cord and anti-rust zinc-alloy hardware built to last.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>
      )}

      {/* 2. Guarantee Section */}
      <section className="w-full bg-[#F6F6F7] py-12 md:py-16 font-sans">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          
          {/* Section Header */}
          <div className="mb-8 md:mb-10 text-center md:text-left">
            <span className="text-xs font-medium text-[#131E33] block mb-2">
              Cash on delivery guarantee
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-[#111111] tracking-tight">
              Doorstep Inspection Before Payment
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Unboxing Image */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden bg-white aspect-[4/3] lg:aspect-auto lg:h-[380px]">
                <img 
                  src={unboxingImg} 
                  alt="AST Macramé Unboxing & Quality Guarantee" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right: Guarantee Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white p-5 sm:p-6 rounded-2xl">
                <span className="text-xs font-medium text-[#C85A32] block mb-1.5">
                  Doorstep verification
                </span>
                <h3 className="text-base sm:text-lg font-medium text-[#111111] mb-2">
                  Open-box check in front of rider
                </h3>
                <p className="text-xs sm:text-sm text-[#555558] leading-relaxed">
                  Unbox and inspect the belt weave, buckle finish, and sizing in front of the courier rider before handing over payment.
                </p>
              </div>

              <div className="bg-white p-5 sm:p-6 rounded-2xl">
                <span className="text-xs font-medium text-[#C85A32] block mb-1.5">
                  Hardware standard
                </span>
                <h3 className="text-base sm:text-lg font-medium text-[#111111] mb-2">
                  Solid anti-rust zinc alloy buckle
                </h3>
                <p className="text-xs sm:text-sm text-[#555558] leading-relaxed">
                  Every buckle is cast in dense zinc alloy with a matte protective finish tested against rust and tarnishing in humid weather.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>
      
      {/* Size Guide Modal */}
      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto overscroll-contain">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsSizeGuideOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white w-full max-w-md p-6 sm:p-7 relative z-10 rounded-2xl text-center overflow-hidden my-auto"
          >
            <button 
              type="button"
              onClick={() => setIsSizeGuideOpen(false)}
              className="w-8 h-8 rounded-lg hover:bg-[#FAF8F5] flex items-center justify-center text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer absolute top-4 right-4"
              title="Close"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
            
            <img src="/logo_black.png" alt="AST Logo" className="h-5 w-auto mx-auto mb-3 object-contain opacity-80 select-none" />
            
            <h2 className="text-xl sm:text-2xl font-serif text-[#111111] mb-1 font-medium">
              {activeProduct.sizeGuide?.title || 'Sizing Guide'}
            </h2>
            <p className="text-xs text-[#555558] mb-5">
              Unisex macramé weave - pin-anywhere adjustable fit
            </p>
            
            {/* Sizing Table */}
            <div className="w-full bg-[#FAF8F5] rounded-xl overflow-hidden mb-3 text-xs sm:text-sm tabular-nums">
              <div className="grid grid-cols-3 bg-[#EAE7E1] py-2.5 px-3 text-xs font-medium text-[#555558]">
                <span>Size</span>
                <span>Waist</span>
                <span>Length</span>
              </div>
              {activeProduct.sizeGuide?.rows.map((row, rIdx) => (
                <div 
                  key={rIdx} 
                  className="grid grid-cols-3 items-center py-2.5 px-3 text-[#555558]"
                >
                  <span className="font-medium text-[#111111]">{row.size}</span>
                  <span>{row.waist}</span>
                  <span>{row.length}</span>
                </div>
              ))}
            </div>

            {/* Dimensions */}
            <div className="flex flex-col gap-2.5 mb-3 text-left">
              <div className="bg-[#FAF8F5] rounded-xl p-3.5 tabular-nums">
                <span className="text-xs font-medium text-[#555558] block mb-0.5">
                  Belt width
                </span>
                <div className="text-sm font-medium text-[#111111]">
                  {activeProduct.sizeGuide?.width || '1.5"'} <span className="text-xs font-normal text-[#555558]">(38 mm)</span>
                </div>
                <p className="text-xs text-[#555558] mt-0.5 leading-snug">
                  Fits standard trouser and denim loops
                </p>
              </div>

              <div className="bg-[#FAF8F5] rounded-xl p-3.5">
                <span className="text-xs font-medium text-[#555558] block mb-0.5">
                  Adjustability
                </span>
                <div className="text-sm font-medium text-[#111111]">
                  Pin-anywhere weave
                </div>
                <p className="text-xs text-[#555558] mt-0.5 leading-snug">
                  Micro-adjustable along the braided cotton cord
                </p>
              </div>
            </div>
            
            {/* Fit Tip */}
            <div className="bg-[#FAF8F5] rounded-xl p-3.5 text-left text-xs leading-relaxed text-[#555558]">
              <strong className="font-medium text-[#111111] block mb-0.5">Fit tip</strong>
              Order your usual trouser waist size. With no fixed punch holes, the prong fastens through any opening in the cord.
            </div>
          </motion.div>
        </div>
      )}

      {/* Care Guide Modal */}
      {isCareGuideOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto overscroll-contain">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCareGuideOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white w-full max-w-md p-6 sm:p-7 relative z-10 rounded-2xl text-center max-h-[90vh] overflow-y-auto my-auto"
          >
            <button 
              type="button"
              onClick={() => setIsCareGuideOpen(false)}
              className="w-8 h-8 rounded-lg hover:bg-[#FAF8F5] flex items-center justify-center text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer absolute top-4 right-4"
              title="Close"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
            
            <img src="/logo_black.png" alt="AST Logo" className="h-5 w-auto mx-auto mb-3 object-contain opacity-80 select-none" />
            
            <h2 className="text-xl sm:text-2xl font-serif text-[#111111] mb-1 font-medium">{activeProduct.careGuide?.title || 'Care Guide'}</h2>
            <p className="text-xs font-medium text-[#C85A32] mb-5">Keep cotton cord clean and dry</p>
            
            <div className="w-full bg-[#FAF8F5] rounded-xl p-4 sm:p-5 mb-4 text-left text-xs leading-relaxed text-[#555558]">
              {activeProduct.careGuide?.points ? (
                <div className="space-y-2.5">
                  {activeProduct.careGuide.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#131E33] font-medium select-none">-</span>
                      <span className="leading-relaxed">{point}</span>
                    </div>
                  ))}
                </div>
              ) : (
                activeProduct.careGuide?.instructions
              )}
            </div>

            <p className="text-xs text-[#71717A]">
              Handcrafted cotton softens naturally with regular wear.
            </p>
          </motion.div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black/95 px-2 sm:px-4 py-3 sm:py-4 overflow-hidden select-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEndEvent}
        >
          {/* Top Bar */}
          <div className="w-full flex items-center justify-between px-2 sm:px-6 z-[120]">
            <div className="text-white/75 text-xs sm:text-sm font-mono tabular-nums">
              {images.indexOf(lightboxImage) + 1} / {images.length}
            </div>
            <button 
              type="button"
              onClick={() => { setLightboxImage(null); setZoomLevel(1); }}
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
                      <button 
                        type="button"
                        onClick={() => zoomOut()} 
                        className="text-white/80 hover:text-white transition-colors p-1 cursor-pointer flex items-center justify-center"
                        title="Zoom Out"
                        aria-label="Zoom out"
                      >
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => resetTransform()} 
                        className="text-xs text-white/90 font-medium hover:text-white transition-colors px-2 py-0.5 cursor-pointer"
                        title="Reset View"
                      >
                        Reset
                      </button>
                      <button 
                        type="button"
                        onClick={() => zoomIn()} 
                        className="text-white/80 hover:text-white transition-colors p-1 cursor-pointer flex items-center justify-center"
                        title="Zoom In"
                        aria-label="Zoom in"
                      >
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
                  onClick={() => { setLightboxImage(img); setZoomLevel(1); }}
                  className={`w-12 h-12 sm:w-14 sm:h-14 aspect-square shrink-0 rounded-none overflow-hidden transition-opacity duration-200 cursor-pointer ${
                    lightboxImage === img 
                      ? 'opacity-100' 
                      : 'opacity-45 hover:opacity-80'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`Thumbnail ${idx + 1}`} />
                </button>
             ))}
          </div>
        </div>
      )}

      <RetailOrderModal 
        isOpen={isOrderFormOpen} 
        onClose={() => setIsOrderFormOpen(false)} 
        productTitle={activeProduct.title}
        orderType={orderType}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        comboColor1={comboColor1}
        comboSize1={comboSize1}
        comboColor2={comboColor2}
        comboSize2={comboSize2}
        customProductCost={currentPrice}
        customRegularCost={currentRegularPrice}
        customSavings={currentSavings}
      />

      {/* Sticky Floating Order Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[84px] sm:bottom-6 inset-x-3 sm:inset-x-8 z-40 max-w-lg md:max-w-3xl lg:max-w-5xl mx-auto bg-[#FAF8F5]/95 backdrop-blur-xs px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-2xl font-sans"
          >
            <div className="flex items-center justify-between gap-3 sm:gap-6 w-full">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-xl overflow-hidden shrink-0">
                  <img 
                    src={images[0]} 
                    alt={activeProduct.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex flex-col min-w-0 justify-center tabular-nums">
                  <span className="text-xs sm:text-sm font-medium text-[#111111] truncate leading-tight">
                    {activeProduct.title}
                  </span>
                  <div className="flex items-center gap-2 text-xs mt-0.5 leading-none">
                    <span className="text-[#C85A32] font-medium whitespace-nowrap">
                      ৳{currentPrice.toLocaleString()}
                    </span>
                    <span className="text-[#71717A] line-through hidden sm:inline whitespace-nowrap">
                      ৳{currentRegularPrice.toLocaleString()}
                    </span>
                    <span className="text-[#555558] truncate text-[11px] sm:text-xs">
                      {orderType === 'single' ? `${selectedColor} (${selectedSize})` : `Combo - 2 Belts`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleStickyOrderClick}
                  className="bg-[#131E33] hover:bg-[#1C2841] text-white px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs font-medium rounded-xl transition-colors duration-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="whitespace-nowrap">Order now</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={handleAddToCartClick}
                  className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center rounded-xl transition-colors duration-200 cursor-pointer ${
                    isCartedAnimation
                      ? 'text-white bg-[#C85A32]'
                      : 'bg-white text-[#111111] hover:bg-[#EAE7E1]'
                  }`}
                  title={isCartedAnimation ? 'Added to cart' : 'Add to cart'}
                  aria-label={isCartedAnimation ? 'Added to cart' : 'Add to cart'}
                >
                  {isCartedAnimation ? (
                    <Check className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <ShoppingCart className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
    </>
  );
};

export default RetailPage;

