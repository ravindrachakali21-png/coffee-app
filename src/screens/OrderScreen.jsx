import { useState } from 'react';
import { ChevronLeftIcon, ChevronDownIcon, ChevronRightIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function OrderScreen({ coffee, onBack, onPlaceOrder }) {
  const [mode, setMode] = useState('deliver');
  const [qty, setQty] = useState(1);

  const price = coffee.price;
  const deliveryFee = 1.0;
  const total = (price + deliveryFee).toFixed(2);

  return (
    <div className="flex flex-col h-full min-h-[844px] bg-[#f5f5f5]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4 bg-[#f5f5f5]">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center">
          <ChevronLeftIcon className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
        </button>
        <span className="text-[18px] font-bold text-gray-900">Order</span>
        <div className="w-9" />
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-28 px-5" style={{ scrollbarWidth: 'none' }}>

        {/* Deliver / Pick Up Toggle */}
        <div className="flex bg-gray-200 rounded-2xl p-1 mb-6">
          <button
            onClick={() => setMode('deliver')}
            className={`flex-1 py-3 rounded-xl text-[15px] font-semibold transition-all ${
              mode === 'deliver' ? 'bg-primary text-white shadow-sm' : 'text-gray-500'
            }`}
          >
            Deliver
          </button>
          <button
            onClick={() => setMode('pickup')}
            className={`flex-1 py-3 rounded-xl text-[15px] font-semibold transition-all ${
              mode === 'pickup' ? 'bg-primary text-white shadow-sm' : 'text-gray-500'
            }`}
          >
            Pick Up
          </button>
        </div>

        {/* Delivery Address */}
        <h3 className="font-bold text-[17px] text-gray-900 mb-3">Delivery Address</h3>
        <div className="mb-3">
          <p className="font-bold text-[15px] text-gray-900">Jl. Kpg Sutoyo</p>
          <p className="text-gray-400 text-[13px] mt-0.5">Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.</p>
        </div>
        <div className="flex gap-3 mb-5">
          <button className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-[13px] text-gray-700 font-medium">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            Edit Address
          </button>
          <button className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-[13px] text-gray-700 font-medium">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Add Note
          </button>
        </div>

        <div className="h-px bg-gray-200 mb-5" />

        {/* Item */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
            <img src={coffee.img} alt={coffee.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-[15px] text-gray-900">{coffee.name}</p>
            <p className="text-gray-400 text-[13px]">Deep Foam</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center"
            >
              <MinusIcon className="w-3 h-3 text-gray-600" strokeWidth={2.5} />
            </button>
            <span className="font-semibold text-[15px] w-4 text-center">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center"
            >
              <PlusIcon className="w-3 h-3 text-gray-600" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <div className="h-px bg-gray-100 my-4" />

        {/* Discount */}
        <div className="bg-white rounded-2xl flex items-center justify-between px-4 py-4 mb-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M17 17h.01M7 17h.01M17 7h.01M3 12l9-9 9 9M3 12l9 9 9-9" />
                <circle cx="8" cy="8" r="1" fill="#C07848"/>
                <circle cx="16" cy="16" r="1" fill="#C07848"/>
              </svg>
            </div>
            <span className="font-semibold text-[15px] text-gray-800">1 Discount is Applies</span>
          </div>
          <ChevronRightIcon className="w-5 h-5 text-gray-400" />
        </div>

        {/* Payment Summary */}
        <h3 className="font-bold text-[17px] text-gray-900 mb-4">Payment Summary</h3>
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-[15px]">Price</span>
            <span className="font-semibold text-[15px] text-gray-900">$ {(price * qty).toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-[15px]">Delivery Fee</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-[15px] line-through">$ 2.0</span>
              <span className="font-semibold text-[15px] text-gray-900">$ {deliveryFee.toFixed(1)}</span>
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-100 mb-4" />

        {/* Payment Method */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-primary rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-[15px] text-gray-900">Cash/Wallet</p>
              <p className="text-primary font-semibold text-[14px]">$ {total}</p>
            </div>
          </div>
          <ChevronDownIcon className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Order Button */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#f5f5f5] px-5 pb-6 pt-4">
        <button
          onClick={onPlaceOrder}
          className="w-full bg-primary text-white text-[17px] font-semibold py-4 rounded-2xl"
        >
          Order
        </button>
      </div>
    </div>
  );
}
