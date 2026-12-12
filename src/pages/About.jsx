import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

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

const craftPillars = [
  {
    tag: 'Pure Craftsmanship',
    title: '100% Handcrafted Precision',
    desc: 'Every diamond pattern is individually braided by skilled artisans under standardized tension. No machine can replicate the natural pin-anywhere flexibility of genuine macramé.'
  },
  {
    tag: 'Social Responsibility',
    title: 'Ethical Fair-Wage Workshop',
    desc: 'Our Chattogram workshop fosters dignified working conditions, transparent wages, and continuous artisan skill training, honoring Bangladesh’s textile legacy.'
  },
  {
    tag: 'Global Standard',
    title: 'Export & OEM Ready',
    desc: 'From indie boutique collections to multi-thousand piece private label runs, we deliver standardized QC, custom Pantone dyeing, and express worldwide freight.'
  }
];

const highlights = [
  { label: 'Founded', value: 'January 2026' },
  { label: 'Workshop Location', value: 'Chattogram, Bangladesh' },
  { label: 'Primary Material', value: '100% Combed Natural Cotton' },
  { label: 'Hardware Standard', value: 'Cast Anti-Rust Zinc Alloy' },
  { label: 'MOQ for Wholesale', value: 'Starting at 100 pcs' },
  { label: 'Worldwide Sampling', value: 'Express Door-to-Door Dispatch' }
];

const About = () => {
  useEffect(() => {
    document.title = 'About Us | Heritage & Ethical Artisan Mission - AST Macramé';
  }, []);

  return (
    <div className="w-full bg-white text-soft-black min-h-screen pt-[76px] sm:pt-[84px] md:pt-[104px] pb-20 md:pb-24 selection:bg-[#131E33] selection:text-white">

      {/* 1. HERO HEADER */}
      <section className="px-4 sm:px-6 lg:px-12 py-10 sm:py-14 md:py-16 bg-[#F6F6F7]">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <p className="text-xs font-medium text-[#C85A32] mb-2">
              Our Story &amp; Artisan Purpose
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-[-0.02em] text-soft-black leading-[1.1] mb-3 sm:mb-4">
              Handmade Heritage, Modern Accessory Craft
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal max-w-xl mx-auto leading-relaxed">
              Founded in Chattogram, Bangladesh, AST is an artisanal workshop crafting 100% natural cotton macramé belts that unite hand-knotted heritage with modern durability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. THREE PILLARS */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <p className="text-xs font-medium text-[#C85A32] mb-1.5">
              Why We Exist
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em]">
              The Three Pillars of AST
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {craftPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-7 flex flex-col justify-between text-center md:text-left"
              >
                <div>
                  <span className="text-xs font-medium text-[#131E33] block mb-2.5">
                    {pillar.tag}
                  </span>
                  <h3 className="text-lg font-serif font-normal text-soft-black mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-dark-charcoal/80 font-normal leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STORY & WORKSHOP STANDARDS */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">

            <div className="lg:col-span-7">
              <div className="text-center lg:text-left mb-5 sm:mb-6">
                <p className="text-xs font-medium text-[#C85A32] mb-2">
                  Chattogram, Bangladesh
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-tight">
                  Mastering a Single Craft to Perfection
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal leading-relaxed">
                <p>
                  In a market crowded with fast-fashion synthetic belts that peel, crack, and end up in landfills within months, AST chose a deliberate, patient alternative.
                </p>
                <p>
                  By focusing exclusively on 100% natural cotton macramé accessories, our artisans refine tension balance, knot uniformity, and edge finishing. The result is a belt that moves with the wearer and withstands daily wear year after year.
                </p>
                <p>
                  Today, we serve retail customers across Bangladesh with open-box Cash on Delivery and partner with international apparel labels for low-MOQ private label manufacturing.
                </p>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  to="/products"
                  className="bg-[#131E33] text-white px-6 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-soft-black transition-colors duration-200 inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Belts</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/sample-wholesale"
                  className="bg-white text-soft-black px-6 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 text-center"
                >
                  Wholesale &amp; Private Label
                </Link>
              </div>
            </div>

            {/* Right Column: Flat Factsheet Table */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8">
              <div className="text-center lg:text-left mb-5">
                <p className="text-xs font-medium text-[#C85A32] mb-1">
                  Factsheet &amp; Credentials
                </p>
                <h3 className="font-serif font-normal text-xl text-soft-black">
                  Workshop Standards
                </h3>
              </div>

              <div className="space-y-2.5">
                {highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-3 bg-[#F6F6F7] rounded-xl flex items-center justify-between gap-3 text-xs sm:text-sm"
                  >
                    <span className="text-dark-charcoal/70 font-normal">{item.label}</span>
                    <span className="font-medium text-soft-black text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP & TEAM */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <p className="text-xs font-medium text-[#C85A32] mb-1.5">
              The Workshop Team
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em]">
              Leadership &amp; Export Managers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Saifuddin Sony */}
            <div className="bg-[#F6F6F7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="text-center md:text-left">
                <p className="text-xs font-medium text-[#131E33] mb-1">
                  Founder &amp; Production Lead
                </p>
                <h3 className="text-xl font-serif font-normal text-soft-black mb-2.5">
                  Saifuddin Sony
                </h3>
                <p className="text-xs sm:text-sm font-normal text-dark-charcoal/80 leading-relaxed">
                  Directing the artisanal production line, standardizing weave tension tolerances, and driving the long-term vision to preserve authentic handmade craftsmanship.
                </p>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between text-xs">
                <span className="text-dark-charcoal/65">Based in Chattogram</span>
                <a
                  href="mailto:astmacrame@gmail.com?subject=Inquiry%20for%20Saifuddin%20Sony"
                  className="text-[#131E33] hover:text-soft-black font-medium inline-flex items-center gap-1.5 transition-colors duration-200"
                >
                  <span>Contact Founder</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Arfat Risve */}
            <div className="bg-[#F6F6F7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="text-center md:text-left">
                <p className="text-xs font-medium text-[#C85A32] mb-1">
                  Export Sales Manager
                </p>
                <h3 className="text-xl font-serif font-normal text-soft-black mb-2.5">
                  Arfat Risve
                </h3>
                <p className="text-xs sm:text-sm font-normal text-dark-charcoal/80 leading-relaxed">
                  Leading international client communication, sample development coordination, FOB export logistics, and OEM private label contracts for overseas buyers.
                </p>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between text-xs">
                <span className="text-dark-charcoal/65">International Inquiries</span>
                <a
                  href="https://wa.me/8801940689061?text=Hello%20Arfat,%20I%20would%20like%20to%20discuss%20an%20export%20inquiry."
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#131E33] hover:text-soft-black font-medium inline-flex items-center gap-1.5 transition-colors duration-200"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PARTNERSHIP CTA */}
      <section className="px-4 sm:px-6 lg:px-12 pb-4">
        <div className="max-w-5xl mx-auto py-12 sm:py-16 px-6 sm:px-10 bg-[#131E33] text-white rounded-2xl text-center">
          <p className="text-xs font-medium text-white/70 mb-2">
            Ready to Collaborate?
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-white tracking-[-0.02em] mb-3">
            Discover the AST Macramé Standard
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/80 font-normal mb-7 sm:mb-9 max-w-xl mx-auto leading-relaxed">
            Order physical sample belts for your design studio review or explore our retail collection today.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm sm:max-w-none mx-auto">
            <Link
              to="/sample-order"
              className="w-full sm:w-auto bg-white text-[#131E33] px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <span>Order Sample Belts</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>

            <a
              href="https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20am%20interested%20in%20collaborating."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-white/10 text-white px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-white/20 transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
