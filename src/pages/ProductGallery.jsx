import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { useCartWishlist } from '../context/CartWishlistContext';
import { ALL_GALLERY_ITEMS, PRODUCTS } from '../data/products';

const COLLECTION_GROUPS = [
  {
    key: 'adult',
    title: PRODUCTS.adult.shortTitle,
    fullTitle: PRODUCTS.adult.title,
    specs: '100% Natural Cotton | 1.5" Width | 38" to 42" Length | Sizes M, L',
    priceBDT: PRODUCTS.adult.singlePriceBDT,
    regularPriceBDT: PRODUCTS.adult.singleRegularPriceBDT,
    comboPriceBDT: PRODUCTS.adult.comboPriceBDT,
    guideTab: 'adult',
  },
  {
    key: 'women',
    title: PRODUCTS.women.shortTitle,
    fullTitle: PRODUCTS.women.title,
    specs: 'Tie-Style Cotton | 2" Width | 31" to 36" Length | Sizes M, L',
    priceBDT: PRODUCTS.women.singlePriceBDT,
    regularPriceBDT: PRODUCTS.women.singleRegularPriceBDT,
    comboPriceBDT: PRODUCTS.women.comboPriceBDT,
    guideTab: 'women',
  },
  {
    key: 'kids',
    title: PRODUCTS.kids.shortTitle,
    fullTitle: PRODUCTS.kids.title,
    specs: 'Pin-Anywhere Weave | 1 1/4" Width | 28" Length | One Size',
    priceBDT: PRODUCTS.kids.singlePriceBDT,
    regularPriceBDT: PRODUCTS.kids.singleRegularPriceBDT,
    comboPriceBDT: PRODUCTS.kids.comboPriceBDT,
    guideTab: 'kids',
  },
];

const ProductGallery = () => {
  const { currencySymbol, exchangeRate } = useCartWishlist();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeGuideTab, setActiveGuideTab] = useState('adult');

  const searchQuery = searchParams.get('search')?.toLowerCase().trim() || '';
  const rate = exchangeRate || 1;
  const formatPrice = (amountBDT) =>
    `${currencySymbol}${Math.round(amountBDT * rate).toLocaleString()}`;

  const filteredCatalog = useMemo(() => {
    return ALL_GALLERY_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.productId !== selectedCategory) {
        return false;
      }
      if (!searchQuery) return true;
      return (
        item.colorName.toLowerCase().includes(searchQuery) ||
        (item.shade && item.shade.toLowerCase().includes(searchQuery)) ||
        item.productTitle.toLowerCase().includes(searchQuery) ||
        item.badge.toLowerCase().includes(searchQuery) ||
        item.desc.toLowerCase().includes(searchQuery) ||
        'macrame belt'.includes(searchQuery) ||
        'cotton belt'.includes(searchQuery)
      );
    });
  }, [selectedCategory, searchQuery]);

  const visibleSections = useMemo(() => {
    return COLLECTION_GROUPS.map((group) => ({
      ...group,
      items: filteredCatalog.filter((item) => item.productId === group.key),
    })).filter((group) => group.items.length > 0);
  }, [filteredCatalog]);

  const filterTabs = [
    { id: 'all', mobileLabel: `All (${ALL_GALLERY_ITEMS.length})`, desktopLabel: `All (${ALL_GALLERY_ITEMS.length})` },
    { id: 'adult', mobileLabel: `Adult (${PRODUCTS.adult.colors.length})`, desktopLabel: `Adult Unisex (${PRODUCTS.adult.colors.length})` },
    { id: 'women', mobileLabel: `Women (${PRODUCTS.women.colors.length})`, desktopLabel: `Women’s Waist (${PRODUCTS.women.colors.length})` },
    { id: 'kids', mobileLabel: `Kids (${PRODUCTS.kids.colors.length})`, desktopLabel: `Kids (${PRODUCTS.kids.colors.length})` },
  ];

  const openSizeGuide = (tabKey = 'adult') => {
    setActiveGuideTab(tabKey === 'all' ? 'adult' : tabKey);
    setIsSizeGuideOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-soft-black pt-24 sm:pt-28 md:pt-32 pb-28 sm:pb-32 selection:bg-[#131E33] selection:text-white">
      
      {/* Editorial Header & Filter Bar (Centered on Mobile & Desktop) */}
      <header className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 mb-10 sm:mb-14 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-serif font-normal tracking-[-0.02em] text-soft-black leading-[1.08] mb-3 sm:mb-4">
            Product Gallery
          </h1>
          <p className="text-sm sm:text-base text-dark-charcoal/75 font-normal leading-relaxed">
            100% combed cotton macramé belts woven by hand across {ALL_GALLERY_ITEMS.length} colourways. Retail delivery operates across Bangladesh, while single and multi-colour samples ship worldwide.
          </p>
        </div>

        {/* Category Filter Strip */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center justify-center gap-3.5">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {filterTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`h-8 sm:h-9 px-3 sm:px-4 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#131E33] text-white'
                      : 'bg-[#F6F6F7] text-dark-charcoal/80 hover:bg-[#EAEAEF] hover:text-soft-black'
                  }`}
                >
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.desktopLabel}</span>
                </button>
              );
            })}
          </div>

          {searchQuery && (
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2 bg-[#F6F6F7] px-3 py-1.5 rounded-lg text-xs text-dark-charcoal">
                <span>Search: “{searchQuery}”</span>
                <button
                  type="button"
                  onClick={() => setSearchParams({})}
                  className="text-soft-black/60 hover:text-soft-black font-medium cursor-pointer"
                  aria-label="Clear search"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Catalog Sections */}
      <main className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {visibleSections.length === 0 ? (
          <div className="py-16 px-6 bg-[#F6F6F7] rounded-2xl max-w-md mx-auto text-center">
            <p className="font-serif text-lg font-medium text-soft-black mb-2">
              No belts found for “{searchQuery}”
            </p>
            <p className="text-xs text-dark-charcoal/70 mb-5 leading-relaxed">
              Try Black, Navy, Brown, Maroon, Khaki, Pink, Purple, Lime Rush, Ocean Navy, or Red Blaze.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchParams({});
              }}
              className="h-9 px-5 rounded-lg bg-[#131E33] text-white text-xs font-medium hover:bg-[#1C2841] transition-colors duration-150 cursor-pointer"
            >
              View All Belts
            </button>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-16">
            {visibleSections.map((section) => (
              <section key={section.key} aria-labelledby={`heading-${section.key}`}>
                {/* Collection Header Band (Centered on Mobile & Desktop) */}
                <div className="flex flex-col items-center text-center gap-1.5 pb-4 sm:pb-6 mb-5 sm:mb-7 bg-white max-w-2xl mx-auto">
                  <div className="flex items-baseline justify-center gap-3 flex-wrap">
                    <h2
                      id={`heading-${section.key}`}
                      className="text-xl sm:text-2xl font-serif font-medium text-soft-black tracking-[-0.01em]"
                    >
                      {section.title}
                    </h2>
                    <span className="text-xs text-dark-charcoal/55 tabular-nums">
                      {section.items.length} {section.items.length === 1 ? 'colour' : 'colours'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openSizeGuide(section.guideTab)}
                    className="text-xs sm:text-[13px] font-medium text-[#131E33] hover:text-soft-black transition-colors duration-150 cursor-pointer underline underline-offset-4"
                  >
                    Sizing Guide
                  </button>
                  <div className="flex items-center justify-center flex-wrap gap-3 text-xs sm:text-sm tabular-nums pt-0.5">
                    <span className="font-medium text-soft-black">
                      {formatPrice(section.priceBDT)}
                    </span>
                    <span className="text-dark-charcoal/40 line-through text-xs">
                      {formatPrice(section.regularPriceBDT)}
                    </span>
                    <span className="text-dark-charcoal/35">|</span>
                    <span className="text-xs text-dark-charcoal/70">
                      2-Belt Combo {formatPrice(section.comboPriceBDT)}
                    </span>
                  </div>
                </div>

                {/* Product Grid — Studio Trays directly on White Canvas (Left-aligned grid items) */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10">
                  {section.items.map((item, idx) => {
                    const metaLine = item.sizes[0] === 'One' ? 'One Size' : `Sizes ${item.sizes.join(', ')}`;

                    return (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: Math.min(idx * 0.04, 0.2),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col group"
                      >
                        {/* Clean Studio Photo Tray */}
                        <div className="relative w-full aspect-square bg-[#F6F6F7] rounded-xl overflow-hidden flex items-center justify-center mb-3 select-none">
                          <img
                            src={item.displayImage || item.images[0]}
                            alt={`${item.productTitle} in ${item.colorName}`}
                            className="w-full h-full object-contain p-4 sm:p-5 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            loading={idx < 5 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        </div>

                        {/* Title Row: Circle Color Swatch + Colour Name + Price */}
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              aria-hidden="true"
                              className="w-3 h-3 rounded-full shrink-0"
                              style={{ backgroundColor: item.hex }}
                            />
                            <h3 className="text-[13px] sm:text-sm font-medium text-soft-black truncate">
                              {item.colorName}
                            </h3>
                          </div>

                          <span className="text-[13px] sm:text-sm font-medium text-soft-black tabular-nums shrink-0">
                            {formatPrice(item.singlePriceBDT)}
                          </span>
                        </div>

                        {/* Size Meta */}
                        <p className="text-[11px] sm:text-xs text-dark-charcoal/60 mt-0.5 truncate">
                          {metaLine}
                        </p>

                        {/* Compact Action Pair */}
                        <div className="mt-3 flex items-center gap-1.5 sm:gap-2">
                          <Link
                            to={`/retail?product=${item.productId}&color=${encodeURIComponent(item.colorName.toLowerCase())}`}
                            className="flex-1 h-8 sm:h-9 rounded-lg bg-[#131E33] hover:bg-[#1C2841] active:scale-[0.98] text-white text-[11px] sm:text-xs font-medium transition-colors duration-150 flex items-center justify-center cursor-pointer"
                            title={`Order ${item.colorName} belt for retail delivery in Bangladesh`}
                          >
                            <span className="sm:hidden">Retail</span>
                            <span className="hidden sm:inline">Order Retail</span>
                          </Link>

                          <Link
                            to={`/sample-order?product=${item.productId}&color=${encodeURIComponent(item.colorName.toLowerCase())}`}
                            className="flex-1 h-8 sm:h-9 rounded-lg bg-[#F6F6F7] hover:bg-[#EAEAEF] active:scale-[0.98] text-soft-black text-[11px] sm:text-xs font-medium transition-colors duration-150 flex items-center justify-center cursor-pointer"
                            title={`Order ${item.colorName} sample worldwide`}
                          >
                            <span className="sm:hidden">Sample</span>
                            <span className="hidden sm:inline">Sample</span>
                          </Link>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Quiet Editorial Transition Strip (Centered on Mobile & Desktop) */}
        <section className="mt-14 sm:mt-20 bg-[#F6F6F7] rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-6">
          <div className="max-w-xl mx-auto">
            <p className="text-xs font-medium text-[#131E33] mb-1.5">
              Combos & Bulk Manufacturing
            </p>
            <h2 className="text-xl sm:text-2xl font-serif font-medium text-soft-black leading-snug mb-2">
              Order multi-belt sets or inquire for private label production
            </h2>
            <p className="text-xs sm:text-sm text-dark-charcoal/70 leading-relaxed">
              Multi-belt retail sets deliver across Bangladesh with open-box inspection. Factory-direct wholesale starts from 100 pieces with custom Pantone dyeing and branding.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <Link
              to="/retail"
              className="h-10 sm:h-11 px-6 rounded-lg bg-[#131E33] hover:bg-[#1C2841] active:scale-[0.98] text-white text-xs font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Retail Combos</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
            <Link
              to="/sample-wholesale"
              className="h-10 sm:h-11 px-6 rounded-lg bg-white hover:bg-[#EAEAEF] active:scale-[0.98] text-soft-black text-xs font-medium transition-colors duration-150 inline-flex items-center justify-center whitespace-nowrap"
            >
              Wholesale Specs
            </Link>
          </div>
        </section>
      </main>

      {/* Sizing Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute inset-0 bg-soft-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white w-full max-w-md p-6 relative z-10 rounded-2xl text-center"
            >
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F6F6F7] hover:bg-[#EAEAEF] text-soft-black flex items-center justify-center absolute top-4 right-4 transition-colors duration-150 cursor-pointer"
                aria-label="Close sizing guide"
              >
                <X className="w-4 h-4 stroke-[1.75]" />
              </button>

              <h3 className="text-xl font-serif font-medium text-soft-black mb-1">
                {activeGuideTab === 'adult'
                  ? 'Adult Unisex Sizing Guide'
                  : activeGuideTab === 'women'
                  ? 'Women’s Waist Sizing Guide'
                  : 'Kids Sizing Guide'}
              </h3>
              <p className="text-xs text-dark-charcoal/65 mb-5">
                {activeGuideTab === 'adult'
                  ? '100% Natural Cotton | Standard Pin-Through Buckle'
                  : activeGuideTab === 'women'
                  ? '100% Natural Cotton | Adjustable Tie-Style'
                  : '100% Natural Cotton | Boys & Girls Fit'}
              </p>

              {activeGuideTab === 'adult' && (
                <>
                  <div className="w-full bg-[#F6F6F7] rounded-xl overflow-hidden mb-3 text-xs tabular-nums">
                    <div className="grid grid-cols-3 bg-[#EAEAEF] py-2.5 font-medium text-soft-black">
                      <span>Size</span>
                      <span>Waist Fit</span>
                      <span>Length</span>
                    </div>
                    <div className="grid grid-cols-3 py-3 text-dark-charcoal/80">
                      <span className="font-medium text-soft-black">M</span>
                      <span>32 to 35 in</span>
                      <span>38 in</span>
                    </div>
                    <div className="grid grid-cols-3 py-3 text-dark-charcoal/80">
                      <span className="font-medium text-soft-black">L</span>
                      <span>35 to 38 in</span>
                      <span>42 in</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-4 py-2.5 bg-[#F6F6F7] rounded-xl mb-3 text-xs">
                    <span className="text-dark-charcoal/70">Belt Width</span>
                    <span className="font-medium text-soft-black">1.5 in</span>
                  </div>
                </>
              )}

              {activeGuideTab === 'women' && (
                <>
                  <div className="w-full bg-[#F6F6F7] rounded-xl overflow-hidden mb-3 text-xs tabular-nums">
                    <div className="grid grid-cols-3 bg-[#EAEAEF] py-2.5 font-medium text-soft-black">
                      <span>Size</span>
                      <span>Waist Fit</span>
                      <span>Length</span>
                    </div>
                    <div className="grid grid-cols-3 py-3 text-dark-charcoal/80">
                      <span className="font-medium text-soft-black">M</span>
                      <span>24 to 30 in</span>
                      <span>31 in</span>
                    </div>
                    <div className="grid grid-cols-3 py-3 text-dark-charcoal/80">
                      <span className="font-medium text-soft-black">L</span>
                      <span>30 to 38 in</span>
                      <span>36 in</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-4 py-2.5 bg-[#F6F6F7] rounded-xl mb-3 text-xs">
                    <span className="text-dark-charcoal/70">Width &amp; Closure</span>
                    <span className="font-medium text-soft-black">2 in - Adjustable Tie</span>
                  </div>
                </>
              )}

              {activeGuideTab === 'kids' && (
                <>
                  <div className="w-full bg-[#F6F6F7] rounded-xl overflow-hidden mb-3 text-xs tabular-nums">
                    <div className="grid grid-cols-3 bg-[#EAEAEF] py-2.5 font-medium text-soft-black">
                      <span>Size</span>
                      <span>Waist Fit</span>
                      <span>Length</span>
                    </div>
                    <div className="grid grid-cols-3 py-3 text-dark-charcoal/80">
                      <span className="font-medium text-soft-black">One</span>
                      <span>20 to 26 in</span>
                      <span>28 in</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-4 py-2.5 bg-[#F6F6F7] rounded-xl mb-3 text-xs">
                    <span className="text-dark-charcoal/70">Belt Width</span>
                    <span className="font-medium text-soft-black">1 1/4 in</span>
                  </div>
                </>
              )}

              <p className="text-[11px] text-dark-charcoal/65 leading-relaxed">
                The hand-knotted macramé weave fastens cleanly through any braid point for natural micro-adjustment.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductGallery;
