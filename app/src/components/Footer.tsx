import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';

const customerCareLinks = [
  { label: 'Contact', path: '/customer-care' },
  { label: 'Shipping', path: '/customer-care' },
  { label: 'Returns', path: '/customer-care' },
  { label: 'Size Guide', path: '/size-guide' },
  { label: 'FAQ', path: '/customer-care' },
];

const companyLinks = [
  { label: 'About', path: '/about' },
  { label: 'Stores', path: '/stores' },
  { label: 'Careers', path: '/about' },
  { label: 'Sustainability', path: '/about' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-padding pt-20 pb-12">
        <div className="container-max-width grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div>
            <span className="font-playfair text-[28px] font-medium text-gold tracking-[0.1em]">MAISON</span>
            <p className="mt-4 text-small text-muted leading-relaxed">
              Where heritage craftsmanship meets contemporary design. Elevated essentials for the modern wardrobe.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-muted hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted hover:text-gold transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-small font-medium uppercase tracking-[0.1em] mb-6">Customer Care</h4>
            <ul className="space-y-3">
              {customerCareLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-small text-muted hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-small font-medium uppercase tracking-[0.1em] mb-6">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-small text-muted hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-small font-medium uppercase tracking-[0.1em] mb-6">Newsletter</h4>
            <p className="text-small text-muted mb-4">
              Subscribe for exclusive updates and early access to new collections.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 text-small bg-white/10 border border-border-medium text-white placeholder-muted focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
              />
              <button className="px-5 py-3 bg-gold text-white text-small font-medium uppercase tracking-wider hover:bg-[#B8975A] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="container-max-width mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xsmall text-muted">
              &copy; {new Date().getFullYear()} MAISON. All rights reserved.
              {' '}&mdash;{' '}
              <a
                href="https://www.beonweb.cm/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Powered by Beonweb
              </a>
            </p>
            <div className="flex items-center gap-3">
              {['Visa', 'MC', 'Amex', 'PayPal', 'Apple Pay'].map((method) => (
                <span key={method} className="text-xsmall text-muted/60 bg-white/5 px-2 py-1 rounded">
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
