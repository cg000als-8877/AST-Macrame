import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, X } from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import bd from '../utils/bd-location';
import { trackMetaEvent } from '../utils/metaTracking';
import { useStoreConfig } from '../context/StoreConfigContext';
import { saveOrderToFirestore } from '../services/storeService';

import b1 from '../assets/products/Black/1.webp';
import n1 from '../assets/products/Navy/1.webp';
import br1 from '../assets/products/Brown/1.webp';
import m1 from '../assets/products/Maroon/1.webp';
import k1 from '../assets/products/Khaki/1.webp';
import wp1 from '../assets/products/Women/Pink/1.webp';
import wpu1 from '../assets/products/Women/Purple/1.webp';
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
  Pink: wp1,
  Purple: wpu1,
  'Blush Pink': wp1,
  'Royal Purple': wpu1,
};

const RetailOrderModal = ({ 
  isOpen, 
  onClose, 
  productTitle = 'AST Handmade Macramé Belt',
  orderType = 'single', 
  selectedColor = 'Black', 
  selectedSize = 'M', 
  comboColor1 = 'Black', 
  comboSize1 = 'M', 
  comboColor2 = 'Black', 
  comboSize2 = 'M',
  cartItems = null,
  customProductCost = null,
  customRegularCost = null,
  customSavings = null
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState(null);
  const receiptRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [nameFilled, setNameFilled] = useState(false);
  const [phoneFilled, setPhoneFilled] = useState(false);
  const [deliveryPointFilled, setDeliveryPointFilled] = useState(false);

  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);
  const [selectedDistrictId, setSelectedDistrictId] = useState('');
  const [selectedUpazilaName, setSelectedUpazilaName] = useState('');
  const [formError, setFormError] = useState(null);
  
  const { storeConfig } = useStoreConfig();
  
  // Standard Nationwide Delivery Charge (from Firebase with fallback)
  const deliveryCost = storeConfig?.deliveryCharge ?? 100;

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Intercept mobile browser/system back gesture (Android back swipe/button & iOS edge swipe)
  useEffect(() => {
    if (!isOpen) return;

    const stateId = 'retail_order_modal_open';
    // Push a history state entry when the modal opens
    window.history.pushState({ modal: stateId }, '', window.location.href);

    const handlePopState = () => {
      // Intercept back gesture to close modal and stay on retail page
      onCloseRef.current?.();
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      // If modal was closed via UI action, pop the pushed history entry
      if (window.history.state?.modal === stateId) {
        window.history.back();
      }
    };
  }, [isOpen]);

  // Touch gesture handling: Swipe Right from anywhere or left edge to dismiss
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchMoveX = useRef(0);
  const touchMoveY = useRef(0);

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

    // If user swiped from left to right (horizontal swipe > 65px and predominantly horizontal)
    if (deltaX > 65 && deltaX > deltaY * 1.25) {
      if (!isSubmitting) {
        onClose();
      }
    }
  };

  // Lock body scroll on mobile and desktop while order form modal is open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;
      const originalTop = document.body.style.top;
      const originalWidth = document.body.style.width;

      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.position = originalPosition;
        document.body.style.top = originalTop;
        document.body.style.width = originalWidth;
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const allDistricts = bd.getDistricts();
      const sorted = [...allDistricts].sort((a, b) => a.name.localeCompare(b.name));
      setDistricts(sorted);
      setFormError(null);

      // Meta Tracking: track when someone opens the order form (Pixel + CAPI)
      const currentVal = customProductCost !== null 
        ? customProductCost 
        : (orderType === 'single' ? (storeConfig?.singlePrice ?? 850) : (storeConfig?.comboPrice ?? 1490));
      trackMetaEvent('InitiateCheckout', {
        content_name: cartItems && cartItems.length > 0 
          ? `Cart Retail Order (${cartItems.length} items)` 
          : (orderType === 'single' ? 'Single Belt' : 'Combo Belt Set'),
        currency: 'BDT',
        value: currentVal,
      });
    } else {
      setSelectedDistrictId('');
      setSelectedUpazilaName('');
      setDistricts([]);
      setUpazilas([]);
      setFormError(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedDistrictId) {
      const upazillaArray = bd.getUpazilasByDistrict(selectedDistrictId);
      const sorted = [...upazillaArray].sort((a, b) => a.name.localeCompare(b.name));
      setUpazilas(sorted);
      setSelectedUpazilaName('');
    } else {
      setUpazilas([]);
      setSelectedUpazilaName('');
    }
  }, [selectedDistrictId]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
      setTimeout(() => {
        setIsSuccess(false);
        setOrderReceipt(null);
      }, 300);
    }
    return () => document.body.classList.remove('modal-open');
  }, [isOpen]);

  const handleFormChange = (e) => {
    const form = e.currentTarget;
    setIsFormValid(form.checkValidity());
    setNameFilled(!!form.name?.value.trim());
    setPhoneFilled(!!form.phone?.value.trim());
    setDeliveryPointFilled(!!form.delivery_point?.value.trim());
    if (formError) {
      setFormError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get('name') || '').trim();
    let rawPhone = (formData.get('phone') || '').trim();
    const deliveryPoint = (formData.get('delivery_point') || '').trim();

    if (!name) {
      setFormError('অনুগ্রহ করে আপনার পুরো নাম প্রদান করুন।');
      form.name?.focus();
      return;
    }

    const cleanPhoneDigits = rawPhone.replace(/\D/g, '');
    if (!rawPhone || cleanPhoneDigits.length < 10) {
      setFormError('অনুগ্রহ করে ১১ ডিজিটের সঠিক মোবাইল নম্বর প্রদান করুন।');
      form.phone?.focus();
      return;
    }

    if (!selectedDistrictId) {
      setFormError('অনুগ্রহ করে আপনার জেলা সিলেক্ট করুন।');
      form.district?.focus();
      return;
    }

    if (!selectedUpazilaName) {
      setFormError('অনুগ্রহ করে আপনার থানা / উপজেলা সিলেক্ট করুন।');
      form.thana?.focus();
      return;
    }

    if (!deliveryPoint) {
      setFormError('অনুগ্রহ করে আপনার সম্পূর্ণ ডেলিভারি ঠিকানা প্রদান করুন।');
      form.delivery_point?.focus();
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    
    // Format phone to always include +88
    if (rawPhone.startsWith('+88')) {
      // already has it
    } else if (rawPhone.startsWith('88')) {
      rawPhone = '+' + rawPhone;
    } else {
      rawPhone = '+88' + rawPhone;
    }
    formData.set('phone', rawPhone);
    
    // Combine Address, Thana, and District into one cell
    let districtName = '';
    const districtObj = districts.find(d => d.id === selectedDistrictId);
    if (districtObj) {
      districtName = districtObj.name;
    }
    const thanaName = formData.get('thana') || '';
    
    const fullAddress = [deliveryPoint, thanaName, districtName].filter(Boolean).join(', ');
    
    formData.delete('district');
    formData.delete('thana');
    formData.delete('delivery_point');
    formData.set('address', fullAddress);
    
    formData.append('formType', 'Retail Order');
    const singleUnitPrice = storeConfig?.singlePrice ?? 850;
    const comboUnitPrice = storeConfig?.comboPrice ?? 1490;
    const deliveryCostAmount = deliveryCost;
    const defaultProductCost = orderType === 'combo' ? comboUnitPrice : singleUnitPrice;
    const productCostAmount = customProductCost !== null ? customProductCost : defaultProductCost;
    const totalCostAmount = productCostAmount + deliveryCostAmount;

    if (cartItems && cartItems.length > 0) {
      const totalBeltsQty = cartItems.reduce((s, i) => s + i.quantity, 0);
      const itemDesc = cartItems.map(item => {
        if (item.orderType === 'combo') {
          return `Combo: ${item.comboColor1}(${item.comboSize1}) + ${item.comboColor2}(${item.comboSize2}) x${item.quantity}`;
        }
        return `Single: ${item.color}(${item.size}) x${item.quantity}`;
      }).join(' | ');

      formData.append('orderType', `Retail Cart (${totalBeltsQty} Belts - ${productCostAmount} BDT)`);
      if (!formData.get('color')) formData.append('color', itemDesc);
      if (!formData.get('size')) formData.append('size', 'Multiple (Cart)');
    } else if (orderType === 'combo') {
      formData.append('orderType', `Combo (${comboUnitPrice} BDT)`);
      if (!formData.get('color')) formData.append('color', `${comboColor1} + ${comboColor2}`);
      if (!formData.get('size')) formData.append('size', `${comboSize1} + ${comboSize2}`);
    } else {
      formData.append('orderType', `Single (${singleUnitPrice} BDT)`);
      if (!formData.get('color')) formData.append('color', selectedColor);
      if (!formData.get('size')) formData.append('size', selectedSize);
    }
    
    // Add Delivery Charge label for Google Sheet
    const deliveryText = `Standard Delivery Charge ${deliveryCostAmount} Tk (All over Bangladesh)`;
    formData.append('deliveryCharge', deliveryText);

    // Add Date, Time, and Total Amount
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    
    formData.append('date', dateStr);
    formData.append('time', timeStr);
    formData.append('totalAmount', `${totalCostAmount} BDT`);

    // Target the Retail sheet
    formData.append('sheetName', 'Retail');

    // Security: attach secret token - Apps Script will reject requests without this
    formData.append('token', import.meta.env.VITE_FORM_TOKEN || '');

    const note = (formData.get('note') || formData.get('message') || '').trim();
    formData.set('note', note || 'None');
    formData.set('message', note || 'None');

    const orderId = `AST-${Math.floor(100000 + Math.random() * 900000)}`;
    formData.set('orderId', orderId);

    const receiptItems = cartItems && cartItems.length > 0 
      ? cartItems.map(item => {
          if (item.orderType === 'combo') {
            return {
              name: 'AST Handmade Macramé Belt (Combo Set)',
              color: `${item.comboColor1} + ${item.comboColor2}`,
              size: `${item.comboSize1} + ${item.comboSize2}`,
              quantity: item.quantity,
              price: item.basePriceBDT || 1490
            };
          }
          const totalSingleQty = cartItems.filter(i => i.orderType === 'single').reduce((s, i) => s + i.quantity, 0) || 1;
          const singleSubtotal = customProductCost !== null 
            ? Math.round(customProductCost * (item.quantity / totalSingleQty))
            : (item.basePriceBDT || 850);
          return {
            name: `AST Handmade Macramé Belt (${item.color})`,
            color: item.color,
            size: item.size,
            quantity: item.quantity,
            price: Math.round(singleSubtotal / item.quantity)
          };
        })
      : (orderType === 'combo' ? [
          { name: `${productTitle} (1)`, color: comboColor1, size: comboSize1, quantity: 1, price: Math.round(productCostAmount / 2) },
          { name: `${productTitle} (2)`, color: comboColor2, size: comboSize2, quantity: 1, price: Math.round(productCostAmount / 2) }
        ] : [
          { name: productTitle, color: selectedColor, size: selectedSize, quantity: 1, price: productCostAmount }
        ]);

    const receiptPayload = {
      orderId,
      date: dateStr,
      time: timeStr,
      name,
      phone: rawPhone,
      address: fullAddress,
      note,
      orderType: cartItems && cartItems.length > 0 ? 'cart' : orderType,
      items: receiptItems,
      productCost: productCostAmount,
      deliveryCost: deliveryCostAmount,
      deliveryLocation: 'All over Bangladesh',
      totalCost: totalCostAmount,
      paymentMethod: 'Cash on Delivery (COD)'
    };
    setOrderReceipt(receiptPayload);

    // Security: honeypot check - if bot_field is filled, silently reject (bots fill hidden fields)
    const honeypot = e.target.querySelector('input[name="website"]');
    if (honeypot && honeypot.value) {
      // It's a bot - fake a success response without sending anything
      setIsSuccess(true);
      setIsSubmitting(false);
      return;
    }

    const urlEncodedData = new URLSearchParams(formData).toString();
    const scriptUrl = import.meta.env.VITE_APPS_SCRIPT_URL;

    try {
      // 1. Fire Google Sheets background submission (and Apps Script email trigger)
      const submitPromise = scriptUrl ? fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlEncodedData,
      }).catch(err => console.error("Sheet submit error:", err)) : Promise.resolve();

      // 2. Fire Firestore live order backup (instant real-time Admin Portal feed)
      const firestorePromise = saveOrderToFirestore(receiptPayload).catch(err => {
        console.warn("Firestore order sync caught:", err);
      });

      // Snappy 1.2s realistic spinner, capped at 2.0s maximum so it never hangs
      const minDelay = new Promise(resolve => setTimeout(resolve, 1200));
      const maxTimeout = new Promise(resolve => setTimeout(resolve, 2000));
      
      await Promise.all([
        Promise.race([Promise.all([submitPromise, firestorePromise]), maxTimeout]),
        minDelay
      ]);
      
      setIsSuccess(true);

      // Meta Tracking: track successful order as a Purchase event (Pixel + Conversions API)
      trackMetaEvent('Purchase', {
        value: totalCostAmount,
        currency: 'BDT',
        content_name: orderType === 'single' ? 'Single Belt' : 'Combo Belt Set',
        content_type: 'product',
        order_id: orderId,
      });
    } catch (error) {
      console.error(error);
      setIsSuccess(true); 
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadReceipt = async () => {
    if (!receiptRef.current) return;
    try {
      setIsDownloading(true);
      
      const node = receiptRef.current;
      const blob = await htmlToImage.toBlob(node, {
        quality: 0.95,
        pixelRatio: 2.5,
        backgroundColor: '#FFFFFF',
        cacheBust: true,
      });

      if (!blob) {
        throw new Error('Could not generate receipt image blob');
      }

      const filename = `AST-Receipt-${orderReceipt?.orderId || 'Order'}.jpg`;

      // Direct automatic download to device storage/gallery
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = filename;
      link.href = blobUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to download receipt image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  // Automatically trigger receipt download to customer device upon successful order
  useEffect(() => {
    let timer;
    if (isSuccess && orderReceipt) {
      timer = setTimeout(() => {
        handleDownloadReceipt();
      }, 700);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isSuccess, orderReceipt]);

  const defaultProductCost = orderType === 'combo' ? (storeConfig?.comboPrice ?? 1490) : (storeConfig?.singlePrice ?? 850);
  const productCost = customProductCost !== null ? customProductCost : defaultProductCost;
  const totalCost = productCost + deliveryCost;

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-3 lg:p-4 overflow-hidden overscroll-contain"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Blurred Background Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={!isSubmitting ? onClose : undefined}
            className={`absolute inset-0 transition-opacity duration-300 ${
              isSuccess 
                ? 'bg-white/90 backdrop-blur-xl' 
                : 'bg-black/75 backdrop-blur-xs'
            }`}
          />
          <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full h-[100dvh] md:h-auto md:max-h-[94vh] max-w-5xl px-4 py-5 sm:px-6 sm:py-6 md:px-10 md:py-8 rounded-none md:rounded-2xl overflow-y-auto overscroll-contain relative flex flex-col ${
              isSuccess ? 'bg-transparent items-center justify-start md:justify-center' : 'bg-white md:block'
            }`}
          >
            {!isSubmitting && !isSuccess && (
              <button 
                type="button"
                onClick={onClose}
                className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-1.5 text-[#555558] hover:text-[#111111] transition-colors duration-200 z-20 cursor-pointer px-2 py-1.5 rounded-lg hover:bg-[#FAF8F5]"
                aria-label="Back"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-xs font-medium">Back</span>
              </button>
            )}

            {isSuccess && (
              <button 
                type="button"
                onClick={onClose}
                className="fixed top-4 right-4 md:top-6 md:right-6 w-9 h-9 rounded-lg bg-[#FAF8F5] hover:bg-[#EAE7E1] text-[#111111] flex items-center justify-center transition-colors duration-200 z-30 cursor-pointer"
                aria-label="Close receipt"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            )}
            
            <div className={`relative z-10 w-full ${isSuccess || isSubmitting ? 'flex flex-col items-center justify-center' : ''}`}>
            {isSubmitting ? (
              /* Submitting State */
              <div className="py-20 md:py-28 flex flex-col items-center justify-center text-center">
                <img src="/logo_black.png" alt="AST" className="h-5 w-auto mb-5 opacity-75" />
                <h3 className="text-base sm:text-lg font-serif font-medium text-[#111111] mb-1.5">
                  Confirming your order
                </h3>
                <p className="text-xs text-[#555558] max-w-xs leading-relaxed font-sans">
                  Reserving your handcrafted belt and preparing your order receipt.
                </p>
              </div>
            ) : isSuccess && orderReceipt ? (
              <div className="py-3 md:py-5 flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md mx-auto">
                
                {/* Confirmation Pill */}
                <div className="mb-4 select-none bg-[#FAF2EE] text-[#C85A32] px-3.5 py-1.5 rounded-lg">
                  <span className="text-xs font-medium font-sans">
                    Order confirmed
                  </span>
                </div>

                {/* Receipt Card */}
                <div 
                  ref={receiptRef}
                  className="w-full bg-[#FAF8F5] p-5 sm:p-6 rounded-2xl font-sans text-[#111111] text-left select-text relative flex flex-col gap-4 tabular-nums"
                >
                  {/* Top Brand & Invoice Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <img 
                        src="/logo_black.png" 
                        alt="AST Macramé" 
                        className="h-5 w-auto mb-1.5 object-contain" 
                      />
                      <h2 className="text-sm font-medium text-[#111111] leading-tight">
                        AST Macramé
                      </h2>
                      <p className="text-[11px] text-[#555558] mt-0.5">
                        Handcrafted cotton belts
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block bg-white text-[#131E33] text-[11px] font-medium px-2.5 py-0.5 rounded-lg mb-1">
                        Cash on delivery
                      </span>
                      <div className="text-xs font-mono font-medium text-[#111111] leading-tight">{orderReceipt.orderId}</div>
                      <div className="text-[11px] text-[#555558] mt-0.5">{orderReceipt.date} - {orderReceipt.time}</div>
                    </div>
                  </div>

                  {/* Customer Delivery Details Box */}
                  <div className="bg-white p-3.5 rounded-xl text-xs">
                    <div className="text-[11px] font-medium text-[#C85A32] mb-1">
                      Delivery details
                    </div>
                    <div className="font-medium text-[#111111] text-sm mb-0.5 leading-tight">{orderReceipt.name}</div>
                    <div className="text-[#111111] text-xs mb-1">
                      {orderReceipt.phone}
                    </div>
                    <div className="text-[#555558] text-xs leading-relaxed">
                      {orderReceipt.address}
                    </div>
                    {orderReceipt.note && (
                      <div className="mt-2 pt-2 text-[11px] text-[#555558]">
                        <strong className="font-medium text-[#111111]">Note:</strong> {orderReceipt.note}
                      </div>
                    )}
                  </div>

                  {/* Order Items Breakdown */}
                  <div>
                    <div className="text-xs font-medium text-[#555558] mb-2">
                      Order summary
                    </div>
                    <div className="space-y-2">
                      {orderReceipt.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 bg-white rounded-xl">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] overflow-hidden shrink-0">
                              <img 
                                src={colorImages[item.color] || colorImages[item.color?.split(' ')[0]] || '/logo_black.png'} 
                                alt={item.color} 
                                className="w-full h-full object-cover" 
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-[#111111] leading-tight truncate">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-[#555558] mt-0.5 truncate">
                                {item.color?.includes('+') ? (
                                  <span>{item.color}</span>
                                ) : (
                                  <span>{item.color} - Size {item.size}</span>
                                )}
                                {item.quantity > 1 && (
                                  <span className="ml-1.5 font-medium text-[#C85A32]">({item.quantity} pcs)</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right shrink-0 ml-2">
                            <span className="text-xs font-medium text-[#111111] whitespace-nowrap">
                              ৳{((item.price || Math.round(orderReceipt.productCost / orderReceipt.items.length)) * (item.quantity || 1)).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial & Delivery Breakdown */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#555558]">
                      <span>Subtotal</span>
                      <span className="font-medium text-[#111111]">৳{orderReceipt.productCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[#555558]">
                      <span>Delivery (All over Bangladesh)</span>
                      <span className="font-medium text-[#111111]">৳{orderReceipt.deliveryCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2 bg-white p-3.5 rounded-xl">
                      <div>
                        <span className="block text-xs font-medium text-[#111111]">
                          Total payable (COD)
                        </span>
                        <span className="text-[11px] text-[#555558]">
                          Pay cash upon delivery
                        </span>
                      </div>
                      <span className="text-xl font-serif font-semibold text-[#131E33]">
                        ৳{orderReceipt.totalCost.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Delivery Notice */}
                  <div className="bg-white rounded-xl p-3 text-xs text-[#555558] leading-relaxed text-center">
                    Your order is being prepared for courier dispatch. The delivery rider will call before arriving.
                  </div>

                  {/* Support Info */}
                  <p className="text-center text-xs text-[#555558]">
                    WhatsApp support: <strong className="text-[#111111] font-medium">+8801940689061</strong>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md mx-auto mt-4 gap-3">
                  <button 
                    type="button"
                    onClick={handleDownloadReceipt}
                    disabled={isDownloading}
                    className="w-full bg-[#131E33] text-white hover:bg-[#1C2841] px-6 py-3.5 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <span>
                      {downloadSuccess
                        ? 'Receipt saved (JPG)'
                        : isDownloading
                          ? 'Saving receipt...'
                          : 'Save receipt as JPG'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs text-[#555558] hover:text-[#111111] font-medium transition-colors duration-200 cursor-pointer underline underline-offset-4"
                  >
                    Return to store
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col items-center justify-center mb-5 md:mb-7 text-center pt-1">
                  <img src="/logo_black.png" alt="AST Handmade Macramé Belts" className="h-7 md:h-8 w-auto object-contain" />
                </div>
                
                <form 
                  className="w-full flex flex-col md:grid md:grid-cols-2 md:gap-8 lg:gap-10 md:items-start"
                  onSubmit={handleSubmit}
                  onChange={handleFormChange}
                >
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="website"
                    autoComplete="off"
                    tabIndex="-1"
                    aria-hidden="true"
                    style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                  />
                  <div className="order-2 md:order-1 bg-[#FAF8F5] rounded-2xl p-4 sm:p-5 space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1.5">
                      Name / <span className="font-bengali font-normal">নাম</span> {!nameFilled && <span className="text-[#C85A32] font-normal ml-1">(required)</span>}
                    </label>
                    <input 
                      type="text" 
                      name="name" 
                      className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 text-sm text-[#111111] placeholder:text-[#71717A] min-h-[42px] md:min-h-[46px]" 
                      placeholder="Your full name" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1.5">
                      Phone / <span className="font-bengali font-normal">মোবাইল নম্বর</span> {!phoneFilled && <span className="text-[#C85A32] font-normal ml-1">(required)</span>}
                    </label>
                    <div className="relative flex items-center w-full bg-white rounded-xl overflow-hidden focus-within:bg-[#F2EDE4] transition-colors duration-200 min-h-[42px] md:min-h-[46px] tabular-nums">
                      <span className="pl-3.5 text-sm text-[#555558] font-medium">+88</span>
                      <input 
                        type="tel" 
                        name="phone" 
                        className="w-full bg-transparent px-2.5 py-2.5 md:py-3 focus:outline-none text-sm text-[#111111] placeholder:text-[#71717A]" 
                        placeholder="01XXX XXXXXX" 
                        required 
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-[#111111] mb-1.5">
                      District / <span className="font-bengali font-normal">জেলা</span> {!selectedDistrictId && <span className="text-[#C85A32] font-normal ml-1">(required)</span>}
                    </label>
                    <div className="relative">
                      <select 
                        name="district" 
                        className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 text-sm text-[#111111] appearance-none pr-10 font-bengali min-h-[42px] md:min-h-[46px] cursor-pointer" 
                        style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                        required
                        value={selectedDistrictId}
                        onChange={(e) => setSelectedDistrictId(e.target.value)}
                      >
                        <option value="" disabled>Select district</option>
                        {districts.map(d => (
                          <option key={d.id} value={d.id}>{d.name} - {d.bn_name}</option>
                        ))}
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#555558]">
                        <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-[#111111] mb-1.5">
                      Thana or Upazila / <span className="font-bengali font-normal">থানা / উপজেলা</span> {!selectedUpazilaName && <span className="text-[#C85A32] font-normal ml-1">(required)</span>}
                    </label>
                    <div className="relative">
                      <select 
                        name="thana" 
                        className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 text-sm text-[#111111] appearance-none pr-10 font-bengali min-h-[42px] md:min-h-[46px] cursor-pointer disabled:opacity-60" 
                        style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                        value={selectedUpazilaName}
                        onChange={(e) => setSelectedUpazilaName(e.target.value)}
                        disabled={!selectedDistrictId}
                        required
                      >
                        <option value="" disabled>Select thana or upazila</option>
                        {upazilas.map(u => (
                          <option key={u.id} value={u.name}>{u.name} - {u.bn_name}</option>
                        ))}
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#555558]">
                        <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1.5">
                      Full address / <span className="font-bengali font-normal">সম্পূর্ণ ঠিকানা</span> {!deliveryPointFilled && <span className="text-[#C85A32] font-normal ml-1">(required)</span>}
                    </label>
                    <textarea 
                      name="delivery_point"
                      rows={2} 
                      onInput={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = `${e.target.scrollHeight}px`;
                      }}
                      className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 text-sm text-[#111111] placeholder:text-[#71717A] resize-none overflow-hidden min-h-[42px] md:min-h-[46px]" 
                      placeholder="House or flat, road, area or village" 
                      required
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#111111] mb-1.5">
                      Note / <span className="font-bengali font-normal">নোট</span> <span className="text-[#71717A] font-normal">(optional)</span>
                    </label>
                    <textarea 
                      name="note"
                      rows={2} 
                      onInput={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = `${e.target.scrollHeight}px`;
                      }}
                      className="w-full bg-white rounded-xl px-3.5 py-2.5 md:py-3 focus:outline-none focus:bg-[#F2EDE4] transition-colors duration-200 text-sm text-[#111111] placeholder:text-[#71717A] resize-none overflow-hidden min-h-[42px] md:min-h-[46px]" 
                      placeholder="Custom delivery instructions"
                    ></textarea>
                  </div>
                  
                  {/* Mobile Submit Button & Checkbox */}
                  <div className="md:hidden pt-3 w-full flex flex-col gap-3">
                    {formError && (
                      <div className="bg-[#FAF2EE] text-[#A84420] px-3.5 py-2.5 text-xs rounded-xl">
                        <span className="font-bengali font-medium leading-tight">{formError}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2.5">
                      <input type="checkbox" id="terms-mobile" defaultChecked required className="mt-1 accent-[#131E33] shrink-0" />
                      <label htmlFor="terms-mobile" className="text-xs text-[#555558] leading-relaxed">
                        By placing this order, you agree to our <Link to="/terms" target="_blank" className="text-[#111111] font-medium underline underline-offset-4">Terms</Link> and <Link to="/refund" target="_blank" className="text-[#111111] font-medium underline underline-offset-4">Return Policy</Link>.
                      </label>
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting} 
                      className="w-full bg-[#131E33] text-white px-4 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#1C2841] transition-colors duration-200 disabled:opacity-60 disabled:cursor-wait flex items-center justify-center gap-2 cursor-pointer tabular-nums"
                    >
                      {isSubmitting ? (
                        'Processing...'
                      ) : (
                        <>
                          <span>Place COD order - ৳{totalCost.toLocaleString()}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                        </>
                      )}
                    </button>

                    {/* Payment Options Image */}
                    <div className="flex flex-col items-center justify-center pt-1.5 select-none">
                      <img 
                        src={paymentsImg} 
                        alt="Accepted Payment Options" 
                        className="h-auto max-h-12 w-full max-w-[340px] object-contain"
                      />
                    </div>

                    {/* Quiet Security Note */}
                    <p className="text-center text-[11px] text-[#555558]">
                      256-bit SSL encrypted - Cash on delivery nationwide
                    </p>
                  </div>
                  </div>

                  <div className="order-1 md:order-2 flex flex-col h-full mb-4 md:mb-0">
                  {/* Order Summary Card */}
                  <div className="bg-[#FAF8F5] rounded-2xl p-4 sm:p-5 overflow-hidden tabular-nums">
                    <h3 className="text-sm font-serif font-medium text-[#111111] mb-3.5">Order summary</h3>
                    
                    {cartItems && cartItems.length > 0 ? (
                      <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                        <div className="flex items-center justify-between text-xs font-medium text-[#111111] mb-1.5">
                          <span>Cart belts ({cartItems.reduce((s, i) => s + i.quantity, 0)} pcs)</span>
                          {customSavings > 0 && (
                            <span className="text-xs bg-[#FAF2EE] text-[#C85A32] px-2 py-0.5 rounded-lg font-medium">
                              Save ৳{customSavings.toLocaleString()}
                            </span>
                          )}
                        </div>
                        {cartItems.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl bg-white">
                            <div className="w-11 h-11 shrink-0 bg-[#FAF8F5] rounded-lg overflow-hidden">
                              <img 
                                src={item.image || colorImages[item.color] || colorImages[item.comboColor1] || '/logo_black.png'} 
                                alt={item.color || item.title} 
                                className="w-full h-full object-cover" 
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-medium text-[#111111] truncate">
                                {item.title || (item.orderType === 'combo' ? 'Combo Set (2 Belts)' : 'Single Belt')}
                              </div>
                              <div className="text-[11px] text-[#555558] truncate mt-0.5">
                                {item.orderType === 'combo' 
                                  ? `${item.comboColor1} (${item.comboSize1}) + ${item.comboColor2} (${item.comboSize2})`
                                  : `${item.color} - Size ${item.size}`
                                }
                              </div>
                            </div>
                            <div className="text-right shrink-0 text-xs font-medium text-[#111111]">
                              {item.quantity} pc{item.quantity > 1 ? 's' : ''}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : orderType === 'single' ? (
                      <div className="flex items-center gap-3.5 mb-4 p-2.5 bg-white rounded-xl">
                        <div className="w-14 h-14 shrink-0 bg-[#FAF8F5] rounded-lg overflow-hidden">
                          <img src={colorImages[selectedColor]} alt={selectedColor} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs sm:text-sm font-medium text-[#111111] truncate">{productTitle}</span>
                          <span className="text-xs text-[#555558] mt-0.5">{selectedColor} - Size {selectedSize}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2 mb-4">
                        <span className="text-xs font-medium text-[#111111]">Combo pack - 2 belts</span>
                        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white">
                          <div className="w-10 h-10 shrink-0 bg-[#FAF8F5] rounded-lg overflow-hidden">
                            <img src={colorImages[comboColor1]} alt={comboColor1} className="w-full h-full object-cover" />
                          </div>
                          <span className="text-xs text-[#555558]">1st belt: {comboColor1} ({comboSize1})</span>
                        </div>
                        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white">
                          <div className="w-10 h-10 shrink-0 bg-[#FAF8F5] rounded-lg overflow-hidden">
                            <img src={colorImages[comboColor2]} alt={comboColor2} className="w-full h-full object-cover" />
                          </div>
                          <span className="text-xs text-[#555558]">2nd belt: {comboColor2} ({comboSize2})</span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2 pt-2 text-xs">
                      <div className="flex justify-between items-center text-[#555558]">
                        <span>Subtotal</span>
                        <span className="font-medium text-[#111111]">৳{productCost.toLocaleString()}</span>
                      </div>
                      
                      {customSavings > 0 && (
                        <div className="flex justify-between items-center text-[#C85A32] font-medium bg-[#FAF2EE] px-2.5 py-1 rounded-lg">
                          <span>Bundle savings</span>
                          <span>-৳{customSavings.toLocaleString()}</span>
                        </div>
                      )}

                      <div className="flex justify-between items-center text-[#555558]">
                        <span>Delivery (All over Bangladesh)</span>
                        <span className="font-medium text-[#111111]">৳{deliveryCost.toLocaleString()}</span>
                      </div>

                      <div className="flex justify-between items-baseline pt-2.5">
                        <span className="text-sm font-medium text-[#111111]">Total</span>
                        <span className="text-xl md:text-2xl font-serif font-semibold text-[#131E33]">৳{totalCost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Submit Button & Checkbox */}
                  <div className="hidden md:flex flex-col pt-4 mt-auto gap-3">
                    {formError && (
                      <div className="bg-[#FAF2EE] text-[#A84420] px-3.5 py-2.5 text-xs rounded-xl">
                        <span className="font-bengali font-medium leading-tight">{formError}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2.5">
                      <input type="checkbox" id="terms-desktop" defaultChecked required className="mt-1 accent-[#131E33] shrink-0" />
                      <label htmlFor="terms-desktop" className="text-xs text-[#555558] leading-relaxed">
                        By placing this order, you agree to our <Link to="/terms" target="_blank" className="text-[#111111] font-medium underline underline-offset-4">Terms</Link> and <Link to="/refund" target="_blank" className="text-[#111111] font-medium underline underline-offset-4">Return Policy</Link>.
                      </label>
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting} 
                      className="w-full bg-[#131E33] text-white px-4 py-4 text-xs lg:text-sm font-medium rounded-xl hover:bg-[#1C2841] transition-colors duration-200 disabled:opacity-60 disabled:cursor-wait flex items-center justify-center gap-2 cursor-pointer tabular-nums"
                    >
                      {isSubmitting ? (
                        'Processing...'
                      ) : (
                        <>
                          <span>Place COD order - ৳{totalCost.toLocaleString()}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                        </>
                      )}
                    </button>

                    {/* Payment Options Image */}
                    <div className="flex flex-col items-center justify-center pt-1.5 select-none">
                      <img 
                        src={paymentsImg} 
                        alt="Accepted Payment Options" 
                        className="h-auto max-h-14 w-full max-w-[400px] object-contain"
                      />
                    </div>

                    {/* Quiet Security Note */}
                    <p className="text-center text-xs text-[#555558]">
                      256-bit SSL encrypted - Cash on delivery nationwide
                    </p>
                  </div>
                  </div>
                </form>
              </>
            )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RetailOrderModal;

