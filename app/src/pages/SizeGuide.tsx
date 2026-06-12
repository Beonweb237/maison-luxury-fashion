import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Ruler } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

gsap.registerPlugin(ScrollTrigger);

const sizeTabs = ['Women', 'Men', 'Shoes', 'Accessories'];

const womenSizes = [
  { size: 'XS', bust: '32-33', waist: '24-25', hip: '34-35' },
  { size: 'S', bust: '34-35', waist: '26-27', hip: '36-37' },
  { size: 'M', bust: '36-37', waist: '28-29', hip: '38-39' },
  { size: 'L', bust: '38-40', waist: '30-32', hip: '40-42' },
  { size: 'XL', bust: '41-43', waist: '33-35', hip: '43-45' },
];

const menSizes = [
  { size: 'S', chest: '36-38', waist: '30-32' },
  { size: 'M', chest: '39-41', waist: '33-35' },
  { size: 'L', chest: '42-44', waist: '36-38' },
  { size: 'XL', chest: '45-47', waist: '39-41' },
  { size: 'XXL', chest: '48-50', waist: '42-44' },
];

const shoeSizes = [
  { us: '6', eu: '36', uk: '3.5' },
  { us: '7', eu: '37', uk: '4.5' },
  { us: '8', eu: '38', uk: '5.5' },
  { us: '9', eu: '39', uk: '6.5' },
  { us: '10', eu: '40', uk: '7.5' },
  { us: '11', eu: '41', uk: '8.5' },
];

const measurementSteps = [
  { num: '01', title: 'Bust', desc: 'Measure around the fullest part of your bust, keeping the tape parallel to the floor.' },
  { num: '02', title: 'Waist', desc: 'Measure around your natural waistline — the narrowest part of your torso.' },
  { num: '03', title: 'Hip', desc: 'Measure around the fullest part of your hips, about 8 inches below your waistline.' },
  { num: '04', title: 'Inseam', desc: 'Measure from the crotch seam to the bottom of your ankle.' },
];

export default function SizeGuide() {
  const [activeTab, setActiveTab] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!stepsRef.current) return;
    const items = stepsRef.current.querySelectorAll('.step-item');
    gsap.from(items, {
      y: 20, opacity: 0, duration: 0.5, stagger: 0.1,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      scrollTrigger: { trigger: stepsRef.current, start: 'top 85%' },
    });
  }, { scope: stepsRef });

  return (
    <div>
      <PageHeader title="Size Guide" subtitle="Find your perfect fit with our comprehensive sizing reference" />

      {/* Measurement Diagram */}
      <section className="container-padding py-16">
        <div className="container-max-width grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="overflow-hidden bg-surface" style={{ aspectRatio: '3/4' }}>
            <img
              src="/size-guide-diagram.jpg"
              alt="Body measurement guide"
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-small font-medium text-gold uppercase tracking-[0.15em]">How to Measure</p>
            <h2 className="font-playfair text-h2 font-medium text-black mt-3">Getting the Right Fit</h2>
            <p className="text-body text-black mt-5 leading-relaxed">
              For the most accurate measurements, use a soft measuring tape and wear fitted clothing
              or undergarments. Keep the tape snug but not tight, and ensure it is parallel to the floor.
            </p>
            <div ref={stepsRef} className="mt-8 space-y-6">
              {measurementSteps.map((step) => (
                <div key={step.num} className="step-item flex gap-4">
                  <span className="flex-shrink-0 w-10 h-10 bg-gold/10 flex items-center justify-center text-small font-medium text-gold">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-body font-medium text-black">{step.title}</h3>
                    <p className="text-small text-muted mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Size Charts */}
      <section className="bg-surface container-padding py-16">
        <div className="container-max-width">
          <div className="flex items-center gap-3 mb-10">
            <Ruler size={24} className="text-gold" />
            <h2 className="font-playfair text-h3 font-medium text-black">Size Charts</h2>
          </div>

          <div className="flex border-b border-border-light mb-8">
            {sizeTabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-6 py-4 text-small font-medium uppercase tracking-wider transition-colors border-b-2 ${
                  activeTab === i ? 'text-black border-gold' : 'text-muted border-transparent hover:text-black'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border-medium">
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">Size</th>
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">Bust (in)</th>
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">Waist (in)</th>
                    <th className="py-3 text-small font-medium uppercase tracking-wider text-muted">Hip (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {womenSizes.map((row) => (
                    <tr key={row.size} className="border-b border-border-light">
                      <td className="py-4 pr-6 text-body font-medium text-black">{row.size}</td>
                      <td className="py-4 pr-6 text-body text-muted">{row.bust}</td>
                      <td className="py-4 pr-6 text-body text-muted">{row.waist}</td>
                      <td className="py-4 text-body text-muted">{row.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 1 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border-medium">
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">Size</th>
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">Chest (in)</th>
                    <th className="py-3 text-small font-medium uppercase tracking-wider text-muted">Waist (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {menSizes.map((row) => (
                    <tr key={row.size} className="border-b border-border-light">
                      <td className="py-4 pr-6 text-body font-medium text-black">{row.size}</td>
                      <td className="py-4 pr-6 text-body text-muted">{row.chest}</td>
                      <td className="py-4 text-body text-muted">{row.waist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 2 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border-medium">
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">US</th>
                    <th className="py-3 pr-6 text-small font-medium uppercase tracking-wider text-muted">EU</th>
                    <th className="py-3 text-small font-medium uppercase tracking-wider text-muted">UK</th>
                  </tr>
                </thead>
                <tbody>
                  {shoeSizes.map((row, i) => (
                    <tr key={i} className="border-b border-border-light">
                      <td className="py-4 pr-6 text-body font-medium text-black">{row.us}</td>
                      <td className="py-4 pr-6 text-body text-muted">{row.eu}</td>
                      <td className="py-4 text-body text-muted">{row.uk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 3 && (
            <div className="text-center py-10">
              <p className="text-body text-muted">
                Accessories are generally one size fits all. For specific sizing inquiries, please contact our Customer Care team.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Fit Tips */}
      <section className="container-padding py-16">
        <div className="container-max-width">
          <h2 className="font-playfair text-h3 font-medium text-black mb-8">Fit Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Tailored Pieces', desc: 'Our blazers and coats are designed with a structured, tailored fit. If you prefer a more relaxed silhouette or plan to layer, we recommend sizing up.' },
              { title: 'Knitwear', desc: 'Cashmere and wool knits have a natural give. They will relax slightly with wear. Choose your true size for the intended fit.' },
              { title: 'Shoes', desc: 'Leather shoes will soften and mold to your foot over time. If between sizes, size up for closed-toe styles.' },
            ].map((tip) => (
              <div key={tip.title} className="border border-border-light p-6">
                <h3 className="text-body font-medium text-black mb-3">{tip.title}</h3>
                <p className="text-small text-muted leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
