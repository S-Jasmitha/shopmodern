import { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid, List, Sparkles, Star, Search, Trash2, ArrowUpDown } from 'lucide-react';
import { Product, ScreenState } from '../types';

interface StoreCatalogProps {
  products: Product[];
  setScreen: (screen: ScreenState) => void;
  setSelectedProduct: (product: Product) => void;
  categoryFilters: string[];
  setCategoryFilters: (categories: string[]) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product) => void;
}

export default function StoreCatalog({
  products,
  setScreen,
  setSelectedProduct,
  categoryFilters,
  setCategoryFilters,
  searchQuery,
  setSearchQuery,
  addToCart
}: StoreCatalogProps) {
  const [maxPrice, setMaxPrice] = useState<number>(1200);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewStyle, setViewStyle] = useState<'grid' | 'list'>('grid');

  // List of unique categories from product pool
  const allCategories = useMemo(() => {
    const list = products.map((p) => p.category);
    return Array.from(new Set(list));
  }, [products]);

  const toggleCategory = (category: string) => {
    if (categoryFilters.includes(category)) {
      setCategoryFilters(categoryFilters.filter((c) => c !== category));
    } else {
      setCategoryFilters([...categoryFilters, category]);
    }
  };

  const clearAllFilters = () => {
    setCategoryFilters([]);
    setMaxPrice(1200);
    setMinRating(0);
    setSearchQuery('');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search queries
        const matchesQuery =
          searchQuery === '' ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase());

        // Category selections
        const matchesCategory =
          categoryFilters.length === 0 || categoryFilters.includes(p.category);

        // Price calculations
        const matchesPrice = p.price <= maxPrice;

        // Rating calculations
        const matchesRating = p.rating >= minRating;

        return matchesQuery && matchesCategory && matchesPrice && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default Featured
        return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
      });
  }, [products, searchQuery, categoryFilters, maxPrice, minRating, sortBy]);

  const handleProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setScreen('detail');
  };

  return (
    <div id="catalog-page" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-neutral-900">
      {/* Search Result Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-200 pb-6 mb-8 text-left gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Interactive Catalog</span>
          <h1 className="font-display text-2.5xl font-bold tracking-tight text-neutral-900 mt-1">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Modular Collection'}
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Displaying {filteredProducts.length} of {products.length} hand-crafted items
          </p>
        </div>

        {/* View and Sort Controllers */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-lg border border-neutral-250 bg-white p-1">
            <button
              id="view-grid-btn"
              onClick={() => setViewStyle('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewStyle === 'grid' ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              id="view-list-btn"
              onClick={() => setViewStyle('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewStyle === 'list' ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-400 hover:text-neutral-600'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          <div className="relative">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none font-medium bg-white border border-neutral-250 rounded-lg py-2 pl-3 pr-8 text-xs text-neutral-800 outline-none focus:border-neutral-400 cursor-pointer"
            >
              <option value="featured">Featured Curated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
            </select>
            <ArrowUpDown className="absolute top-1/2 right-3 h-3 w-3 -translate-y-1/2 text-neutral-500 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* SIDEBAR FILTERS - Left */}
        <div id="catalog-sidebar-filters" className="space-y-6 lg:border-r lg:border-neutral-150 lg:pr-8 text-left">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-neutral-500" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Filters</h3>
            </div>
            {(categoryFilters.length > 0 || maxPrice < 1200 || minRating > 0 || searchQuery !== '') && (
              <button
                id="reset-filters-btn"
                onClick={clearAllFilters}
                className="flex items-center gap-1 text-[10px] font-semibold text-neutral-500 hover:text-red-500 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                <span>Reset ({categoryFilters.length + (maxPrice < 1200 ? 1 : 0) + (minRating > 0 ? 1 : 0) + (searchQuery !== '' ? 1 : 0)})</span>
              </button>
            )}
          </div>

          {/* Categories list */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Browse Spaces</h4>
            <div className="space-y-2">
              {allCategories.map((cat) => (
                <label key={cat} className="flex items-center gap-2.5 text-xs text-neutral-600 hover:text-black cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={categoryFilters.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="h-3.5 w-3.5 rounded-sm border-neutral-300 text-neutral-900 focus:ring-neutral-900"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Interactive Range Limit */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Budget Limit</h4>
              <span className="font-mono text-xs font-bold text-neutral-800">${maxPrice}</span>
            </div>
            <input
              id="price-range-slider"
              type="range"
              min="0"
              max="1200"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-neutral-900 focus:outline-none"
            />
            <div className="flex justify-between text-[10px] text-neutral-400 font-mono mt-1">
              <span>$0</span>
              <span>$1200</span>
            </div>
          </div>

          {/* Minimum Rating Trigger */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-3">Rating Score</h4>
            <div className="space-y-2">
              {[4, 4.5, 5].map((stars) => (
                <button
                  key={stars}
                  id={`rating-filter-${stars}`}
                  onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                  className={`flex w-full items-center justify-between text-xs py-1.5 px-2.5 rounded-md text-left transition-colors ${
                    minRating === stars
                      ? 'bg-neutral-900 text-white font-semibold'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Star className={`h-3.5 w-3.5 ${minRating === stars ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'}`} />
                    <span>{stars >= 5 ? 'Perfect 5.0' : `${stars}+ Stars`}</span>
                  </span>
                  <span className="text-[10px] font-mono opacity-80">
                    ({products.filter((p) => p.rating >= stars).length})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PRODUCTS WORKSPACE - Right */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center rounded-2xl border border-dotted border-neutral-200 bg-neutral-50/55 p-8 max-w-lg mx-auto">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-neutral-400 shadow-sm mb-4">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">No curations matched your filters</h3>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Try widening your budget, resetting checkboxes, or looking up a different term.
              </p>
              <button
                id="reset-catalog-btn"
                onClick={clearAllFilters}
                className="mt-6 rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold text-white hover:opacity-90 outline-none"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewStyle === 'grid' ? (
            /* Grid Layout */
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  id={`catalog-grid-card-${p.id}`}
                  onClick={() => handleProductDetail(p)}
                  className="group relative flex flex-col hover:-translate-y-0.5 transition-transform text-left bg-white border border-neutral-150 rounded-2xl p-3 shadow-xs hover:shadow-md cursor-pointer"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-square rounded-xl bg-neutral-50 overflow-hidden mb-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
                    />
                    {p.isNew && (
                      <span className="absolute top-2 left-2 rounded-full bg-neutral-900 px-2 py-0.5 text-[8px] font-bold font-mono tracking-wider text-white">
                        NEW
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">{p.brand}</span>
                        <span className="flex items-center gap-0.5 font-mono text-[10px] font-semibold text-neutral-700">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {p.rating.toFixed(1)}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-sm font-bold text-neutral-900 line-clamp-1 group-hover:text-neutral-600 transition-colors">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-neutral-500 line-clamp-2 leading-relaxed font-light">
                        {p.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-neutral-50 pt-3">
                      <span className="font-mono text-sm font-bold text-neutral-900">${p.price.toFixed(2)}</span>
                      <button
                        id={`catalog-grid-add-${p.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(p);
                        }}
                        className="rounded-full bg-neutral-900 p-2 text-white hover:opacity-90 active:scale-95 transition-all"
                        title="Quick Add To Cart"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List Layout */
            <div className="space-y-4">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  id={`catalog-list-card-${p.id}`}
                  onClick={() => handleProductDetail(p)}
                  className="group relative flex flex-col sm:flex-row gap-5 text-left bg-white border border-neutral-150 rounded-2xl p-4 shadow-xs hover:shadow-md cursor-pointer transition-shadow"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-28 sm:h-32 w-full sm:w-32 rounded-xl object-cover bg-neutral-50 border border-neutral-100"
                  />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">{p.brand}</span>
                        <span className="flex items-center gap-0.5 font-mono text-[10px] font-semibold text-neutral-700">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {p.rating.toFixed(1)} ({p.reviewCount} reviews)
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-neutral-900 group-hover:text-neutral-700 transition-colors">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-xs text-neutral-500 leading-relaxed font-light line-clamp-2">
                        {p.description}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-50 pt-3">
                      <span className="font-mono text-base font-bold text-neutral-900">${p.price.toFixed(2)}</span>
                      <div className="flex items-center gap-2">
                        <button
                          id={`catalog-list-add-${p.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(p);
                          }}
                          className="rounded-xl bg-neutral-900 font-semibold px-4 py-2 text-xs text-white hover:opacity-90 transition-opacity flex items-center gap-1.5"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Add to Setup</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
