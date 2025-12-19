
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, Trash2, Plus, Minus, ArrowLeft, 
  CreditCard, ShieldCheck, Truck, CheckCircle, 
  Wallet, Landmark, Banknote, X, Info
} from 'lucide-react';
import { CartItem } from '../types';
import { api } from '../services/mockApi';

interface CartPageProps {
  cart: CartItem[];
  updateQuantity: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clearCart: () => void;
}

type CheckoutStep = 'cart' | 'payment' | 'success';

const CartPage: React.FC<CartPageProps> = ({ cart, updateQuantity, remove, clearCart }) => {
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'stripe' | 'cod'>('cod');
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.cartQuantity), 0);
  const shipping = cart.length > 0 ? 250 : 0;
  const total = subtotal + shipping;
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    setStep('payment');
  };

  const handleFinalPayment = async () => {
    setIsProcessing(true);
    try {
      await api.createOrder({
        userId: 'GUEST',
        userName: 'Guest User',
        totalPrice: total,
        items: cart.map(item => ({
          bookId: item.id,
          title: item.title,
          quantity: item.cartQuantity,
          price: item.price
        }))
      });
      
      // Simulate payment network delay
      setTimeout(() => {
        setIsProcessing(false);
        setStep('success');
        clearCart();
      }, 2500);
    } catch (err) {
      setIsProcessing(false);
      alert('Checkout failed. Please try again.');
    }
  };

  if (step === 'success') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center text-center">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1, rotate: [0, 10, -10, 0] }} 
          className="bg-emerald-100 p-6 rounded-full text-emerald-600 mb-8"
        >
          <CheckCircle className="h-20 w-20" />
        </motion.div>
        <h1 className="text-4xl font-black text-gray-900 mb-4">Order Placed Successfully!</h1>
        <p className="text-xl text-gray-500 mb-10 max-w-md">
          Thank you for your purchase. Your order has been confirmed and is being prepared for dispatch. 
          Expect delivery in 3-5 working days.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-indigo-700 transition-all">Back to Home</Link>
          <button onClick={() => setStep('cart')} className="bg-gray-100 text-gray-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all">Browse More Books</button>
        </div>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <button 
          onClick={() => setStep('cart')}
          className="flex items-center text-gray-500 hover:text-indigo-600 font-semibold mb-8 transition-colors group"
        >
          <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Back to Cart
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Payment Methods */}
          <div className="lg:col-span-3 space-y-8">
            <h2 className="text-3xl font-black text-gray-900">Secure Payment</h2>
            
            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Select Payment Method</label>
              
              <div 
                onClick={() => setPaymentMethod('card')}
                className={`p-6 rounded-3xl border-2 cursor-pointer transition-all flex items-center space-x-4 ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
              >
                <div className={`p-3 rounded-2xl ${paymentMethod === 'card' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <CreditCard className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">Credit / Debit Card</p>
                  <p className="text-sm text-gray-500">Pay securely with Visa or Mastercard</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-indigo-600' : 'border-gray-300'}`}>
                  {paymentMethod === 'card' && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                </div>
              </div>

              <div 
                onClick={() => setPaymentMethod('paypal')}
                className={`p-6 rounded-3xl border-2 cursor-pointer transition-all flex items-center space-x-4 ${paymentMethod === 'paypal' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
              >
                <div className={`p-3 rounded-2xl ${paymentMethod === 'paypal' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <Wallet className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">PayPal</p>
                  <p className="text-sm text-gray-500">Instant checkout with your PayPal account</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'paypal' ? 'border-indigo-600' : 'border-gray-300'}`}>
                  {paymentMethod === 'paypal' && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                </div>
              </div>

              <div 
                onClick={() => setPaymentMethod('stripe')}
                className={`p-6 rounded-3xl border-2 cursor-pointer transition-all flex items-center space-x-4 ${paymentMethod === 'stripe' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
              >
                <div className={`p-3 rounded-2xl ${paymentMethod === 'stripe' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <Landmark className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">Stripe</p>
                  <p className="text-sm text-gray-500">Easy payment via Stripe Gateway</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'stripe' ? 'border-indigo-600' : 'border-gray-300'}`}>
                  {paymentMethod === 'stripe' && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                </div>
              </div>

              <div 
                onClick={() => setPaymentMethod('cod')}
                className={`p-6 rounded-3xl border-2 cursor-pointer transition-all flex items-center space-x-4 ${paymentMethod === 'cod' ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}
              >
                <div className={`p-3 rounded-2xl ${paymentMethod === 'cod' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <Banknote className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">Cash on Delivery</p>
                  <p className="text-sm text-gray-500">Pay when you receive your order</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-indigo-600' : 'border-gray-300'}`}>
                  {paymentMethod === 'cod' && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                </div>
              </div>
            </div>

            {paymentMethod !== 'cod' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex items-start space-x-3"
              >
                <Info className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-indigo-700 font-medium">
                  You will be redirected to the secure {paymentMethod.toUpperCase()} gateway to complete your payment.
                </p>
              </motion.div>
            )}
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-black text-gray-900 mb-6">Order Summary</h3>
              <div className="max-h-60 overflow-y-auto mb-6 pr-2 space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img src={item.image} className="w-12 h-16 rounded-lg object-cover" alt="" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.cartQuantity} x RS. {item.price.toLocaleString()}</p>
                    </div>
                    <p className="font-bold text-gray-900 text-sm whitespace-nowrap">RS. {(item.price * item.cartQuantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 pt-6 border-t border-gray-100 mb-8">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">RS. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Delivery</span>
                  <span className="font-bold text-gray-900">RS. {shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-lg font-black text-gray-900">Total</span>
                  <span className="text-xl font-black text-indigo-600">RS. {total.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={handleFinalPayment}
                disabled={isProcessing}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 disabled:bg-gray-200 disabled:shadow-none transition-all flex items-center justify-center space-x-3"
              >
                {isProcessing ? (
                  <div className="flex items-center space-x-2">
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="h-6 w-6 border-2 border-white border-t-transparent rounded-full" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <>
                    <ShieldCheck className="h-6 w-6" />
                    <span>Proceed to Pay</span>
                  </>
                )}
              </button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-gray-400 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="h-4 w-4" />
                <span>SSL Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart List */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-black text-gray-900">Your Shopping Cart</h1>
            <span className="text-gray-500 font-bold">{cart.length} Items</span>
          </div>

          {cart.length > 0 ? (
            <div className="space-y-6">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex items-center space-x-6"
                  >
                    <img src={item.image} alt={item.title} className="w-24 h-32 rounded-2xl object-cover shadow-md" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-gray-900 truncate">{item.title}</h3>
                      <p className="text-gray-500 font-medium mb-4">{item.author}</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                          <button 
                            onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                            className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-400 hover:text-indigo-600"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center font-black text-gray-900">{item.cartQuantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                            className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all text-gray-400 hover:text-indigo-600"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button 
                          onClick={() => remove(item.id)}
                          className="text-gray-300 hover:text-rose-500 transition-colors p-2"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-gray-900">RS. {(item.price * item.cartQuantity).toLocaleString()}</p>
                      <p className="text-sm text-gray-400 font-medium">RS. {item.price.toLocaleString()} each</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
              <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-8 max-w-xs mx-auto">Looks like you haven't added any books yet. Start exploring our collection!</p>
              <Link to="/browse" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all inline-flex items-center">
                <ArrowLeft className="mr-2 h-5 w-5" /> Browse Books
              </Link>
            </div>
          )}
        </div>

        {/* Checkout Sidebar Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Subtotal</span>
                <span className="text-gray-900 font-bold">RS. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Standard Delivery</span>
                <span className="text-gray-900 font-bold">RS. {shipping.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Tax (Included)</span>
                <span className="text-gray-900 font-bold">RS. 0</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between">
                <span className="text-xl font-black text-gray-900">Total</span>
                <span className="text-2xl font-black text-indigo-600">RS. {total.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={handlePlaceOrder}
              disabled={cart.length === 0}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 disabled:bg-gray-200 disabled:shadow-none transition-all flex items-center justify-center space-x-3"
            >
              <CreditCard className="h-6 w-6" />
              <span>Checkout Order</span>
            </button>

            <div className="mt-8 flex items-center justify-center space-x-4 text-gray-400">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm font-medium">Secure local payment</span>
            </div>

            <div className="mt-8 p-4 bg-amber-50 rounded-2xl flex items-start space-x-3 text-amber-700 text-sm">
              <div className="bg-amber-100 p-1.5 rounded-lg flex-shrink-0">
                <Truck className="h-4 w-4" />
              </div>
              <p>Cash on Delivery (COD) is available nationwide. Free shipping for orders above <strong>RS. 5,000</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartPage;
