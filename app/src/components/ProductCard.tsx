import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleItem, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const displayPrice = product.salePrice || product.price;
  const hasDiscount = !!product.salePrice;

  return (
    <div
      className="group bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/shop/${product.slug}`} className="block relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-[400ms]"
          style={{
            transform: isHovered ? 'scale(1.04)' : 'scale(1)',
            transitionTimingFunction: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
          }}
          loading="lazy"
        />

        {product.isNew && (
          <span className="absolute top-3 left-3 bg-black text-white text-xsmall font-medium uppercase px-[10px] py-1">
            New
          </span>
        )}
        {product.isSale && (
          <span className="absolute top-3 left-3 bg-sale text-white text-xsmall font-medium uppercase px-[10px] py-1">
            Sale
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product.id);
          }}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white flex items-center justify-center transition-all duration-200 hover:bg-gold hover:text-white"
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={18}
            strokeWidth={1.5}
            className={inWishlist ? 'fill-gold text-gold' : ''}
          />
        </button>

        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView(product);
            }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white px-5 py-2.5 flex items-center gap-2 text-small font-medium uppercase tracking-wider transition-all duration-300 hover:bg-gold hover:text-white"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(8px)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <Eye size={16} strokeWidth={1.5} />
            Quick View
          </button>
        )}
      </Link>

      <div className="pt-4 px-1">
        <p className="text-xsmall font-medium text-muted uppercase tracking-[0.1em] mb-1">
          {product.category}
        </p>
        <Link to={`/shop/${product.slug}`} className="block">
          <h3 className="font-geist text-h4 font-medium text-black hover:text-gold transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-1.5">
          <span className={`text-small font-medium ${hasDiscount ? 'text-sale' : 'text-black'}`}>
            ${displayPrice.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-small text-muted line-through">
              ${product.price.toLocaleString()}
            </span>
          )}
        </div>

        {product.colors.length > 0 && (
          <div className="flex gap-2 mt-3">
            {product.colors.map((color) => (
              <span
                key={color.name}
                className="w-4 h-4 rounded-full border border-border-medium"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
