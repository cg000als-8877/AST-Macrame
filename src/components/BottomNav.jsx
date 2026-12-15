import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, Building2, Phone } from 'lucide-react';
import { useCartWishlist } from '../context/CartWishlistContext';

const BeltIcon = ({ className = 'w-[17px] h-[17px]', strokeWidth = 1.65 }) => (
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
    <rect x="3" y="7" width="6.5" height="10" rx="1.75" />
    <line x1="3" y1="12" x2="7.5" y2="12" />
    <line x1="12.25" y1="7" x2="12.25" y2="17" />
    <path d="M9.5 8.5h10a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-10" />
    <circle cx="17" cy="12" r="0.7" fill="currentColor" />
  </svg>
);

const NAV_ITEMS = [
  {
    key: 'home',
    label: 'Home',
    to: '/',
    icon: Home,
    isMatch: (path) => path === '/',
  },
  {
    key: 'products',
    label: 'Products',
    to: '/products',
    icon: BeltIcon,
    isMatch: (path) => ['/products', '/gallery', '/collection', '/all-products'].includes(path),
  },
  {
    key: 'wholesale',
    label: 'Wholesale',
    to: '/sample-wholesale',
    icon: Building2,
    isMatch: (path) => ['/sample-wholesale', '/wholesale', '/production', '/b2b'].includes(path),
  },
  {
    key: 'contact',
    label: 'Contact',
    to: '/contact',
    icon: Phone,
    isMatch: (path) => ['/contact', '/support'].includes(path),
  },
];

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
        threshold: 0.05,
      }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [location.pathname]);

  if (isModalOpen) return null;

  const hasItems = totalCartQuantity > 0;

  // Tonal contrast against light pages (#131E33 dock) vs dark #131E33 footer (#FAF8F5 dock)
  const dockBg = isOverFooter ? 'bg-[#FAF8F5]' : 'bg-[#131E33]';
  const activePillBg = isOverFooter ? 'bg-white' : 'bg-[#1C2841]';
  const activeText = isOverFooter ? 'text-[#C85A32]' : 'text-[#EB7D55]';
  const inactiveText = isOverFooter
    ? 'text-[#131E33]/55 hover:text-[#131E33]/85'
    : 'text-white/60 hover:text-white/90';

  const cartButtonClasses = hasItems
    ? 'bg-[#C85A32] text-white px-4 gap-1.5'
    : isOverFooter
      ? 'bg-[#FAF8F5] text-[#131E33] w-[52px]'
      : 'bg-[#131E33] text-white w-[52px]';

  return (
    <>
      {/* Progressive Gradient Blur Under Mobile Bottom Nav */}
      <div aria-hidden="true" className="mobile-bottom-nav-gradient-blur" />

      <div
        data-mobile-bottom-nav
        className="mobile-bottom-nav-container block sm:hidden fixed bottom-3 inset-x-0 mx-auto w-[92%] max-w-[400px] z-50 pointer-events-auto select-none"
      >
        <div className="flex items-center gap-2">
          {/* Left Navigation Dock (Clean 4-destination capsule, zero notch cutout) */}
          <nav
            aria-label="Mobile navigation"
            className={`flex-1 grid grid-cols-4 items-center h-[52px] p-1 rounded-full transition-colors duration-300 ${dockBg}`}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.isMatch(location.pathname);

              return (
                <Link
                  key={item.key}
                  to={item.to}
                  className={`relative h-full rounded-full flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform duration-150 ${
                    isActive ? activeText : inactiveText
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobileBottomNavActive"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-full transition-colors duration-300 ${activePillBg}`}
                    />
                  )}
                  <Icon
                    strokeWidth={isActive ? 2 : 1.65}
                    className="relative z-10 w-[17px] h-[17px] transition-colors duration-200"
                  />
                  <span
                    className={`relative z-10 text-[10px] leading-none tracking-normal transition-colors duration-200 ${
                      isActive ? 'font-medium' : 'font-normal'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Detached Smart Cart Pill (Quiet icon when empty; Terracotta counter pill when items > 0) */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={hasItems ? `Open cart (${totalCartQuantity} items)` : 'Open cart'}
            className={`shrink-0 h-[52px] rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-all duration-300 ${cartButtonClasses}`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {hasItems && (
              <span className="text-xs font-medium tabular-nums leading-none">
                {totalCartQuantity}
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default BottomNav;
