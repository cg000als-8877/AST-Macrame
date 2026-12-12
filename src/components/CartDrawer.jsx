import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCartWishlist, calculateTierPriceBDT, calculateWomenTierPriceBDT, calculateKidsTierPriceBDT } from '../context/CartWishlistContext';
import { useStoreConfig } from '../context/StoreConfigContext';
import SampleOrderDrawer from './SampleOrderDrawer';
import RetailOrderModal from './RetailOrderModal';

const CartDrawer = () => {
  const {
    cart,
    retailCart,
    sampleCart,
    activeCartTab,
    setActiveCartTab,
    hasBothCarts,
    retailCartQuantity,
    sampleCartQuantity,
    activeCartQuantity,
    isCartOpen,
    setIsCartOpen,
    cancelCartAutoClose,
    updateCartQuantity,
    removeFromCart,
    isRetailCart,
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
    totalPriceLocal,
    regularPriceLocal,
    savingsLocal,
    unitPriceLocal,
    currencySymbol,
    localCurrency,
    exchangeRate,
    userCountry,
    userCountryCode,
    userCallingCode,
    cartShippingQuote,
    shippingCostLocal
  } = useCartWishlist();

  const { storeConfig } = useStoreConfig();
  const deliveryCharge = storeConfig?.deliveryCharge ?? 100;

  const [isSampleCheckoutOpen, setIsSampleCheckoutOpen] = useState(false);
  const [isRetailCheckoutOpen, setIsRetailCheckoutOpen] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.classList.remove('modal-open');
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isCartOpen]);

  const handleOpenSampleCheckout = () => {
    cancelCartAutoClose();
    setIsCartOpen(false);
    setIsSampleCheckoutOpen(true);
  };

  const handleOpenRetailCheckout = () => {
    cancelCartAutoClose();
    setIsCartOpen(false);
    setIsRetailCheckoutOpen(true);
  };

  // Extract selected colors & sizes strictly from sampleCart
  const selectedColors = [];
  const selectedSizes = [];
  sampleCart.forEach(item => {
    for (let i = 0; i < item.quantity; i++) {
      selectedColors.push(item.color);
      selectedSizes.push(item.size);
    }
  });

  // Extract first retail item details strictly from retailCart
  const firstRetailItem = retailCart[0];
  const retailOrderType = firstRetailItem?.orderType || 'single';
  const retailSelectedColor = firstRetailItem?.color || 'Black';
  const retailSelectedSize = firstRetailItem?.size || 'M';
  const retailComboColor1 = firstRetailItem?.comboColor1 || 'Black';
  const retailComboSize1 = firstRetailItem?.comboSize1 || 'M';
  const retailComboColor2 = firstRetailItem?.comboColor2 || 'Navy';
  const retailComboSize2 = firstRetailItem?.comboSize2 || 'M';

  const handleSwitchTab = (tab) => {
    cancelCartAutoClose();
    setActiveCartTab(tab);
  };


  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end overflow-hidden overscroll-contain">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-soft-black/50 backdrop-blur-xs overscroll-contain"
            />

            {/* Drawer (Consumes 75% width on mobile) */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[82vw] sm:w-full sm:max-w-md bg-white h-[100dvh] z-10 flex flex-col overflow-hidden overscroll-contain"
            >
              {/* Header */}
              <div className="px-4 py-4 sm:px-6 sm:py-5 bg-[#FAF8F5] shrink-0">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-serif text-lg sm:text-xl font-medium text-[#111111] leading-none truncate">
                        {cart.length === 0 ? 'Shopping Cart' : isRetailCart ? 'Retail Cart' : 'Sample Cart'}
                      </h2>
                      {cart.length > 0 && isRetailCart && (
                        <span className="bg-white text-[#555558] text-[11px] font-medium px-2 py-0.5 rounded whitespace-nowrap">
                          COD Bangladesh
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#555558] mt-1 tabular-nums truncate">
                      {activeCartQuantity} {activeCartQuantity === 1 ? 'item' : 'items'} in your {cart.length === 0 ? 'cart' : isRetailCart ? 'retail cart' : 'sample cart'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 rounded-lg hover:bg-[#EAE7E1] text-[#111111] transition-colors duration-200 cursor-pointer shrink-0 ml-2"
                    aria-label="Close Cart"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Minimal Switcher (only shown when both Retail and Sample carts have items) */}
                {hasBothCarts && (
                  <div className="mt-3.5 grid grid-cols-2 gap-1 p-1 bg-[#EAE7E1] rounded-xl tabular-nums">
                    <button
                      type="button"
                      onClick={() => handleSwitchTab('retail')}
                      className={`py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer ${
                        activeCartTab === 'retail'
                          ? 'bg-[#131E33] text-white'
                          : 'text-[#555558] hover:text-[#111111]'
                      }`}
                    >
                      Retail ({retailCartQuantity})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchTab('sample')}
                      className={`py-2 px-3 rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer ${
                        activeCartTab === 'sample'
                          ? 'bg-[#131E33] text-white'
                          : 'text-[#555558] hover:text-[#111111]'
                      }`}
                    >
                      Sample ({sampleCartQuantity})
                    </button>
                  </div>
                )}
              </div>

              {/* Content / Items */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col overscroll-contain">
                {cart.length === 0 ? (
                  <div className="my-auto flex flex-col items-center justify-center text-center px-4 py-12">
                    <h3 className="font-serif text-lg font-medium text-[#111111] mb-1.5">Your cart is empty</h3>
                    <p className="text-xs sm:text-sm text-[#555558] max-w-xs mb-6 leading-relaxed">
                      Discover our handcrafted cotton macramé belts and find your fit.
                    </p>
                    <Link
                      to="/products"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-flex items-center justify-center gap-2 bg-[#131E33] text-white px-6 py-3 rounded-xl text-xs sm:text-sm font-medium hover:bg-[#1C2841] transition-colors duration-200 cursor-pointer"
                    >
                      <span>Explore products</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3 w-full">
                    {cart.map((item) => {
                      const isRetail = !!item.isRetail;
                      const isCombo = item.orderType === 'combo';
                      const isKids = item.productId === 'kids' || (item.title && item.title.toLowerCase().includes('kids'));
                      const isWomen = item.productId === 'women' || (item.title && (item.title.toLowerCase().includes('women') || item.title.toLowerCase().includes('waist')));
                      
                      // Retail pricing (BDT)
                      let retailUnitPrice = item.basePriceBDT || 850;
                      let retailRegularPrice = item.regularPriceBDT || 1050;

                      if (isRetail) {
                        if (isCombo) {
                          retailUnitPrice = item.basePriceBDT || (isKids ? 1090 : isWomen ? 1080 : 1490);
                          retailRegularPrice = item.regularPriceBDT || (isKids ? 1700 : isWomen ? 1500 : 2100);
                        } else {
                          if (isWomen) {
                            retailUnitPrice = womenSingleQty > 0 ? Math.round(calculateWomenTierPriceBDT(womenSingleQty) / womenSingleQty) : (item.basePriceBDT || 590);
                            retailRegularPrice = item.regularPriceBDT || 750;
                          } else if (isKids) {
                            retailUnitPrice = kidsSingleQty > 0 ? Math.round(calculateKidsTierPriceBDT(kidsSingleQty) / kidsSingleQty) : (item.basePriceBDT || 600);
                            retailRegularPrice = item.regularPriceBDT || 850;
                          } else {
                            retailUnitPrice = adultSingleQty > 0 ? Math.round(calculateTierPriceBDT(adultSingleQty) / adultSingleQty) : (item.basePriceBDT || 850);
                            retailRegularPrice = item.regularPriceBDT || 1050;
                          }
                        }
                      }

                      const retailItemSavings = Math.max(0, retailRegularPrice - retailUnitPrice);
                      const retailItemTotal = retailUnitPrice * item.quantity;
                      const retailItemRegularTotal = retailRegularPrice * item.quantity;

                      // Sample pricing (Local currency)
                      let sampleUnitBDT = 850;
                      let sampleRegularBDT = 850;
                      if (isWomen) {
                        sampleUnitBDT = womenSampleQty > 0 ? (calculateWomenTierPriceBDT(womenSampleQty) / womenSampleQty) : (item.basePriceBDT || 590);
                        sampleRegularBDT = 750;
                      } else if (isKids) {
                        sampleUnitBDT = kidsSampleQty > 0 ? (calculateKidsTierPriceBDT(kidsSampleQty) / kidsSampleQty) : (item.basePriceBDT || 600);
                        sampleRegularBDT = 850;
                      } else {
                        sampleUnitBDT = adultSampleQty > 0 ? (calculateTierPriceBDT(adultSampleQty) / adultSampleQty) : (item.basePriceBDT || 850);
                        sampleRegularBDT = 850;
                      }

                      const sampleUnitPrice = Math.round(sampleUnitBDT * exchangeRate);
                      const sampleRegularPrice = Math.round(sampleRegularBDT * exchangeRate);
                      const sampleItemSavings = Math.max(0, sampleRegularPrice - sampleUnitPrice);
                      const sampleItemTotal = sampleUnitPrice * item.quantity;
                      const sampleItemRegularTotal = sampleRegularPrice * item.quantity;

                      return (
                        <div
                          key={item.id}
                          className="bg-[#FAF8F5] rounded-2xl p-3 sm:p-4 flex items-start gap-3"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                            <img
                              src={item.image}
                              alt={item.color}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-serif text-sm font-medium text-[#111111] truncate">
                                {item.title}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id, activeCartTab)}
                                className="p-1 text-[#71717A] hover:text-[#111111] transition-colors duration-200 rounded-lg cursor-pointer shrink-0"
                                title="Remove item"
                                aria-label={`Remove ${item.title}`}
                              >
                                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                              </button>
                            </div>

                            {/* Detail Specifications */}
                            {isCombo ? (
                              <div className="text-[11px] text-[#555558] my-1.5 space-y-0.5 bg-white p-2 rounded-lg">
                                <div>1st: <span className="font-medium text-[#111111]">{item.comboColor1} ({item.comboSize1})</span></div>
                                <div>2nd: <span className="font-medium text-[#111111]">{item.comboColor2} ({item.comboSize2})</span></div>
                              </div>
                            ) : (
                              <div className="text-xs text-[#555558] mt-1 mb-1.5">
                                {item.color} - Size {item.size}
                              </div>
                            )}

                            {/* Price & Savings Tag */}
                            <div className="flex items-center gap-2 my-1.5 flex-wrap tabular-nums">
                              {isRetail ? (
                                <>
                                  <span className="text-sm font-medium text-[#111111]">
                                    ৳{retailItemTotal.toLocaleString()}
                                  </span>
                                  {retailItemSavings > 0 && (
                                    <>
                                      <span className="text-xs text-[#71717A] line-through">
                                        ৳{retailItemRegularTotal.toLocaleString()}
                                      </span>
                                      <span className="bg-[#FAF2EE] text-[#C85A32] text-[11px] font-medium px-2 py-0.5 rounded">
                                        Save ৳{(retailItemSavings * item.quantity).toLocaleString()}
                                      </span>
                                    </>
                                  )}
                                </>
                              ) : (
                                <>
                                  <span className="text-sm font-medium text-[#111111]">
                                    {currencySymbol}{sampleItemTotal.toLocaleString()}
                                  </span>
                                  {sampleItemSavings > 0 && (
                                    <>
                                      <span className="text-xs text-[#71717A] line-through">
                                        {currencySymbol}{sampleItemRegularTotal.toLocaleString()}
                                      </span>
                                      <span className="bg-[#FAF2EE] text-[#C85A32] text-[11px] font-medium px-2 py-0.5 rounded">
                                        Tier savings
                                      </span>
                                    </>
                                  )}
                                </>
                              )}
                            </div>

                            {/* Stepper */}
                            <div className="flex items-center justify-between mt-2.5">
                              <div className="inline-flex items-center bg-white rounded-lg px-1 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateCartQuantity(item.id, item.quantity - 1, activeCartTab)}
                                  className="w-7 h-7 flex items-center justify-center text-[#111111] hover:text-[#C85A32] transition-colors duration-200 cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                                </button>
                                <span className="w-7 text-center font-medium text-xs text-[#111111] tabular-nums select-none">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateCartQuantity(item.id, item.quantity + 1, activeCartTab)}
                                  className="w-7 h-7 flex items-center justify-center text-[#111111] hover:text-[#C85A32] transition-colors duration-200 cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Order Summary Footer */}
              {cart.length > 0 && (
                <div className="p-4 sm:p-5 bg-[#FAF8F5] space-y-3 shrink-0">
                  
                  {/* Tier Progress */}
                  {isRetailCart ? (
                    (() => {
                      let msg = '';
                      let percent = 50;

                      if (singleItemsCount === 1) {
                        msg = 'Add 1 more for Combo - 2 for ৳1,490 (Save ৳610)';
                        percent = 50;
                      } else if (singleItemsCount === 2) {
                        msg = 'Add 1 more for 3 @ ৳2,090 (Save ৳1,060)';
                        percent = 66;
                      } else if (singleItemsCount === 3) {
                        msg = 'Add 1 more for 4 @ ৳2,650 (Save ৳1,550)';
                        percent = 80;
                      } else if (singleItemsCount === 4) {
                        msg = 'Add 1 more for 5 @ ৳3,150 (Save ৳2,100)';
                        percent = 90;
                      } else if (singleItemsCount >= 5 || comboItemsCount >= 1) {
                        msg = `Multi-belt savings applied - Saved ৳${retailSavingsTotalBDT.toLocaleString()}`;
                        percent = 100;
                      }

                      if (!msg) return null;

                      return (
                        <div className="p-3 rounded-xl bg-white text-[#111111] text-xs leading-tight">
                          <div className="flex items-center justify-between mb-2 font-medium tabular-nums">
                            <span className="truncate">{msg}</span>
                          </div>
                          <div className="w-full bg-[#EAE7E1] rounded-full h-1 overflow-hidden">
                            <div 
                              className="h-full w-full rounded-full origin-left transition-transform duration-300 bg-[#131E33]"
                              style={{ transform: `scaleX(${percent / 100})` }}
                            />
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    (() => {
                      let msg = '';
                      let percent = 50;

                      if (sampleCartQuantity === 1) {
                        msg = `Add 1 more for Tier 2 (${currencySymbol}${Math.round(745 * exchangeRate)}/pc)`;
                        percent = 50;
                      } else if (sampleCartQuantity === 2) {
                        msg = `Add 1 more for Tier 3 (${currencySymbol}${Math.round(697 * exchangeRate)}/pc)`;
                        percent = 66;
                      } else if (sampleCartQuantity === 3) {
                        msg = `Add 1 more for Tier 4 (${currencySymbol}${Math.round(662.5 * exchangeRate)}/pc)`;
                        percent = 80;
                      } else if (sampleCartQuantity === 4) {
                        msg = `Add 1 more for max tier (${currencySymbol}${Math.round(630 * exchangeRate)}/pc)`;
                        percent = 90;
                      } else {
                        msg = `Max sample discount applied (${currencySymbol}${Math.round(630 * exchangeRate)}/pc)`;
                        percent = 100;
                      }

                      return (
                        <div className="p-3 rounded-xl bg-white text-[#111111] text-xs leading-tight">
                          <div className="flex items-center justify-between mb-2 font-medium tabular-nums">
                            <span className="truncate">{msg}</span>
                          </div>
                          <div className="w-full bg-[#EAE7E1] rounded-full h-1 overflow-hidden">
                            <div 
                              className="h-full w-full rounded-full origin-left transition-transform duration-300 bg-[#131E33]"
                              style={{ transform: `scaleX(${percent / 100})` }}
                            />
                          </div>
                        </div>
                      );
                    })()
                  )}

                  {/* Pricing Breakdown */}
                  {isRetailCart ? (
                    <div className="space-y-1.5 text-xs text-[#555558] tabular-nums">
                      <div className="flex justify-between">
                        <span>Subtotal ({retailCartQuantity} {retailCartQuantity === 1 ? 'item' : 'items'})</span>
                        <span className="font-medium text-[#111111]">৳{retailSellingTotalBDT.toLocaleString()}</span>
                      </div>

                      {retailSavingsTotalBDT > 0 && (
                        <div className="flex justify-between text-[#C85A32] font-medium bg-[#FAF2EE] px-2.5 py-1 rounded-lg">
                          <span>Bundle savings</span>
                          <span>-৳{retailSavingsTotalBDT.toLocaleString()}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Delivery (COD)</span>
                        <span className="font-medium text-[#111111]">
                          ৳{deliveryCharge.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-baseline text-sm sm:text-base font-medium text-[#111111] pt-1.5">
                        <span>Total on delivery</span>
                        <span className="text-[#131E33] font-semibold">
                          ৳{(retailSellingTotalBDT + deliveryCharge).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-xs text-[#555558] tabular-nums">
                      <div className="flex justify-between">
                        <span>Subtotal ({sampleCartQuantity} {sampleCartQuantity === 1 ? 'item' : 'items'})</span>
                        <span className="font-medium text-[#111111]">
                          {currencySymbol}{Math.round(regularPriceLocal).toLocaleString()}
                        </span>
                      </div>

                      {savingsLocal > 0 && (
                        <div className="flex justify-between text-[#C85A32] font-medium bg-[#FAF2EE] px-2.5 py-1 rounded-lg">
                          <span>Volume savings</span>
                          <span>-{currencySymbol}{Math.round(savingsLocal).toLocaleString()}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Est. shipping ({userCountry})</span>
                        <span className="font-medium text-[#111111]">
                          {currencySymbol}{Math.round(shippingCostLocal).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-baseline text-sm sm:text-base font-medium text-[#111111] pt-1.5">
                        <span>Total</span>
                        <span className="text-[#131E33] font-semibold">
                          {currencySymbol}{Math.round(totalPriceLocal + shippingCostLocal).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Primary Checkout CTA Button */}
                  {isRetailCart ? (
                    <button
                      type="button"
                      onClick={handleOpenRetailCheckout}
                      className="w-full flex items-center justify-center gap-2 bg-[#131E33] hover:bg-[#1C2841] text-white py-3.5 px-4 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer"
                    >
                      <span>Checkout with COD</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleOpenSampleCheckout}
                      className="w-full flex items-center justify-center gap-2 bg-[#131E33] hover:bg-[#1C2841] text-white py-3.5 px-4 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer"
                    >
                      <span className="truncate">Proceed to sample order</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    </button>
                  )}

                  {/* Quiet Policy Note */}
                  <p className="text-[11px] text-[#555558] text-center pt-0.5">
                    {isRetailCart
                      ? '100% Cash on Delivery - Open-box doorstep inspection'
                      : '100% Sample rebate credited on wholesale orders'}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Direct Sample Order Checkout Drawer */}
      <SampleOrderDrawer
        isOpen={isSampleCheckoutOpen}
        onClose={() => setIsSampleCheckoutOpen(false)}
        orderDetails={{
          quantity: sampleCartQuantity || 1,
          selectedColor: selectedColors[0] || 'Black',
          selectedSize: selectedSizes[0] || 'M',
          selectedColors: selectedColors.length > 0 ? selectedColors : ['Black'],
          selectedSizes: selectedSizes.length > 0 ? selectedSizes : ['M'],
          unitPriceLocal,
          shippingCostLocal,
          shippingCarrier: cartShippingQuote?.carrier || 'DHL Express',
          shippingTransit: cartShippingQuote?.transit,
          totalPriceLocal,
          savingsLocal,
          currencySymbol,
          localCurrency,
          userCountry,
          userCountryCode,
          userCallingCode
        }}
      />

      {/* Direct Retail Cash on Delivery Checkout Modal */}
      <RetailOrderModal
        isOpen={isRetailCheckoutOpen}
        onClose={() => setIsRetailCheckoutOpen(false)}
        cartItems={retailCart}
        customProductCost={retailSellingTotalBDT}
        customRegularCost={retailRegularTotalBDT}
        customSavings={retailSavingsTotalBDT}
        orderType={retailOrderType}
        selectedColor={retailSelectedColor}
        selectedSize={retailSelectedSize}
        comboColor1={retailComboColor1}
        comboSize1={retailComboSize1}
        comboColor2={retailComboColor2}
        comboSize2={retailComboSize2}
      />
    </>
  );
};

export default CartDrawer;
