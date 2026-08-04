import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Truck, Car, Utensils, Phone, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, MapPin, Receipt, Clock } from 'lucide-react';
import { CartItem, OrderType, CustomerDetails } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  // Checkout step
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mpesaReceiptCode, setMpesaReceiptCode] = useState('');

  // Form details
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    email: '',
    deliveryAddress: '',
    neighborhood: 'Parklands',
    paymentMethod: 'mpesa',
    mpesaNumber: '0724100100',
    specialNotes: '',
  });

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  
  const deliveryFee =
    orderType === 'delivery'
      ? customer.neighborhood === 'Parklands' || customer.neighborhood === 'Westlands'
        ? 150
        : 250
      : 0;

  const totalAmount = Math.max(0, subtotal + deliveryFee - appliedDiscount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'MISTERWOK2004' || promoCode.trim().toUpperCase() === 'HALAL10') {
      setAppliedDiscount(200);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try MISTERWOK2004');
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.phone) {
      alert('Please fill in your name and phone number.');
      return;
    }

    setIsProcessing(true);

    // Simulate STK Push or Order Processing
    setTimeout(() => {
      const code = 'MW' + Math.random().toString(36).substring(2, 8).toUpperCase();
      setMpesaReceiptCode(code);
      setIsProcessing(false);
      setStep('confirmed');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-lg bg-[#050505] text-[#F5F5F5] h-full flex flex-col shadow-2xl border-l border-white/10 relative animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-[#111111] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#F27D26]" />
            <h2 className="text-lg font-extrabold text-white uppercase tracking-tight">Your Order</h2>
            <span className="text-xs bg-[#F27D26]/20 text-[#F27D26] px-2.5 py-0.5 rounded-full font-bold font-mono">
              {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body based on step */}
        {step === 'cart' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
            
            {/* Order Type Selector */}
            <div className="grid grid-cols-3 gap-2 bg-[#111111] p-1.5 rounded-2xl border border-white/5">
              <button
                onClick={() => setOrderType('delivery')}
                className={`py-2 px-1 rounded-xl text-xs font-bold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-1.5 transition-all ${
                  orderType === 'delivery'
                    ? 'bg-[#F27D26] text-black shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Delivery</span>
              </button>

              <button
                onClick={() => setOrderType('pickup')}
                className={`py-2 px-1 rounded-xl text-xs font-bold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-1.5 transition-all ${
                  orderType === 'pickup'
                    ? 'bg-[#F27D26] text-black shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Car className="w-3.5 h-3.5" />
                <span>Pickup</span>
              </button>

              <button
                onClick={() => setOrderType('dine_in')}
                className={`py-2 px-1 rounded-xl text-xs font-bold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-1.5 transition-all ${
                  orderType === 'dine_in'
                    ? 'bg-[#F27D26] text-black shadow'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Utensils className="w-3.5 h-3.5" />
                <span>Dine-In</span>
              </button>
            </div>

            {/* Cart Items List */}
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-white/20 mx-auto" />
                <h3 className="text-base font-extrabold text-white uppercase tracking-tight">Your cart is empty</h3>
                <p className="text-xs text-white/50">Add some delicious wok dishes from the menu to start your order.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#111111] rounded-2xl border border-white/5 flex items-center justify-between gap-3"
                  >
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                        {item.menuItem.name}
                      </h4>
                      <p className="text-[11px] text-[#F27D26] font-mono font-bold">
                        Ksh {item.menuItem.price.toLocaleString()}
                      </p>
                      <span className="text-[10px] text-white/40 block truncate">
                        Spice: {item.spicinessChoice.toUpperCase()}
                        {item.specialInstructions ? ` · "${item.specialInstructions}"` : ''}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className="flex items-center bg-[#050505] rounded-lg border border-white/10">
                        <button
                          onClick={() => onUpdateQuantity(idx, -1)}
                          className="px-2 py-1 text-white/70 hover:text-white font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-[#F27D26]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(idx, 1)}
                          className="px-2 py-1 text-white/70 hover:text-white font-bold text-xs"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-white/40 hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Promo Code Input */}
            {cartItems.length > 0 && (
              <div className="bg-[#111111] p-3 rounded-2xl border border-white/5 space-y-2">
                <span className="text-[11px] text-white/70 font-semibold block uppercase tracking-wider">Promo Code</span>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="e.g. MISTERWOK2004"
                    className="flex-1 bg-[#050505] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white uppercase focus:outline-none focus:border-[#F27D26]"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-1.5 bg-[#F27D26] text-black font-extrabold text-xs rounded-xl hover:bg-[#e06c19] uppercase tracking-wider"
                  >
                    Apply
                  </button>
                </div>
                {appliedDiscount > 0 && (
                  <p className="text-[11px] text-emerald-400 font-semibold">
                    ✓ Promo applied! Saved Ksh {appliedDiscount}
                  </p>
                )}
                {promoError && <p className="text-[11px] text-red-400">{promoError}</p>}
              </div>
            )}

          </div>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handleCompleteOrder} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#F27D26] border-b border-white/5 pb-2 uppercase tracking-tight">
              Customer & Delivery Information
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  placeholder="e.g. Gillian Muiruri"
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Phone Number (M-Pesa) *</label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="0724 100 100"
                  className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              {orderType === 'delivery' && (
                <>
                  <div>
                    <label className="text-xs font-semibold text-white/60 block mb-1">Neighborhood / Area</label>
                    <select
                      value={customer.neighborhood}
                      onChange={(e) => setCustomer({ ...customer, neighborhood: e.target.value })}
                      className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                    >
                      <option value="Parklands">Parklands (KenGen / Kolobot Rd area - Ksh 150)</option>
                      <option value="Westlands">Westlands (Ksh 150)</option>
                      <option value="Highridge">Highridge (Ksh 150)</option>
                      <option value="Kilimani">Kilimani / Lavington (Ksh 250)</option>
                      <option value="CBD">Nairobi CBD (Ksh 250)</option>
                      <option value="Gigiri">Gigiri / Muthaiga (Ksh 250)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-white/60 block mb-1">Specific Delivery Address</label>
                    <textarea
                      rows={2}
                      value={customer.deliveryAddress}
                      onChange={(e) => setCustomer({ ...customer, deliveryAddress: e.target.value })}
                      placeholder="e.g. KenGen RBS Apartments, 3rd Floor, Flat 3B"
                      className="w-full bg-[#111111] border border-white/10 rounded-2xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-semibold text-white/60 block mb-1">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomer({ ...customer, paymentMethod: 'mpesa' })}
                    className={`p-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 ${
                      customer.paymentMethod === 'mpesa'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                        : 'bg-[#111111] text-white/50 border-white/5'
                    }`}
                  >
                    <span>📱 M-Pesa Express</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomer({ ...customer, paymentMethod: 'cash' })}
                    className={`p-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 ${
                      customer.paymentMethod === 'cash'
                        ? 'bg-[#F27D26]/20 text-[#F27D26] border-[#F27D26]'
                        : 'bg-[#111111] text-white/50 border-white/5'
                    }`}
                  >
                    <span>💵 Cash / Card</span>
                  </button>
                </div>
              </div>

              {customer.paymentMethod === 'mpesa' && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl text-[11px] text-emerald-200 space-y-1">
                  <span className="font-bold text-emerald-300 block">⚡ M-Pesa STK Push Simulation</span>
                  <p>An instant payment prompt will be sent to your phone number ({customer.phone || '07XX XXX XXX'}).</p>
                </div>
              )}
            </div>

            <div className="pt-2 flex space-x-2">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="flex-1 py-3 bg-[#111111] text-white/70 rounded-full text-xs font-bold uppercase tracking-wider"
              >
                Back to Cart
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="flex-[2] py-3 bg-[#F27D26] hover:bg-[#e06c19] text-black font-extrabold rounded-full text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2"
              >
                {isProcessing ? (
                  <span>Sending STK Push...</span>
                ) : (
                  <>
                    <span>Confirm Order (Ksh {totalAmount.toLocaleString()})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmed Receipt */}
        {step === 'confirmed' && (
          <div className="flex-1 overflow-y-auto p-5 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-extrabold text-white uppercase tracking-tighter">Order Confirmed!</h3>
              <p className="text-xs text-[#F27D26] font-semibold uppercase tracking-wider">
                Mister Wok Parklands Kitchen is firing up the wok!
              </p>
            </div>

            {/* M-Pesa Receipt Banner */}
            <div className="bg-emerald-950/80 border border-emerald-500/40 p-4 rounded-2xl text-left space-y-2 text-xs">
              <div className="flex justify-between items-center text-emerald-300 font-bold border-b border-emerald-800/80 pb-2">
                <span className="font-mono">Receipt Ref: {mpesaReceiptCode}</span>
                <span className="bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded text-[10px]">PAID via M-Pesa</span>
              </div>
              <p className="text-white/70">
                Customer: <strong className="text-white">{customer.name}</strong> ({customer.phone})
              </p>
              <p className="text-white/70">
                Estimated Time: <strong className="text-[#F27D26]">25–35 minutes</strong>
              </p>
              <p className="text-white/70">
                Mode: <strong className="text-white uppercase">{orderType}</strong>
              </p>
            </div>

            {/* Summary Items */}
            <div className="bg-[#111111] p-4 rounded-2xl border border-white/5 text-left space-y-2 text-xs">
              <span className="font-bold text-[#F27D26] uppercase tracking-widest block text-[10px]">Order Summary</span>
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between text-white/70">
                  <span>
                    {item.quantity}x {item.menuItem.name}
                  </span>
                  <span className="font-mono">Ksh {(item.menuItem.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t border-white/5 pt-2 flex justify-between font-bold text-white text-sm">
                <span>Total Amount</span>
                <span className="text-[#F27D26] font-mono">Ksh {totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <p className="text-xs text-white/50">
              Need assistance? Call kitchen desk directly at{' '}
              <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-[#F27D26] font-bold underline">
                0724 100100
              </a>
            </p>

            <button
              onClick={() => {
                onClearCart();
                setStep('cart');
                onClose();
              }}
              className="w-full py-3.5 bg-[#F27D26] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-[#e06c19]"
            >
              Done & Return to Menu
            </button>
          </div>
        )}

        {/* Footer Totals Bar when in 'cart' step */}
        {step === 'cart' && cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-white/10 bg-[#111111] space-y-3">
            <div className="space-y-1.5 text-xs text-white/60">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">Ksh {subtotal.toLocaleString()}</span>
              </div>
              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>Delivery ({customer.neighborhood})</span>
                  <span className="font-mono">Ksh {deliveryFee}</span>
                </div>
              )}
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo Discount</span>
                  <span className="font-mono">- Ksh {appliedDiscount}</span>
                </div>
              )}
              <div className="flex justify-between font-extrabold text-sm text-white pt-2 border-t border-white/5">
                <span>Total</span>
                <span className="text-[#F27D26] text-base font-mono">Ksh {totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 bg-[#F27D26] hover:bg-[#e06c19] text-black font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
