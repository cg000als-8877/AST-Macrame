import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  ArrowRight
} from 'lucide-react';

const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const Contact = () => {
  useEffect(() => {
    document.title = "Contact Us | Workshop Inquiries & WhatsApp Support - AST Macramé";
  }, []);

  const contactChannels = [
    {
      badge: "Fastest Response",
      title: "WhatsApp Direct",
      desc: "Instant customer support, sizing consultation, custom order questions, and retail order tracking.",
      actionText: "Chat on WhatsApp",
      actionHref: "https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20have%20an%20inquiry.",
      isWhatsApp: true,
      highlight: true
    },
    {
      badge: "Official & OEM",
      title: "Email Inquiries",
      desc: "Send tech packs, spec sheets, wholesale RFQs, and formal corporate business proposals.",
      actionText: "astmacrame@gmail.com",
      actionHref: "mailto:astmacrame@gmail.com",
      isEmail: true,
      highlight: false
    },
    {
      badge: "Artisan Hub",
      title: "Workshop Facility",
      desc: "Our primary knotting workshop and production facility is located in Chattogram, Bangladesh.",
      actionText: "Chattogram, Bangladesh",
      actionHref: "#",
      isInfo: true,
      highlight: false
    },
    {
      badge: "Bangladesh Time (GMT+6)",
      title: "Operating Hours",
      desc: "Sunday – Thursday: 9:00 AM – 6:00 PM. Weekend & holiday inquiries answered via WhatsApp standby.",
      actionText: "Sun – Thu: 9:00 AM – 6:00 PM",
      actionHref: "#",
      isInfo: true,
      highlight: false
    }
  ];

  return (
    <div className="w-full bg-white min-h-screen pt-20 md:pt-24 pb-28 md:pb-24 selection:bg-[#131E33] selection:text-white">
      
      {/* ========================================================
          MOBILE VIEW (Unslopped, Calm Atelier Layout — PC Untouched)
          ======================================================== */}
      <div className="md:hidden px-4 pt-3 pb-6 space-y-8">
        
        {/* Mobile Hero Header */}
        <header className="text-center pt-1">
          <h1 className="text-3xl font-serif font-normal text-soft-black tracking-[-0.02em] leading-[1.1] mb-3">
            Connect with Our Studio
          </h1>
          <p className="text-sm text-dark-charcoal/75 font-normal leading-relaxed max-w-xs mx-auto">
            Direct communication with our knotting workshop for retail support, samples, and B2B sourcing.
          </p>
        </header>

        {/* Primary Contact Channels */}
        <section className="space-y-2">
          <a
            href="https://wa.me/8801940689061?text=Hello%20AST%20Macrame,%20I%20have%20an%20inquiry."
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-between p-4 rounded-xl bg-[#131E33] text-white hover:bg-[#1C2841] active:scale-[0.99] transition-colors duration-150 cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0 pr-3">
              <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
              <div className="text-left min-w-0">
                <span className="text-sm font-medium text-white block leading-snug">
                  Chat on WhatsApp
                </span>
                <span className="text-xs text-white/75 block mt-0.5 leading-snug">
                  Sizing advice, tracking &amp; wholesale quotes
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-white/75 shrink-0 stroke-[1.5]" />
          </a>

          <a
            href="tel:+8801940689061"
            className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7] hover:bg-[#EAEAEF] active:scale-[0.99] transition-colors duration-150"
          >
            <div className="flex items-center gap-2.5 text-dark-charcoal/70">
              <Phone className="w-4 h-4 text-[#131E33] stroke-[1.6] shrink-0" />
              <span className="text-xs font-medium">Phone</span>
            </div>
            <span className="text-sm font-medium text-soft-black tabular-nums">
              01940-689061
            </span>
          </a>

          <a
            href="mailto:astmacrame@gmail.com?subject=Inquiry%20from%20Website"
            className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7] hover:bg-[#EAEAEF] active:scale-[0.99] transition-colors duration-150"
          >
            <div className="flex items-center gap-2.5 text-dark-charcoal/70 shrink-0">
              <Mail className="w-4 h-4 text-[#131E33] stroke-[1.6] shrink-0" />
              <span className="text-xs font-medium">Email</span>
            </div>
            <span className="text-sm font-medium text-soft-black">
              astmacrame@gmail.com
            </span>
          </a>
        </section>

        {/* Inquiry Routes */}
        <section>
          <h2 className="text-xs font-medium text-[#131E33] mb-2.5 px-1">
            Inquiry Routes
          </h2>

          <div className="space-y-2">
            <a
              href="https://wa.me/8801940689061?text=Hi%20AST%20Macrame,%20I%20have%20a%20question%20about%20a%20retail%20order."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7] hover:bg-[#EAEAEF] transition-colors duration-150 text-left"
            >
              <div className="min-w-0 pr-3">
                <span className="text-[13px] font-medium text-soft-black block">
                  Retail &amp; COD Inquiries
                </span>
                <span className="text-xs text-dark-charcoal/65 block mt-0.5">
                  Order tracking, sizing &amp; doorstep delivery
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-dark-charcoal/45 shrink-0 stroke-[1.5]" />
            </a>

            <Link
              to="/sample-order"
              className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7] hover:bg-[#EAEAEF] transition-colors duration-150 text-left"
            >
              <div className="min-w-0 pr-3">
                <span className="text-[13px] font-medium text-soft-black block">
                  Physical Master Samples
                </span>
                <span className="text-xs text-dark-charcoal/65 block mt-0.5">
                  Evaluate knot density before bulk production
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-dark-charcoal/45 shrink-0 stroke-[1.5]" />
            </Link>

            <a
              href="https://wa.me/8801940689061?text=Hi%20AST%20Macrame,%20I%20would%20like%20to%20request%20a%20wholesale%20manufacturing%20quote."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7] hover:bg-[#EAEAEF] transition-colors duration-150 text-left"
            >
              <div className="min-w-0 pr-3">
                <span className="text-[13px] font-medium text-soft-black block">
                  Wholesale &amp; OEM Sourcing
                </span>
                <span className="text-xs text-dark-charcoal/65 block mt-0.5">
                  100 pcs base MOQ, private label &amp; packaging
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-dark-charcoal/45 shrink-0 stroke-[1.5]" />
            </a>

            <a
              href="https://wa.me/8801940689061?text=Hi%20AST%20Macrame,%20I%20have%20a%20reference%20photo%20/%20custom%20design%20to%20share."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7] hover:bg-[#EAEAEF] transition-colors duration-150 text-left"
            >
              <div className="min-w-0 pr-3">
                <span className="text-[13px] font-medium text-soft-black block">
                  Custom Sketch or Reference
                </span>
                <span className="text-xs text-dark-charcoal/65 block mt-0.5">
                  Share an image for feasibility &amp; cost estimate
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-dark-charcoal/45 shrink-0 stroke-[1.5]" />
            </a>
          </div>
        </section>

        {/* Direct Workshop Leadership */}
        <section>
          <h2 className="text-xs font-medium text-[#131E33] mb-2.5 px-1">
            Workshop Desks
          </h2>

          <div className="space-y-2">
            <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7]">
              <div className="min-w-0 pr-3">
                <span className="text-[13px] font-medium text-soft-black block">
                  Saifuddin Sony
                </span>
                <span className="text-xs text-dark-charcoal/60 block mt-0.5">
                  Founder &amp; Workshop Head
                </span>
              </div>
              <a
                href="mailto:astmacrame@gmail.com?subject=Direct%20Inquiry%20for%20Saifuddin%20Sony"
                className="h-8 px-3.5 rounded-lg bg-white hover:bg-[#EAEAEF] text-soft-black text-xs font-medium shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150"
              >
                <Mail className="w-3.5 h-3.5 text-[#131E33] stroke-[1.6]" />
                <span>Email</span>
              </a>
            </div>

            <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F6F6F7]">
              <div className="min-w-0 pr-3">
                <span className="text-[13px] font-medium text-soft-black block">
                  Arfat Risve
                </span>
                <span className="text-xs text-dark-charcoal/60 block mt-0.5">
                  Export Sales Manager
                </span>
              </div>
              <a
                href="https://wa.me/8801940689061?text=Hello%20Arfat,%20I%20have%20an%20export/wholesale%20inquiry."
                target="_blank"
                rel="noreferrer"
                className="h-8 px-3.5 rounded-lg bg-[#131E33] hover:bg-[#1C2841] text-white text-xs font-medium shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Workshop Details */}
        <section className="bg-[#F6F6F7] rounded-xl p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-4">
            <span className="text-dark-charcoal/60">Location</span>
            <span className="font-medium text-soft-black">Chattogram, Bangladesh</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-dark-charcoal/60">Hours</span>
            <span className="font-medium text-soft-black">Sun to Thu, 9am to 6pm</span>
          </div>
        </section>

        {/* Quiet FAQ Link */}
        <div className="text-center pt-1">
          <p className="text-xs text-dark-charcoal/65 mb-2">
            Questions on delivery, COD, or belt sizing?
          </p>
          <Link
            to="/faq"
            className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#131E33] hover:text-soft-black underline underline-offset-4 transition-colors duration-150"
          >
            <span>Read Frequently Asked Questions</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.6]" />
          </Link>
        </div>

      </div>

      {/* ========================================================
          DESKTOP VIEW (Preserved exactly as is for PC)
          ======================================================== */}
      <div className="hidden md:block">
        {/* 1. HERO SECTION */}
        <section className="relative px-4 sm:px-6 lg:px-12 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#131E33] block mb-2 sm:mb-3">
              GET IN TOUCH WITH OUR WORKSHOP
            </span>
            
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-soft-black mb-3 sm:mb-5 leading-tight">
              Connect with AST Macramé
            </h1>
            
            <p className="text-xs sm:text-base md:text-lg text-dark-charcoal/80 font-light max-w-2xl mx-auto leading-relaxed">
              Whether you are looking for retail support, physical sample evaluation, custom OEM production, or export partnership, our team in Chattogram is ready to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. CHANNELS MATRIX */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#131E33] block mb-1.5 sm:mb-2">
              COMMUNICATION CHANNELS
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-semibold text-soft-black tracking-tight">
              How Can We Assist You?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
            {contactChannels.map((channel, idx) => (
              <div
                key={idx}
                className="bg-[#F6F6F7] rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      channel.highlight 
                        ? 'bg-[#131E33] text-white' 
                        : 'bg-white text-soft-black'
                    }`}>
                      {channel.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-serif font-bold text-soft-black mb-2">
                    {channel.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-dark-charcoal/80 font-normal leading-relaxed mb-6">
                    {channel.desc}
                  </p>
                </div>

                <div className="pt-2">
                  {channel.isWhatsApp ? (
                    <a
                      href={channel.actionHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#1ebd5a] transition-all cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  ) : channel.isEmail ? (
                    <a
                      href={channel.actionHref}
                      className="inline-flex items-center gap-2 bg-soft-black text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#131E33] transition-all cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-white" />
                      <span>astmacrame@gmail.com</span>
                    </a>
                  ) : (
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-soft-black">
                      {channel.actionText}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. DIRECT LEADERSHIP CONTACTS */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#131E33] block mb-1.5 sm:mb-2">
              DIRECT DESKS
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-serif font-semibold text-soft-black tracking-tight">
              Talk Directly to Our Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            
            {/* Founder Card */}
            <div className="bg-[#F6F6F7] rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all">
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-full bg-soft-black text-white flex items-center justify-center font-serif text-lg font-semibold shrink-0">
                    SS
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-soft-black">Saifuddin Sony</h3>
                    <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#131E33] block mt-0.5">Founder &amp; Production Lead</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-light text-dark-charcoal/80 leading-relaxed">
                  Oversees workshop operations, artisan development, and custom belt sample crafting. Contact for strategic partnerships and production feasibility.
                </p>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between text-xs">
                <span className="text-dark-charcoal/60 font-light">Chattogram Workshop</span>
                <a 
                  href="mailto:astmacrame@gmail.com?subject=Direct%20Inquiry%20for%20Saifuddin%20Sony"
                  className="text-[#131E33] hover:text-soft-black font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#131E33]" />
                  <span>Email Founder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Export Manager Card */}
            <div className="bg-[#F6F6F7] rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all">
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#131E33] text-white flex items-center justify-center font-serif text-lg font-semibold shrink-0">
                    AR
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-soft-black">Arfat Risve</h3>
                    <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#131E33] block mt-0.5">Export Sales Manager</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-light text-dark-charcoal/80 leading-relaxed">
                  Coordinates overseas sample orders, container FOB shipments, wholesale pricing tiers, and private-label packaging requirements.
                </p>
              </div>

              <div className="mt-6 pt-3 flex items-center justify-between text-xs">
                <span className="text-dark-charcoal/60 font-light">WhatsApp Direct</span>
                <a 
                  href="https://wa.me/8801940689061?text=Hello%20Arfat,%20I%20have%20an%20export/wholesale%20inquiry."
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#131E33] hover:text-[#25D366] font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Message on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. FAQ & SAMPLE BANNER */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto bg-[#F6F6F7] rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-12 text-center">
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#131E33] block mb-2 sm:mb-3">
            ASSISTANCE &amp; KNOWLEDGE BASE
          </span>
          <h2 className="text-xl sm:text-3xl font-serif font-semibold text-soft-black mb-3">
            Have Questions About Sizing, Dispatch, or MOQs?
          </h2>
          
          <p className="text-xs sm:text-base text-dark-charcoal/80 font-light mb-8 max-w-xl mx-auto leading-relaxed">
            Browse our Frequently Asked Questions for rapid answers on doorstep inspection, pin-anywhere sizing, worldwide courier transit times, and OEM specifications.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center items-center">
            <Link
              to="/faq"
              className="w-full sm:w-auto bg-soft-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] rounded-xl hover:bg-[#131E33] transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Visit FAQ Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/sample-order"
              className="w-full sm:w-auto bg-white text-soft-black px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] rounded-xl hover:bg-stone-100 transition-all"
            >
              Order Sample Belts
            </Link>
          </div>
        </div>
      </section>
      </div>

    </div>
  );
};

export default Contact;
