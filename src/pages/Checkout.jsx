import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { CreditCard, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';

const Checkout = () => {
  const cartTotal = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0));
  const [step, setStep] = useState(1); // 1: address, 2: payment

  const paymentMethods = [
    { id: 'card', icon: CreditCard, label: 'Credit/Debit Card', desc: '**** **** **** 1234' },
    { id: 'paypal', icon: 'PayPal', label: 'PayPal', desc: 'Secure online payment' },
    { id: 'bank', icon: 'Bank Transfer', label: 'Bank Transfer', desc: 'Direct bank payment' },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl shadow-glass p-8">
            <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
            <form className="grid md:grid-cols-2 gap-6">
              <input className="p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="First Name" />
              <input className="p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500" placeholder="Last Name" />
              <input className="md:col-span-2 p-4 border border-gray-200 rounded-2xl focus:ring-2" placeholder="Street Address" />
              <input className="p-4 border border-gray-200 rounded-2xl focus:ring-2" placeholder="City" />
              <input className="p-4 border border-gray-200 rounded-2xl focus:ring-2" placeholder="State" />
              <input className="p-4 border border-gray-200 rounded-2xl focus:ring-2" placeholder="ZIP Code" />
              <input className="md:col-span-2 p-4 border border-gray-200 rounded-2xl focus:ring-2" placeholder="Phone Number" />
            </form>
          </div>

          {step === 2 && (
            <div className="bg-white rounded-3xl shadow-glass p-8">
              <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {paymentMethods.map((method) => {
                  const Icon = method.icon === 'PayPal' ? '💳' : CreditCard; // Simplified
                  return (
                    <label key={method.id} className="glass-card p-6 cursor-pointer hover:shadow-card-hover transition-all flex items-center gap-4 rounded-3xl">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl text-white">
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{method.label}</h4>
                        <p className="text-sm text-gray-600">{method.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button 
              className="px-8 py-4 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 font-semibold transition-all hover:shadow-md"
              onClick={() => setStep(1)}
            >
              Back
            </button>
            <button className="flex-1 btn-primary text-lg py-4 px-8">
              {step === 1 ? 'Continue to Payment' : 'Place Order'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="space-y-3 text-lg">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-green-600 font-semibold">
                <span>Free Shipping</span>
                <span>$0</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span>${cartTotal.toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl">
              <Truck className="w-6 h-6 text-green-600" />
              <div>
                <div className="font-semibold">Free Shipping</div>
                <div>Delivered in 2-3 business days</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <div>
                <div className="font-semibold">Secure Payment</div>
                <div>SSL encrypted, 100% safe</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
