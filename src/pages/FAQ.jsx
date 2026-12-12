import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minus,
  Plus,
  Mail,
  X,
  ArrowRight
} from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1];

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

const FAQ_CATEGORIES = [
  {
    id: 'orders-delivery',
    num: '01',
    name: 'Orders & Delivery in Bangladesh',
    shortName: 'Orders & Delivery',
    description: 'Cash on Delivery, shipping rates, and delivery timelines across Bangladesh.',
    questions: [
      {
        q: 'Do you offer Cash on Delivery (COD) across Bangladesh?',
        a: 'Yes. We offer 100% Cash on Delivery across all 64 districts in Bangladesh. You do not have to pay any advance for retail orders - simply pay in cash directly to the delivery rider once your package arrives at your doorstep.'
      },
      {
        q: 'What are the delivery charges and delivery times?',
        a: 'Our shipping charges and delivery timeframes are:\n- Inside Dhaka & Chittagong: ৳70 (typically delivered within 24 to 48 hours)\n- Outside Dhaka (All Other Districts): ৳130 (delivered within 2 to 4 business days via doorstep courier)'
      },
      {
        q: 'How can I track my order status?',
        a: 'Once your order is confirmed and dispatched from our workshop, you will receive an SMS or WhatsApp message with your courier tracking consignment ID so you can follow delivery progress.'
      },
      {
        q: 'Can I change my delivery address or phone number after ordering?',
        a: 'If your parcel has not been picked up by the courier yet, message our WhatsApp support (+880 1940-689061) with your name and updated details, and we will update it right away.'
      }
    ]
  },
  {
    id: 'sizing-fit',
    num: '02',
    name: 'Sizing & Pinless Fit',
    shortName: 'Sizing & Fit',
    description: 'How our hand-knotted weave adapts to any waist with precision.',
    questions: [
      {
        q: 'How does the pinless macramé buckle work?',
        a: 'Unlike standard leather belts restricted to punched holes spaced 1 inch apart, the AST Macramé belt prong inserts effortlessly anywhere through the braided cotton cord. This provides an exact, micro-adjustable fit tailored to your waist.'
      },
      {
        q: 'What sizes are available and how do I choose?',
        a: 'We offer two versatile sizes:\n- Medium (M): Fits waist sizes 28" to 36" (total belt length ~42")\n- Large (L): Fits waist sizes 36" to 42" (total belt length ~46")\n\nBecause the buckle fastens anywhere along the weave, you can choose based on how much extra tail length you prefer.'
      },
      {
        q: 'What if I am between sizes?',
        a: 'If your waist measurement falls between sizes (for example, 35" to 36"), we recommend choosing size Large (L). A slightly longer belt allows comfortable styling without restricting adjustability.'
      },
      {
        q: 'Are AST belts suitable for both men and women?',
        a: 'Yes. Our macramé belts feature a timeless unisex aesthetic that pairs cleanly with denim jeans, chinos, tailored trousers, linen pants, dresses, and casual wear.'
      }
    ]
  },
  {
    id: 'checking-exchange',
    num: '03',
    name: 'Open-Box Checking & Returns',
    shortName: 'Returns & Checking',
    description: 'Doorstep inspection guarantee and 48-hour exchange support.',
    questions: [
      {
        q: 'Can I open and inspect the package before paying the courier rider?',
        a: 'Yes. We support 100% Open-Box Checking. You can open the security flyer in front of the delivery agent to verify color, size, and finish. If there is any defect or mismatch, you can hand it back on the spot.'
      },
      {
        q: 'What is your exchange and return policy?',
        a: 'If you need a size exchange or discover any defect after delivery, reach out to our WhatsApp support within 48 hours of delivery and we will arrange a replacement promptly.'
      },
      {
        q: 'What should I do if I received the wrong color or size?',
        a: 'Please take a quick photo of the belt and packaging and send it to our WhatsApp support (+880 1940-689061). We will immediately dispatch the correct replacement at our own expense.'
      }
    ]
  },
  {
    id: 'materials-quality',
    num: '04',
    name: 'Materials & Craftsmanship',
    shortName: 'Materials & Quality',
    description: '100% natural combed cotton cord, artisan hand-braiding, and solid hardware.',
    questions: [
      {
        q: 'What materials are used to make AST belts?',
        a: 'We use 100% high-density, multi-ply combed natural cotton cords that are soft in handfeel yet structurally durable. The buckle is cast from treated, rust-resistant zinc alloy built for everyday use.'
      },
      {
        q: 'Will the braided cord stretch out or sag over time?',
        a: 'No. Each belt is hand-braided under strict tension standards in our Chattogram workshop. While the cotton cord flexes comfortably, the knot pattern stays locked to prevent sagging or deforming.'
      },
      {
        q: 'Are the metal buckles rust-resistant?',
        a: 'Yes. All hardware is coated and corrosion-tested for resilience against humidity, sweat, and everyday wear.'
      }
    ]
  },
  {
    id: 'care-maintenance',
    num: '05',
    name: 'Care & Maintenance',
    shortName: 'Care & Wash',
    description: 'Simple care guidance to keep your macramé belt looking clean over time.',
    questions: [
      {
        q: 'How do I clean my macramé belt?',
        a: 'Spot clean gently with a soft cloth dampened with cold water and mild soap. Avoid soaking the buckle in water or using harsh bleaches, and let the belt air dry away from direct heat.'
      },
      {
        q: 'Can I wash it in a washing machine?',
        a: 'We do not recommend machine washing, as aggressive spin cycles can disturb hand-woven knots and mark metal hardware. Hand spot cleaning works best.'
      },
      {
        q: 'How should I store my belt when not in use?',
        a: 'Hang the belt by the buckle or roll it loosely in a dry, ventilated drawer. Avoid damp storage.'
      }
    ]
  },
  {
    id: 'wholesale-b2b',
    num: '06',
    name: 'Wholesale, B2B & Custom OEM',
    shortName: 'Wholesale & OEM',
    description: 'Bulk orders, private labeling, custom colorways, and sample evaluation.',
    questions: [
      {
        q: 'Do you supply wholesale for boutiques, brands, and retailers?',
        a: 'Yes. As the direct manufacturing workshop, we supply boutiques, fashion labels, and international distributors with tiered wholesale pricing starting from a 100-piece base MOQ.'
      },
      {
        q: 'Can I order custom colors, lengths, or private label branding?',
        a: 'Yes. We offer OEM and private label production including Pantone-matched dyed cords, custom widths and lengths, custom hardware branding, and bespoke packaging. Visit our Wholesale page or message our team directly.'
      },
      {
        q: 'Can I order a single physical sample before placing a bulk order?',
        a: 'Yes. You can order individual sample pieces directly through our website to evaluate knot density, cotton finish, and hardware quality before confirming bulk production.'
      }
    ]
  }
];

const FAQ = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState({});

  useEffect(() => {
    document.title = 'Frequently Asked Questions (FAQ) - AST Macramé';
  }, []);

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const filteredCategories = useMemo(() => {
    return FAQ_CATEGORIES.map((category, catIdx) => {
      if (selectedCategory !== 'all' && category.id !== selectedCategory) {
        return null;
      }

      if (!searchQuery.trim()) {
        return {
          ...category,
          catIdx,
          matchedQuestions: category.questions.map((q, qIdx) => ({ ...q, qIdx }))
        };
      }

      const qLow = searchQuery.toLowerCase();
      const matched = category.questions
        .map((q, qIdx) => ({ ...q, qIdx }))
        .filter((q) => q.q.toLowerCase().includes(qLow) || q.a.toLowerCase().includes(qLow));

      if (matched.length === 0) return null;

      return {
        ...category,
        catIdx,
        matchedQuestions: matched
      };
    }).filter(Boolean);
  }, [selectedCategory, searchQuery]);

  const totalResults = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + (cat?.matchedQuestions?.length || 0), 0);
  }, [filteredCategories]);

  return (
    <div className="w-full bg-white text-soft-black min-h-screen pt-[76px] sm:pt-[84px] md:pt-[104px] pb-20 md:pb-24">

      {/* Header & Search */}
      <section className="px-4 sm:px-6 lg:px-12 py-10 sm:py-14 md:py-16 bg-[#F6F6F7]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium text-[#C85A32] mb-2">
            Help &amp; Knowledge Base
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-soft-black font-normal tracking-[-0.02em] leading-[1.1] mb-3 sm:mb-4">
            Frequently Asked Questions
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 max-w-xl mx-auto font-normal leading-relaxed mb-7 sm:mb-8">
            Find answers on Cash on Delivery, sizing adjustability, doorstep open-box checking, belt care, and wholesale production.
          </p>

          {/* Clean Search Input */}
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. COD, size, wash, wholesale)"
              aria-label="Search frequently asked questions"
              className="w-full px-4 sm:px-5 pr-11 py-3 sm:py-3.5 bg-white text-xs sm:text-sm text-soft-black placeholder:text-dark-charcoal/45 rounded-xl focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-dark-charcoal/55 hover:text-soft-black transition-colors duration-200 cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Topics Filter & Editorial FAQ Layout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-14">

        {/* Wrapped Topic Tabs (Zero clipped overflow, zero icons, zero uppercase slop) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-14">
          <button
            type="button"
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#131E33] text-white'
                : 'bg-[#F6F6F7] text-soft-black hover:bg-[#EAEAEF]'
            }`}
          >
            All Topics
          </button>

          {FAQ_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => { setSelectedCategory(cat.id); setSearchQuery(''); }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#131E33] text-white'
                    : 'bg-[#F6F6F7] text-soft-black hover:bg-[#EAEAEF]'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Search Result Count */}
        {searchQuery && (
          <div className="mb-8 text-xs sm:text-sm text-dark-charcoal/75 text-center">
            Showing <span className="font-medium text-soft-black">{totalResults}</span> result{totalResults === 1 ? '' : 's'} for &ldquo;{searchQuery}&rdquo;
          </div>
        )}

        {/* Categories & Questions */}
        {filteredCategories.length > 0 ? (
          <div className="max-w-3xl mx-auto space-y-12 sm:space-y-16">
            {filteredCategories.map((category) => (
              <div key={category.id} className="space-y-5 sm:space-y-6">
                {/* Centered Category Title & Subtitle */}
                <div className="text-center max-w-xl mx-auto">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-normal text-soft-black tracking-[-0.015em] leading-snug mb-1.5">
                    {category.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-dark-charcoal/70 font-normal leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Accordion Stack */}
                <div className="space-y-2.5">
                  {category.matchedQuestions.map((item) => {
                    const itemKey = `${category.catIdx}-${item.qIdx}`;
                    const isOpen = !!openItems[itemKey];

                    return (
                      <div
                        key={item.qIdx}
                        className={`rounded-2xl transition-colors duration-200 ${
                          isOpen ? 'bg-[#F6F6F7]' : 'bg-[#FAF8F5] hover:bg-[#F6F6F7]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(category.catIdx, item.qIdx)}
                          aria-expanded={isOpen}
                          className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                        >
                          <span className={`text-sm sm:text-base font-medium leading-snug transition-colors duration-200 ${
                            isOpen ? 'text-[#131E33]' : 'text-soft-black'
                          }`}>
                            {item.q}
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
                              transition={{ duration: 0.22, ease: EASE_OUT }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 sm:px-6 pb-5 pr-12 text-xs sm:text-sm text-dark-charcoal/80 leading-relaxed font-normal whitespace-pre-line">
                                {item.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#F6F6F7] rounded-2xl p-8 sm:p-12 text-center my-6">
            <h3 className="text-lg sm:text-xl font-serif font-normal text-soft-black mb-2">
              No matching questions found
            </h3>
            <p className="text-xs sm:text-sm text-dark-charcoal/75 max-w-sm mx-auto mb-6 leading-relaxed">
              No answer matched &ldquo;{searchQuery}&rdquo;. Try a different keyword or reach out to our team directly.
            </p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="px-6 py-3 bg-[#131E33] text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-soft-black transition-colors duration-200 cursor-pointer"
            >
              Reset Search Filter
            </button>
          </div>
        )}

        {/* Direct Assistance CTA */}
        <div className="mt-14 sm:mt-20 bg-[#131E33] text-white p-7 sm:p-10 md:p-12 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-white/70 mb-2">
                Direct Artisan Assistance
              </p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-white font-normal tracking-[-0.015em] mb-2">
                Still have a question?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 font-normal leading-relaxed">
                Connect directly with our workshop team for immediate sizing advice, custom inquiries, or order updates.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href="https://wa.me/8801940689061"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-[#131E33] px-6 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Support</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 text-white px-6 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-white/20 transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
                <span>Contact Page</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-75" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default FAQ;
