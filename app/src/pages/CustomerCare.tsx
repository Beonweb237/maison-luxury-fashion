import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Mail, Truck, RotateCcw, Phone, Send } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { faqData } from '@/data/faq';

export default function CustomerCare() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (key: string) => setOpenFaq((prev) => (prev === key ? null : key));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <PageHeader title="Customer Care" subtitle="We are here to help you with any questions or concerns" />

      {/* Info Cards */}
      <section className="container-padding py-16">
        <div className="container-max-width grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: 'Shipping', desc: 'Free standard shipping on orders over $500. Express and international options available.', link: '/customer-care', linkText: 'Learn more' },
            { icon: RotateCcw, title: 'Returns', desc: '30-day return policy on full-price items. 14-day store credit for sale items.', link: '/customer-care', linkText: 'Return policy' },
            { icon: Phone, title: 'Contact', desc: 'Reach our team via phone, email, or the contact form below. We respond within 24 hours.', link: '#contact', linkText: 'Contact us' },
          ].map((card) => (
            <div key={card.title} className="bg-surface p-8 text-center">
              <card.icon size={28} className="mx-auto text-gold mb-4" />
              <h3 className="font-playfair text-h4 font-medium text-black">{card.title}</h3>
              <p className="text-body text-muted mt-3 leading-relaxed">{card.desc}</p>
              <Link to={card.link} className="inline-block mt-4 text-small text-gold uppercase tracking-wider hover:underline">
                {card.linkText}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="container-padding pb-20">
        <div className="container-max-width grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* FAQ Accordion */}
          <div>
            <h2 className="font-playfair text-h3 font-medium text-black mb-8">Frequently Asked Questions</h2>
            <div className="space-y-0">
              {faqData.map((category) => (
                <div key={category.name}>
                  <h3 className="text-small font-medium text-muted uppercase tracking-wider mt-8 mb-4">{category.name}</h3>
                  <div className="border-t border-border-light">
                    {category.items.map((item, idx) => {
                      const key = `${category.name}-${idx}`;
                      const isOpen = openFaq === key;
                      return (
                        <div key={key} className="border-b border-border-light">
                          <button
                            onClick={() => toggleFaq(key)}
                            className="flex items-center justify-between w-full py-5 text-left"
                          >
                            <span className="text-body font-medium text-black pr-4">{item.question}</span>
                            <ChevronDown
                              size={18}
                              className={`text-muted flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            />
                          </button>
                          <div
                            className="overflow-hidden transition-all duration-300"
                            style={{ maxHeight: isOpen ? '300px' : '0', opacity: isOpen ? 1 : 0 }}
                          >
                            <p className="pb-5 text-body text-muted leading-relaxed">{item.answer}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div id="contact">
            <h2 className="font-playfair text-h3 font-medium text-black mb-8">Get in Touch</h2>
            <div className="bg-surface p-8">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-12 h-12 mx-auto bg-success/10 rounded-full flex items-center justify-center mb-4">
                    <Send size={20} className="text-success" />
                  </div>
                  <h3 className="font-playfair text-h4 font-medium text-black">Message Sent</h3>
                  <p className="text-body text-muted mt-2">Thank you for reaching out. We will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] active:scale-[0.98] transition-all"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <Mail size={18} className="text-gold" />
              <span className="text-body text-black">care@maison.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
