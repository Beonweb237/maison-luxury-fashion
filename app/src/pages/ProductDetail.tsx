import { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Truck, RotateCcw, ShieldCheck, Minus, Plus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { getProductBySlug, getRelatedProducts } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const tabs = ['Description', 'Details', 'Shipping & Returns'];

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '');
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const relatedRef = useRef<HTMLDivElement>(null);

  const relatedProducts = product ? getRelatedProducts(product) : [];

  useGSAP(() => {
    if (!relatedRef.current) return;
    const cards = relatedRef.current.querySelectorAll('.related-product-item');
    gsap.from(cards, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
      scrollTrigger: { trigger: relatedRef.current, start: 'top 85%' },
    });
  }, { scope: relatedRef });

  if (!product) {
    return (
      <div className="container-padding pt-32 pb-20 text-center">
        <h1 className="font-playfair text-h1 text-black">Product Not Found</h1>
        <Link to="/shop" className="mt-6 inline-block text-gold hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const displayPrice = product.salePrice || product.price;
  const hasDiscount = !!product.salePrice;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: displayPrice,
      quantity,
      size: selectedSize,
      color: product.colors[selectedColor]?.name || '',
      image: product.images[0],
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const allImages = product.images.length > 0 ? product.images : ['/product-1.jpg'];

  return (
    <div>
      <PageHeader
        title={product.name}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Shop', path: '/shop' },
          { label: product.name },
        ]}
      />

      <div className="container-padding py-10">
        <div className="container-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Gallery */}
            <div>
              <div className="relative overflow-hidden bg-surface" style={{ aspectRatio: '3/4' }}>
                <img
                  src={allImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3 mt-4">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-20 overflow-hidden border-2 transition-colors ${
                        selectedImage === i ? 'border-black' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="lg:pt-6">
              <p className="text-xsmall font-medium text-muted uppercase tracking-[0.1em]">{product.category}</p>
              <h1 className="font-playfair text-h2 font-medium text-black mt-2">{product.name}</h1>

              <div className="flex items-center gap-3 mt-3">
                <span className={`text-xl font-medium ${hasDiscount ? 'text-sale' : 'text-black'}`}>
                  ${displayPrice.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-lg text-muted line-through">${product.price.toLocaleString()}</span>
                )}
              </div>

              <p className="text-body text-black mt-6 leading-relaxed">{product.description}</p>

              {/* Color */}
              <div className="mt-8">
                <p className="text-small font-medium uppercase tracking-wider mb-3">
                  Color: <span className="text-muted font-normal">{product.colors[selectedColor]?.name}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(i)}
                      className={`w-5 h-5 rounded-full border-2 transition-all ${
                        selectedColor === i ? 'border-black scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color.hex, outline: '1px solid #D5D0C8' }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-small font-medium uppercase tracking-wider">Size</p>
                  <Link to="/size-guide" className="text-xsmall text-muted hover:text-gold transition-colors underline">
                    Size Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-12 px-4 border text-small font-medium transition-colors ${
                        selectedSize === size
                          ? 'bg-black text-white border-black'
                          : 'border-border-medium text-black hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-8">
                <p className="text-small font-medium uppercase tracking-wider mb-3">Quantity</p>
                <div className="flex items-center border border-border-medium w-fit">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-surface transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 h-12 flex items-center justify-center text-body font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-surface transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mt-10">
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className="flex-1 py-4 bg-gold text-white text-small font-medium uppercase tracking-[0.08em] hover:bg-[#B8975A] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addedToCart ? 'Added to Bag' : 'Add to Bag'}
                </button>
                <button
                  onClick={() => toggleItem(product.id)}
                  className={`w-14 h-14 border flex items-center justify-center transition-all ${
                    inWishlist ? 'border-gold bg-gold text-white' : 'border-border-medium hover:border-gold'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart size={20} strokeWidth={1.5} className={inWishlist ? 'fill-white' : ''} />
                </button>
              </div>

              {!selectedSize && (
                <p className="mt-3 text-xsmall text-muted">Please select a size to continue</p>
              )}

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-border-light">
                <div className="text-center">
                  <Truck size={20} className="mx-auto text-gold mb-2" />
                  <p className="text-xsmall text-muted">Free Shipping</p>
                </div>
                <div className="text-center">
                  <RotateCcw size={20} className="mx-auto text-gold mb-2" />
                  <p className="text-xsmall text-muted">Easy Returns</p>
                </div>
                <div className="text-center">
                  <ShieldCheck size={20} className="mx-auto text-gold mb-2" />
                  <p className="text-xsmall text-muted">Secure Payment</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="mt-10">
                <div className="flex border-b border-border-light">
                  {tabs.map((tab, i) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(i)}
                      className={`px-6 py-4 text-small font-medium uppercase tracking-wider transition-colors border-b-2 ${
                        activeTab === i
                          ? 'text-black border-gold'
                          : 'text-muted border-transparent hover:text-black'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="py-6">
                  {activeTab === 0 && <p className="text-body text-black leading-relaxed">{product.description}</p>}
                  {activeTab === 1 && (
                    <ul className="space-y-2">
                      {product.details.map((detail, i) => (
                        <li key={i} className="text-body text-black flex items-start gap-2">
                          <span className="text-gold mt-1">&bull;</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                  {activeTab === 2 && (
                    <div className="space-y-4 text-body text-black">
                      <p>
                        Complimentary Standard Shipping on all orders over $500 (5-7 business days).
                        Express Shipping available for $25 (2-3 business days).
                      </p>
                      <p>
                        Returns accepted within 30 days of delivery. Items must be in original condition
                        with all tags attached. Sale items can be returned within 14 days for store credit only.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-24">
            <h2 className="font-playfair text-h2 font-medium text-black mb-10">You May Also Like</h2>
            <div ref={relatedRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <div key={rp.id} className="related-product-item">
                  <ProductCard product={rp} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
