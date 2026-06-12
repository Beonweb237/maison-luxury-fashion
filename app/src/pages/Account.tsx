import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Heart, MapPin, Settings, ChevronRight, Trash2, Plus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { useWishlist } from '@/context/WishlistContext';
import { products } from '@/data/products';

const accountTabs = [
  { label: 'Orders', icon: Package },
  { label: 'Wishlist', icon: Heart },
  { label: 'Addresses', icon: MapPin },
  { label: 'Preferences', icon: Settings },
];

const mockOrders = [
  { id: 'MA-2025-001', date: '2025-03-15', items: ['Blazer Noir', 'Silk Blouse'], total: 1960, status: 'Delivered' },
  { id: 'MA-2025-002', date: '2025-04-02', items: ['Chain Bracelet'], total: 420, status: 'Shipped' },
  { id: 'MA-2025-003', date: '2025-04-20', items: ['Cashmere Overcoat'], total: 2400, status: 'Processing' },
];

const mockAddresses = [
  { id: '1', label: 'Home', name: 'Jane Smith', address: '123 Park Avenue, Apt 4B', city: 'New York, NY 10021', phone: '+1 212 555 0123', default: true },
  { id: '2', label: 'Office', name: 'Jane Smith', address: '450 Fashion Avenue, Floor 12', city: 'New York, NY 10023', phone: '+1 212 555 0456', default: false },
];

export default function Account() {
  const [activeTab, setActiveTab] = useState(0);
  const [addresses, setAddresses] = useState(mockAddresses);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({ label: '', name: '', address: '', city: '', phone: '' });
  const { items: wishlistItems } = useWishlist();

  const wishlistProducts = products.filter((p) => wishlistItems.includes(p.id));

  const deleteAddress = (id: string) => setAddresses((prev) => prev.filter((a) => a.id !== id));

  const addAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddresses((prev) => [...prev, { ...newAddress, id: Date.now().toString(), default: false }]);
    setNewAddress({ label: '', name: '', address: '', city: '', phone: '' });
    setShowAddAddress(false);
  };

  return (
    <div>
      <PageHeader title="My Account" />

      <div className="container-padding py-10">
        <div className="container-max-width grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Sidebar Tabs */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-1">
              {accountTabs.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(i)}
                  className={`flex items-center gap-3 w-full px-4 py-3 text-left text-small font-medium transition-colors ${
                    activeTab === i ? 'bg-surface text-black' : 'text-muted hover:text-black hover:bg-surface/50'
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                  <ChevronRight size={14} className="ml-auto opacity-50" />
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Orders */}
            {activeTab === 0 && (
              <div>
                <h2 className="font-playfair text-h3 font-medium text-black mb-6">Order History</h2>
                {mockOrders.length === 0 ? (
                  <p className="text-body text-muted">No orders yet.</p>
                ) : (
                  <div className="space-y-4">
                    {mockOrders.map((order) => (
                      <div key={order.id} className="border border-border-light p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div>
                            <p className="text-body font-medium text-black">{order.id}</p>
                            <p className="text-xsmall text-muted">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                          </div>
                          <span
                            className={`self-start px-3 py-1 text-xsmall font-medium uppercase ${
                              order.status === 'Delivered'
                                ? 'bg-success/10 text-success'
                                : order.status === 'Shipped'
                                ? 'bg-gold/10 text-gold'
                                : 'bg-surface text-muted'
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <p className="text-small text-muted">{order.items.join(', ')}</p>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border-light">
                          <p className="text-body font-medium text-black">${order.total.toLocaleString()}</p>
                          <button className="text-small text-gold uppercase tracking-wider hover:underline">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist */}
            {activeTab === 1 && (
              <div>
                <h2 className="font-playfair text-h3 font-medium text-black mb-6">
                  Wishlist ({wishlistProducts.length})
                </h2>
                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-16 bg-surface">
                    <Heart size={32} className="mx-auto text-muted mb-4" />
                    <p className="text-body text-muted">Your wishlist is empty.</p>
                    <Link to="/shop" className="inline-block mt-4 text-small text-gold uppercase tracking-wider hover:underline">
                      Explore the Collection
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistProducts.map((product) => (
                      <Link key={product.id} to={`/shop/${product.slug}`} className="group">
                        <div className="overflow-hidden bg-surface" style={{ aspectRatio: '3/4' }}>
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="text-body font-medium text-black mt-3 group-hover:text-gold transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-small text-muted">
                          ${(product.salePrice || product.price).toLocaleString()}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses */}
            {activeTab === 2 && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-playfair text-h3 font-medium text-black">Saved Addresses</h2>
                  <button
                    onClick={() => setShowAddAddress(!showAddAddress)}
                    className="flex items-center gap-2 px-4 py-2 border border-black text-small font-medium uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                  >
                    <Plus size={16} />
                    Add Address
                  </button>
                </div>

                {showAddAddress && (
                  <form onSubmit={addAddress} className="bg-surface p-6 mb-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        placeholder="Label (e.g. Home)"
                        required
                        value={newAddress.label}
                        onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                        className="px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none"
                      />
                      <input
                        placeholder="Full Name"
                        required
                        value={newAddress.name}
                        onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                        className="px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none"
                      />
                    </div>
                    <input
                      placeholder="Street Address"
                      required
                      value={newAddress.address}
                      onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                      className="w-full px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        placeholder="City, State, ZIP"
                        required
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                        className="px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none"
                      />
                      <input
                        placeholder="Phone"
                        required
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                        className="px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button type="submit" className="px-6 py-3 bg-gold text-white text-small font-medium uppercase tracking-wider hover:bg-[#B8975A] transition-colors">
                        Save
                      </button>
                      <button type="button" onClick={() => setShowAddAddress(false)} className="px-6 py-3 border border-border-medium text-small font-medium uppercase tracking-wider hover:border-black transition-colors">
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="border border-border-light p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-body font-medium text-black">{addr.label}</p>
                            {addr.default && (
                              <span className="px-2 py-0.5 bg-gold/10 text-gold text-xsmall font-medium uppercase">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-small text-black mt-1">{addr.name}</p>
                          <p className="text-small text-muted">{addr.address}</p>
                          <p className="text-small text-muted">{addr.city}</p>
                          <p className="text-small text-muted mt-1">{addr.phone}</p>
                        </div>
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="p-2 text-muted hover:text-error transition-colors"
                          aria-label="Delete address"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Preferences */}
            {activeTab === 3 && (
              <div>
                <h2 className="font-playfair text-h3 font-medium text-black mb-6">Preferences</h2>
                <div className="space-y-8">
                  <div className="border border-border-light p-6">
                    <h3 className="text-body font-medium text-black mb-4">Newsletter</h3>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <span className="w-4 h-4 bg-gold border border-gold flex items-center justify-center">
                        <span className="text-white text-[10px]">&#10003;</span>
                      </span>
                      <span className="text-small text-black">Subscribe to our newsletter for exclusive offers and updates</span>
                    </label>
                  </div>

                  <div className="border border-border-light p-6">
                    <h3 className="text-body font-medium text-black mb-4">Currency</h3>
                    <select className="px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none">
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>

                  <div className="border border-border-light p-6">
                    <h3 className="text-body font-medium text-black mb-4">Language</h3>
                    <select className="px-4 py-3 text-body bg-white border border-border-light focus:border-gold focus:outline-none">
                      <option value="en">English</option>
                      <option value="fr">Français</option>
                      <option value="it">Italiano</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
