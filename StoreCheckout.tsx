import React, { useState } from 'react';
import { CreditCard, Truck, Users, ArrowLeft, Loader2, CheckCircle2, ShoppingBag } from 'lucide-react';
import { CartItem, ScreenState } from '../types';

interface StoreCheckoutProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setScreen: (screen: ScreenState) => void;
  onOrderCompleted: (orderTotal: number, customerName: string) => void;
}

export default function StoreCheckout({
  cart,
  setCart,
  setScreen,
  onOrderCompleted
}: StoreCheckoutProps) {
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<number>(1); // 1: Info & Delivery, 2: Payment, 3: Completed
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showOrderModal, setShowOrderModal] = useState<boolean>(false);
  const [generatedOrderId, setGeneratedOrderId] = useState<string>('');

  const cartSubtotal = cart.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
  const shippingCharge = shippingMethod === 'standard' ? 0.0 : 15.00;
  const taxCharge = cartSubtotal * 0.08;
  const grandTotal = cartSubtotal + shippingCharge + taxCharge;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid Email is required';
    if (!formData.address.trim()) errs.address = 'Street Address is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    if (!formData.zip.trim()) errs.zip = 'Valid Postal ZIP Code is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.cardNumber.trim() || formData.cardNumber.replace(/\s+/g, '').length < 16) {
      errs.cardNumber = 'Valid 16-Digit Card Number is required';
    }
    if (!formData.expiry.trim() || !formData.expiry.includes('/')) {
      errs.expiry = 'MM/YY required';
    }
    if (!formData.cvv.trim() || formData.cvv.length < 3) {
      errs.cvv = '3-4 Digit CVV required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const proceedToPayment = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const triggerOrderSubmit = () => {
    if (!validateStep2()) return;

    setIsProcessing(true);

    // Simulate connection lag with bank encryption gateway
    setTimeout(() => {
      setIsProcessing(false);
      const newId = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      setGeneratedOrderId(newId);
      setShowOrderModal(true);

      // Save into Admin Orders state!
      onOrderCompleted(grandTotal, formData.fullName);
    }, 1500);
  };

  const completeCheckoutFlow = () => {
    setCart([]); // Clear shopping basket
    setShowOrderModal(false);
    setScreen('home'); // Go home
  };

  return (
    <div id="checkout-workspace" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-neutral-900 text-left">
      {/* Back button */}
      <button
        id="checkout-back-btn"
        onClick={() => setScreen(step === 2 ? 'checkout' : 'catalog')}
        className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-black mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{step === 2 ? 'Return to Shipping Detail' : 'Return to Catalog'}</span>
      </button>

      {/* Steps indicators */}
      <div className="flex items-center justify-start gap-4 mb-10 border-b border-neutral-150 pb-5">
        <div className="flex items-center gap-2">
          <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${step >= 1 ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-400'}`}>1</span>
          <span className={`text-xs font-semibold ${step >= 1 ? 'text-neutral-900 border-b-2 border-neutral-950 pb-0.5' : 'text-neutral-450'}`}>Shipping & Shipping Option</span>
        </div>
        <div className="h-px w-10 bg-neutral-250" />
        <div className="flex items-center gap-2">
          <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${step >= 2 ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-400'}`}>2</span>
          <span className={`text-xs font-semibold ${step >= 2 ? 'text-neutral-900 border-b-2 border-neutral-950 pb-0.5' : 'text-neutral-450'}`}>Encrypted Payment</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFTSIDE FORM FIELDS - 7 cols */}
        <div className="lg:col-span-7 space-y-8">
          {step === 1 && (
            <div id="shipping-details-container" className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold">Delivery Protocol</h2>
                <p className="text-xs text-neutral-500 mt-1">Provide your destination coordinate for secure shipping.</p>
              </div>

              {/* Shipping forms */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Full Delivery Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Sarah Miller"
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.fullName ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.fullName && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.fullName}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Email Coordinates</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="sarah@modern.dev"
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.email ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.email && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Street Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="1204 NW Glisan St"
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.address ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.address && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">City Hub</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Portland"
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.city ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.city && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Postal ZIP Code</label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    placeholder="97209"
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.zip ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.zip && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.zip}</p>}
                </div>
              </div>

              {/* Transport Switchers */}
              <div className="pt-4 border-t border-neutral-100">
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">Transport Priority</h3>
                <div className="space-y-3">
                  <label
                    onClick={() => setShippingMethod('standard')}
                    className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer select-none transition-all ${
                      shippingMethod === 'standard' ? 'border-neutral-900 bg-neutral-50/50' : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'standard'}
                        readOnly
                        className="mt-0.5 text-neutral-900 focus:ring-neutral-900 h-3.5 w-3.5"
                      />
                      <div>
                        <p className="text-xs font-semibold text-neutral-900">Standard Delivery (Complimentary)</p>
                        <p className="text-[11px] text-neutral-500 mt-0.5 font-light">Arrives securely in 3 to 5 business days with tracking.</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-900">FREE</span>
                  </label>

                  <label
                    onClick={() => setShippingMethod('express')}
                    className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer select-none transition-all ${
                      shippingMethod === 'express' ? 'border-neutral-900 bg-neutral-50/50' : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'express'}
                        readOnly
                        className="mt-0.5 text-neutral-900 focus:ring-neutral-900 h-3.5 w-3.5"
                      />
                      <div>
                        <p className="text-xs font-semibold text-neutral-900">Express air courier</p>
                        <p className="text-[11px] text-neutral-500 mt-0.5 font-light">Delivered inside 24 to 48 hours via fast courier wings.</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-900">$15.00</span>
                  </label>
                </div>
              </div>

              <button
                id="continue-to-payment"
                onClick={proceedToPayment}
                className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-neutral-950 hover:opacity-90 font-semibold text-xs text-white uppercase tracking-wider transition-opacity mt-4 cursor-pointer"
              >
                <span>Continue to Encryption Payment</span>
              </button>
            </div>
          )}

          {step === 2 && (
            <div id="payment-details-container" className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold">Encrypted Credit Gate</h2>
                <p className="text-xs text-neutral-500 mt-1">All entries are dynamically obfuscated. Bank processing is sandboxed.</p>
              </div>

              {/* Hot-link secure cards logos */}
              <div className="flex items-center gap-3 bg-neutral-50 p-4 rounded-xl border border-neutral-100 mb-6">
                <CreditCard className="h-5 w-5 text-neutral-500" />
                <span className="text-xs font-semibold text-neutral-600">Supported: Visa, Mastercard, Paypal Integration</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-3">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Card Number Coordinates</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="4111 2222 3333 4444"
                    maxLength={19}
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.cardNumber ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.cardNumber && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.cardNumber}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Expiration MM/YY</label>
                  <input
                    type="text"
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    placeholder="12/28"
                    maxLength={5}
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.expiry ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.expiry && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.expiry}</p>}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">CVV Hash</label>
                  <input
                    type="password"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="***"
                    maxLength={4}
                    className={`w-full text-xs bg-white rounded-lg border p-3 border-neutral-250 pl-4 outline-none focus:border-neutral-900 ${errors.cvv ? 'border-red-400 bg-red-50/10' : ''}`}
                  />
                  {errors.cvv && <p className="text-[10px] text-red-500 font-semibold mt-1">{errors.cvv}</p>}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex gap-3">
                <button
                  id="payment-back-btn"
                  onClick={() => setStep(1)}
                  className="rounded-xl border border-neutral-250 bg-white hover:bg-neutral-50 px-5 text-xs font-semibold text-neutral-800 transition-colors h-12"
                >
                  Back
                </button>
                <button
                  id="payment-submit-btn"
                  onClick={triggerOrderSubmit}
                  disabled={isProcessing}
                  className="flex-1 rounded-xl bg-neutral-900 hover:opacity-90 font-semibold text-xs text-white uppercase tracking-wider transition-opacity h-12 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>Verifying Secure Encryption Gateway...</span>
                    </>
                  ) : (
                    <span>Submit & Process Purchase (${grandTotal.toFixed(2)})</span>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHTSIDE ORDER SUMMARY - 5 cols */}
        <div className="lg:col-span-1" />
        <div id="checkout-sidebar-summary" className="lg:col-span-4 bg-white border border-neutral-150 rounded-2xl p-6 h-fit text-left shadow-xs">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-900 mb-4 border-b border-neutral-100 pb-3">
            Your Assembly ({cart.reduce((ac, cu) => ac + cu.quantity, 0)})
          </h3>

          {cart.length === 0 ? (
            <div className="py-6 text-center text-neutral-400 text-xs">No items currently queued.</div>
          ) : (
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1 mb-6 border-b border-neutral-100 pb-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-lg object-cover bg-neutral-50 border border-neutral-100"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <h4 className="font-semibold text-neutral-905 truncate">{item.product.name}</h4>
                    <p className="text-neutral-500 mt-0.5">Qty: {item.quantity} {item.selectedColor ? ` | ${item.selectedColor}` : ''}</p>
                    <span className="block font-mono font-bold text-neutral-900 mt-1">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Money sums */}
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-neutral-500">
              <span>Assembly Subtotal</span>
              <span className="font-mono">${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Transit Standard</span>
              <span className="font-mono">{shippingCharge === 0 ? 'Complimentary' : `$${shippingCharge.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Tax (State Surcharge 8%)</span>
              <span className="font-mono">${taxCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-neutral-905 border-t border-neutral-100 pt-3 mt-3">
              <span>Total Capital</span>
              <span className="font-mono text-neutral-950">${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODAL RECEIPT */}
      {showOrderModal && (
        <div id="receipt-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div id="receipt-modal" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-neutral-150 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-display text-lg font-bold text-neutral-900">Purchase Successfully Logged</h3>
              <p className="text-xs text-neutral-500 mt-1">Thank you. Your modern assembly credentials have been routed.</p>
            </div>

            <div className="mt-6 border-t border-b border-neutral-100 py-4 space-y-2.5 text-xs text-left">
              <div className="flex justify-between">
                <span className="text-neutral-400 font-mono text-[10px] uppercase">Transaction Identifier</span>
                <span className="font-mono font-bold text-neutral-800">{generatedOrderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-mono text-[10px] uppercase">Client Name</span>
                <span className="text-neutral-800 font-medium">{formData.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-mono text-[10px] uppercase">Amount Encrypted Charged</span>
                <span className="font-mono font-bold text-neutral-950">${grandTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400 font-mono text-[10px] uppercase">Delivery Standard Code</span>
                <span className="text-neutral-800">DHL Global {shippingMethod === 'standard' ? 'Ground' : 'Air Jet'}</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                id="receipt-complete"
                onClick={completeCheckoutFlow}
                className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-neutral-950 font-semibold text-xs text-white uppercase tracking-wider transition-opacity cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Keep Browsing Curations</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
