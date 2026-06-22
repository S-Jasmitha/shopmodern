export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  stock: number;
  sku: string;
  isBestseller?: boolean;
  isNew?: boolean;
  description: string;
  colors?: string[];
  specs?: Record<string, string>;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerInitials: string;
  status: 'Shipped' | 'Pending' | 'Cancelled';
  total: number;
  date: string;
}

export type ScreenState = 'home' | 'catalog' | 'detail' | 'checkout' | 'admin-dashboard' | 'admin-products';

export interface CatalogFilters {
  searchQuery: string;
  categories: string[];
  maxPrice: number;
  minRating: number;
}
