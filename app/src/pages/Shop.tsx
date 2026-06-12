import { useState, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const categories = ['Women', 'Men', 'Accessories'];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const colorOptions = [
  { name: 'Black', hex: '#0A0A0A' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#1B2A4A' },
  { name: 'Cream', hex: '#F5F0E8' },
  { name: 'Camel', hex: '#C4A265' },
  { name: 'Grey', hex: '#9A9A9A' },
  { name: 'Gold', hex: '#C9A96E' },
  { name: 'Cognac', hex: '#8B5E3C' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const sortParam = searchParams.get('sort');

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryParam ? [categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [sortBy, setSortBy] = useState(sortParam || 'featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState<Record<string, boolean>>({
    category: true,
    size: true,
    color: true,
    price: true,
  });

  const gridRef = useRef<HTMLDivElement>(null);

  const toggleCategory = (cat: string) =>
    setSelectedCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  const toggleSize = (size: string) =>
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]));
  const toggleColor = (color: string) =>
    setSelectedColors((prev) => (prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]));
  const toggleFilter = (key: string) =>
    setExpandedFilters((prev) => ({ ...prev, [key]: !prev[key] }));

  const activeFilterCount = selectedCategories.length + selectedSizes.length + selectedColors.length;

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.some((c) => p.category.toLowerCase() === c.toLowerCase())
      );
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }

    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        selectedColors.some(
          (c) => p.colors.some((col) => col.name.toLowerCase() === c.toLowerCase())
        )
      );
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-high':
        result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategories, selectedSizes, selectedColors, priceRange, sortBy]);

  useGSAP(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.shop-product-item');
    gsap.from(cards, {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
    });
  }, { scope: gridRef, dependencies: [filteredProducts.length] });

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <button onClick={() => toggleFilter('category')} className="flex items-center justify-between w-full py-2 text-small font-medium uppercase tracking-wider text-black">
          Category
          <ChevronDown size={16} className={`transition-transform duration-300 ${expandedFilters.category ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilters.category && (
          <div className="space-y-2 mt-2">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer">
                <span
                  onClick={() => toggleCategory(cat)}
                  className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                    selectedCategories.includes(cat) ? 'bg-gold border-gold' : 'border-border-medium'
                  }`}
                >
                  {selectedCategories.includes(cat) && <span className="text-white text-[10px]">&#10003;</span>}
                </span>
                <span className="text-small text-black">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border-light pt-4">
        <button onClick={() => toggleFilter('size')} className="flex items-center justify-between w-full py-2 text-small font-medium uppercase tracking-wider text-black">
          Size
          <ChevronDown size={16} className={`transition-transform duration-300 ${expandedFilters.size ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilters.size && (
          <div className="flex flex-wrap gap-2 mt-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`w-10 h-10 border text-small font-medium transition-colors ${
                  selectedSizes.includes(size)
                    ? 'bg-black text-white border-black'
                    : 'border-border-medium text-black hover:border-black'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border-light pt-4">
        <button onClick={() => toggleFilter('color')} className="flex items-center justify-between w-full py-2 text-small font-medium uppercase tracking-wider text-black">
          Color
          <ChevronDown size={16} className={`transition-transform duration-300 ${expandedFilters.color ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilters.color && (
          <div className="flex flex-wrap gap-3 mt-2">
            {colorOptions.map((color) => (
              <button
                key={color.name}
                onClick={() => toggleColor(color.name)}
                className={`w-5 h-5 rounded-full border-2 transition-all ${
                  selectedColors.includes(color.name) ? 'border-black scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color.hex, outline: '1px solid #D5D0C8' }}
                title={color.name}
              />
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border-light pt-4">
        <button onClick={() => toggleFilter('price')} className="flex items-center justify-between w-full py-2 text-small font-medium uppercase tracking-wider text-black">
          Price
          <ChevronDown size={16} className={`transition-transform duration-300 ${expandedFilters.price ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilters.price && (
          <div className="mt-3 space-y-3">
            <input
              type="range"
              min={0}
              max={3000}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full accent-gold"
            />
            <div className="flex items-center justify-between text-xsmall text-muted">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        )}
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={() => {
            setSelectedCategories([]);
            setSelectedSizes([]);
            setSelectedColors([]);
            setPriceRange([0, 3000]);
          }}
          className="text-small text-muted hover:text-gold transition-colors underline"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div>
      <PageHeader title="Shop All" subtitle={`${filteredProducts.length} Products`} />

      <div className="container-padding py-10">
        <div className="container-max-width flex flex-col lg:flex-row gap-10">
          {/* Mobile filter toggle */}
          <div className="lg:hidden flex items-center justify-between mb-4">
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-border-medium text-small font-medium uppercase"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-black text-white text-xsmall flex items-center justify-center rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-border-medium text-small bg-white focus:border-gold focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {mobileFiltersOpen && (
            <div className="lg:hidden bg-surface p-6">
              <FilterContent />
            </div>
          )}

          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-[280px] flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="text-small font-medium uppercase tracking-wider text-black mb-6">Filters</h3>
              <FilterContent />
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            <div className="hidden lg:flex items-center justify-between mb-8">
              <p className="text-small text-muted">{filteredProducts.length} results</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-border-medium text-small bg-white focus:border-gold focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-body text-muted">No products match your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setPriceRange([0, 3000]);
                  }}
                  className="mt-4 text-small text-gold uppercase tracking-wider hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="shop-product-item">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
