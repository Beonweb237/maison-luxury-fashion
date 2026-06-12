import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHeader from '@/components/PageHeader';
import { lookbookItems } from '@/data/lookbook';
import { products } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export default function Lookbook() {
  const gridRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!featuredRef.current) return;
    const els = featuredRef.current.querySelectorAll('.featured-anim');
    gsap.from(els, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: featuredRef.current, start: 'top 80%' },
    });
  }, { scope: featuredRef });

  useGSAP(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll('.lookbook-item');
    gsap.from(items, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
    });
  }, { scope: gridRef });

  return (
    <div>
      <PageHeader
        title="Lookbook"
        subtitle="Spring/Summer 2026 Collection"
      />

      {/* Featured Hero */}
      <section
        ref={featuredRef}
        className="relative w-full min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden"
      >
        <img
          src="/lookbook-1.jpg"
          alt="Featured look"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-6">
          <p className="featured-anim text-small font-medium text-gold uppercase tracking-[0.15em]">
            Featured Look
          </p>
          <h2 className="featured-anim font-playfair text-h1 font-medium text-white mt-4">
            The Palazzo Collection
          </h2>
          <p className="featured-anim text-body text-white/80 mt-4 max-w-[500px] mx-auto">
            Elegance meets architectural beauty in our newest collection, inspired by the grand
            palazzos of Italy.
          </p>
          <Link
            to="/shop"
            className="featured-anim inline-block mt-8 px-10 py-3.5 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] transition-colors"
          >
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="container-padding py-20">
        <div className="container-max-width">
          <div ref={gridRef} className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {lookbookItems.map((item, index) => {
              const relatedProducts = item.productIds
                .map((id) => products.find((p) => p.id === id))
                .filter(Boolean);

              return (
                <div
                  key={item.id}
                  className="lookbook-item group relative overflow-hidden break-inside-avoid"
                  style={{ marginBottom: '24px' }}
                >
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: index % 3 === 1 ? '3/4' : '4/5' }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03]"
                      style={{ transitionTimingFunction: 'cubic-bezier(0.215, 0.61, 0.355, 1)' }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-playfair text-h3 font-medium text-white text-center">
                        {item.title}
                      </h3>
                      <p className="text-small text-white/80 mt-2 text-center px-6">{item.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4 justify-center px-4">
                        {relatedProducts.map((rp) =>
                          rp ? (
                            <Link
                              key={rp.id}
                              to={`/shop/${rp.slug}`}
                              className="px-4 py-2 bg-white text-black text-xsmall font-medium uppercase hover:bg-gold hover:text-white transition-colors"
                            >
                              {rp.name}
                            </Link>
                          ) : null
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
