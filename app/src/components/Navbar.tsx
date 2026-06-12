import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

const navLinks = [
  { label: 'Shop', path: '/shop' },
  { label: 'Lookbook', path: '/lookbook' },
  { label: 'About', path: '/about' },
  { label: 'Stores', path: '/stores' },
  { label: 'Customer Care', path: '/customer-care' },
];

const secondaryLinks = [
  { label: 'Size Guide', path: '/size-guide' },
  { label: 'Account', path: '/account' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: isTransparent ? 'transparent' : 'rgba(255,255,255,0.95)',
          backdropFilter: isTransparent ? 'none' : 'blur(12px)',
          borderBottom: isTransparent ? 'none' : '1px solid #E8E5E0',
        }}
      >
        <div className="flex items-center justify-between h-16 container-padding">
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 -ml-2 transition-colors hover:text-gold"
            aria-label="Open menu"
          >
            <Menu
              size={20}
              strokeWidth={1.5}
              color={isTransparent ? '#FFFFFF' : '#0A0A0A'}
            />
          </button>

          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 font-playfair text-[22px] font-medium uppercase tracking-[0.15em] select-none"
            style={{ color: isTransparent ? '#FFFFFF' : '#0A0A0A' }}
          >
            MAISON
          </Link>

          <div className="flex items-center gap-5">
            <button className="transition-colors hover:text-gold" aria-label="Search">
              <Search
                size={20}
                strokeWidth={1.5}
                color={isTransparent ? '#FFFFFF' : '#0A0A0A'}
              />
            </button>
            <Link to="/account" className="relative transition-colors hover:text-gold" aria-label="Wishlist">
              <Heart
                size={20}
                strokeWidth={1.5}
                color={isTransparent ? '#FFFFFF' : '#0A0A0A'}
              />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-xsmall flex items-center justify-center rounded-full">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link to="/checkout" className="relative transition-colors hover:text-gold" aria-label="Cart">
              <ShoppingBag
                size={20}
                strokeWidth={1.5}
                color={isTransparent ? '#FFFFFF' : '#0A0A0A'}
              />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-xsmall flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-[4px]"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <div
        className="fixed top-0 left-0 bottom-0 z-[70] bg-white w-full max-w-[380px] transition-transform duration-400 overflow-y-auto"
        style={{
          transform: drawerOpen ? 'translateX(0)' : 'translateX(-100%)',
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-border-light">
          <button onClick={() => setDrawerOpen(false)} className="p-2 -ml-2 hover:text-gold transition-colors" aria-label="Close menu">
            <X size={24} />
          </button>
          <span className="font-playfair text-[18px] font-medium uppercase tracking-[0.15em]">MAISON</span>
          <div className="w-8" />
        </div>

        <nav className="px-6 py-10">
          <ul className="space-y-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`font-geist text-h4 font-medium uppercase tracking-wide transition-colors ${
                      isActive ? 'text-gold' : 'text-black hover:text-gold'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-12 pt-8 border-t border-border-light">
            <ul className="space-y-6">
              {secondaryLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-geist text-small text-muted hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 pt-8 border-t border-border-light">
            <p className="text-xsmall text-muted uppercase tracking-wider mb-4">Follow Us</p>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'Pinterest'].map((social) => (
                <span key={social} className="text-small text-black hover:text-gold transition-colors cursor-pointer">
                  {social}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <p className="text-xsmall text-muted uppercase tracking-wider mb-3">Newsletter</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 text-small bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
              />
              <button className="px-5 py-3 bg-gold text-white text-small font-medium uppercase tracking-wider hover:bg-[#B8975A] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
