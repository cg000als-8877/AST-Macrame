import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Mail,
  Plus,
  Minus,
  ArrowRight
} from 'lucide-react';

const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

import mobileHeroImage from '../assets/mobile_hero.jpg';
import mobileHeroWebp from '../assets/mobile_hero.webp';
import craftsmanshipDetailImg from '../assets/editorial/craftsmanship_detail.jpg';
import craftsmanshipDetailMobileImg from '../assets/editorial/craftsmanship_detail_mobile.jpg';

import hgBlack from '../assets/homepage-gallery/Black.webp';
import hgNavy from '../assets/homepage-gallery/Navy.webp';
import hgBrown from '../assets/homepage-gallery/Brown.webp';
import hgMaroon from '../assets/homepage-gallery/Maroon.webp';
import hgKhaki from '../assets/homepage-gallery/khaki2.webp';

import b2bWholesaleImg from '../assets/b2b/wholesale_production.jpg';
import b2bPrivateLabelImg from '../assets/b2b/private_label.jpg';
import b2bCustomColoursImg from '../assets/b2b/custom_colours.jpg';
import b2bRepeatOrdersImg from '../assets/b2b/repeat_orders.jpg';

const EASE_OUT = [0.22, 1, 0.36, 1];

const wholesaleFeatures = [
  {
    id: 'moq',
    title: 'Low MOQ',
    metric: '100 pcs',
    metricLabel: 'Base MOQ',
    desc: 'Start your first production run with accessible, trial-friendly minimum order quantities.',
    tag: 'Flexible Minimums',
    bg: 'bg-[#FAF7F2]',
    metricColor: 'text-soft-black',
    metricLabelColor: 'text-dark-charcoal/65',
  },
  {
    id: 'sample',
    title: 'Sample First',
    metric: '5 to 7 Days',
    metricLabel: 'Sample Time',
    desc: 'Approve product & weave quality before bulk production.',
    tag: 'Sample Dispatch',
    bg: 'bg-[#FAF2EE]',
    metricColor: 'text-[#131E33]',
    metricLabelColor: 'text-[#131E33]/70',
  },
  {
    id: 'custom',
    title: 'Custom Ready',
    metric: '25 to 35 Days',
    metricLabel: 'Production',
    desc: 'Bespoke colours, private label branding & custom packaging available.',
    tag: 'Private Label Ready',
    bg: 'bg-[#F1F5F2]',
    metricColor: 'text-[#2D3A30]',
    metricLabelColor: 'text-[#2D3A30]/70',
  }
];

const craftsmanshipPoints = [
  {
    num: '01',
    title: '100% Cotton',
    desc: 'Natural, high-density cotton fibers offering soft handfeel with structural durability.',
  },
  {
    num: '02',
    title: 'Handmade macramé construction',
    desc: 'Each individual piece is knotted by skilled artisans in our dedicated workshop in Bangladesh.',
  },
  {
    num: '03',
    title: 'Metal buckle',
    desc: 'Sturdy, corrosion-resistant alloy buckle for effortless and secure fastening.',
  },
  {
    num: '04',
    title: 'Multiple colour options',
    desc: '5 standard stock colorways + custom Pantone dyeing for brand collections.',
  },
  {
    num: '05',
    title: 'Designed for repeat production',
    desc: 'Standardized weaving templates and QC ensure exact sizing across every bulk batch.',
  },
];

const workflowSteps = [
  {
    num: '01',
    title: 'Share Your Vision',
    desc: 'Tell us your idea - custom cord colours, buckle finish, private branding, and target quantity.',
  },
  {
    num: '02',
    title: 'Receive a Quote',
    desc: 'We confirm exact unit manufacturing costs, sample development fees, and global express shipping options.',
  },
  {
    num: '03',
    title: 'Sample Approval',
    desc: 'Our artisans handcraft a master physical sample for your touch, feel, and quality sign-off before bulk run.',
  },
  {
    num: '04',
    title: 'Production & Dispatch',
    desc: 'Bulk hand-weaving commences under strict piece-by-piece QC and export packaging to your destination.',
  },
];

const b2bCapabilities = [
  {
    title: 'Wholesale',
    desc: 'Bulk production for retailers and fashion brands with tiered volume pricing.',
    img: b2bWholesaleImg,
    alt: 'Wholesale macrame belts production',
  },
  {
    title: 'Private Label',
    desc: 'Custom woven labels, branded hangtags, and packaging on every piece.',
    img: b2bPrivateLabelImg,
    alt: 'Private label macrame belt custom branding',
  },
  {
    title: 'Custom Colours',
    desc: 'Bespoke colourways according to buyer requirements and seasonal Pantone swatches.',
    img: b2bCustomColoursImg,
    alt: 'Custom colours and Pantone yarn development',
  },
  {
    title: 'Repeat Orders',
    desc: 'Archived specs and yarn records for consistent, effortless reordering.',
    img: b2bRepeatOrdersImg,
    alt: 'Repeat orders and batch production quality control',
  },
];

const quickFaqs = [
  {
    q: "What's your minimum order quantity?",
    a: 'Our standard Minimum Order Quantity (MOQ) starts at 100 pieces for bulk wholesale runs. We also support emerging brands and boutiques with flexible trial batches and single sample orders directly through our website.'
  },
  {
    q: 'How much does a sample cost?',
    a: 'Standard sample belts start at ৳850 per piece on our online store, with tiered savings down to ৳690/pc when ordering 5-piece multi-color sample sets. For custom OEM developments with bespoke hardware or Pantone dyeing, sample costs are confirmed with your customized quote.'
  },
  {
    q: 'How long does production take?',
    a: 'Physical sample preparation typically takes 5 to 7 business days. Bulk wholesale production generally requires 25 to 35 days depending on the batch volume, custom dyeing, and branded packaging specifications.'
  },
  {
    q: 'How does shipping work?',
    a: 'We ship internationally via DHL/FedEx Express Air for fast door-to-door delivery or sea freight for volume cargo. Inside Bangladesh, reliable doorstep courier delivers within 24 to 48 hours across Dhaka/Chittagong and 2 to 4 days nationwide.'
  },
  {
    q: "What if I'm not happy with the sample?",
    a: 'Your satisfaction and quality approval are paramount. If any adjustment is needed for weave tension, belt length, cord tone, or buckle finish, our master artisans will refine the specs and craft a revised sample before bulk production begins.'
  },
  {
    q: 'How does payment work?',
    a: 'Sample orders can be purchased instantly via card, bKash, Nagad, or Cash on Delivery (inside Bangladesh). For wholesale B2B bulk orders, we work with standard commercial terms (50% production advance upon confirmation and 50% balance before dispatch, or international LC).'
  }
];

const productColors = [
  {
    id: 1,
    name: 'Black',
    hex: '#1a1a1a',
    img: hgBlack,
    desc: 'Deep obsidian natural cotton with matching finish.'
  },
  {
    id: 2,
    name: 'Navy',
    hex: '#1c2841',
    img: hgNavy,
    desc: 'Subtle midnight navy, versatile for casual and formal sets.'
  },
  {
    id: 3,
    name: 'Brown',
    hex: '#B0868B',
    img: hgBrown,
    desc: 'Earthy heather tone with intricate knot definition.'
  },
  {
    id: 4,
    name: 'Maroon',
    hex: '#5c222e',
    img: hgMaroon,
    desc: 'Rich wine tone offering sophisticated seasonal contrast.'
  },
  {
    id: 5,
    name: 'Khaki',
    hex: '#d4c7b1',
    img: hgKhaki,
    desc: 'Raw natural sandy hue, ideal for resort and summer lines.'
  },
];

const Home = () => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeWholesaleIdx, setActiveWholesaleIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isGalleryInView, setIsGalleryInView] = useState(false);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const galleryRef = useRef(null);
  const suppressScrollSyncUntilRef = useRef(0);
  const cloneResetTimerRef = useRef(null);

  useEffect(() => {
    document.title = 'AST Macramé | Handcrafted Cotton Belts & B2B Manufacturing';
    return () => {
      if (cloneResetTimerRef.current) clearTimeout(cloneResetTimerRef.current);
    };
  }, []);

  // Track mobile viewport for mobile-only auto-advance gallery
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 767px)');
    const syncMobile = () => setIsMobileView(mq.matches);
    syncMobile();
    mq.addEventListener('change', syncMobile);
    return () => mq.removeEventListener('change', syncMobile);
  }, []);

  // Track when Signature Piece gallery enters mobile viewport
  useEffect(() => {
    const el = galleryRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsGalleryInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance mobile cover flow every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWholesaleIdx((prev) => (prev + 1) % wholesaleFeatures.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeWholesaleIdx]);

  const toggleFaq = (idx) => {
    setOpenFaqIdx((prev) => (prev === idx ? null : idx));
  };

  const snapGalleryToStart = () => {
    const el = galleryRef.current;
    if (!el) return;
    suppressScrollSyncUntilRef.current = Date.now() + 100;
    el.scrollTo({ left: 0, behavior: 'instant' });
  };

  const scrollToColor = (idx, { useLoopClone = false } = {}) => {
    if (cloneResetTimerRef.current) {
      clearTimeout(cloneResetTimerRef.current);
      cloneResetTimerRef.current = null;
    }
    const targetDomIdx = useLoopClone ? productColors.length : idx;
    const logicalIdx = idx % productColors.length;
    suppressScrollSyncUntilRef.current = Date.now() + 680;
    setSelectedColorIdx(logicalIdx);

    const el = galleryRef.current;
    const child = el?.children?.[targetDomIdx];
    if (!el || !child) return;

    const paddingLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
    const targetLeft =
      el.scrollLeft + (child.getBoundingClientRect().left - el.getBoundingClientRect().left) - paddingLeft;
    el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });

    if (useLoopClone) {
      cloneResetTimerRef.current = setTimeout(snapGalleryToStart, 580);
    }
  };

  // Auto-advance Signature Piece belt shade after 2.5 seconds in view on mobile (seamless forward loop)
  useEffect(() => {
    if (typeof window === 'undefined' || !isMobileView || !isGalleryInView || isGalleryPaused) {
      return undefined;
    }
    const timer = setTimeout(() => {
      const isWrappingToStart = selectedColorIdx === productColors.length - 1;
      scrollToColor(isWrappingToStart ? 0 : selectedColorIdx + 1, {
        useLoopClone: isWrappingToStart,
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, [selectedColorIdx, isMobileView, isGalleryInView, isGalleryPaused]);

  const handleGalleryScroll = () => {
    if (Date.now() < suppressScrollSyncUntilRef.current) return;
    const el = galleryRef.current;
    if (!el || !el.children[0]) return;
    const itemWidth = el.children[0].getBoundingClientRect().width;
    if (itemWidth <= 0) return;
    const rawIdx = Math.min(
      el.children.length - 1,
      Math.max(0, Math.round(el.scrollLeft / itemWidth))
    );
    const logicalIdx = rawIdx % productColors.length;
    if (logicalIdx !== selectedColorIdx) setSelectedColorIdx(logicalIdx);

    // If user manually swiped forward past Khaki onto the Black clone, silently snap to slide 0 once settled
    if (
      isMobileView &&
      !isGalleryPaused &&
      rawIdx === productColors.length &&
      Math.abs(el.scrollLeft - itemWidth * productColors.length) < 2
    ) {
      snapGalleryToStart();
    }
  };

  const gallerySlides = isMobileView
    ? [...productColors, { ...productColors[0], id: 'loop-black', isClone: true }]
    : productColors;

  const activeColor = productColors[selectedColorIdx];

  return (
    <div className="w-full bg-white text-soft-black font-sans selection:bg-[#131E33] selection:text-white">

      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-soft-black">
        <div className="w-full aspect-[2/3] md:aspect-[21/9] md:h-auto overflow-hidden bg-[#111111]">
          <picture className="block w-full h-full">
            <source media="(max-width: 767px)" type="image/webp" srcSet={mobileHeroWebp} />
            <source media="(max-width: 767px)" type="image/jpeg" srcSet={mobileHeroImage} />
            <source media="(min-width: 768px)" type="image/webp" srcSet="/hero.webp" />
            <img
              src="/hero.jpg"
              alt="AST Handmade Macramé Belts"
              fetchPriority="high"
              className="w-full h-full object-cover object-center scale-[1.03]"
            />
          </picture>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-black/10 pointer-events-none" />

        <div className="absolute inset-0 z-10 flex flex-col justify-end items-center md:items-start text-center md:text-left px-6 md:px-12 lg:px-20 pb-12 md:pb-16 lg:pb-24 pt-28">
          <div className="max-w-4xl md:max-w-2xl w-full">
            <motion.h1
              initial={{ y: 12, opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-white tracking-[-0.02em] leading-[1.08] mb-3 md:mb-4"
            >
              Crafted for <br className="hidden md:block" />
              the Extraordinary
            </motion.h1>

            <motion.p
              initial={{ y: 10, opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
              className="text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed mb-7 md:mb-9 max-w-[92%] md:max-w-lg mx-auto md:mx-0"
            >
              A specialized macramé belt supplier for fashion brands, retailers and wholesale buyers.
            </motion.p>

            <motion.div
              initial={{ y: 8, opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
              className="flex justify-center md:justify-start"
            >
              <Link
                to="/sample-order"
                className="bg-white text-soft-black px-7 py-3.5 md:px-8 md:py-3.5 text-xs md:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 inline-flex items-center gap-2.5"
              >
                <span>Request a Sample</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MADE FOR WHOLESALE */}
      <section className="py-14 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-0 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16 px-4">
            <p className="text-xs font-medium text-[#C85A32] mb-2">
              Supply Chain &amp; Production
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.12]">
              Made for Wholesale
            </h2>
          </div>

          {/* Desktop 3-Column Grid (User-selected pastel fills, big tabular metrics, clean spacing) */}
          <div className="hidden sm:grid sm:grid-cols-3 gap-5 md:gap-6 px-4 sm:px-0">
            {wholesaleFeatures.map((feat) => (
              <div
                key={feat.id}
                className={`${feat.bg} rounded-2xl p-6 md:p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-5">
                    <h3 className="text-base lg:text-lg font-serif font-normal text-soft-black leading-tight whitespace-nowrap">
                      {feat.title}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className={`text-xl md:text-2xl lg:text-[26px] font-serif font-normal tabular-nums whitespace-nowrap ${feat.metricColor} block leading-none`}>
                        {feat.metric}
                      </span>
                      <span className={`text-[11px] font-medium ${feat.metricLabelColor} block mt-1`}>
                        {feat.metricLabel}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-dark-charcoal/80 font-normal leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 text-xs font-medium text-soft-black/75">
                  {feat.tag}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View: Cover Flow Carousel */}
          <div className="block sm:hidden relative px-0 pt-5 pb-3 overflow-hidden w-full">
            <div className="relative w-full h-[185px] flex items-center justify-center">
              {wholesaleFeatures.map((feat, index) => {
                const diff = (index - activeWholesaleIdx + wholesaleFeatures.length) % wholesaleFeatures.length;

                const coverFlowVariants = {
                  0: {
                    x: '0%',
                    y: 0,
                    scale: 1,
                    rotate: 0,
                    zIndex: 30,
                    opacity: 1,
                    filter: 'brightness(1)',
                  },
                  1: {
                    x: '48%',
                    y: 4,
                    scale: 0.86,
                    rotate: 3,
                    zIndex: 10,
                    opacity: 0.88,
                    filter: 'brightness(0.97)',
                  },
                  2: {
                    x: '-48%',
                    y: 4,
                    scale: 0.86,
                    rotate: -3,
                    zIndex: 10,
                    opacity: 0.88,
                    filter: 'brightness(0.97)',
                  }
                };

                const isCenter = diff === 0;

                return (
                  <motion.div
                    key={feat.id}
                    animate={coverFlowVariants[diff]}
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                    drag={isCenter ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.7}
                    onDragEnd={(e, { offset, velocity }) => {
                      if (offset.x < -35 || velocity.x < -250) {
                        setActiveWholesaleIdx((prev) => (prev + 1) % wholesaleFeatures.length);
                      } else if (offset.x > 35 || velocity.x > 250) {
                        setActiveWholesaleIdx((prev) => (prev - 1 + wholesaleFeatures.length) % wholesaleFeatures.length);
                      }
                    }}
                    className={`absolute w-[80vw] max-w-[300px] h-full ${feat.bg} rounded-2xl p-5 flex flex-col justify-between select-none cursor-grab active:cursor-grabbing text-left transition-shadow duration-300 ${isCenter ? 'floating-active-card' : ''}`}
                    style={{ touchAction: 'pan-y' }}
                    onClick={() => {
                      if (!isCenter) {
                        setActiveWholesaleIdx(index);
                      }
                    }}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-3">
                        <h3 className="text-sm font-serif font-normal text-soft-black leading-tight">
                          {feat.title}
                        </h3>
                        <div className="text-right shrink-0">
                          <span className={`text-xl font-serif font-normal tabular-nums ${feat.metricColor} block leading-none`}>
                            {feat.metric}
                          </span>
                          <span className={`text-[10px] font-medium ${feat.metricLabelColor} block mt-0.5`}>
                            {feat.metricLabel}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-dark-charcoal/80 font-normal leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>

                    <div className="mt-auto pt-2 text-[11px] font-medium text-soft-black/75">
                      {feat.tag}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Flat Bar Progress Indicators (Zero circular dots) */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {wholesaleFeatures.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveWholesaleIdx(idx)}
                  aria-label={`View wholesale highlight ${idx + 1}`}
                  className={`h-1 rounded-sm transition-colors duration-200 ${
                    activeWholesaleIdx === idx
                      ? 'w-6 bg-[#131E33]'
                      : 'w-2 bg-[#EAEAEF]'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. THE PRODUCT (Signature Editorial Scrollable Showcase) */}
      <section className="bg-[#FAF8F5] py-12 md:py-24 overflow-x-clip">

        {/* Concise Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mb-6 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4 text-center md:text-left">
          <div>
            <p className="text-xs font-medium text-[#C85A32] mb-1.5">
              Signature Piece
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.1]">
              AST Macramé Handmade Belt
            </h2>
            <p className="text-xs sm:text-sm text-dark-charcoal/70 font-normal mt-2">
              Hand-knotted 100% cotton cord in five signature shades.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              to={`/retail?product=adult&color=${encodeURIComponent(activeColor.name.toLowerCase())}`}
              className="bg-[#131E33] text-white px-6 py-3 rounded-xl text-xs font-medium hover:bg-soft-black transition-colors duration-200 inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Explore Belt</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              to="/wholesale"
              className="bg-white text-soft-black px-6 py-3 rounded-xl text-xs font-medium hover:bg-[#F2EDE4] transition-colors duration-200 whitespace-nowrap"
            >
              Wholesale
            </Link>
          </div>
        </div>

        {/* Full-Bleed Horizontal Scroll Gallery (Edge-to-Edge on Mobile, Zero Corner Radius on Images) */}
        <div
          ref={galleryRef}
          onScroll={handleGalleryScroll}
          onTouchStart={() => setIsGalleryPaused(true)}
          onTouchEnd={() => setIsGalleryPaused(false)}
          onTouchCancel={() => setIsGalleryPaused(false)}
          className="w-full overflow-x-auto snap-x snap-mandatory flex gap-0 md:gap-5 px-0 scroll-px-0 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] md:scroll-pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:scroll-pl-[max(3rem,calc((100vw-80rem)/2+3rem))] md:pr-8 lg:pr-12 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {gallerySlides.map((color, idx) => (
            <div
              key={color.id}
              aria-hidden={color.isClone ? 'true' : undefined}
              className="w-full min-w-full md:w-[44vw] lg:w-[31vw] md:min-w-0 shrink-0 snap-center md:snap-start flex flex-col"
            >
              <Link
                to={`/retail?product=adult&color=${encodeURIComponent(color.name.toLowerCase())}`}
                tabIndex={color.isClone ? -1 : undefined}
                className="block w-full aspect-square bg-white rounded-none overflow-hidden"
              >
                <img
                  src={color.img}
                  alt={`AST Macramé Handmade Belt in ${color.name}`}
                  loading={idx === 0 || color.isClone ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover object-center rounded-none"
                />
              </Link>
              <div className="px-4 md:px-0 pt-3 flex items-baseline justify-between">
                <span className="text-sm font-serif font-normal text-soft-black">
                  {color.name}
                </span>
                <Link
                  to={`/retail?product=adult&color=${encodeURIComponent(color.name.toLowerCase())}`}
                  className="text-xs font-medium text-[#131E33] hover:text-soft-black inline-flex items-center gap-1"
                >
                  <span>View</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Scroll Progress / Shade Tabs + Mobile Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mt-6 sm:mt-8">
          <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-6">
            {productColors.map((color, idx) => {
              const isSelected = selectedColorIdx === idx;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => scrollToColor(idx)}
                  className="pb-1.5 cursor-pointer flex flex-col items-center gap-1.5"
                  aria-label={`Scroll to ${color.name} belt`}
                >
                  <span className={`text-xs transition-colors duration-200 ${
                    isSelected ? 'font-medium text-[#131E33]' : 'font-normal text-dark-charcoal/55 hover:text-soft-black'
                  }`}>
                    {color.name}
                  </span>
                  <span className={`h-0.5 transition-colors duration-200 ${
                    isSelected ? 'w-full bg-[#131E33]' : 'w-full bg-transparent'
                  }`} />
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-2.5 mt-5 md:hidden">
            <Link
              to={`/retail?product=adult&color=${encodeURIComponent(activeColor.name.toLowerCase())}`}
              className="bg-[#131E33] text-white px-4 py-3.5 rounded-xl text-xs font-medium inline-flex items-center justify-between"
            >
              <span>Explore Belt</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              to="/wholesale"
              className="bg-white text-soft-black px-4 py-3.5 rounded-xl text-xs font-medium inline-flex items-center justify-between"
            >
              <span>Wholesale</span>
              <ArrowRight className="w-4 h-4 text-dark-charcoal/60" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

      </section>

      {/* 4. DETAIL IS THE PRODUCT */}
      <section className="relative py-16 md:py-28 bg-soft-black text-white overflow-hidden">
        <picture className="absolute inset-0 w-full h-full">
          <source media="(max-width: 767px)" srcSet={craftsmanshipDetailMobileImg} />
          <img
            src={craftsmanshipDetailImg}
            alt="AST Macramé Belt Lifestyle Fit - Hand-Knotted Cotton Macramé Belt on Model"
            className="w-full h-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </picture>

        <div className="absolute inset-0 bg-soft-black/60 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
            <p className="text-xs font-medium text-white/75 mb-2">
              Material &amp; Craftsmanship
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-white tracking-[-0.02em] leading-[1.12] mb-3">
              Detail is the Product
            </h2>
            <p className="text-xs sm:text-base md:text-lg text-white/85 font-normal leading-relaxed">
              Every millimeter is knotted by skilled artisans using premium 100% natural cotton cord and solid alloy hardware.
            </p>
          </div>

          {/* Balanced 3-over-2 Editorial Grid on Desktop (No circular Check badges) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-5 max-w-5xl mx-auto">
            {craftsmanshipPoints.map((point, idx) => (
              <div
                key={point.title}
                className={`bg-[#111111]/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl transition-colors duration-200 hover:bg-[#111111]/90 ${
                  idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                } ${idx === 4 ? 'sm:col-span-2 lg:col-span-3' : ''}`}
              >
                <h3 className="text-sm sm:text-base lg:text-lg font-serif font-normal text-white mb-1.5 leading-snug">
                  {point.title}
                </h3>
                <p className="text-xs md:text-sm text-white/75 font-normal leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOUR STEPS, START TO FINISH */}
      <section className="py-14 md:py-24 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs font-medium text-[#131E33] mb-2">
              Sourcing Workflow
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.12] mb-3">
              Four Steps, Start to Finish
            </h2>
            <p className="text-xs sm:text-base text-dark-charcoal/80 font-normal leading-relaxed">
              Every order is tailored to your brand. Production schedules and shipping timelines are confirmed upfront with your custom quote.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 pt-3">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="relative bg-[#F6F6F7] rounded-2xl p-6 pt-9 sm:pt-10 flex flex-col justify-between text-left"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-7 sm:-top-8 right-4 sm:right-5 font-serif font-normal tabular-nums text-[58px] sm:text-[64px] leading-none tracking-[-0.03em] bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(180deg, #111111 20%, #555558 58%, #F6F6F7 98%)',
                  }}
                >
                  {step.num}
                </span>

                <div>
                  <h3 className="text-base lg:text-lg font-serif font-normal text-soft-black mb-1.5 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs md:text-sm text-dark-charcoal/80 font-normal leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. BUILT FOR BRANDS */}
      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
            <p className="text-xs font-medium text-[#C85A32] mb-2">
              B2B Partnership
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.12] mb-3">
              Built for Brands
            </h2>
            <p className="text-xs sm:text-base md:text-lg text-dark-charcoal/80 font-normal leading-relaxed">
              Tailored manufacturing solutions designed specifically for fashion labels, boutique owners, and global distributors.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {b2bCapabilities.map((item) => (
              <div key={item.title} className="flex flex-col text-left">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F6F6F7] mb-3.5">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-sm sm:text-base lg:text-lg font-serif font-normal text-soft-black mb-1 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-dark-charcoal/75 font-normal leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. REFERENCE INQUIRY */}
      <section className="py-12 md:py-20 bg-white px-4 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto bg-[#F6F6F7] rounded-2xl p-7 sm:p-12 md:p-14 text-center">
          <p className="text-xs font-medium text-[#C85A32] mb-2">
            Have a Reference Image?
          </p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.12] mb-3">
            Send Your Idea.<br className="hidden sm:inline" /> We&apos;ll Map Out the Next Step.
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-dark-charcoal/80 font-normal max-w-xl mx-auto mb-7 sm:mb-9 leading-relaxed">
            A sketch, product link, or photo is enough to start. We will review the details and outline the next step.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="https://wa.me/8801940689061?text=Hi%20AST%20Macrame,%20I%20have%20a%20reference%20image%20/%20custom%20design%20idea%20to%20discuss."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-[#131E33] text-white px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-soft-black transition-colors duration-200 inline-flex items-center justify-center gap-2.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="mailto:astmacrame@gmail.com?subject=Custom%20Macrame%20Design%20/%20Reference%20Inquiry"
              className="w-full sm:w-auto bg-white text-soft-black px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#EAEAEF] transition-colors duration-200 inline-flex items-center justify-center gap-2.5"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
              <span>Send via Email</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">

          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <p className="text-xs font-medium text-[#131E33] mb-2">
              Quick Answers
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.12] mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-base md:text-lg text-dark-charcoal/80 font-normal leading-relaxed">
              Find quick answers to common questions about sample orders, wholesale minimums, lead times, and global delivery.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-2.5">
            {quickFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-colors duration-200 ${
                    isOpen ? 'bg-[#F6F6F7]' : 'bg-[#FAF8F5] hover:bg-[#F6F6F7]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base md:text-lg font-serif font-normal text-soft-black pr-5">
                      {faq.q}
                    </span>
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isOpen ? 'bg-[#131E33] text-white' : 'bg-white text-soft-black'
                    }`}>
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal leading-relaxed pr-12">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8 sm:mt-10">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#131E33] hover:text-soft-black transition-colors duration-200"
            >
              <span>View Full FAQ &amp; Sizing Guide</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

        </div>
      </section>

      {/* 9. READY TO SOURCE */}
      <section className="py-16 md:py-28 bg-[#131E33] text-white px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium text-white/70 mb-2">
            Start Your Partnership
          </p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-normal text-white tracking-[-0.02em] leading-[1.12] mb-3">
            Ready to Source AST?
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-white/80 font-normal mb-8 sm:mb-10 max-w-xl mx-auto leading-relaxed">
            Request a sample or discuss your wholesale requirement with our production team.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-sm sm:max-w-none mx-auto">
            <Link
              to="/sample-order"
              className="w-full sm:w-auto bg-white text-[#131E33] px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Request a Sample</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>

            <Link
              to="/sample-wholesale"
              className="w-full sm:w-auto bg-white/10 text-white px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-white/20 transition-colors duration-200 text-center whitespace-nowrap"
            >
              Wholesale Quote
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
