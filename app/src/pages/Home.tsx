import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const heroSlides = [
  {
    image: '/hero-1.jpg',
    headline: 'The Iconic Collection',
    subtitle: 'Discover the pieces that transcend seasons',
  },
  {
    image: '/hero-2.jpg',
    headline: 'Define Your Presence',
    subtitle: 'Elevated essentials for the modern wardrobe',
  },
  {
    image: '/hero-3.jpg',
    headline: 'Milan After Dark',
    subtitle: 'Autumn / Winter 2025 — Now Available',
  },
];

const categories = [
  { name: 'Women', image: '/cat-women.jpg', path: '/shop?category=women' },
  { name: 'Men', image: '/cat-men.jpg', path: '/shop?category=men' },
  { name: 'Accessories', image: '/cat-accessories.jpg', path: '/shop?category=accessories' },
];

const newArrivals = products.slice(0, 8);

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const arrivalsRef = useRef<HTMLDivElement>(null);
  const editorialRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  useGSAP(() => {
    if (!featuredRef.current) return;
    const cards = featuredRef.current.querySelectorAll('.category-card');
    gsap.from(cards, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: featuredRef.current,
        start: 'top 85%',
      },
    });
  }, { scope: featuredRef });

  useGSAP(() => {
    if (!arrivalsRef.current) return;
    const cards = arrivalsRef.current.querySelectorAll('.product-card-item');
    gsap.from(cards, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
      scrollTrigger: {
        trigger: arrivalsRef.current,
        start: 'top 85%',
      },
    });
  }, { scope: arrivalsRef });

  useGSAP(() => {
    if (!editorialRef.current) return;
    const els = editorialRef.current.querySelectorAll('.editorial-anim');
    gsap.from(els, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.15,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: editorialRef.current,
        start: 'top 80%',
      },
    });
  }, { scope: editorialRef });

  useGSAP(() => {
    if (!brandRef.current) return;
    const img = brandRef.current.querySelector('.brand-img');
    const textEls = brandRef.current.querySelectorAll('.brand-text');
    if (img) {
      gsap.from(img, {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: { trigger: brandRef.current, start: 'top 85%' },
      });
    }
    gsap.from(textEls, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: brandRef.current, start: 'top 85%' },
    });
  }, { scope: brandRef });

  useGSAP(() => {
    if (!newsletterRef.current) return;
    const els = newsletterRef.current.querySelectorAll('.newsletter-anim');
    gsap.from(els, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: {
        trigger: newsletterRef.current,
        start: 'top 85%',
      },
    });
  }, { scope: newsletterRef });

  return (
    <div>
      {/* Hero Carousel */}
      <section ref={heroRef} className="relative w-full min-h-[100dvh] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-[600ms]"
            style={{
              opacity: currentSlide === index ? 1 : 0,
              transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
              zIndex: currentSlide === index ? 1 : 0,
            }}
          >
            <img
              src={slide.image}
              alt={slide.headline}
              className="w-full h-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to right, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)',
              }}
            />
          </div>
        ))}

        <div className="absolute bottom-[15vh] left-0 right-0 z-10 container-padding">
          <div className="max-w-[600px]">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className="transition-all duration-[800ms]"
                style={{
                  opacity: currentSlide === index ? 1 : 0,
                  transform: currentSlide === index ? 'translateY(0)' : 'translateY(40px)',
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  display: currentSlide === index ? 'block' : 'none',
                }}
              >
                <h1
                  className="font-playfair text-hero font-medium text-white"
                  style={{ textShadow: '0 2px 40px rgba(0,0,0,0.4)' }}
                >
                  {slide.headline}
                </h1>
                <p className="mt-4 text-body text-white/85">{slide.subtitle}</p>
                <Link
                  to="/shop"
                  className="inline-block mt-8 px-10 py-3.5 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] active:scale-[0.98] transition-all duration-250"
                >
                  Shop the Collection
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: currentSlide === index ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                transform: currentSlide === index ? 'scale(1.2)' : 'scale(1)',
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section ref={featuredRef} className="bg-white py-24 container-padding">
        <div className="container-max-width">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-h2 font-medium text-black">Explore</h2>
            <p className="mt-2 text-body text-muted">Curated collections for every moment</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={cat.path}
                className="category-card group relative overflow-hidden block"
                style={{ aspectRatio: '3/4' }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03]"
                  style={{ transitionTimingFunction: 'cubic-bezier(0.215, 0.61, 0.355, 1)' }}
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 60%)',
                  }}
                />
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-playfair text-h3 font-medium text-white">{cat.name}</h3>
                  <span className="inline-block mt-2 text-small text-white/80 uppercase tracking-wider border-b border-transparent group-hover:border-white transition-all duration-250">
                    Explore
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section ref={arrivalsRef} className="bg-surface py-24 container-padding">
        <div className="container-max-width">
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-playfair text-h2 font-medium text-black">New Arrivals</h2>
            <Link
              to="/shop?sort=newest"
              className="text-small font-medium text-black uppercase tracking-wider hover:text-gold transition-colors"
            >
              View All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <div key={product.id} className="product-card-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Collection */}
      <section
        ref={editorialRef}
        className="relative w-full min-h-[50vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden"
      >
        <img
          src="/lookbook-4.jpg"
          alt="The Atelier Collection"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center max-w-[700px] px-6">
          <p className="editorial-anim text-small font-medium text-gold uppercase tracking-[0.15em]">
            Autumn / Winter 2025
          </p>
          <h2 className="editorial-anim font-playfair text-h1 font-medium text-white mt-4">
            The Atelier Collection
          </h2>
          <p className="editorial-anim text-body text-white/80 mt-5">
            Where heritage craftsmanship meets contemporary design. Each piece is meticulously constructed
            in our Milan atelier, using only the finest materials sourced from Europe&apos;s most renowned mills.
          </p>
          <Link
            to="/shop"
            className="editorial-anim inline-block mt-8 px-10 py-3.5 border border-gold text-gold text-small font-medium uppercase tracking-[0.08em] hover:bg-gold hover:text-white transition-all duration-250"
          >
            Discover the Collection
          </Link>
        </div>
      </section>

      {/* Brand Story */}
      <section ref={brandRef} className="bg-white py-24 container-padding">
        <div className="container-max-width grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="brand-img overflow-hidden" style={{ aspectRatio: '4/5' }}>
            <img
              src="/about-hero.jpg"
              alt="MAISON atelier"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="brand-text text-small font-medium text-gold uppercase tracking-[0.15em]">
              Our Story
            </p>
            <h2 className="brand-text font-playfair text-h2 font-medium text-black mt-3">
              Crafted with Intention
            </h2>
            <p className="brand-text text-body text-black mt-5 leading-[1.7]">
              Founded in Milan in 1998, MAISON has always stood at the intersection of heritage
              craftsmanship and modern luxury. Every garment that leaves our atelier carries decades
              of expertise, from the careful selection of materials to the final stitch. We believe
              that true luxury lies not in excess, but in the considered details — the weight of a
              fabric, the precision of a cut, the timelessness of a silhouette. Our commitment to
              quality is matched only by our dedication to responsible production, ensuring that beauty
              and integrity go hand in hand.
            </p>
            <Link
              to="/about"
              className="brand-text inline-block mt-7 text-small font-medium text-black uppercase tracking-wider hover:text-gold transition-colors"
            >
              Learn More About MAISON &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section ref={newsletterRef} className="bg-black py-24 container-padding">
        <div className="container-max-width text-center max-w-[600px] mx-auto">
          <h2 className="newsletter-anim font-playfair text-h2 font-medium text-white">
            Join the MAISON World
          </h2>
          <p className="newsletter-anim text-body text-white/70 mt-4">
            Be the first to discover new collections, exclusive offers, and stories from the atelier.
          </p>
          <div className="newsletter-anim flex flex-col sm:flex-row gap-0 mt-8 max-w-[480px] mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3.5 text-small bg-white/10 border border-white/20 text-white placeholder-muted focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
            />
            <button className="px-8 py-3.5 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] transition-colors">
              Subscribe
            </button>
          </div>
          <p className="newsletter-anim text-xsmall text-muted mt-4">
            By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
}
