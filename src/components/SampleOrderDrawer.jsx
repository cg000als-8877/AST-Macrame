import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { saveOrderToFirestore } from '../services/storeService';

import b1 from '../assets/products/Black/1.webp';
import n1 from '../assets/products/Navy/1.webp';
import br1 from '../assets/products/Brown/1.webp';
import m1 from '../assets/products/Maroon/1.webp';
import k1 from '../assets/products/Khaki/1.webp';
import paymentsImg from '../assets/payments.webp';

const colorImages = {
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
};

const popularCountries = {
  "US": { name: "United States", dialCode: "+1", cities: ["New York", "Los Angeles", "Chicago", "Houston", "Miami", "Other"] },
  "GB": { name: "United Kingdom", dialCode: "+44", cities: ["London", "Manchester", "Birmingham", "Edinburgh", "Other"] },
  "CA": { name: "Canada", dialCode: "+1", cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Other"] },
  "AU": { name: "Australia", dialCode: "+61", cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Other"] },
  "DE": { name: "Germany", dialCode: "+49", cities: ["Berlin", "Munich", "Frankfurt", "Hamburg", "Other"] },
  "FR": { name: "France", dialCode: "+33", cities: ["Paris", "Marseille", "Lyon", "Toulouse", "Other"] },
  "IT": { name: "Italy", dialCode: "+39", cities: ["Rome", "Milan", "Naples", "Turin", "Other"] },
  "ES": { name: "Spain", dialCode: "+34", cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Other"] },
  "NL": { name: "Netherlands", dialCode: "+31", cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Other"] },
  "AE": { name: "United Arab Emirates", dialCode: "+971", cities: ["Dubai", "Abu Dhabi", "Sharjah", "Other"] },
  "SA": { name: "Saudi Arabia", dialCode: "+966", cities: ["Riyadh", "Jeddah", "Mecca", "Medina", "Other"] },
  "BD": { name: "Bangladesh", dialCode: "+880", cities: ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna", "Other"] },
  "OTHER": { name: "Other", dialCode: "+", cities: ["Other"] }
};

const SampleOrderDrawer = ({ isOpen, onClose, orderDetails }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Touch gesture handling: Swipe Right to dismiss on mobile
  const touchStartX = React.useRef(0);
  const touchStartY = React.useRef(0);
  const touchMoveX = React.useRef(0);
  const touchMoveY = React.useRef(0);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
      touchMoveX.current = e.touches[0].clientX;
      touchMoveY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 1) {
      touchMoveX.current = e.touches[0].clientX;
      touchMoveY.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = () => {
    const deltaX = touchMoveX.current - touchStartX.current;
    const deltaY = Math.abs(touchMoveY.current - touchStartY.current);
    if (deltaX > 70 && deltaX > deltaY * 1.3) {
      if (!isSubmitting) {
        onClose();
      }
    }
  };
  
  const initialCountryCode = orderDetails?.userCountryCode && popularCountries[orderDetails.userCountryCode] 
    ? orderDetails.userCountryCode 
    : 'US';
  const [selectedCountryCode, setSelectedCountryCode] = useState(initialCountryCode);
  const [selectedCity, setSelectedCity] = useState('');

  useEffect(() => {
    if (orderDetails?.userCountryCode && popularCountries[orderDetails.userCountryCode]) {
      setSelectedCountryCode(orderDetails.userCountryCode);
      setSelectedCity('');
    }
  }, [orderDetails?.userCountryCode]);

  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;
      const originalTop = document.body.style.top;
      const originalWidth = document.body.style.width;

      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';

      setIsSuccess(false);

      return () => {
        document.body.classList.remove('modal-open');
        document.body.style.overflow = originalOverflow;
        document.body.style.position = originalPosition;
        document.body.style.top = originalTop;
        document.body.style.width = originalWidth;
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    
    // Prepend dial code to phone
    const dialCode = popularCountries[selectedCountryCode]?.dialCode || '+880';
    const phoneVal = formData.get('phone') || '';
    formData.set('phone', `${dialCode} ${phoneVal}`);
    
    const formDataObj = Object.fromEntries(formData.entries());
    setSubmittedData(formDataObj);
    
    formData.append('formType', 'Sample');
    formData.append('sheetName', 'Sample');
    
    if (orderDetails) {
      formData.append('orderDetails', JSON.stringify(orderDetails));
    }

    try {
      await fetch('https://script.google.com/macros/s/AKfycbwPqFvC5Tq-rV-tDqE41eS4_f1oA1tY4_eZ1_G4f1e5f8_E4w/exec', {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      // Save to Firebase Firestore
      await saveOrderToFirestore({
        ...formDataObj,
        orderDetails: orderDetails || {},
        createdAt: new Date().toISOString(),
        orderType: 'Sample'
      });

      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setIsSuccess(true); 
    } finally {
      setIsSubmitting(false);
    }
  };

  const quantity = orderDetails?.quantity || 1;
  const unitPrice = orderDetails?.unitPriceLocal || 850;
  const totalPrice = orderDetails?.totalPriceLocal || (unitPrice * quantity);
  const shippingCost = orderDetails?.shippingCostLocal ?? 120;
  const currency = orderDetails?.currencySymbol || '৳';
  const grandTotal = totalPrice + shippingCost;
  const activeColor = orderDetails?.selectedColor || 'Black';
  const activeSize = orderDetails?.selectedSize || 'M';
  const carrierName = orderDetails?.shippingCarrier || 'Express Air Courier';

  if (!isOpen) return null;

  return (
    <div 
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4 overflow-hidden overscroll-contain"
    >
      {/* Blurred Dark Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={!isSubmitting ? onClose : undefined}
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
      />
      
      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white overflow-y-auto overscroll-contain z-10 flex flex-col w-full h-[100dvh] md:h-auto md:max-h-[92vh] md:max-w-xl md:rounded-2xl"
      >
            {/* Sticky Header */}
            <div className="sticky top-0 bg-[#FAF8F5] z-20 px-4 sm:px-6 py-4 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-base sm:text-lg font-serif font-medium text-[#111111]">
                  {isSuccess ? 'Order Confirmation' : 'Sample Order Form'}
                </h2>
                {!isSuccess && (
                  <p className="text-xs text-[#555558] mt-0.5">
                    Worldwide express dispatch for brand evaluation
                  </p>
                )}
              </div>
              
              <button 
                type="button"
                onClick={!isSubmitting ? onClose : undefined}
                className="w-8 h-8 rounded-lg hover:bg-[#EAE7E1] flex items-center justify-center text-[#555558] hover:text-[#111111] transition-colors duration-200 cursor-pointer"
                title="Close"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            
            {/* Content Body */}
            <div className="p-4 sm:p-6 flex-1 flex flex-col space-y-4">
              {isSuccess && submittedData ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-8 sm:py-10">
                  <p className="text-xs font-medium text-[#C85A32] mb-2">Sample order received</p>
                  <h2 className="text-xl md:text-2xl font-serif text-[#111111] mb-2 font-medium">
                    Thank you, {submittedData.name?.split(' ')[0] || 'partner'}
                  </h2>
                  <p className="text-xs md:text-sm text-[#555558] mb-6 max-w-xs mx-auto leading-relaxed">
                    Your sample evaluation order has been placed. Our dispatch team will send tracking details shortly.
                  </p>
                  
                  <div className="w-full max-w-sm bg-[#FAF8F5] rounded-2xl p-4 md:p-5 mb-6 text-left space-y-2.5 tabular-nums">
                    <h4 className="text-xs font-medium text-[#555558] pb-1">
                      Evaluation order summary
                    </h4>
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-[#555558]">Specification</span>
                      <span className="font-medium text-[#111111]">{activeColor} - Size {activeSize}</span>
                    </div>
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-[#555558]">Quantity</span>
                      <span className="font-medium text-[#111111]">{quantity} pc{quantity > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-[#555558]">Destination</span>
                      <span className="font-medium text-[#111111] truncate max-w-[180px] text-right">{submittedData.address}</span>
                    </div>
                    <div className="flex justify-between pt-2 text-sm">
                      <span className="font-medium text-[#111111]">Total</span>
                      <span className="font-semibold text-[#131E33]">{currency}{grandTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={onClose} 
                    className="w-full max-w-[200px] bg-[#131E33] text-white px-6 py-3 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#1C2841] transition-colors duration-200 mx-auto cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {/* Card 1: Order Summary Preview Card */}
                  <div className="bg-[#FAF8F5] rounded-2xl p-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-16 h-16 rounded-xl bg-white overflow-hidden shrink-0">
                        <img 
                          src={colorImages[activeColor] || b1} 
                          alt="Sample Belt" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 tabular-nums">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-sm font-serif font-medium text-[#111111] truncate">
                            AST Handmade Macramé Belt
                          </h4>
                          <span className="text-base font-serif font-semibold text-[#111111] shrink-0">
                            {currency}{totalPrice.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-[#555558] mt-1">
                          {activeColor} - Size {activeSize} - {quantity} pc{quantity > 1 ? 's' : ''}
                        </p>
                        <div className="flex items-center justify-between text-xs text-[#555558] mt-1.5">
                          <span>{carrierName}</span>
                          <span className="font-medium text-[#111111]">
                            {currency}{shippingCost.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 100% Sample Rebate Note */}
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs bg-white text-[#111111] px-3 py-2 rounded-xl">
                      <span className="font-medium text-[#131E33]">100% Sample rebate</span>
                      <span className="text-[#555558]">Credited toward first bulk order</span>
                    </div>
                  </div>

                  {/* Card 2: Form Container Card */}
                  <div className="bg-[#FAF8F5] rounded-2xl p-4 sm:p-5">
                    <h3 className="text-sm sm:text-base font-serif font-medium text-[#111111] mb-4">
                      Shipping &amp; Contact Details
                    </h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#111111] mb-1.5">
                          Full name <span className="text-[#C85A32]">*</span>
                        </label>
                        <input 
                          type="text" 
                          name="name" 
                          className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 placeholder:text-[#71717A]" 
                          placeholder="Your name" 
                          required 
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-medium text-[#111111] mb-1.5">
                          Phone number <span className="text-[#C85A32]">*</span>
                        </label>
                        <div className="flex gap-2">
                          <select
                            value={selectedCountryCode}
                            onChange={(e) => setSelectedCountryCode(e.target.value)}
                            className="w-[104px] sm:w-[116px] bg-white rounded-xl px-3 py-2.5 md:py-3 text-sm font-medium text-[#111111] shrink-0 focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 cursor-pointer tabular-nums"
                          >
                            {Object.entries(popularCountries).map(([code, c]) => (
                              <option key={code} value={code}>{code} {c.dialCode}</option>
                            ))}
                          </select>
                          <input 
                            type="tel" 
                            name="phone" 
                            className="flex-1 min-w-0 bg-white rounded-xl px-3.5 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 placeholder:text-[#71717A] tabular-nums" 
                            placeholder="Phone number" 
                            required 
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-medium text-[#111111] mb-1.5">
                            Work email <span className="text-[#C85A32]">*</span>
                          </label>
                          <input 
                            type="email" 
                            name="email" 
                            className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 placeholder:text-[#71717A]" 
                            placeholder="brand@example.com" 
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[#111111] mb-1.5">
                            Brand or company <span className="text-[#C85A32]">*</span>
                          </label>
                          <input 
                            type="text" 
                            name="company" 
                            className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 placeholder:text-[#71717A]" 
                            placeholder="Brand or studio name" 
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#111111] mb-1.5">
                          Country &amp; city <span className="text-[#C85A32]">*</span>
                        </label>
                        <div className="flex gap-2">
                          <input type="hidden" name="country" value={popularCountries[selectedCountryCode]?.name || selectedCountryCode} />
                          <select 
                            value={selectedCountryCode}
                            onChange={(e) => {
                              setSelectedCountryCode(e.target.value);
                              setSelectedCity('');
                            }}
                            className="w-1/2 bg-white rounded-xl px-3 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 cursor-pointer truncate" 
                            required 
                          >
                            {Object.entries(popularCountries).map(([code, c]) => (
                              <option key={code} value={code}>{c.name}</option>
                            ))}
                          </select>
                          
                          <select 
                            name="city" 
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                            className="w-1/2 bg-white rounded-xl px-3 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 cursor-pointer truncate" 
                            required
                          >
                            <option value="" disabled>Select city</option>
                            {popularCountries[selectedCountryCode]?.cities.map(city => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {selectedCountryCode === 'OTHER' || selectedCity === 'Other' ? (
                        <p className="text-xs text-[#131E33] pl-0.5">
                          Specify your full city and country in the address field below.
                        </p>
                      ) : null}

                      <div>
                        <label className="block text-xs font-medium text-[#111111] mb-1.5">
                          Delivery address <span className="text-[#C85A32]">*</span>
                        </label>
                        <input 
                          type="text" 
                          name="address" 
                          className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 placeholder:text-[#71717A]" 
                          placeholder="House/building, street, postal code" 
                          required 
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-medium text-[#111111] mb-1.5">
                          Evaluation note <span className="text-[#71717A] font-normal">(optional)</span>
                        </label>
                        <textarea 
                          name="message"
                          rows={3} 
                          className="w-full bg-white rounded-xl px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 placeholder:text-[#71717A] resize-none" 
                          placeholder="Custom dimensions, Pantone color matching, or packaging notes"
                        ></textarea>
                      </div>

                      <p className="text-xs text-[#555558] leading-relaxed tabular-nums">
                        Standard shipping charge {currency}{shippingCost.toLocaleString(undefined, {maximumFractionDigits: 2})} via {carrierName} for {orderDetails?.userCountry || 'your delivery location'}.
                      </p>
                      
                      {/* Price Row & Submit CTA */}
                      <div className="pt-2">
                        <div className="flex justify-between items-baseline mb-4 tabular-nums">
                          <span className="text-sm font-medium text-[#555558]">Total to pay</span>
                          <span className="text-xl md:text-2xl font-serif font-semibold text-[#111111]">
                            {currency}{grandTotal.toLocaleString()}
                          </span>
                        </div>

                        <button 
                          type="submit" 
                          disabled={isSubmitting} 
                          className="w-full flex items-center justify-center gap-2 bg-[#131E33] hover:bg-[#1C2841] text-white px-4 py-3.5 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <span>{isSubmitting ? 'Processing order...' : 'Place sample order'}</span>
                          {!isSubmitting && <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />}
                        </button>

                        {/* Accepted Payment Methods */}
                        <div className="mt-4 flex flex-col items-center justify-center select-none">
                          <img 
                            src={paymentsImg} 
                            alt="Accepted Payment Options" 
                            className="h-auto max-h-12 w-full max-w-[340px] object-contain"
                          />
                        </div>

                        {/* Quiet Security Note */}
                        <p className="mt-2.5 text-center text-[11px] text-[#555558]">
                          256-bit SSL encrypted - Direct workshop dispatch
                        </p>
                      </div>
                    </form>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
  );
};

export default SampleOrderDrawer;
