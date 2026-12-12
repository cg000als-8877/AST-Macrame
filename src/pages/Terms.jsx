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

const termSections = [
  {
    badge: 'Craftsmanship Standard',
    title: 'Handmade Artisan Variations',
    content: (
      <>
        <p className="mb-3">
          By purchasing from AST Macramé, the customer acknowledges that all our belts and accessories are <strong>100% handcrafted</strong>.
        </p>
        <p>
          Minor variances in color shade, knot tension, slight length differences (±1 to 2 cm), and natural cotton fiber textures are authentic characteristics of genuine macramé work and <strong>do not constitute a manufacturing defect</strong>.
        </p>
      </>
    )
  },
  {
    badge: 'Verification & Security',
    title: 'Order Acceptance & Service Terms',
    content: (
      <>
        <p className="mb-3">
          We reserve the right to refuse service, hold unverified Cash on Delivery (COD) dispatches, or cancel orders if fraudulent activity, repeated delivery refusal history, or unreachable contact details are identified.
        </p>
        <p>
          Orders are confirmed once contact verification is completed via WhatsApp or phone call from our dispatch team.
        </p>
      </>
    )
  },
  {
    badge: 'Copyright Protection',
    title: 'Intellectual Property & Media',
    content: (
      <>
        <p className="mb-3">
          All proprietary belt knotting patterns, original studio photography, lifestyle imagery, logos, typography, and written descriptions on this website belong exclusively to AST Macramé.
        </p>
        <p>
          Unauthorized commercial replication, re-hosting, scraping, or distribution of our media assets is prohibited.
        </p>
      </>
    )
  },
  {
    badge: 'Legal Recourse',
    title: 'Limitation of Liability',
    content: (
      <>
        <p className="mb-3">
          AST Macramé is not liable for indirect, incidental, or consequential damages resulting from product handling, wear and tear, incorrect washing, or transit delays caused by third-party couriers.
        </p>
        <p>
          Our maximum legal liability in any circumstance is limited to the net purchase value of the individual item in question.
        </p>
      </>
    )
  },
  {
    badge: 'Commercial Agreements',
    title: 'B2B Wholesale & OEM Contracts',
    content: (
      <>
        <p className="mb-3">
          For international wholesale, export shipments, and OEM private label contracts, signed Proforma Invoices (PI) and sales contracts supersede retail website terms.
        </p>
        <p>
          Production schedules, 50% deposit structures, custom lab dips, and quality tolerance standards are governed by the specific commercial agreement between both parties.
        </p>
      </>
    )
  }
];

const Terms = () => {
  useEffect(() => {
    document.title = 'Terms & Conditions | Handmade Policies & Wholesale Terms - AST Macramé';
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
              Legal &amp; Workshop Policies
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-[-0.02em] text-soft-black leading-[1.1] mb-3 sm:mb-4">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal max-w-xl mx-auto leading-relaxed">
              By purchasing an accessory, ordering evaluation samples, or entering into an export manufacturing contract, you agree to the following terms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. TERMS SECTIONS */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-5">
          {termSections.map((section, idx) => (
            <div
              key={idx}
              className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8"
            >
              <div className="text-center sm:text-left mb-4">
                <p className="text-xs font-medium text-[#C85A32] mb-1">
                  {section.badge}
                </p>
                <h2 className="text-xl sm:text-2xl font-serif font-normal text-soft-black tracking-[-0.015em]">
                  {section.title}
                </h2>
              </div>

              <div className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal leading-relaxed">
                {section.content}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ASSISTANCE BANNER */}
      <section className="px-4 sm:px-6 lg:px-12 pb-4">
        <div className="max-w-3xl mx-auto bg-[#131E33] text-white rounded-2xl p-7 sm:p-10 text-center">
          <p className="text-xs font-medium text-white/70 mb-2">
            Policy Assistance
          </p>
          <h2 className="text-xl sm:text-3xl font-serif font-normal text-white tracking-[-0.015em] mb-2.5">
            Need Clarification on Our Terms?
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/80 font-normal mb-7 max-w-lg mx-auto leading-relaxed">
            Our team is available to answer questions regarding custom contract terms, sample agreements, or doorstep inspection rights.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm sm:max-w-none mx-auto">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white text-[#131E33] px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <span>Contact Workshop Desk</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <a
              href="https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20have%20a%20question%20about%20your%20terms."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-white/10 text-white px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-white/20 transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Terms;
