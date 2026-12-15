import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingCart, Building2, Phone } from 'lucide-react';
import { useCartWishlist } from '../context/CartWishlistContext';

const BeltIcon = ({ className = 'w-[19px] h-[19px]', strokeWidth = 1.6 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="7" width="6.5" height="10" rx="1.8" />
    <line x1="3" y1="12" x2="7.5" y2="12" />
    <line x1="12.25" y1="7" x2="12.25" y2="17" />
    <path d="M9.5 8.5h10a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-10" />
    <circle cx="17" cy="12" r="0.7" fill="currentColor" />
  </svg>
);

const NAV_HEIGHT = 58;
const PILL_RADIUS = NAV_HEIGHT / 2;

const buildNotchPillPath = (width) => {
  const w = Math.max(width, 280);
  const cx = w / 2;
  const r = PILL_RADIUS;
  return [
    `M ${r} 0`,
    `L ${cx - 44} 0`,
    `C ${cx - 25} 0, ${cx - 24} 26, ${cx} 26`,
    `C ${cx + 24} 26, ${cx + 25} 0, ${cx + 44} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w - r} ${NAV_HEIGHT}`,
    `L ${r} ${NAV_HEIGHT}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    'Z',
  ].join(' ');
};

const BottomNav = () => {
  const location = useLocation();
  const { totalCartQuantity, setIsCartOpen } = useCartWishlist();
  const [isOverFooter, setIsOverFooter] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [barWidth, setBarWidth] = React.useState(360);
  const containerRef = React.useRef(null);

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
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const updateWidth = () => {
      const next = Math.round(el.getBoundingClientRect().width);
      if (next > 0) setBarWidth(next);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isModalOpen]);

  React.useEffect(() => {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOverFooter(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05,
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

  const navBgFill = isOverFooter ? '#FFFFFF' : '#131E33';
  const iconInactiveClass = isOverFooter
    ? 'text-[#131E33]/55 group-hover:text-[#131E33]/85'
    : 'text-white/60 group-hover:text-white/90';
  const iconActiveClass = isOverFooter ? 'text-[#C85A32]' : 'text-[#EB7D55]';
  const textInactiveClass = isOverFooter
    ? 'text-[#131E33]/55 group-hover:text-[#131E33]/85 font-medium'
    : 'text-white/60 group-hover:text-white/90 font-medium';
  const textActiveClass = isOverFooter
    ? 'text-[#C85A32] font-semibold'
    : 'text-[#EB7D55] font-semibold';
  const cartLabelClass = isOverFooter ? 'text-[#131E33]/90 font-medium' : 'text-white/90 font-medium';

  const labelClass = 'text-[10px] tracking-[0.01em] leading-none transition-colors duration-200';
  const sideTabClass =
    'flex flex-col items-center justify-end pb-[9px] gap-[5px] h-full group active:scale-95 transition-transform';

  return (
    <>
      {/* Progressive Gradient Blur Under Mobile Bottom Nav */}
      <div aria-hidden="true" className="mobile-bottom-nav-gradient-blur" />

      <div
        data-mobile-bottom-nav
        className="mobile-bottom-nav-container block sm:hidden fixed bottom-3 inset-x-0 mx-auto w-[92%] max-w-[390px] z-50 pointer-events-auto select-none transition-all duration-300"
      >
        <div ref={containerRef} className="relative w-full h-[58px] flex items-center justify-center">
          {/* True 1:1 Pill SVG with rounded semicircles & smooth center cradle */}
          <svg
            viewBox={`0 0 ${barWidth} ${NAV_HEIGHT}`}
            className="absolute inset-0 w-full h-full transition-colors duration-300"
            aria-hidden="true"
          >
            <path
              d={buildNotchPillPath(barWidth)}
              fill={navBgFill}
              className="transition-colors duration-300"
            />
          </svg>

          {/* Elevated Center Cart Button */}
          <div className="absolute -top-[18px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className={`relative w-[42px] h-[42px] rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer group active:scale-95 ${
                isOverFooter
                  ? 'bg-[#223354] text-white hover:bg-[#2c4068]'
                  : 'bg-[#F2EDE4] text-[#131E33] hover:bg-[#eae4d8]'
              }`}
              aria-label="Open Cart"
            >
              <ShoppingCart
                className={`w-[18px] h-[18px] stroke-[1.85] group-hover:scale-105 transition-transform ${
                  isOverFooter ? 'text-white' : 'text-[#131E33]'
                }`}
              />

              {/* Dynamic Cart Badge */}
              <span
                className={`absolute -top-0.5 -right-0.5 text-[9.5px] font-semibold tabular-nums min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center ${
                  isOverFooter ? 'bg-white text-[#131E33]' : 'bg-[#131E33] text-white'
                }`}
              >
                {totalCartQuantity || 0}
              </span>
            </button>
          </div>

          {/* 5 Navigation Columns with uniform baseline */}
          <nav className="relative z-20 grid grid-cols-5 w-full h-full items-end px-2">
            <Link to="/" className={sideTabClass}>
              <Home
                strokeWidth={isHomeActive ? 1.95 : 1.6}
                className={`w-[19px] h-[19px] transition-colors duration-200 ${
                  isHomeActive ? iconActiveClass : iconInactiveClass
                }`}
              />
              <span className={`${labelClass} ${isHomeActive ? textActiveClass : textInactiveClass}`}>
                Home
              </span>
            </Link>

            <Link to="/products" className={sideTabClass}>
              <BeltIcon
                strokeWidth={isProductsActive ? 1.95 : 1.6}
                className={`w-[19px] h-[19px] transition-colors duration-200 ${
                  isProductsActive ? iconActiveClass : iconInactiveClass
                }`}
              />
              <span className={`${labelClass} ${isProductsActive ? textActiveClass : textInactiveClass}`}>
                Products
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex flex-col items-center justify-end h-full pb-[9px] group active:scale-95 transition-transform cursor-pointer"
            >
              <span className={`${labelClass} ${cartLabelClass}`}>Cart</span>
            </button>

            <Link to="/sample-wholesale" className={sideTabClass}>
              <Building2
                strokeWidth={isWholesaleActive ? 1.95 : 1.6}
                className={`w-[19px] h-[19px] transition-colors duration-200 ${
                  isWholesaleActive ? iconActiveClass : iconInactiveClass
                }`}
              />
              <span className={`${labelClass} ${isWholesaleActive ? textActiveClass : textInactiveClass}`}>
                Wholesale
              </span>
            </Link>

            <Link to="/contact" className={sideTabClass}>
              <Phone
                strokeWidth={isContactActive ? 1.95 : 1.6}
                className={`w-[19px] h-[19px] transition-colors duration-200 ${
                  isContactActive ? iconActiveClass : iconInactiveClass
                }`}
              />
              <span className={`${labelClass} ${isContactActive ? textActiveClass : textInactiveClass}`}>
                Contact
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
};

export default BottomNav;
