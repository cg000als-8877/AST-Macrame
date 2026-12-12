import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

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

const policies = [
  {
    badge: 'Retail Assurance',
    title: 'Doorstep Inspection (COD)',
    content: (
      <>
        <p className="mb-3">
          For retail orders within Bangladesh sent via Cash on Delivery, you have the right to <strong>open and inspect the package in front of the delivery rider</strong> before making payment.
        </p>
        <p>
          If you notice transit damage or an incorrect model at delivery, you may decline acceptance on the spot without penalty.
        </p>
      </>
    )
  },
  {
    badge: 'Handmade Policy',
    title: "Strict No 'Change of Mind' Returns",
    content: (
      <>
        <p className="mb-3">
          Because our macramé accessories are artisanal, handmade items requiring intensive manual knotting, <strong>we do not accept returns, exchanges, or refunds for change of mind or color preference after delivery acceptance</strong>.
        </p>
        <p>
          Our belts use a pin-anywhere weave without fixed holes, adapting easily across waist measurements.
        </p>
      </>
    )
  },
  {
    badge: 'Prompt Claim',
    title: '24-Hour Defect Reporting Window',
    content: (
      <>
        <p className="mb-3">
          In the rare event that a manufacturing defect or incorrect variant was delivered, contact our team within <strong>24 hours</strong> of delivery.
        </p>
        <p>
          Claims submitted after 24 hours of package delivery cannot be accepted under our workshop warranty.
        </p>
      </>
    )
  },
  {
    badge: 'B2B Terms',
    title: 'Wholesale & OEM Custom Orders',
    content: (
      <>
        <p className="mb-3">
          Custom export manufacturing, bespoke color-matched runs, and wholesale orders are non-refundable and non-cancellable once the 50% advance production deposit is received and raw materials are committed.
        </p>
        <p>
          Cargo discrepancies must be reported within <strong>3 business days</strong> of freight receipt with pallet inspection logs and unboxing records.
        </p>
      </>
    )
  }
];

const videoSteps = [
  'Start recording before cutting any tape or breaking the outer courier seal.',
  'Ensure the courier shipping label with tracking ID is clearly legible in the frame.',
  'Keep the recording continuous - no cuts, pauses, fast-forwards, or editing transitions.',
  'Clearly show the belt unwrapped, including the knot weave pattern and alloy buckle.'
];

const Refund = () => {
  useEffect(() => {
    document.title = 'Refund & Return Policy | Inspection & Assurance - AST Macramé';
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
              Transparency &amp; Assurance
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-[-0.02em] text-soft-black leading-[1.1] mb-3 sm:mb-4">
              Refund &amp; Return Policy
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal max-w-xl mx-auto leading-relaxed">
              We stand behind the craftsmanship of our handmade macramé belts. Review our inspection standards, defect protocol, and return rules below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. MANDATORY UNBOXING VIDEO PROTOCOL */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-3xl mx-auto bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 md:p-10">
          <div className="text-center sm:text-left mb-5">
            <p className="text-xs font-medium text-[#C85A32] mb-1.5">
              Essential Rule
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-soft-black tracking-[-0.015em] mb-2">
              Mandatory Unboxing Video Protocol
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal leading-relaxed">
              Required for all defect &amp; transit damage claims. A <strong>single, unedited unboxing video</strong> must accompany any replacement, missing-item, or refund request.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {videoSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 sm:p-5 text-left"
              >
                <span className="text-xs font-medium tabular-nums text-[#C85A32] block mb-1.5">
                  0{idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-dark-charcoal/85 font-normal leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POLICY DETAILS */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <p className="text-xs font-medium text-[#131E33] mb-1.5">
              Policies &amp; Terms
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em]">
              How We Handle Returns &amp; Replacements
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {policies.map((policy, idx) => (
              <div
                key={idx}
                className="bg-[#F6F6F7] rounded-2xl p-6 sm:p-8"
              >
                <div className="text-center sm:text-left mb-4">
                  <p className="text-xs font-medium text-[#C85A32] mb-1">
                    {policy.badge}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-serif font-normal text-soft-black tracking-[-0.015em]">
                    {policy.title}
                  </h3>
                </div>

                <div className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal leading-relaxed">
                  {policy.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLAIM INITIATION BANNER */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-3xl mx-auto bg-[#131E33] text-white rounded-2xl p-7 sm:p-10 text-center">
          <p className="text-xs font-medium text-white/70 mb-2">
            Need to Submit a Claim?
          </p>
          <h2 className="text-xl sm:text-3xl font-serif font-normal text-white tracking-[-0.015em] mb-2.5">
            We Resolve Issues Quickly
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/80 font-normal mb-7 max-w-lg mx-auto leading-relaxed">
            Have your order number and unedited unboxing video ready, and message our dispatch support team on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm sm:max-w-none mx-auto">
            <a
              href="https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20have%20an%20order%20issue%20with%20my%20unboxing%20video."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-white text-[#131E33] px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#F2EDE4] transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Submit Claim via WhatsApp</span>
            </a>
            <a
              href="mailto:astmacrame@gmail.com?subject=Defect%20Claim%20with%20Unboxing%20Video"
              className="w-full sm:w-auto bg-white/10 text-white px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-white/20 transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
              <span>Email Video Link</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Refund;
