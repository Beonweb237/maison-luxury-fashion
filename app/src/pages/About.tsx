import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pen, Scissors, Gem, Leaf, Users, Award } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

gsap.registerPlugin(ScrollTrigger);

const craftSteps = [
  { icon: Pen, title: 'Design', desc: 'Each collection begins with inspiration drawn from art, architecture, and the world around us. Our designers sketch, drape, and refine every silhouette until it achieves the perfect balance of form and function.' },
  { icon: Scissors, title: 'Craft', desc: 'Our master artisans bring designs to life using techniques passed down through generations. Every seam, stitch, and finish is executed with precision and care.' },
  { icon: Gem, title: 'Detail', desc: 'From hand-selected buttons to custom linings, no detail is too small. It is these finishing touches that transform a beautiful garment into a MAISON piece.' },
];

const values = [
  { icon: Leaf, title: 'Sustainability', desc: 'We are committed to responsible production, using sustainably sourced materials and minimizing our environmental footprint at every step.' },
  { icon: Users, title: 'Community', desc: 'Our ateliers provide fair wages and safe working conditions. We believe that luxury should never come at the cost of human dignity.' },
  { icon: Award, title: 'Quality', desc: 'We never compromise on materials or craftsmanship. Every piece undergoes rigorous quality control before it reaches your hands.' },
  { icon: Gem, title: 'Heritage', desc: 'Rooted in decades of expertise, we honor traditional techniques while embracing innovation to create timeless modern luxury.' },
];

export default function About() {
  const heritageRef = useRef<HTMLDivElement>(null);
  const craftRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!heritageRef.current) return;
    const els = heritageRef.current.querySelectorAll('.heritage-anim');
    gsap.from(els, {
      y: 20, opacity: 0, duration: 0.6, stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: heritageRef.current, start: 'top 85%' },
    });
  }, { scope: heritageRef });

  useGSAP(() => {
    if (!craftRef.current) return;
    const items = craftRef.current.querySelectorAll('.craft-item');
    gsap.from(items, {
      y: 30, opacity: 0, duration: 0.6, stagger: 0.15,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: craftRef.current, start: 'top 85%' },
    });
  }, { scope: craftRef });

  useGSAP(() => {
    if (!statsRef.current) return;
    const items = statsRef.current.querySelectorAll('.stat-item');
    gsap.from(items, {
      y: 20, opacity: 0, duration: 0.6, stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: statsRef.current, start: 'top 85%' },
    });
  }, { scope: statsRef });

  useGSAP(() => {
    if (!valuesRef.current) return;
    const items = valuesRef.current.querySelectorAll('.value-item');
    gsap.from(items, {
      y: 20, opacity: 0, duration: 0.5, stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: valuesRef.current, start: 'top 85%' },
    });
  }, { scope: valuesRef });

  useGSAP(() => {
    if (!quoteRef.current) return;
    const els = quoteRef.current.querySelectorAll('.quote-anim');
    gsap.from(els, {
      y: 30, opacity: 0, duration: 0.6, stagger: 0.15,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: quoteRef.current, start: 'top 80%' },
    });
  }, { scope: quoteRef });

  return (
    <div>
      <PageHeader title="Our Story" />

      {/* Heritage */}
      <section ref={heritageRef} className="container-padding py-20">
        <div className="container-max-width grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="heritage-anim overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <img src="/about-hero.jpg" alt="MAISON atelier" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div>
            <p className="heritage-anim text-small font-medium text-gold uppercase tracking-[0.15em]">Est. 1998, Milan</p>
            <h2 className="heritage-anim font-playfair text-h2 font-medium text-black mt-3">
              A Legacy of Craft
            </h2>
            <p className="heritage-anim text-body text-black mt-5 leading-[1.7]">
              MAISON was founded with a singular vision: to create clothing that marries the precision
              of Italian tailoring with a modern, global sensibility. What began as a small atelier in
              Milan has grown into an internationally renowned house, yet our commitment to handcrafted
              quality remains unchanged.
            </p>
            <p className="heritage-anim text-body text-black mt-4 leading-[1.7]">
              Each season, our team of artisans, designers, and craftspeople work together to create
              collections that honor our heritage while pushing the boundaries of contemporary fashion.
              The result is clothing that feels both timeless and utterly of the moment.
            </p>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section ref={craftRef} className="bg-surface container-padding py-20">
        <div className="container-max-width">
          <div className="text-center mb-16">
            <p className="text-small font-medium text-gold uppercase tracking-[0.15em]">Our Process</p>
            <h2 className="font-playfair text-h2 font-medium text-black mt-3">The Art of Making</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {craftSteps.map((step) => (
              <div key={step.title} className="craft-item text-center">
                <div className="w-16 h-16 mx-auto flex items-center justify-center border border-gold/30 rounded-full">
                  <step.icon size={28} className="text-gold" />
                </div>
                <h3 className="font-playfair text-h4 font-medium text-black mt-6">{step.title}</h3>
                <p className="text-body text-black mt-3 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Stats */}
      <section ref={statsRef} className="container-padding py-20">
        <div className="container-max-width">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="stat-item text-small font-medium text-gold uppercase tracking-[0.15em]">Sustainability</p>
              <h2 className="stat-item font-playfair text-h2 font-medium text-black mt-3">
                Fashion with Integrity
              </h2>
              <p className="stat-item text-body text-black mt-5 leading-[1.7]">
                We believe that true luxury must be responsible. From sustainably sourced materials
                to ethical production practices, we are committed to reducing our environmental impact
                while maintaining the highest standards of quality.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-8">
              {[
                { value: '100%', label: 'Sustainable Materials' },
                { value: '26+', label: 'Years of Heritage' },
                { value: '5', label: 'Global Boutiques' },
              ].map((stat) => (
                <div key={stat.label} className="stat-item text-center">
                  <p className="font-playfair text-h2 font-medium text-gold">{stat.value}</p>
                  <p className="text-xsmall text-muted mt-2 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div className="stat-item overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <img src="/about-craft.jpg" alt="Craftsmanship" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="stat-item overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <img src="/about-materials.jpg" alt="Materials" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section ref={quoteRef} className="bg-black container-padding py-24">
        <div className="container-max-width text-center max-w-[800px] mx-auto">
          <p className="quote-anim font-playfair text-h2 font-medium text-white leading-relaxed">
            &ldquo;Luxury is not about excess. It is about the considered details — the weight of a fabric,
            the precision of a cut, the timelessness of a silhouette.&rdquo;
          </p>
          <p className="quote-anim text-small text-gold mt-8 uppercase tracking-[0.15em]">
            — Elena Rossi, Creative Director
          </p>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="container-padding py-20">
        <div className="container-max-width">
          <div className="text-center mb-16">
            <p className="text-small font-medium text-gold uppercase tracking-[0.15em]">Our Principles</p>
            <h2 className="font-playfair text-h2 font-medium text-black mt-3">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((val) => (
              <div key={val.title} className="value-item">
                <val.icon size={24} className="text-gold mb-4" />
                <h3 className="font-playfair text-h4 font-medium text-black">{val.title}</h3>
                <p className="text-body text-black mt-3 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
