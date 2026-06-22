import React, { useState } from 'react';
import { ShoppingCart, Bell, Search, Menu, X, ArrowRight, Trash2, ShieldCheck, ShoppingBag } from 'lucide-react';
import { CartItem, ScreenState } from '../types';

interface HeaderProps {
  currentScreen: ScreenState;
  setScreen: (screen: ScreenState) => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({
  currentScreen,
  setScreen,
  cart,
  setCart,
  searchQuery,
  setSearchQuery
}: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBellOpen, setIsBellOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartSubtotal = cart.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);

  const notifications = [
    { id: 1, title: 'Welcome to ShopModern', desc: 'Enjoy our grand opening curated collections.', time: 'Just now' },
    { id: 2, title: 'SoundCore Zenith Restock', desc: 'The wait is over! Experience the premium spatial audio.', time: '2 hours ago' },
    { id: 3, title: 'Your order ORD-7740 is out for delivery', desc: 'Estimated delivery is today by 5 PM.', time: '1 day ago' }
  ];

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (currentScreen !== 'catalog' && currentScreen !== 'detail') {
      setScreen('catalog');
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <button
            id="brand-logo"
            onClick={() => {
              setSearchQuery('');
              setScreen('home');
            }}
            className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-neutral-900 duration-200 hover:opacity-85"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span>
              Shop<span className="font-light text-neutral-500">Modern</span>
            </span>
          </button>

          {/* Destkop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              id="nav-home"
              onClick={() => {
                setSearchQuery('');
                setScreen('home');
              }}
              className={`text-sm font-medium transition-colors hover:text-neutral-900 ${
                currentScreen === 'home' ? 'text-neutral-900' : 'text-neutral-500'
              }`}
            >
              Discover
            </button>
            <button
              id="nav-catalog"
              onClick={() => {
                setSearchQuery('');
                setScreen('catalog');
              }}
              className={`text-sm font-medium transition-colors hover:text-neutral-900 ${
                currentScreen === 'catalog' ? 'text-neutral-900' : 'text-neutral-500'
              }`}
            >
              Curated Catalog
            </button>
          </nav>
        </div>

        {/* Search Bar - Center */}
        <div className="hidden sm:block flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              id="search-input"
              type="text"
              placeholder="Search smart tech, audio, focus gear..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-1.5 pl-10 pr-4 text-xs font-medium text-neutral-900 outline-none transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:ring-1 focus:ring-neutral-400"
            />
            {searchQuery && (
              <button
                id="search-clear"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-[10px] font-bold"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Global Action Handlers */}
        <div className="flex items-center gap-4">
          {/* Dual Environment Toggle */}
          <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-50 p-0.5">
            <button
              id="toggle-shop-mode"
              onClick={() => setScreen('home')}
              className={`rounded-full px-3 py-1 text-xs font-semibold tracking-tight transition-all duration-200 ${
                !currentScreen.startsWith('admin-')
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              Store
            </button>
            <button
              id="toggle-admin-mode"
              onClick={() => setScreen('admin-dashboard')}
              className={`rounded-full px-3 py-1 text-xs font-semibold tracking-tight transition-all duration-200 ${
                currentScreen.startsWith('admin-')
                  ? 'bg-neutral-900 text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              Console
            </button>
          </div>

          {/* Notification Center */}
          <div className="relative">
            <button
              id="bell-dropdown-btn"
              onClick={() => {
                setIsBellOpen(!isBellOpen);
                setIsCartOpen(false);
              }}
              className="relative p-2 rounded-full border border-neutral-100 bg-neutral-50 text-neutral-700 transition-colors hover:bg-neutral-100"
            >
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-red-500" />
            </button>

            {isBellOpen && (
              <div
                id="bell-dropdown-content"
                className="absolute right-0 mt-2 w-80 rounded-xl bg-white p-4 shadow-xl border border-neutral-100 ring-1 ring-black/5 z-50 text-neutral-900"
              >
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-2">
                  <span className="text-xs font-bold font-display uppercase tracking-widest text-neutral-400">Notifications</span>
                  <span className="text-[10px] bg-neutral-100 text-neutral-700 px-1.5 py-0.5 rounded font-mono">3 New</span>
                </div>
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="text-left group cursor-pointer border-b border-dotted border-neutral-100 pb-2 last:border-0">
                      <p className="text-xs font-semibold group-hover:text-neutral-600 transition-colors">{notif.title}</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">{notif.desc}</p>
                      <p className="text-[9px] text-neutral-400 mt-1 font-mono">{notif.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cart Center */}
          <div className="relative">
            <button
              id="cart-dropdown-btn"
              onClick={() => {
                setIsCartOpen(!isCartOpen);
                setIsBellOpen(false);
              }}
              className="relative flex items-center gap-1.5 p-2 px-3 rounded-full border border-neutral-100 bg-neutral-50 text-neutral-700 transition-colors hover:bg-neutral-100"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              {cartCount > 0 && (
                <span className="rounded-full bg-neutral-900 px-1.5 py-0.5 text-[10px] font-bold font-mono text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {isCartOpen && (
              <div
                id="cart-dropdown-content"
                className="absolute right-0 mt-2 w-96 rounded-2xl bg-white p-4 shadow-2xl border border-neutral-100 ring-1 ring-black/5 z-50 text-neutral-900"
              >
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-3">
                  <div>
                    <h3 className="text-sm font-bold font-display">Shopping Cart</h3>
                    <p className="text-[10px] text-neutral-500">{cartCount} premium items</p>
                  </div>
                  <button
                    id="cart-close-x"
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 rounded-full hover:bg-neutral-50 text-neutral-400 hover:text-neutral-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-50 text-neutral-400 mb-3">
                      <ShoppingCart className="h-6 w-6" />
                    </div>
                    <p className="text-xs font-semibold text-neutral-600">Your cart is empty</p>
                    <p className="text-[11px] text-neutral-400 mt-1">Explore our modular collection to fill state.</p>
                  </div>
                ) : (
                  <>
                    <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex gap-3 border-b border-neutral-50 pb-3 last:border-0 last:pb-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="h-14 w-14 rounded-lg object-cover bg-neutral-50 border border-neutral-100"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold text-neutral-900 truncate">{item.product.name}</h4>
                            <p className="text-[10px] text-neutral-500 mt-0.5">
                              {item.selectedColor ? `Color: ${item.selectedColor}` : item.product.brand}
                            </p>
                            <div className="flex items-center justify-between mt-1.5">
                              {/* Count Adjusters */}
                              <div className="flex items-center gap-2 rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5">
                                <button
                                  id={`cart-qty-dec-${item.product.id}`}
                                  onClick={() => updateQuantity(item.product.id, -1)}
                                  className="text-[10px] font-bold text-neutral-500 hover:text-neutral-800"
                                >
                                  -
                                </button>
                                <span className="text-[10px] font-mono font-medium">{item.quantity}</span>
                                <button
                                  id={`cart-qty-inc-${item.product.id}`}
                                  onClick={() => updateQuantity(item.product.id, 1)}
                                  className="text-[10px] font-bold text-neutral-500 hover:text-neutral-800"
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-xs font-mono font-semibold">${(item.product.price * item.quantity).toFixed(2)}</span>
                            </div>
                          </div>
                          <button
                            id={`cart-remove-${item.product.id}`}
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 text-neutral-400 hover:text-red-500 self-start transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-neutral-100 pt-3">
                      <div className="flex justify-between text-xs font-semibold text-neutral-900">
                        <span>Subtotal</span>
                        <span className="font-mono">${cartSubtotal.toFixed(2)}</span>
                      </div>
                      <p className="text-[10px] text-neutral-400 mt-1">Shipping & taxes are simulated at checkout.</p>
                      <button
                        id="cart-checkout-btn"
                        onClick={() => {
                          setIsCartOpen(false);
                          setScreen('checkout');
                        }}
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 outline-none"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Secure Checkout</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* User Profile Headshot */}
          <div className="hidden md:flex items-center gap-2 border-l border-neutral-200 pl-4">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDbET0xAW1nbe_Ug-l4CESd1qonPt1ydqv3y67Ejsypj6Pq1057L561vnLoMwMptUNIqZ8CtG4sD5Gsb-0ubByCdaGzPNeR6-HDmKgh58j26CQ6OCoXjvVCA7jNA93bOJrUU_rHdPRdSi6eEq1a3h15JOP38fFAZ5j8Zxe2Z_C7dDh3erPA4nk7ocFHXYUIpOKR9Lt97FuOj5_WU0HhRdzmedEv5brS028jGz8x-cd85XBaO-sbDCAlPaKeR4tfA-f7bIGlL9Z-rw"
              alt="User Headshot"
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-full border border-neutral-200 object-cover bg-neutral-50"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-full border border-neutral-100 text-neutral-700"
          >
            {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden border-t border-neutral-100 bg-white p-4 space-y-4">
          <div className="space-y-2">
            <button
              id="mobile-nav-home"
              onClick={() => {
                setScreen('home');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-sm font-semibold text-neutral-800"
            >
              Discover
            </button>
            <button
              id="mobile-nav-catalog"
              onClick={() => {
                setScreen('catalog');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-sm font-semibold text-neutral-800"
            >
              Curated Catalog
            </button>
          </div>
          <div className="border-t border-neutral-100 pt-3">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id="search-input-mobile"
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2 pl-10 pr-4 text-xs font-semibold text-neutral-900 outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
