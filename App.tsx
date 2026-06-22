import { useState } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data';
import { Product, CartItem, Order, ScreenState } from './types';

import Header from './components/Header';
import Footer from './components/Footer';
import StoreHome from './components/StoreHome';
import StoreCatalog from './components/StoreCatalog';
import StoreDetail from './components/StoreDetail';
import StoreCheckout from './components/StoreCheckout';
import AdminDashboard from './components/AdminDashboard';
import AdminProducts from './components/AdminProducts';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [currentScreen, setScreen] = useState<ScreenState>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(INITIAL_PRODUCTS[0]);
  const [categoryFilters, setCategoryFilters] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Combined quick basket inclusions
  const addToCart = (product: Product, quantity = 1, color?: string) => {
    // Determine color selection default fallback if undefined
    const finalColor = color || product.colors?.[0] || '';

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === finalColor
      );

      if (existingIdx > -1) {
        return prevCart.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prevCart, { product, quantity, selectedColor: finalColor }];
      }
    });

    // Dynamically alert or display cart actions
    const btn = document.getElementById('cart-dropdown-btn');
    if (btn) {
      btn.classList.add('scale-105', 'bg-neutral-100');
      setTimeout(() => {
        btn.classList.remove('scale-105', 'bg-neutral-100');
      }, 300);
    }
  };

  const handleOrderCompleted = (orderTotal: number, customerName: string) => {
    const initials = customerName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'CL';

    const newOrder: Order = {
      id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerInitials: initials,
      status: 'Pending',
      total: orderTotal,
      date: new Date().toISOString().split('T')[0]
    };

    setOrders((prev) => [newOrder, ...prev]);
  };

  return (
    <div id="shopmodern-application-shell" className="flex min-h-screen flex-col bg-neutral-50/30 selection:bg-neutral-900 selection:text-white">
      {/* Dynamic Brand Headers */}
      <Header
        currentScreen={currentScreen}
        setScreen={setScreen}
        cart={cart}
        setCart={setCart}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Primary Dynamic Content Frame */}
      <main className="flex-1">
        {currentScreen === 'home' && (
          <StoreHome
            products={products}
            setScreen={setScreen}
            setSelectedProduct={setSelectedProduct}
            setCategoryFilters={setCategoryFilters}
            addToCart={addToCart}
          />
        )}

        {currentScreen === 'catalog' && (
          <StoreCatalog
            products={products}
            setScreen={setScreen}
            setSelectedProduct={setSelectedProduct}
            categoryFilters={categoryFilters}
            setCategoryFilters={setCategoryFilters}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            addToCart={addToCart}
          />
        )}

        {currentScreen === 'detail' && (
          <StoreDetail
            product={selectedProduct}
            setScreen={setScreen}
            setSelectedProduct={setSelectedProduct}
            cart={cart}
            setCart={setCart}
            addToCart={addToCart}
          />
        )}

        {currentScreen === 'checkout' && (
          <StoreCheckout
            cart={cart}
            setCart={setCart}
            setScreen={setScreen}
            onOrderCompleted={handleOrderCompleted}
          />
        )}

        {currentScreen === 'admin-dashboard' && (
          <AdminDashboard
            orders={orders}
            products={products}
            setScreen={setScreen}
          />
        )}

        {currentScreen === 'admin-products' && (
          <AdminProducts
            products={products}
            setProducts={setProducts}
            setScreen={setScreen}
          />
        )}
      </main>

      {/* Dynamic Brand Footers */}
      <Footer />
    </div>
  );
}
