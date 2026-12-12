import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingCart, Building2, Phone } from 'lucide-react';
import { useCartWishlist } from '../context/CartWishlistContext';

const BeltIcon = ({ className = "w-5 h-5", strokeWidth = 1.65 }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {/* Buckle Frame */}
    <rect x="2.5" y="6" width="7" height="12" rx="2" />
    {/* Buckle Prong */}
    <line x1="2.5" y1="12" x2="8" y2="12" />
    {/* Keeper Loop */}
    <line x1="12.5" y1="6.5" x2="12.5" y2="17.5" />
    {/* Strap */}
    <path d="M9.5 8h11a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-11" />
    {/* Eyelet Hole */}
    <circle cx="17.5" cy="12" r="0.8" fill="currentColor" />
  </svg>
);

const BottomNav = () => {
  const location = useLocation();
  const { totalCartQuantity, setIsCartOpen } = useCartWishlist();
  const [isOverFooter, setIsOverFooter] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  React.useEffect(() => {
    const checkModal = () => {
      setIsModalOpen(document.body.classList.contains('modal-open'));
    };

    checkModal();

    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOverFooter(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05
      }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [location.pathname]);

  if (isModalOpen) return null;

  const isHomeActive = location.pathname === '/';
  const isProductsActive = ['/products', '/gallery', '/collection', '/all-products'].includes(location.pathname);
  const isWholesaleActive = ['/sample-wholesale', '/wholesale', '/production', '/b2b'].includes(location.pathname);
  const isContactActive = ['/contact', '/support'].includes(location.pathname);

  // Dynamic colors based on footer visibility (high-contrast Terracotta active state)
  const navBgFill = isOverFooter ? '#FFFFFF' : '#131E33';
  const navStroke = 'transparent';
  const iconInactiveClass = isOverFooter
    ? 'text-[#131E33]/50 group-hover:text-[#131E33]/80'
    : 'text-white/55 group-hover:text-white/85';
  const iconActiveClass = isOverFooter ? 'text-[#C85A32]' : 'text-[#EB7D55]';
  const textInactiveClass = isOverFooter
    ? 'text-[#131E33]/50 group-hover:text-[#131E33]/80 font-medium'
    : 'text-white/55 group-hover:text-white/85 font-medium';
  const textActiveClass = isOverFooter
    ? 'text-[#C85A32] font-bold'
    : 'text-[#EB7D55] font-bold';
  const cartLabelClass = isOverFooter ? 'text-[#131E33]/85 font-semibold' : 'text-white/90 font-semibold';

  return (
    <>
      {/* Progressive Gradient Blur Under Mobile Bottom Nav */}
      <div 
        aria-hidden="true" 
        className="mobile-bottom-nav-gradient-blur"
      />

      <div 
        data-mobile-bottom-nav
        className="mobile-bottom-nav-container block sm:hidden fixed bottom-3 inset-x-0 mx-auto w-[92%] max-w-[390px] z-50 pointer-events-auto select-none transition-all duration-300"
      >
        <div className="relative w-full h-[56px] flex items-center justify-center">
          
          {/* Pill Container SVG with adaptive background fill */}
          <svg
            viewBox="0 0 400 56"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full transition-all duration-300"
          >
            <path
              d="M 28 0 L 164 0 C 175 0, 183 24, 200 24 C 217 24, 225 0, 236 0 L 372 0 A 28 28 0 0 1 400 28 A 28 28 0 0 1 372 56 L 28 56 A 28 28 0 0 1 0 28 A 28 28 0 0 1 28 0 Z"
              fill={navBgFill}
              stroke={navStroke}
              strokeWidth={isOverFooter ? 1 : 0}
              vectorEffect="non-scaling-stroke"
              className="transition-colors duration-300"
            />
          </svg>

          {/* Elevated Center Cart Button */}
          <div className="absolute -top-[18px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className={`relative w-10 h-10 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer group active:scale-95 ${
                isOverFooter 
                  ? 'bg-[#223354] text-white hover:bg-[#2c4068]' 
                  : 'bg-[#F2EDE4] text-[#131E33] hover:bg-[#eae4d8]'
              }`}
              aria-label="Open Cart"
            >
              <ShoppingCart className={`w-[18px] h-[18px] stroke-[2] group-hover:scale-105 transition-transform ${isOverFooter ? 'text-white' : 'text-[#131E33]'}`} />
              
              {/* Dynamic Cart Badge */}
              <span className={`absolute -top-1 -right-1 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center ${
                isOverFooter 
                  ? 'bg-white text-[#131E33]' 
                  : 'bg-[#131E33] text-white'
              }`}>
                {totalCartQuantity || 0}
              </span>
            </button>
          </div>

          {/* 5 Navigation Columns */}
          <nav className="relative z-20 grid grid-cols-5 w-full h-full items-center px-1.5">
            
            {/* 1. HOME */}
            <Link
              to="/"
              className="flex flex-col items-center justify-center gap-1.5 h-full group active:scale-95 transition-transform"
            >
              <Home className={`w-5 h-5 transition-colors duration-200 ${isHomeActive ? `${iconActiveClass} stroke-[2.15]` : `${iconInactiveClass} stroke-[1.65]`}`} />
              <span className={`text-[8.5px] uppercase tracking-[0.08em] leading-none transition-colors duration-200 ${isHomeActive ? textActiveClass : textInactiveClass}`}>
                HOME
              </span>
            </Link>

            {/* 2. PRODUCTS */}
            <Link
              to="/products"
              className="flex flex-col items-center justify-center gap-1.5 h-full group active:scale-95 transition-transform"
            >
              <BeltIcon
                strokeWidth={isProductsActive ? 2.15 : 1.65}
                className={`w-5 h-5 transition-colors duration-200 ${isProductsActive ? iconActiveClass : iconInactiveClass}`}
              />
              <span className={`text-[8.5px] uppercase tracking-[0.08em] leading-none transition-colors duration-200 ${isProductsActive ? textActiveClass : textInactiveClass}`}>
                PRODUCTS
              </span>
            </Link>

            {/* 3. CART (Center Column Label) */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex flex-col items-center justify-end h-full pb-[11px] group active:scale-95 transition-transform cursor-pointer"
            >
              <span className={`text-[8.5px] uppercase tracking-[0.08em] leading-none transition-colors duration-200 ${cartLabelClass}`}>
                CART
              </span>
            </button>

            {/* 4. WHOLESALE */}
            <Link
              to="/sample-wholesale"
              className="flex flex-col items-center justify-center gap-1.5 h-full group active:scale-95 transition-transform"
            >
              <Building2 className={`w-5 h-5 transition-colors duration-200 ${isWholesaleActive ? `${iconActiveClass} stroke-[2.15]` : `${iconInactiveClass} stroke-[1.65]`}`} />
              <span className={`text-[8.5px] uppercase tracking-[0.08em] leading-none transition-colors duration-200 ${isWholesaleActive ? textActiveClass : textInactiveClass}`}>
                WHOLESALE
              </span>
            </Link>

            {/* 5. CONTACT */}
            <Link
              to="/contact"
              className="flex flex-col items-center justify-center gap-1.5 h-full group active:scale-95 transition-transform"
            >
              <Phone className={`w-5 h-5 transition-colors duration-200 ${isContactActive ? `${iconActiveClass} stroke-[2.15]` : `${iconInactiveClass} stroke-[1.65]`}`} />
              <span className={`text-[8.5px] uppercase tracking-[0.08em] leading-none transition-colors duration-200 ${isContactActive ? textActiveClass : textInactiveClass}`}>
                CONTACT
              </span>
            </Link>

          </nav>

        </div>
      </div>
    </>
  );
};

export default BottomNav;



