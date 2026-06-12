import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Star } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { stores } from '@/data/stores';

gsap.registerPlugin(ScrollTrigger);

export default function Stores() {
  const [selectedStore, setSelectedStore] = useState(stores[0]);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll('.store-card');
    gsap.from(items, {
      y: 20, opacity: 0, duration: 0.5, stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: listRef.current, start: 'top 85%' },
    });
  }, { scope: listRef });

  return (
    <div>
      <PageHeader title="Our Boutiques" subtitle="Visit us in person for a truly personalized experience" />

      <div className="container-padding py-10">
        <div className="container-max-width grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Store List */}
          <div className="lg:col-span-2">
            <div ref={listRef} className="space-y-4 lg:max-h-[70vh] lg:overflow-y-auto lg:pr-2">
              {stores.map((store) => (
                <button
                  key={store.id}
                  onClick={() => setSelectedStore(store)}
                  className={`store-card w-full text-left p-6 border transition-all ${
                    selectedStore.id === store.id
                      ? 'border-black bg-white shadow-card'
                      : 'border-border-light bg-surface hover:border-border-medium'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-surface flex-shrink-0 overflow-hidden">
                      <img
                        src="/store-exterior.jpg"
                        alt={store.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="font-playfair text-h4 font-medium text-black">{store.name}</h3>
                      <p className="text-small text-muted mt-1">{store.address}</p>
                      <p className="text-xsmall text-muted">{store.city}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border-light space-y-2">
                    <div className="flex items-center gap-2 text-xsmall text-muted">
                      <Clock size={14} />
                      <span>{store.hours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xsmall text-muted">
                      <Phone size={14} />
                      <span>{store.phone}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-3">
            <div className="relative bg-surface border border-border-light overflow-hidden" style={{ minHeight: '500px' }}>
              <img
                src="/store-interior.jpg"
                alt="Boutique interior"
                className="w-full h-full object-cover absolute inset-0 opacity-40"
              />
              <div className="relative z-10 p-8 flex flex-col items-center justify-center h-full min-h-[500px] text-center">
                <MapPin size={40} className="text-gold mb-4" />
                <h3 className="font-playfair text-h3 font-medium text-black">{selectedStore.name}</h3>
                <p className="text-body text-muted mt-2">{selectedStore.address}, {selectedStore.city}</p>
                <div className="mt-6 space-y-2 text-small text-muted">
                  <p className="flex items-center justify-center gap-2">
                    <Clock size={16} /> {selectedStore.hours}
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Phone size={16} /> {selectedStore.phone}
                  </p>
                </div>
                <div className="mt-6">
                  <p className="text-xsmall font-medium text-black uppercase tracking-wider mb-3">Services</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {selectedStore.services.map((service) => (
                      <span key={service} className="flex items-center gap-1 px-3 py-1.5 bg-white border border-border-light text-xsmall text-black">
                        <Star size={12} className="text-gold" />
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
