import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Truck, CreditCard, ShieldCheck, Tag, Minus, Plus, Trash2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { useCart } from '@/context/CartContext';

const steps = ['Shipping', 'Payment', 'Confirmation'];

export default function Checkout() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [shippingData, setShippingData] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', postalCode: '', country: 'US', phone: '', method: 'standard',
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '', expiry: '', cvv: '', nameOnCard: '',
  });

  const shippingCost = shippingData.method === 'express' ? 25 : totalPrice > 500 ? 0 : 15;
  const discount = promoApplied ? Math.round(totalPrice * 0.1) : 0;
  const finalTotal = totalPrice + shippingCost - discount;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(1);
    window.scrollTo(0, 0);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = `MA-${Date.now().toString().slice(-6)}`;
    setOrderId(newOrderId);
    setCurrentStep(2);
    clearCart();
    window.scrollTo(0, 0);
  };

  const applyPromo = () => {
    if (promoCode.toLowerCase() === 'welcome10') {
      setPromoApplied(true);
    }
  };

  if (items.length === 0 && currentStep < 2) {
    return (
      <div>
        <PageHeader title="Checkout" />
        <div className="container-padding py-20 text-center">
          <div className="max-w-md mx-auto">
            <h2 className="font-playfair text-h3 font-medium text-black">Your Cart is Empty</h2>
            <p className="text-body text-muted mt-3">Add items to your cart to proceed with checkout.</p>
            <Link to="/shop" className="inline-block mt-6 px-10 py-3.5 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Checkout" />

      <div className="container-padding py-10">
        <div className="container-max-width grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex items-center mb-10">
              {steps.map((step, i) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 flex items-center justify-center text-xsmall font-medium ${
                        i < currentStep
                          ? 'bg-success text-white'
                          : i === currentStep
                          ? 'bg-black text-white'
                          : 'bg-surface text-muted border border-border-medium'
                      }`}
                    >
                      {i < currentStep ? <Check size={16} /> : i + 1}
                    </div>
                    <span className={`text-xsmall mt-2 ${i === currentStep ? 'text-black font-medium' : 'text-muted'}`}>
                      {step}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-4 ${i < currentStep ? 'bg-success' : 'bg-border-light'}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Shipping */}
            {currentStep === 0 && (
              <form onSubmit={handleShippingSubmit} className="space-y-5">
                <h2 className="font-playfair text-h3 font-medium text-black mb-6">Shipping Information</h2>
                <div>
                  <label className="block text-small font-medium text-black mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={shippingData.email}
                    onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                    className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-medium text-black mb-2">First Name</label>
                    <input
                      type="text"
                      required
                      value={shippingData.firstName}
                      onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Last Name</label>
                    <input
                      type="text"
                      required
                      value={shippingData.lastName}
                      onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-small font-medium text-black mb-2">Address</label>
                  <input
                    type="text"
                    required
                    value={shippingData.address}
                    onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                    className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-small font-medium text-black mb-2">City</label>
                    <input
                      type="text"
                      required
                      value={shippingData.city}
                      onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={shippingData.postalCode}
                      onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Country</label>
                    <select
                      value={shippingData.country}
                      onChange={(e) => setShippingData({ ...shippingData, country: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    >
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="FR">France</option>
                      <option value="IT">Italy</option>
                      <option value="JP">Japan</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-small font-medium text-black mb-2">Phone</label>
                  <input
                    type="tel"
                    required
                    value={shippingData.phone}
                    onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                    className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                  />
                </div>

                <div className="mt-8">
                  <h3 className="text-body font-medium text-black mb-4">Shipping Method</h3>
                  <div className="space-y-3">
                    <label className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                      shippingData.method === 'standard' ? 'border-black bg-white' : 'border-border-light bg-surface'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          shippingData.method === 'standard' ? 'border-black' : 'border-border-medium'
                        }`}>
                          {shippingData.method === 'standard' && <span className="w-2 h-2 rounded-full bg-black" />}
                        </span>
                        <div>
                          <p className="text-body font-medium text-black">Standard Shipping</p>
                          <p className="text-xsmall text-muted">5-7 business days</p>
                        </div>
                      </div>
                      <span className="text-body font-medium text-black">
                        {totalPrice > 500 ? 'Free' : '$15.00'}
                      </span>
                    </label>
                    <label className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                      shippingData.method === 'express' ? 'border-black bg-white' : 'border-border-light bg-surface'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          shippingData.method === 'express' ? 'border-black' : 'border-border-medium'
                        }`}>
                          {shippingData.method === 'express' && <span className="w-2 h-2 rounded-full bg-black" />}
                        </span>
                        <div>
                          <p className="text-body font-medium text-black flex items-center gap-2">
                            <Truck size={16} />
                            Express Shipping
                          </p>
                          <p className="text-xsmall text-muted">2-3 business days</p>
                        </div>
                      </div>
                      <span className="text-body font-medium text-black">$25.00</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 py-4 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] active:scale-[0.98] transition-all"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {/* Step 2: Payment */}
            {currentStep === 1 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-5">
                <h2 className="font-playfair text-h3 font-medium text-black mb-6">Payment</h2>

                <div className="flex items-center gap-4 p-4 bg-surface mb-6">
                  <button type="button" onClick={() => setCurrentStep(0)} className="text-xsmall text-gold uppercase tracking-wider hover:underline">
                    Edit Shipping
                  </button>
                  <span className="text-muted">|</span>
                  <p className="text-small text-muted">
                    {shippingData.firstName} {shippingData.lastName}, {shippingData.address}, {shippingData.city}
                  </p>
                </div>

                <div>
                  <label className="block text-small font-medium text-black mb-2 flex items-center gap-2">
                    <CreditCard size={16} />
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                    className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-small font-medium text-black mb-2">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={paymentData.expiry}
                      onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-small font-medium text-black mb-2">CVV</label>
                    <input
                      type="text"
                      required
                      placeholder="123"
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-small font-medium text-black mb-2">Name on Card</label>
                  <input
                    type="text"
                    required
                    value={paymentData.nameOnCard}
                    onChange={(e) => setPaymentData({ ...paymentData, nameOnCard: e.target.value })}
                    className="w-full px-4 py-3 text-body bg-surface border border-border-light focus:border-gold focus:outline-none focus:ring-[3px] focus:ring-gold/15 transition-colors"
                  />
                </div>

                <div className="flex items-center gap-2 mt-4 p-4 bg-success/5">
                  <ShieldCheck size={18} className="text-success" />
                  <p className="text-xsmall text-success">Your payment information is securely encrypted</p>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 py-4 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] active:scale-[0.98] transition-all"
                >
                  Place Order — ${finalTotal.toLocaleString()}
                </button>
              </form>
            )}

            {/* Step 3: Confirmation */}
            {currentStep === 2 && (
              <div className="text-center py-10">
                <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center mb-6">
                  <Check size={32} className="text-success" />
                </div>
                <h2 className="font-playfair text-h2 font-medium text-black">Thank You</h2>
                <p className="text-body text-muted mt-3">Your order has been placed successfully.</p>
                <p className="text-h4 font-medium text-black mt-6">Order #{orderId}</p>
                <p className="text-small text-muted mt-2">
                  A confirmation email has been sent to {shippingData.email}
                </p>
                <div className="mt-10 p-6 bg-surface max-w-md mx-auto">
                  <h3 className="text-body font-medium text-black mb-4">Order Summary</h3>
                  <div className="space-y-2 text-small text-muted">
                    <div className="flex justify-between"><span>Subtotal</span><span>${totalPrice.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span></div>
                    {discount > 0 && <div className="flex justify-between text-success"><span>Discount</span><span>-${discount}</span></div>}
                    <div className="flex justify-between pt-3 border-t border-border-light text-body font-medium text-black">
                      <span>Total</span><span>${finalTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/shop"
                  className="inline-block mt-8 px-10 py-3.5 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>

          {/* Cart Sidebar */}
          {currentStep < 2 && (
            <aside className="lg:col-span-1">
              <div className="lg:sticky lg:top-24 bg-surface p-6">
                <h3 className="text-body font-medium text-black mb-4">Order Summary</h3>
                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-20 bg-white flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-small font-medium text-black truncate">{item.name}</p>
                        <p className="text-xsmall text-muted">{item.color} / {item.size}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-border-light">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center hover:bg-white transition-colors">
                              <Minus size={12} />
                            </button>
                            <span className="w-7 h-7 flex items-center justify-center text-xsmall">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center hover:bg-white transition-colors">
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-small text-black">${(item.price * item.quantity).toLocaleString()}</span>
                            <button onClick={() => removeItem(item.id)} className="text-muted hover:text-error transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo code */}
                <div className="mt-6 pt-4 border-t border-border-light">
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                      <input
                        type="text"
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 text-small bg-white border border-border-light focus:border-gold focus:outline-none"
                      />
                    </div>
                    <button
                      onClick={applyPromo}
                      className="px-4 py-2.5 border border-black text-small font-medium uppercase hover:bg-black hover:text-white transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promoApplied && <p className="text-xsmall text-success mt-2">Promo code applied: 10% off</p>}
                </div>

                {/* Totals */}
                <div className="mt-6 pt-4 border-t border-border-light space-y-2">
                  <div className="flex justify-between text-small text-muted">
                    <span>Subtotal</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-small text-muted">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-small text-success">
                      <span>Discount</span>
                      <span>-${discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-body font-medium text-black pt-3 border-t border-border-light">
                    <span>Total</span>
                    <span>${finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
