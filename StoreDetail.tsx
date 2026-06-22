import React, { useState, useMemo } from 'react';
import { Star, ChevronLeft, ShieldCheck, Heart, Sparkles, Plus, ShoppingBag } from 'lucide-react';
import { Product, CartItem, ScreenState } from '../types';
import { RELATED_PRODUCTS } from '../data';

interface StoreDetailProps {
  product: Product;
  setScreen: (screen: ScreenState) => void;
  setSelectedProduct: (product: Product) => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (product: Product, quantity?: number, color?: string) => void;
}

export default function StoreDetail({
  product,
  setScreen,
  setSelectedProduct,
  cart,
  setCart,
  addToCart
}: StoreDetailProps) {
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'returns'>('overview');
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  // Fallback views specifically for Zenith or any product
  const imagesPool = useMemo(() => {
    if (product.id === 'zenith-anc') {
      return [
        product.image,
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBfwFPdTo68MmDRrNXU1mQsPXPtguM5659jR5p6w3weDXsgKv-dW36GifO2squ4RNBgjllEVwsYZR6Cp6voyl5mmSgkY1CNUs3St0G5sOwsymg_z8SECdl8vocYpY8jHcqvbx6gEQdSkTO97086BG2mDOkrhTGGYx_BU60YCL9K76FbLqvLR82hLcUtqSDi6iyTy0y0z4nF6eHB1xBJ4Gl0jPsd0vC03q4-DLwOvL12YFc-Pz1doN3NO6HawipuXwx4Q42b1XwaGAc',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCAwHn8KtPgRM0jI6UBO0cNsrGbyMn2mMktHXf1wWIV_s6ZGTXpMWiL09M52FeusFXypk7o_ZLbKuBZgVnnx_w0J6hWKSMVz3lTVlXkxaayHvA2VMAMrWPi3elBsxtnqej4zh8z1-BP3G81xjyIMmTQsAFBNQC3LhoYKbzodlY9Ierg_r_TvRY20xZYhxKEsfnkaF_W4GDH3VEqPImp1Jg8NZw7CPzUYq4Sx4Av0JiK0xGZ6FAKEsQpN3KzUhhOssxOcbfotIF0GM',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA3XFHAZ8ayo1TyqYbP1CGWPqM14vSrK_cZQ_IZjZa2wyIqPsLVnLybDsJDpPyasJmHGX_A6vWqBrH6eTY1NaKcgJ21swfQ_ZSzG6lIefATA3W7EOWCv8Sw9631mySSTMTpmhItc2JVf3cNJpH_aiByKlw8hPHDiaOCnhxYNYiFf0QqIcoaSlECatWB5jXm8t62_gDS9bUjtzSF4OO9oWToAmxdsZTs6XpXTo8pke5v5jPMGWAhjJWGEXocf00EiqJ4T3VGU98xAm4',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCPEw9t7bTPiC6vSUqidoe3PtU-bAcih782gT92JU0jT1s9TQXy7X6Md8KXDVW8qats1w4WhHfdZrv1_YbNcIXEgba9f497-Xv0mTykdrh5Tb94MlIapF_fk7vuz_menzcP-NeLTrQg2cxelWsP_VhJSMfw3oQ1cu3Bt4i5hPeJX4O1pjsU9qRxsVX_A81q1Zs8J0HJZN8kZdPwTk39jwG35yDkDW-Lb3uu0W88gCf8kEppzxOEW0FBE_VtbcNWShqmcZ39NHu5lGI'
      ];
    }
    return [product.image];
  }, [product]);

  const [activeImage, setActiveImage] = useState<string>(product.image);

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => Math.max(1, prev - 1));

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    setScreen('checkout');
  };

  const handleRelatedClick = (relatedProd: Product) => {
    setSelectedProduct(relatedProd);
    setActiveImage(relatedProd.image);
    setSelectedColor(relatedProd.colors?.[0] || '');
    setQuantity(1);
    setActiveTab('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="product-detail-page" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 text-neutral-900">
      {/* Breadcrumb back navigational control */}
      <button
        id="detail-back-btn"
        onClick={() => setScreen('catalog')}
        className="group flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-black mb-8 transition-colors cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        <span>Return to Catalog</span>
      </button>

      {/* Primary Layout Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mb-16">
        {/* IMAGES PANEL - Left Column */}
        <div className="space-y-4">
          <div className="aspect-square bg-white border border-neutral-150 rounded-2xl overflow-hidden shadow-xs flex items-center justify-center p-4">
            <img
              id="detail-main-image"
              src={activeImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-xl select-none"
            />
          </div>

          {/* Carousel thumbnails */}
          {imagesPool.length > 1 && (
            <div className="flex gap-3 overflow-x-auto py-1 justify-start">
              {imagesPool.map((img, index) => (
                <button
                  key={index}
                  id={`thumbnail-trigger-${index}`}
                  onClick={() => setActiveImage(img)}
                  className={`relative h-16 w-16 flex-shrink-0 cursor-pointer rounded-xl bg-white border overflow-hidden p-1 transition-all ${
                    activeImage === img ? 'border-neutral-900 ring-2 ring-neutral-900/10' : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <img src={img} alt="Product Detail" referrerPolicy="no-referrer" className="h-full w-full object-cover rounded-lg" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* METRICS & DETAILS PANEL - Right Column */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 font-display">{product.brand}</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Active & In Stock
              </span>
            </div>

            <h1 className="mt-2 font-display text-2.5xl sm:text-3.5xl font-extrabold tracking-tight leading-tight text-neutral-900">
              {product.name}
            </h1>

            {/* Sub-header scores */}
            <div className="mt-3 flex items-center gap-6">
              <div className="flex items-center gap-1">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`} />
                  ))}
                </div>
                <span className="text-xs font-mono font-bold text-neutral-800">{product.rating.toFixed(1)}</span>
                <span className="text-xs text-neutral-400 font-light">({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            <div className="mt-6 border-b border-t border-neutral-100 py-4">
              <span className="font-mono text-2.5xl font-extrabold tracking-tight text-neutral-900">${product.price.toFixed(2)}</span>
            </div>

            <p className="mt-6 text-xs sm:text-sm leading-relaxed text-neutral-600 font-light">
              {product.description}
            </p>

            {/* Colors select widget */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-8">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400">Selected Color: <span className="text-neutral-900 font-semibold">{selectedColor}</span></span>
                <div className="flex gap-3 mt-3">
                  {product.colors.map((color) => {
                    const colorCircleClass =
                      color === 'Midnight Black'
                        ? 'bg-neutral-950'
                        : color === 'Arctic Silver'
                        ? 'bg-neutral-300'
                        : 'bg-emerald-800';
                    return (
                      <button
                        key={color}
                        id={`color-swatch-${color.replace(/\s+/g, '-').toLowerCase()}`}
                        onClick={() => setSelectedColor(color)}
                        className={`group relative h-8 w-8 rounded-full border flex items-center justify-center cursor-pointer transition-all ${
                          selectedColor === color ? 'border-neutral-900 ring-2 ring-neutral-900/15' : 'border-neutral-200'
                        }`}
                        title={color}
                      >
                        <span className={`h-5 w-5 rounded-full ${colorCircleClass}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Actions panel */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {/* Qty Counter */}
              <div className="flex items-center justify-center rounded-xl border border-neutral-250 bg-neutral-50 px-2 py-1.5 h-12">
                <button
                  id="detail-qty-dec"
                  onClick={decrementQty}
                  className="px-2 text-sm font-bold text-neutral-500 hover:text-black cursor-pointer"
                >
                  -
                </button>
                <span className="w-8 text-center font-mono text-xs font-semibold">{quantity}</span>
                <button
                  id="detail-qty-inc"
                  onClick={incrementQty}
                  className="px-2 text-sm font-bold text-neutral-500 hover:text-black cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                id="detail-add-cart"
                onClick={() => addToCart(product, quantity, selectedColor)}
                className="flex-1 min-w-[160px] flex items-center justify-center gap-2 rounded-xl bg-neutral-100 border border-neutral-250 hover:bg-neutral-200 h-12 text-xs font-semibold text-neutral-950 transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add to Assembly</span>
              </button>

              <button
                id="detail-buy-now"
                onClick={handleBuyNow}
                className="flex-1 min-w-[160px] flex items-center justify-center gap-2 rounded-xl bg-neutral-900 hover:opacity-90 h-12 text-xs font-semibold text-white transition-opacity cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Immediate Checkout</span>
              </button>

              <button
                id="detail-fav-btn"
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-3 rounded-xl border ${
                  isFavorite ? 'border-red-200 bg-red-50 text-red-500' : 'border-neutral-250 text-neutral-500 hover:text-black'
                } transition-colors cursor-pointer h-12 w-12 flex items-center justify-center`}
              >
                <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-neutral-100 pt-6">
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <ShieldCheck className="h-4.5 w-4.5 text-neutral-400" />
              <span>Full compliance with manufacturer warranty specifications.</span>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED SPECS / INFOGRAPHICS INTERACTIVE TABS */}
      <div className="border-t border-neutral-200 pt-12 text-left mb-16">
        <div className="flex gap-8 border-b border-neutral-200 mb-8">
          <button
            id="tab-overview"
            onClick={() => setActiveTab('overview')}
            className={`pb-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
              activeTab === 'overview' ? 'border-neutral-950 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            Aesthetic Overview
          </button>
          <button
            id="tab-specs"
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
              activeTab === 'specs' ? 'border-neutral-950 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            Engineering Specs
          </button>
          <button
            id="tab-returns"
            onClick={() => setActiveTab('returns')}
            className={`pb-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
              activeTab === 'returns' ? 'border-neutral-950 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            Shipping Returns Warranty
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold">Uncompromising layered acoustics design.</h3>
              <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
                Our audio engineering utilizes a customized acoustic stack: featuring specialized air-purging copper cores, active titanium driver rings, and solid composite resonance chambers. 
                This design creates an incredibly low distortion index, which allows you to hear acoustic spaces exactly as originally captured.
              </p>
              <div className="flex items-center gap-2 bg-neutral-50 p-3 rounded-xl border border-neutral-100 max-w-sm">
                <Sparkles className="h-4.5 w-4.5 text-brand-600" />
                <span className="text-[11px] font-medium text-neutral-600">Pure sound wave optimization certificate included.</span>
              </div>
            </div>

            {/* Hot-link the official Audiophile Infographic layers */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-xs">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhckt8uCZj02QGfHON5uLiwC22KcwoXk-OambqRwwdI4KA7XsrtDBC2_DrqAyqAi_tHC-JbbHSQnyvi6V8wVZyfQ-tXEWAaCEqyO7zbD_ZN4hOAT1J-ETBn25Xp3GruDOpEP4ckrtbV0zyF4H1M_07gWdBkeFycubt5z2iIZ463Y5ExTX718EeyJaW7A2BXG8OKgV5DpZKDfuN9FMvKVPnO5Ea9vQXIcryrw5mQQspQUfWO0ybSaqTt5JHQI4JFXjHDEwVTATE7UU"
                alt="Audiophile Layers Infographic"
                referrerPolicy="no-referrer"
                className="w-full rounded-xl object-cover bg-neutral-50"
              />
            </div>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="max-w-xl">
            <div className="rounded-2xl border border-neutral-150 overflow-hidden bg-white">
              <table className="w-full text-xs font-light text-neutral-600">
                <tbody>
                  <tr className="border-b border-neutral-100">
                    <td className="py-3 px-4 bg-neutral-50 font-semibold text-neutral-905 w-1/3">Model Designation</td>
                    <td className="py-3 px-4 font-mono">{product.sku}</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="py-3 px-4 bg-neutral-50 font-semibold text-neutral-905">Category</td>
                    <td className="py-3 px-4">{product.category}</td>
                  </tr>
                  {product.specs ? (
                    Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key} className="border-b border-neutral-100 last:border-0">
                        <td className="py-3 px-4 bg-neutral-50 font-semibold text-neutral-905">{key}</td>
                        <td className="py-3 px-4">{value}</td>
                      </tr>
                    ))
                  ) : (
                    <>
                      <tr className="border-b border-neutral-100">
                        <td className="py-3 px-4 bg-neutral-50 font-semibold text-neutral-905">Material Core</td>
                        <td className="py-3 px-4">Anodized Brushed Aluminum & Polymers</td>
                      </tr>
                      <tr className="border-b border-neutral-100">
                        <td className="py-3 px-4 bg-neutral-50 font-semibold text-neutral-905">Calibration System</td>
                        <td className="py-3 px-4">Precision Spatial Auto-Adapt V2</td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'returns' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs font-light text-neutral-500 leading-relaxed max-w-4xl">
            <div>
              <h4 className="font-bold text-neutral-900 uppercase tracking-widest text-[10px] mb-2">Worldwide Ground Delivery</h4>
              <p>
                All modular deliveries are packaged inside custom impact-resistant cardboard tubes and sleeves with sealed anti-humidity wrappers. Standard transit is completed within 3 to 5 business days globally.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-neutral-900 uppercase tracking-widest text-[10px] mb-2">Complimentary returns, always</h4>
              <p>
                If the physical acoustic or physical weight properties fail to align with your setup context, we offer unified complimentary returns for 30 full days. Return mail envelopes remain ready inside each package.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* COMPLETE YOUR SETUP */}
      <div className="border-t border-neutral-200 pt-16 text-left">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Complete Your Setup</span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-900 mt-1">Recommended Accessories</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {RELATED_PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              id={`related-card-${prod.id}`}
              onClick={() => handleRelatedClick(prod)}
              className="group relative flex flex-col justify-between bg-white border border-neutral-150 rounded-2xl p-3 hover:shadow-md cursor-pointer transition-shadow"
            >
              <div>
                <div className="relative aspect-square rounded-xl bg-neutral-50 overflow-hidden mb-3">
                  <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300" />
                </div>
                <span className="text-[10px] font-semibold text-neutral-450 uppercase">{prod.brand}</span>
                <h4 className="font-display font-semibold text-xs text-neutral-900 truncate mt-0.5 group-hover:text-neutral-600 transition-colors">
                  {prod.name}
                </h4>
              </div>
              <div className="flex items-center justify-between border-t border-neutral-50 pt-2.5 mt-3">
                <span className="font-mono text-xs font-bold">${prod.price}</span>
                <button
                  id={`related-add-${prod.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(prod, 1);
                  }}
                  className="rounded-lg bg-neutral-950 p-1.5 text-white hover:opacity-85"
                  title="Quick Add"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
