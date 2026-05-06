import { useState } from 'react';
import { ChevronLeftIcon, HeartIcon, StarIcon } from '@heroicons/react/24/outline';

const sizes = ['S', 'M', 'L'];

export default function DetailScreen({ coffee, onBack, onOrder }) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col h-full min-h-[844px] bg-[#f5f5f5]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4 bg-[#f5f5f5]">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center">
          <ChevronLeftIcon className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
        </button>
        <span className="text-[18px] font-bold text-gray-900">Detail</span>
        <button onClick={() => setLiked(!liked)} className="w-9 h-9 flex items-center justify-center">
          <HeartIcon className={`w-6 h-6 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-28" style={{ scrollbarWidth: 'none' }}>
        {/* Hero image */}
        <div className="mx-5 rounded-2xl overflow-hidden h-52">
          <img src={coffee.img} alt={coffee.name} className="w-full h-full object-cover" />
        </div>

        {/* Info */}
        <div className="px-5 mt-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[24px] font-bold text-gray-900">{coffee.name}</h2>
              <p className="text-gray-400 text-[14px] mt-0.5">Ice/Hot</p>
            </div>
            {/* Icon badges */}
            <div className="flex gap-2 mt-1">
              {[
                <svg key="1" className="w-5 h-5" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="#C07848" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
                <svg key="2" className="w-5 h-5" viewBox="0 0 24 24" fill="#C07848"><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9" fill="none" stroke="#C07848" strokeWidth="2"/></svg>,
                <svg key="3" className="w-5 h-5" viewBox="0 0 24 24" fill="none"><rect x="6" y="3" width="12" height="18" rx="2" stroke="#C07848" strokeWidth="2"/><line x1="10" y1="8" x2="14" y2="8" stroke="#C07848" strokeWidth="2" strokeLinecap="round"/></svg>
              ].map((icon, i) => (
                <div key={i} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            <StarIcon className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-bold text-[16px] text-gray-900">{coffee.rating}</span>
            <span className="text-gray-400 text-[14px]">(230)</span>
          </div>

          <div className="h-px bg-gray-200 my-4" />

          {/* Description */}
          <h3 className="font-bold text-[17px] text-gray-900 mb-2">Description</h3>
          <p className="text-gray-400 text-[14px] leading-relaxed">
            A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the fo..{' '}
            <span className="text-primary font-semibold">Read More</span>
          </p>

          {/* Size */}
          <h3 className="font-bold text-[17px] text-gray-900 mt-5 mb-3">Size</h3>
          <div className="flex gap-3">
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex-1 py-3 rounded-2xl text-[16px] font-semibold border transition-all ${
                  selectedSize === size
                    ? 'border-primary bg-orange-50 text-primary'
                    : 'border-gray-200 bg-white text-gray-700'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom - Price + Buy */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#f5f5f5] px-5 pb-6 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-gray-400 text-[13px]">Price</p>
            <p className="text-primary text-[22px] font-bold">$ {coffee.price.toFixed(2)}</p>
          </div>
          <button
            onClick={() => onOrder(coffee)}
            className="flex-1 bg-primary text-white text-[17px] font-semibold py-4 rounded-2xl"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
