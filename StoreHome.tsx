import { ArrowRight, ShoppingCart, Star, Eye } from 'lucide-react';
import { Product, CartItem, ScreenState } from '../types';

interface StoreHomeProps {
  products: Product[];
  setScreen: (screen: ScreenState) => void;
  setSelectedProduct: (product: Product) => void;
  setCategoryFilters: (categories: string[]) => void;
  addToCart: (product: Product) => void;
}

export default function StoreHome({
  products,
  setScreen,
  setSelectedProduct,
  setCategoryFilters,
  addToCart
}: StoreHomeProps) {
  // Best seller list
  const bestSellers = products.slice(0, 4);

  const categories = [
    {
      name: 'Electronics & Audio',
      slug: 'Electronics',
      items: '7 Products',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAp_RhmB4EABQzWeyI3qvDIaiCQyyqkfZRx_Xsbhu3r_3TfwWY63U-53R5VsdP3FJ45rCn9XxxwhkoNKuPuFFQdGeG7NDck8eVkueH-vK7anu5tkk4EFyRTEchWNwFoH4-5VBT2Mbs8-YAUX6OjktilAtoYbZU1tljc0h7a4sl8R-rk3nrdv4OPalWdWMj303UEvLXK1QdknaqxuvyX7TVEY3OJZbp5RDqTXpAUK_S73X5DFWoRRw3weD2q3-igvIw266QCgsrsctk',
      size: 'md:col-span-2'
    },
    {
      name: 'Smart Solutions',
      slug: 'Smart Home',
      items: '4 Products',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqApgn_NM6Ws8lsAIeJyT4lNfRDOo8AVYEfC48Se-mdd1Af28kj8yLnet6a3Z-ku_qkMsyLFJARDLrnTjanF1Yr5gukcivgiXBMJiNRlBL0jZCCd5ftJGb2PrrTWlECEQks8T1hWOXlSEO4fSsUVYXw1WW66-VLMhZCVgepHRruq1RajztvayThSFjGVvxRCbF2PVxZzJSSjnKuUKHzCx95Jh_Hm3vSzjpO2Ci0uIu6sNW62uxQkiOBXkZJPfLuNSJsmGk_PmZCfg',
      size: 'md:col-span-1'
    },
    {
      name: 'Modern Ergonomics',
      slug: 'Furniture',
      items: '2 Products',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5HHvfJBrQG3JXMbk-yCGZ5woIkwFUXPwGGiszyf7sm2QX6WedaDqj_9ZjN1E5HC08FAFxAPcB60-uRqTdoTSa2WNfNgtBSeN2cyzckoZeipA56NLMuBT-g1hj0uOehEWNnvREH7NV0M4wQkcY4dSU9HhPPcdbVSClu8m0jqLA-kC81f_sLHijCxzI8jFA107KuijbI_tIQqovyXlSkgDOvEfRnPXQNz_WAgh0RgNn3WHTxNT_stg_P_fUnngcOu5Zjso_LCyn_oM',
      size: 'md:col-span-1'
    },
    {
      name: 'Curated Apparel & Lifestyle',
      slug: 'Fashion',
      items: '3 Products',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXu8522rAO1KZ6xQboOLA_l296_Nn181N54VWPHliwCdS2469O_m6HY1V0_d4pJp2eB483TA1zmNs-zfbNuS7BNwOxrC3AUeak5PsTfK1G7gdn5nyhzOs9l_VT3-6NxRTVsm9VrHm8lPRCG4KucWaEKXkh3o1DBF5AkQelrU98sET8FlB91PYRWvWwJ_olO-xmAf_pWz831cZiVGiwJzmOOgx0RXRlPY5-IK5LM37AbKjPOimOglyGuaTCV0i3qfrFCZsXYOsKA1RBg',
      size: 'md:col-span-2'
    }
  ];

  const handleCategoryClick = (categorySlug: string) => {
    setCategoryFilters([categorySlug]);
    setScreen('catalog');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setScreen('detail');
  };

  return (
    <div id="store-home-page" className="pb-16 text-neutral-900">
      {/* Premium Hero Slider Banner */}
      <div className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTjQVYrMFwAtXteqxzd0iqNUxCsbt2xTM5rOR6F3pE1_v-aNCWCMSdPcJq_DmfSc5LzmF4qgHcdfzd3LUjJokhw-dvo5SaMaWIxQgaoALJ8-yTV_o8Qjw4m0LY0XUMIR3CkDxSbne_KRALNI8gU8V1iLQwe0gdDO7MBDTzH5YvV_LJwqTfWXmdHwE6Fz7P1HZnv9rHKN2APKfyfvi_yhOAW9u5DkuorM4ot9I70Dfvys5iVOtuLERIj1WQ2mFGsT2werfev5LOUqM"
            alt="Premium Hero Banner"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-60 transition-transform duration-1000 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/70 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
          <div className="max-w-xl text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-neutral-200 backdrop-blur-sm border border-white/10">
              Curator Edition 2026
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6.5xl leading-tight text-white">
              Tactile Precision. <span className="font-light text-neutral-300">Absolute Resonance.</span>
            </h1>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-neutral-300 font-light">
              We curate high-end physical equipment, lifestyle goods, and smart devices crafted under physical minimalism standards. Discover our signature audio collection today.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                id="hero-shop-all"
                onClick={() => {
                  setCategoryFilters([]);
                  setScreen('catalog');
                }}
                className="group flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold text-neutral-950 transition-all hover:bg-neutral-100 hover:scale-103 shadow-md border border-neutral-250 cursor-pointer"
              >
                <span>Explore Curated Catalog</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                id="hero-featured"
                onClick={() => {
                  const zenith = products.find(p => p.id === 'zenith-anc');
                  if (zenith) {
                    handleProductClick(zenith);
                  }
                }}
                className="rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-xs font-semibold text-white tracking-wider backdrop-blur-sm transition-colors cursor-pointer"
              >
                View Zenith ANC AirPods
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Bento Grid Category Browsing */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="text-left mb-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-900">Curated Spaces</h2>
          <p className="text-xs text-neutral-500 mt-1">Explore design-oriented equipment matched to your context.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((cat, index) => (
            <div
              key={index}
              id={`category-card-${index}`}
              onClick={() => handleCategoryClick(cat.slug)}
              className={`group relative overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-50 p-6 h-64 flex flex-col justify-end cursor-pointer ${cat.size}`}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent" />
              </div>
              <div className="relative z-10 text-left text-white">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-300">{cat.items}</span>
                <h3 className="text-lg font-bold font-display mt-1">{cat.name}</h3>
                <div className="flex items-center gap-1.5 text-xs mt-2 text-white/90 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Browse Category</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Curated Bestsellers Showcase */}
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between sm:flex-row sm:items-end mb-10">
          <div className="text-left">
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Top Choices</span>
            <h2 className="font-display text-2.5xl font-bold tracking-tight text-neutral-900 mt-1">Active Curations</h2>
          </div>
          <button
            id="view-all-bestsellers"
            onClick={() => {
              setCategoryFilters([]);
              setScreen('catalog');
            }}
            className="flex items-center gap-1.5 text-xs font-semibold text-neutral-950 mt-3 sm:mt-0 hover:opacity-80 transition-opacity"
          >
            <span>Browse Complete Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((prod) => (
            <div
              key={prod.id}
              id={`bestseller-card-${prod.id}`}
              className="group relative flex flex-col text-left rounded-2xl bg-white border border-neutral-150 p-3 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Product Visual Container */}
              <div className="relative aspect-square w-full rounded-xl bg-neutral-50 overflow-hidden mb-4">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-all duration-300 group-hover:scale-103"
                />

                {/* Micro Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1.5">
                  {prod.isNew && (
                    <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-[9px] tracking-wide font-mono text-white">
                      NEW
                    </span>
                  )}
                  {prod.isBestseller && (
                    <span className="rounded-full bg-neutral-500 px-2.5 py-0.5 text-[9px] tracking-wide font-mono text-white">
                      BEST SELLER
                    </span>
                  )}
                </div>

                {/* Overlay Action Triggers */}
                <div className="absolute inset-0 bg-neutral-900/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    id={`quick-add-${prod.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(prod);
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md hover:scale-110 active:scale-95 transition-transform"
                    title="Add to Cart"
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </button>
                  <button
                    id={`quick-view-${prod.id}`}
                    onClick={() => handleProductClick(prod)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md hover:scale-110 active:scale-95 transition-transform"
                    title="View Details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">{prod.brand}</span>
                    <span className="flex items-center gap-0.5 font-mono text-[11px] font-semibold text-neutral-700">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {prod.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3
                    onClick={() => handleProductClick(prod)}
                    className="mt-1 font-display text-sm font-bold text-neutral-900 line-clamp-1 hover:text-neutral-600 transition-colors cursor-pointer"
                  >
                    {prod.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-neutral-500 leading-normal line-clamp-2 font-light">
                    {prod.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-neutral-50 pt-3">
                  <span className="font-mono text-sm font-bold text-neutral-900">${prod.price.toFixed(2)}</span>
                  <button
                    id={`select-purchase-${prod.id}`}
                    onClick={() => handleProductClick(prod)}
                    className="text-xs font-semibold text-neutral-900 flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Explore
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
