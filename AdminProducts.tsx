import React, { useState, useMemo } from 'react';
import { Plus, Search, Edit2, Trash2, ShieldAlert, CheckCircle, PackageOpen, AlertCircle, X } from 'lucide-react';
import { Product } from '../types';

interface AdminProductsProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setScreen: (screen: 'admin-dashboard' | 'admin-products' | 'home') => void;
}

export default function AdminProducts({
  products,
  setProducts,
  setScreen
}: AdminProductsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [formFields, setFormFields] = useState({
    name: '',
    brand: '',
    category: 'Electronics',
    price: '',
    stock: '',
    sku: '',
    image: '',
    description: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const categories = useMemo(() => {
    const list = products.map((p) => p.category);
    return ['All', ...Array.from(new Set(list))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [products, searchQuery, selectedCategory]);

  const deleteProduct = (id: string) => {
    if (confirm('Are you certain you wish to purge this curation from active inventories?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormFields({
      name: '',
      brand: '',
      category: 'Electronics',
      price: '',
      stock: '',
      sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMC5DpRkUv9orgstHCuCl-jxjWteatXmvV_nKvzKGt0NrV4ihsLTsgodyDan8E64Y7WlYdyKW7uNUY8oVPTRASfKqubkbK60czQpa5cYnyP1-HdBmb0B5_fx-OPvbix3WPdsdPHcQuy-IRC-G6K_SVa31Cw_N6yVAWXSFI9-945ndHJ7G1OJ6ouPHx_BqXSmV_UyLwWFuKKC4ExxNPGDzFPylAjT5H5dFxzOShAnrkgwuAndouY1uVJf2IkMLO0Ai5W6l-Kr-rTpI', // default Zenith image fallback
      description: ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormFields({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price.toString(),
      stock: product.stock.toString(),
      sku: product.sku,
      image: product.image,
      description: product.description
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleFormInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormFields({ ...formFields, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formFields.name.trim()) errors.name = 'Curation Name is required';
    if (!formFields.brand.trim()) errors.brand = 'Brand identity is required';
    if (!formFields.sku.trim()) errors.sku = 'SKU model designation is required';
    if (isNaN(Number(formFields.price)) || Number(formFields.price) <= 0) {
      errors.price = 'Valid numeric Price coordinate is required';
    }
    if (isNaN(Number(formFields.stock)) || Number(formFields.stock) < 0) {
      errors.stock = 'Valid numeric stock count required';
    }
    if (!formFields.image.trim()) errors.image = 'Hotlinked JPG/PNG asset URL is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const priceNum = Number(formFields.price);
    const stockNum = Math.floor(Number(formFields.stock));

    if (editingProduct) {
      // Edit mode
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formFields.name,
                brand: formFields.brand,
                category: formFields.category,
                price: priceNum,
                stock: stockNum,
                sku: formFields.sku,
                image: formFields.image,
                description: formFields.description
              }
            : p
        )
      );
    } else {
      // Create mode
      const newProduct: Product = {
        id: formFields.name.trim().toLowerCase().replace(/\s+/g, '-'),
        name: formFields.name,
        brand: formFields.brand,
        category: formFields.category,
        price: priceNum,
        stock: stockNum,
        sku: formFields.sku,
        image: formFields.image,
        description: formFields.description || 'Curated minimalist lifestyle solutions.',
        rating: 4.8,
        reviewCount: 42
      };
      setProducts((prev) => [newProduct, ...prev]);
    }

    setIsModalOpen(false);
  };

  return (
    <div id="admin-inventory-page" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-neutral-900 text-left">
      {/* Top Console greetings */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-200 pb-6 mb-8 gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Interactive Logs</span>
          <h1 className="font-display text-2.5xl font-extrabold tracking-tight text-neutral-900 mt-1">Curation Inventories</h1>
          <p className="text-xs text-neutral-500 mt-1">Edit price rates, stock alert thresholds, SKUs, and assets on the fly.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="admin-to-dashboard"
            onClick={() => setScreen('admin-dashboard')}
            className="rounded-xl border border-neutral-250 bg-white hover:bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-800 transition-colors cursor-pointer"
          >
            System Analytics Board
          </button>
          <button
            id="deploy-curation-btn"
            onClick={handleOpenAddModal}
            className="rounded-xl bg-neutral-900 hover:opacity-95 px-4 py-2 text-xs font-semibold text-white transition-opacity flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Deploy New Curation</span>
          </button>
        </div>
      </div>

      {/* SEARCH AND NAVIGATION FILTERS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            id="admin-search-products"
            type="text"
            placeholder="Search SKU coordinates, brand name, curation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-neutral-250 bg-white py-2 pl-10 pr-4 text-xs font-medium text-neutral-900 outline-none focus:border-neutral-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">Workspace space:</span>
          <select
            id="admin-category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white border text-neutral-800 font-medium border-neutral-250 rounded-xl py-2 px-3 text-xs outline-none cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Curated Categories' : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* CORE INVENTORY SUMMARY BOARD */}
      <div className="bg-white border border-neutral-150 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50/50 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                <th className="py-3 px-6">Curated Item</th>
                <th className="py-3 px-6">Space Category</th>
                <th className="py-3 px-6">SKU Identifier</th>
                <th className="py-3 px-6 text-right">Unit Price</th>
                <th className="py-3 px-6">Stock level</th>
                <th className="py-3 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-xs text-neutral-700 divide-y divide-neutral-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-400">
                    No curations matched your query.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const stockStatus =
                    p.stock === 0
                      ? 'Out of Stock'
                      : p.stock < 10
                      ? 'Low Stock Flag'
                      : 'Healthy Buffer';

                  const badgeStyle =
                    p.stock === 0
                      ? 'bg-red-50 text-red-800 border-red-100'
                      : p.stock < 10
                      ? 'bg-amber-50 text-amber-805 border-amber-100'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-100';

                  return (
                    <tr key={p.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.name} referrerPolicy="no-referrer" className="h-10 w-10 rounded-lg object-cover bg-neutral-50 border border-neutral-100" />
                          <div>
                            <p className="font-bold text-neutral-905">{p.name}</p>
                            <p className="text-[10px] text-neutral-400 uppercase tracking-widest">{p.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded-full">{p.category}</span>
                      </td>
                      <td className="py-4 px-6 font-mono text-neutral-500">{p.sku}</td>
                      <td className="py-4 px-6 text-right font-mono font-bold text-neutral-900">${p.price.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${badgeStyle}`}>
                          {p.stock === 0 ? (
                            <ShieldAlert className="h-3 w-3 text-red-500" />
                          ) : p.stock < 10 ? (
                            <AlertCircle className="h-3 w-3 text-amber-505" />
                          ) : (
                            <CheckCircle className="h-3 w-3 text-emerald-500" />
                          )}
                          <span>{p.stock} units ({stockStatus})</span>
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            id={`edit-item-${p.id}`}
                            onClick={() => handleOpenEditModal(p)}
                            className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer"
                            title="Edit Product Details"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            id={`delete-item-${p.id}`}
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 rounded-md text-neutral-400 hover:text-red-650 hover:bg-red-50/50 transition-colors cursor-pointer"
                            title="Purge Active Curation"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* POPUP DEPLOY & EDIT SYSTEM MODAL */}
      {isModalOpen && (
        <div id="deploy-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div id="deploy-modal" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-neutral-150 animate-in fade-in zoom-in-95 duration-100 text-neutral-900 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-5">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Curation Data Registry</span>
                <h3 className="text-sm font-extrabold font-display mt-0.5">
                  {editingProduct ? `Modify Entry: ${editingProduct.sku}` : 'Deploy Brand New Curation Entry'}
                </h3>
              </div>
              <button
                id="close-deploy-modal-btn"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-neutral-50 text-neutral-400"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Curation Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formFields.name}
                    onChange={handleFormInputChange}
                    placeholder="Luna Brass Floor Lamp"
                    className={`w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900 ${formErrors.name ? 'border-red-400' : ''}`}
                  />
                  {formErrors.name && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Brand Identity</label>
                  <input
                    type="text"
                    name="brand"
                    value={formFields.brand}
                    onChange={handleFormInputChange}
                    placeholder="Home Decor"
                    className={`w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900 ${formErrors.brand ? 'border-red-400' : ''}`}
                  />
                  {formErrors.brand && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.brand}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Space Category</label>
                  <select
                    name="category"
                    value={formFields.category}
                    onChange={handleFormInputChange}
                    className="w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none cursor-pointer focus:border-neutral-900"
                  >
                    <option value="Audio">Audio</option>
                    <option value="Smart Home">Smart Home</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home">Home</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Home Decor">Home Decor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Value Rate ($ USD)</label>
                  <input
                    type="text"
                    name="price"
                    value={formFields.price}
                    onChange={handleFormInputChange}
                    placeholder="189.00"
                    className={`w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900 ${formErrors.price ? 'border-red-400' : ''}`}
                  />
                  {formErrors.price && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.price}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Starting Stock Buffers</label>
                  <input
                    type="text"
                    name="stock"
                    value={formFields.stock}
                    onChange={handleFormInputChange}
                    placeholder="18"
                    className={`w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900 ${formErrors.stock ? 'border-red-400' : ''}`}
                  />
                  {formErrors.stock && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.stock}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">SKU identifier</label>
                  <input
                    type="text"
                    name="sku"
                    value={formFields.sku}
                    onChange={handleFormInputChange}
                    placeholder="DECO-3301-BR"
                    className={`w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900 ${formErrors.sku ? 'border-red-400' : ''}`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Curated Image Asset (Hotlinked URL)</label>
                  <input
                    type="text"
                    name="image"
                    value={formFields.image}
                    onChange={handleFormInputChange}
                    placeholder="Provide image coordinates..."
                    className={`w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900 ${formErrors.image ? 'border-red-400' : ''}`}
                  />
                  {formErrors.image && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.image}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Narrative Description</label>
                  <textarea
                    name="description"
                    value={formFields.description}
                    onChange={handleFormInputChange}
                    placeholder="Write custom aesthetic lines detailing design, materials, and physics resonance..."
                    rows={3}
                    className="w-full text-xs bg-white rounded-lg border p-2.5 border-neutral-250 outline-none focus:border-neutral-900"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex gap-3 justify-end">
                <button
                  type="button"
                  id="cancel-form-btn"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-neutral-250 bg-white hover:bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="submit-form-btn"
                  className="rounded-xl bg-neutral-905 hover:opacity-90 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  {editingProduct ? 'Commit Changes' : 'Deploy Active Curation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
