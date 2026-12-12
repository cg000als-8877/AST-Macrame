import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1];

const privacySections = [
  {
    badge: 'Information We Hold',
    title: 'Data We Collect',
    content: (
      <>
        <p className="mb-3">
          When you place an order for retail belts, evaluate physical samples, or submit a custom wholesale RFQ, we collect necessary contact information including your <strong>name, phone number, shipping address, and optional email address</strong>.
        </p>
        <p>
          We do not collect, process, or store sensitive credit card numbers or banking passwords on our platform.
        </p>
      </>
    )
  },
  {
    badge: 'Our Commitment',
    title: 'Zero-Data Selling Guarantee',
    content: (
      <>
        <p className="mb-3">
          Your privacy is non-negotiable. <strong>We will never sell, rent, license, or trade your personal information or purchasing history to third-party advertisers, data aggregators, or marketing brokers.</strong>
        </p>
        <p>
          Your records exist solely inside our protected workshop order management infrastructure.
        </p>
      </>
    )
  },
  {
    badge: 'Operational Need',
    title: 'Courier & Logistics Partners',
    content: (
      <>
        <p className="mb-3">
          To ensure rapid doorstep delivery across Bangladesh and worldwide air freight, your name, contact phone number, and destination address are shared strictly with contracted courier partners (e.g. Steadfast, Paperfly, DHL, FedEx).
        </p>
        <p>
          These logistics partners are restricted from using your data for any purpose other than route dispatch and package handover.
        </p>
      </>
    )
  },
  {
    badge: 'Direct Contact',
    title: 'Customer Communications',
    content: (
      <>
        <p className="mb-3">
          When you submit an order, you receive transactional updates regarding verification, tracking consignment numbers, and delivery schedules via phone call, WhatsApp, or email.
        </p>
        <p>
          We do not send unsolicited marketing spam. You may request deletion or correction of your contact records at any time.
        </p>
      </>
    )
  }
];

const Privacy = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | Data Protection & Customer Trust - AST Macramé';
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
              Data Security &amp; Trust
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-[-0.02em] text-soft-black leading-[1.1] mb-3 sm:mb-4">
              Privacy &amp; Data Policy
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal max-w-xl mx-auto leading-relaxed">
              We respect your privacy and manage customer order records with transparent ethical and logistical security standards.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. TRANSPARENT DATA PRINCIPLES */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <p className="text-xs font-medium text-[#131E33] mb-1.5">
              How We Safeguard Your Information
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-soft-black tracking-[-0.02em]">
              Transparent Data Principles
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {privacySections.map((section, idx) => (
              <div
                key={idx}
                className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8"
              >
                <div className="text-center sm:text-left mb-4">
                  <p className="text-xs font-medium text-[#C85A32] mb-1">
                    {section.badge}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-serif font-normal text-soft-black tracking-[-0.015em]">
                    {section.title}
                  </h3>
                </div>

                <div className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal leading-relaxed">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRIVACY DESK CONTACT */}
      <section className="px-4 sm:px-6 lg:px-12 pb-4">
        <div className="max-w-3xl mx-auto bg-[#F6F6F7] rounded-2xl p-7 sm:p-10 text-center">
          <p className="text-xs font-medium text-[#C85A32] mb-2">
            Data Records Request
          </p>
          <h2 className="text-xl sm:text-3xl font-serif font-normal text-soft-black tracking-[-0.015em] mb-2.5">
            Have a Privacy or Data Removal Request?
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-dark-charcoal/80 font-normal mb-7 max-w-lg mx-auto leading-relaxed">
            To update your contact record or request removal of past customer logs, email our data administrator directly.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm sm:max-w-none mx-auto">
            <a
              href="mailto:astmacrame@gmail.com?subject=Privacy%20and%20Data%20Request"
              className="w-full sm:w-auto bg-[#131E33] text-white px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-soft-black transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
              <span>Contact Data Desk</span>
            </a>
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white text-soft-black px-7 py-3.5 text-xs sm:text-sm font-medium rounded-xl hover:bg-[#EAEAEF] transition-colors duration-200 inline-flex items-center justify-center gap-2"
            >
              <span>General Inquiries</span>
              <ArrowRight className="w-4 h-4 text-dark-charcoal/60" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Privacy;
