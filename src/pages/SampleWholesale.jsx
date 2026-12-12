import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';

import wholesaleHeroImage from '../assets/wholesale_hero.jpg';
import b2bWholesaleImg from '../assets/b2b/wholesale_production.jpg';
import b2bPrivateLabelImg from '../assets/b2b/private_label.jpg';
import b2bCustomColoursImg from '../assets/b2b/custom_colours.jpg';
import b2bRepeatOrdersImg from '../assets/b2b/repeat_orders.jpg';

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

const KEY_METRICS = [
  { label: 'Base MOQ', value: '100 pcs', note: 'Trial friendly' },
  { label: 'Sample Dispatch', value: '5 to 7 Days', note: 'Express courier' },
  { label: 'Bulk Lead Time', value: '20 to 30 Days', note: 'Air or sea' },
  { label: 'Sample Rebate', value: '100%', note: 'Credited on bulk PO' },
];

const PRICING_TIERS = [
  {
    id: 'tier-1',
    tier: 'Tier 01',
    shortRange: '100+ pcs',
    title: 'Boutique Launch',
    range: '100 to 299 pcs',
    leadTime: '15 to 20 Days',
    summary: 'For pilot collections using stock yarn colours.',
    specs: [
      { key: 'Colourways', val: 'Up to 5 stock shades' },
      { key: 'Hardware', val: 'Zinc alloy pin buckle' },
      { key: 'Packaging', val: 'Bio-sleeve with silica pack' },
      { key: 'Sample Rebate', val: '100% credited on PO' },
    ],
    featured: false,
  },
  {
    id: 'tier-2',
    tier: 'Tier 02',
    shortRange: '300+ pcs',
    title: 'Brand Collection',
    range: '300 to 499 pcs',
    leadTime: '20 to 25 Days',
    summary: 'Private label woven tags and split colour runs.',
    specs: [
      { key: 'Branding', val: 'Sewn damask brand labels' },
      { key: 'Colour Split', val: 'Up to 3 colourways per batch' },
      { key: 'Hardware', val: 'Matte Black, Brass, or Gunmetal' },
      { key: 'End-Tabs', val: 'Debossed leather or vegan PU' },
    ],
    featured: true,
  },
  {
    id: 'tier-3',
    tier: 'Tier 03',
    shortRange: '500+ pcs',
    title: 'Volume Retail',
    range: '500 to 999 pcs',
    leadTime: '25 to 30 Days',
    summary: 'Custom Pantone yarn dyeing and retail packaging.',
    specs: [
      { key: 'Pantone Dyeing', val: 'Lab-dips to TCX or TPX codes' },
      { key: 'Packaging', val: 'Branded kraft boxes & UPC tags' },
      { key: 'Hardware', val: 'Laser-engraved buckle logo' },
      { key: 'Logistics', val: 'Priority air cargo booking' },
    ],
    featured: false,
  },
  {
    id: 'tier-4',
    tier: 'Tier 04',
    shortRange: '1,000+ pcs',
    title: 'Enterprise OEM',
    range: '1,000+ pcs',
    leadTime: '30 to 35 Days',
    summary: 'Dedicated artisan lines with custom buckle molds.',
    specs: [
      { key: 'Pricing', val: 'Direct factory contract rate' },
      { key: 'Custom Mold', val: 'Bespoke cast buckle hardware' },
      { key: 'Fulfillment', val: 'FOB Chattogram or CIF sea cargo' },
      { key: 'Capacity', val: 'Dedicated workshop station' },
    ],
    featured: false,
  },
];

const CAPABILITIES = [
  {
    step: '01',
    title: 'Hand-Knotted Construction',
    desc: 'Braided by hand in Bangladesh on standardized weaving frames so diamond-knot tension and sizing stay consistent across bulk runs.',
    image: b2bWholesaleImg,
    alt: 'Artisan hand-knotting macramé belts in production',
  },
  {
    step: '02',
    title: 'Private Label & Hardware',
    desc: 'Sewn woven damask tags, blind-debossed leather end-tabs, laser buckle engraving, or custom hardware molds for 500+ piece orders.',
    image: b2bPrivateLabelImg,
    alt: 'Private label woven tags and embossed buckle detail',
  },
  {
    step: '03',
    title: 'Pantone Lab-Dip Dyeing',
    desc: 'Match your seasonal Pantone TCX or TPX palette with water-based AZO-free dyes. Physical yarn swatches ship before bulk braiding.',
    image: b2bCustomColoursImg,
    alt: 'Custom dyed cotton yarn colourway swatches',
  },
  {
    step: '04',
    title: 'Export Cartons & Logistics',
    desc: 'Rolled with moisture-barrier sleeves and silica packs inside 5-ply master cartons, dispatched via DHL/FedEx or Chattogram port.',
    image: b2bRepeatOrdersImg,
    alt: 'Export carton packaging ready for dispatch',
  },
];

const SPEC_TABS = {
  cord: {
    label: 'Yarn & Weave',
    title: '100% Combed Cotton Yarn & Braiding',
    rows: [
      { label: 'Material Composition', value: '100% natural combed long-staple cotton' },
      { label: 'Cord Diameter', value: '3.2mm to 4.5mm multi-ply braided cord' },
      { label: 'Knot Density', value: '1,400+ hand-tied knots per belt' },
      { label: 'Weave Structure', value: 'Double-diamond stretch macramé' },
      { label: 'Tensile Load', value: 'Tested above 50 kg without deformation' },
    ],
  },
  hardware: {
    label: 'Buckles & Alloys',
    title: 'Nickel-Safe Cast Alloy Hardware',
    rows: [
      { label: 'Base Alloy', value: 'Cast zinc alloy (nickel-safe)' },
      { label: 'Standard Finishes', value: 'Matte Black, Antique Brass, Brushed Gunmetal, Polished Nickel' },
      { label: 'Plating Seal', value: 'Anti-tarnish electroplating' },
      { label: 'Fastening', value: 'Pinless - prong passes cleanly anywhere through the weave' },
      { label: 'Custom Tooling', value: 'Laser logo engraving or debossed mold (MOQ 500 pcs)' },
    ],
  },
  branding: {
    label: 'Private Label',
    title: 'Garment Labels & Retail Packaging',
    rows: [
      { label: 'Woven Tags', value: 'High-definition damask brand labels sewn into belt' },
      { label: 'End-Tabs', value: 'Genuine leather or vegan PU patches with blind deboss' },
      { label: 'Hangtags', value: 'FSC kraft hangtags with UPC/EAN barcodes' },
      { label: 'Inner Sleeve', value: 'Individual protective bio-sleeve with silica pack' },
      { label: 'Retail Boxes', value: 'Optional foil-stamped drawer boxes' },
    ],
  },
  dyeing: {
    label: 'Pantone Dyeing',
    title: 'Seasonal Shade Matching',
    rows: [
      { label: 'Colour Standards', value: 'Pantone TCX and TPX' },
      { label: 'Stock Shades', value: 'Black, Navy, Brown, Maroon, Khaki' },
      { label: 'Lab-Dip Approval', value: 'Physical yarn swatches couriered for studio sign-off' },
      { label: 'Colour Fastness', value: 'Grade 4+ washing, light, and rubbing resistance' },
      { label: 'Dye Chemistry', value: 'Azo-free, skin-safe, OEKO-TEX compliant water-based dyes' },
    ],
  },
};

const REBATE_STEPS = [
  {
    step: '01',
    title: 'Order Evaluation Sample',
    desc: 'Choose colour and size online. Hand-knotted and dispatched within 5 to 7 days via express courier.',
  },
  {
    step: '02',
    title: 'Studio Review & Sign-Off',
    desc: 'Inspect knot tension, cotton handfeel, and buckle finish. Your sample serves as the approved golden standard.',
  },
  {
    step: '03',
    title: '100% Invoice Credit',
    desc: 'When you confirm a bulk run of 100+ pieces, the sample product cost is deducted from your commercial invoice.',
  },
];

const SampleWholesale = () => {
  const [activeTab, setActiveTab] = useState('cord');
  const [selectedMobileTier, setSelectedMobileTier] = useState(1);

  useEffect(() => {
    document.title = 'Wholesale & OEM Manufacturing | AST Macramé';
  }, []);

  const currentSpec = SPEC_TABS[activeTab];
  const activeMobileTier = PRICING_TIERS[selectedMobileTier];

  return (
    <div className="w-full bg-white text-soft-black font-sans selection:bg-[#131E33] selection:text-white">
      
      {/* SECTION 1: HERO */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Copy & Metrics */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-xs font-medium text-[#131E33] mb-2.5">
                Direct Bangladesh Workshop
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.06] mb-4 sm:mb-5">
                Artisan Macramé Belts at Scale
              </h1>
              <p className="text-sm sm:text-base text-dark-charcoal/75 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8">
                Manufactured in-house for fashion labels and retailers - low 100-piece minimums, clear tier pricing, private labeling, and air or sea export worldwide.
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mb-8 sm:mb-10">
                <Link
                  to="/sample-order"
                  className="h-11 px-7 rounded-lg bg-[#131E33] hover:bg-[#1C2841] active:scale-[0.98] text-white text-xs font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2"
                >
                  <span>Order Samples Online</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Link>

                <a
                  href="https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20would%20like%20to%20request%20a%20wholesale%20production%20quote."
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 px-7 rounded-lg bg-[#F6F6F7] hover:bg-[#EAEAEF] active:scale-[0.98] text-soft-black text-xs font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#131E33]" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>

              {/* Clean Key Metrics Strip */}
              <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-7 sm:gap-x-0 sm:gap-y-0 bg-[#F6F6F7] rounded-2xl p-5 sm:p-5 text-center lg:text-left">
                {/* Mobile 2x2 faded cross dividers */}
                <span
                  aria-hidden="true"
                  className="sm:hidden pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-[#131E33]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="sm:hidden pointer-events-none absolute top-1/2 -translate-y-1/2 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#131E33]/20 to-transparent"
                />

                {KEY_METRICS.map((m, idx) => (
                  <div key={m.label} className="relative px-1 sm:px-4 first:sm:pl-1 last:sm:pr-1">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:block pointer-events-none absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-[#131E33]/20 to-transparent"
                      />
                    )}
                    <span className="text-[11px] font-medium text-dark-charcoal/60 block mb-1">
                      {m.label}
                    </span>
                    <span className="text-lg sm:text-xl font-medium text-soft-black tabular-nums block leading-tight">
                      {m.value}
                    </span>
                    <span className="text-[11px] text-dark-charcoal/55 block mt-0.5">
                      {m.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Hero Photography */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[16/10] lg:aspect-[4/5] bg-[#F6F6F7]">
                <img
                  src={wholesaleHeroImage}
                  alt="AST Macrame Workshop Belt Production"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VOLUME TIERS */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-8 sm:mb-12 text-center md:text-left mx-auto md:mx-0">
            <p className="text-xs font-medium text-[#131E33] mb-2">
              Order Tiers
            </p>
            <h2 className="text-2xl sm:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-tight mb-2.5">
              Production Scaling Matrix
            </h2>
            <p className="text-sm text-dark-charcoal/70 leading-relaxed">
              Four clear batch sizes from pilot launch runs to dedicated OEM contracts. Commercial quotes are delivered within 2 hours.
            </p>
          </div>

          {/* Mobile: Quantity Tabs (Understandable at 1 glance instead of T01-T04) */}
          <div className="md:hidden">
            <div className="grid grid-cols-4 gap-1.5 bg-[#F6F6F7] p-1.5 rounded-xl mb-4">
              {PRICING_TIERS.map((t, idx) => {
                const isSelected = selectedMobileTier === idx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedMobileTier(idx)}
                    className={`py-2.5 px-1 rounded-lg text-[11px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#131E33] text-white'
                        : 'text-dark-charcoal/75 hover:text-soft-black'
                    }`}
                  >
                    {t.shortRange}
                  </button>
                );
              })}
            </div>

            <div
              className={`rounded-2xl p-5 ${
                activeMobileTier.featured
                  ? 'bg-[#131E33] text-white'
                  : 'bg-[#F6F6F7] text-soft-black'
              }`}
            >
              <div className="flex items-baseline justify-between mb-1">
                <span
                  className={`text-xs font-medium ${
                    activeMobileTier.featured ? 'text-white/70' : 'text-[#131E33]'
                  }`}
                >
                  {activeMobileTier.tier}
                </span>
                <span
                  className={`text-xs tabular-nums ${
                    activeMobileTier.featured ? 'text-white/75' : 'text-dark-charcoal/65'
                  }`}
                >
                  {activeMobileTier.leadTime}
                </span>
              </div>

              <h3 className="text-xl font-serif font-medium mb-1">
                {activeMobileTier.title}
              </h3>
              <p className="text-2xl font-medium tabular-nums mb-2">
                {activeMobileTier.range}
              </p>
              <p
                className={`text-xs leading-relaxed mb-5 ${
                  activeMobileTier.featured ? 'text-white/80' : 'text-dark-charcoal/70'
                }`}
              >
                {activeMobileTier.summary}
              </p>

              <div className="space-y-2.5 mb-6 text-xs">
                {activeMobileTier.specs.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <span
                      className={
                        activeMobileTier.featured ? 'text-white/65' : 'text-dark-charcoal/60'
                      }
                    >
                      {spec.key}
                    </span>
                    <span className="font-medium text-right">{spec.val}</span>
                  </div>
                ))}
              </div>

              <a
                href={`https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20am%20inquiring%20about%20${encodeURIComponent(
                  `${activeMobileTier.tier} (${activeMobileTier.title} - ${activeMobileTier.range})`
                )}%20wholesale%20manufacturing.`}
                target="_blank"
                rel="noreferrer"
                className={`h-10 w-full rounded-lg text-xs font-medium transition-colors duration-150 flex items-center justify-center ${
                  activeMobileTier.featured
                    ? 'bg-white text-[#131E33] hover:bg-[#EAEAEF]'
                    : 'bg-[#131E33] text-white hover:bg-[#1C2841]'
                }`}
              >
                Request {activeMobileTier.tier} Quote
              </a>
            </div>
          </div>

          {/* Desktop & Tablet: Clean Uniform Cards */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-colors duration-150 ${
                  tier.featured
                    ? 'bg-[#131E33] text-white'
                    : 'bg-[#F6F6F7] text-soft-black'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span
                      className={`text-xs font-medium ${
                        tier.featured ? 'text-white/70' : 'text-[#131E33]'
                      }`}
                    >
                      {tier.tier}
                    </span>
                    <span
                      className={`text-xs tabular-nums ${
                        tier.featured ? 'text-white/70' : 'text-dark-charcoal/60'
                      }`}
                    >
                      {tier.leadTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-medium mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-2xl font-medium tabular-nums mb-2">
                    {tier.range}
                  </p>
                  <p
                    className={`text-xs leading-relaxed mb-6 ${
                      tier.featured ? 'text-white/75' : 'text-dark-charcoal/70'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <div className="space-y-2.5 mb-7 text-xs">
                    {tier.specs.map((spec) => (
                      <div key={spec.key}>
                        <span
                          className={`block text-[11px] ${
                            tier.featured ? 'text-white/60' : 'text-dark-charcoal/55'
                          }`}
                        >
                          {spec.key}
                        </span>
                        <span className="font-medium leading-snug block">
                          {spec.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={`https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20am%20inquiring%20about%20${encodeURIComponent(
                    `${tier.tier} (${tier.title} - ${tier.range})`
                  )}%20wholesale%20manufacturing.`}
                  target="_blank"
                  rel="noreferrer"
                  className={`h-10 w-full rounded-lg text-xs font-medium transition-colors duration-150 flex items-center justify-center cursor-pointer ${
                    tier.featured
                      ? 'bg-white text-[#131E33] hover:bg-[#EAEAEF]'
                      : 'bg-[#131E33] text-white hover:bg-[#1C2841]'
                  }`}
                >
                  Select {tier.tier}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: WORKSHOP CAPABILITIES (Photo-Led Editorial Grid) */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-8 sm:mb-12 text-center md:text-left mx-auto md:mx-0">
            <p className="text-xs font-medium text-[#131E33] mb-2">
              Capabilities
            </p>
            <h2 className="text-2xl sm:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-tight mb-2.5">
              Workshop Workflow
            </h2>
            <p className="text-sm text-dark-charcoal/70 leading-relaxed">
              Every stage - from cotton braiding and Pantone dyeing to private label finishing and export carton packing - runs in-house.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 sm:gap-y-12">
            {CAPABILITIES.map((cap) => (
              <article key={cap.step} className="flex flex-col">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#F6F6F7] mb-4">
                  <img
                    src={cap.image}
                    alt={cap.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-baseline gap-2.5 mb-1.5">
                  <span className="text-xs font-medium text-[#131E33] tabular-nums">
                    {cap.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-serif font-medium text-soft-black">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-dark-charcoal/75 leading-relaxed">
                  {cap.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TECHNICAL SPECIFICATIONS */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-xs font-medium text-[#131E33] mb-2">
              Materials &amp; Standards
            </p>
            <h2 className="text-2xl sm:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-tight">
              Technical Specifications
            </h2>
          </div>

          {/* Clean Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
            {Object.entries(SPEC_TABS).map(([key, tab]) => {
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`h-10 px-3 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#131E33] text-white'
                      : 'bg-[#F6F6F7] text-dark-charcoal/80 hover:bg-[#EAEAEF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Spec Sheet Table (Clean Key-Value Rows without Nested Cards) */}
          <div className="bg-[#F6F6F7] rounded-2xl p-5 sm:p-8">
            <h3 className="text-lg sm:text-xl font-serif font-medium text-soft-black mb-5">
              {currentSpec.title}
            </h3>

            <div className="space-y-3.5">
              {currentSpec.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 text-xs sm:text-sm py-1.5"
                >
                  <span className="text-dark-charcoal/60 shrink-0">
                    {row.label}
                  </span>
                  <span className="font-medium text-soft-black sm:text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SAMPLE REBATE & SHIPPING */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-14 sm:space-y-18">
          
          {/* Sample Credit Steps */}
          <div>
            <div className="max-w-2xl mb-8 text-center md:text-left mx-auto md:mx-0">
              <p className="text-xs font-medium text-[#131E33] mb-2">
                Risk-Free Evaluation
              </p>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-tight">
                100% Sample Cost Credit
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {REBATE_STEPS.map((item) => (
                <div key={item.step} className="bg-[#F6F6F7] rounded-2xl p-5 sm:p-7">
                  <span className="text-xs font-medium text-[#131E33] tabular-nums block mb-2">
                    {item.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-serif font-medium text-soft-black mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-dark-charcoal/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging & Worldwide Transit */}
          <div>
            <div className="max-w-2xl mb-8 text-center md:text-left mx-auto md:mx-0">
              <p className="text-xs font-medium text-[#131E33] mb-2">
                Fulfillment
              </p>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-tight">
                Packaging &amp; Worldwide Export
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-[#F6F6F7] rounded-2xl p-5 sm:p-7">
                <h3 className="text-lg font-serif font-medium text-soft-black mb-4">
                  Master Carton Standards
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-medium text-soft-black block">
                      Inner Bio-Sleeve
                    </span>
                    <span className="text-dark-charcoal/70">
                      Rolled individually with moisture film and silica gel pack.
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-soft-black block">
                      5-Ply Export Cartons
                    </span>
                    <span className="text-dark-charcoal/70">
                      50 or 100 units per waterproof-lined corrugated box.
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-soft-black block">
                      Custom Markings
                    </span>
                    <span className="text-dark-charcoal/70">
                      Destination labels, EAN/UPC barcodes, weight, and PO codes.
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#F6F6F7] rounded-2xl p-5 sm:p-7">
                <h3 className="text-lg font-serif font-medium text-soft-black mb-4">
                  Export Transit Modes
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-medium text-soft-black block">
                      Express Air Courier (DHL / FedEx)
                    </span>
                    <span className="text-dark-charcoal/70">
                      3 to 5 business days door-to-door with customs tracking.
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-soft-black block">
                      Air Cargo (DAC Airport)
                    </span>
                    <span className="text-dark-charcoal/70">
                      5 to 7 days airport-to-airport for medium bulk volume.
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-soft-black block">
                      Ocean Freight (FOB / CIF Chattogram)
                    </span>
                    <span className="text-dark-charcoal/70">
                      Palletized FCL or LCL containers for large contract orders.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: DIRECT TECH PACK CTA */}
      <section className="py-16 sm:py-24 pb-28 sm:pb-24 bg-[#131E33] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-white tracking-[-0.02em] leading-tight mb-3 sm:mb-4">
            Have a Tech Pack or Reference Design?
          </h2>
          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto mb-8 leading-relaxed">
            Share your sketches, moodboards, or dimensional specs directly with our production desk for feasibility and FOB/CIF quoting within 2 hours.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20have%20a%20tech%20pack%20/%20reference%20design%20to%20discuss%20for%20wholesale%20production."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto h-11 px-7 rounded-lg bg-white hover:bg-[#EAEAEF] text-[#131E33] text-xs font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#131E33]" />
              <span>WhatsApp Workshop</span>
            </a>

            <a
              href="mailto:astmacrame@gmail.com?subject=Wholesale%20OEM%20Manufacturing%20Tech%20Pack"
              className="w-full sm:w-auto h-11 px-7 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-white stroke-[1.6]" />
              <span>Email Tech Pack</span>
            </a>

            <Link
              to="/sample-order"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white underline underline-offset-4 py-2 sm:px-3"
            >
              <span>Order Samples</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SampleWholesale;
