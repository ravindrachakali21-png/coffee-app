import { useState } from 'react';
import { HomeIcon, HeartIcon, ShoppingBagIcon, BellIcon, MagnifyingGlassIcon, AdjustmentsHorizontalIcon, StarIcon, PlusIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { HomeIcon as HomeIconSolid } from '@heroicons/react/24/solid';

const coffees = [
  { id: 1, name: 'Caffe Mocha', subtitle: 'Deep Foam', price: 4.53, rating: 4.8, img: '/images/coffee1.png', category: 'All Coffee' },
  { id: 2, name: 'Flat White', subtitle: 'Espresso', price: 3.53, rating: 4.8, img: '/images/coffee3.png', category: 'All Coffee' },
  { id: 3, name: 'Piccolo Latte', subtitle: 'Milk Foam', price: 3.90, rating: 4.8, img: '/images/coffee2.png', category: 'Latte' },
  { id: 4, name: 'Machiato', subtitle: 'Espresso', price: 4.20, rating: 4.8, img: '/images/coffee4.png', category: 'Machiato' },
];

const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

export default function HomeScreen({ onSelectCoffee }) {
  const [activeCategory, setActiveCategory] = useState('All Coffee');
  const [activeNav, setActiveNav] = useState('home');

  const filtered = activeCategory === 'All Coffee' ? coffees : coffees.filter(c => c.category === activeCategory);

  return (
    <div className="flex flex-col h-full min-h-[844px] bg-[#f5f5f5]">
      {/* Dark header */}
      <div className="bg-[#1a1a1a] px-5 pt-12 pb-6">
        {/* Location */}
        <div className="mb-4">
          <p className="text-gray-400 text-[13px]">Location</p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-white text-[16px] font-semibold">Bilzen, Tanjungbalai</span>
            <ChevronDownIcon className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Search bar */}
        <div className="flex gap-3 items-center">
          <div className="flex-1 bg-[#2a2a2a] rounded-2xl flex items-center px-4 py-3 gap-3">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400 text-[15px]">Search coffee</span>
          </div>
          <button className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
            <AdjustmentsHorizontalIcon className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {/* Promo Banner */}
        <div className="mx-5 mt-5 rounded-2xl overflow-hidden relative" style={{ height: 160 }}>
          <img src="/images/promo-banner.png" alt="Promo" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end p-4">
            <span className="bg-red-500 text-white text-[12px] font-bold px-3 py-1 rounded-lg w-fit mb-2">Promo</span>
            <h2 className="text-white text-[28px] font-black leading-tight drop-shadow-lg">
              Buy one get<br />one FREE
            </h2>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-3 px-5 mt-5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-[14px] font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Coffee Grid */}
        <div className="grid grid-cols-2 gap-4 px-5 mt-4 pb-24">
          {(filtered.length > 0 ? filtered : coffees).map(coffee => (
            <div
              key={coffee.id}
              className="bg-white rounded-2xl overflow-hidden cursor-pointer shadow-sm"
              onClick={() => onSelectCoffee(coffee)}
            >
              <div className="relative">
                <img src={coffee.img} alt={coffee.name} className="w-full h-36 object-cover" />
                <div className="absolute top-2 right-2 bg-black/60 rounded-lg px-2 py-0.5 flex items-center gap-1">
                  <StarIcon className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-[11px] font-semibold">{coffee.rating}</span>
                </div>
              </div>
              <div className="p-3">
                <p className="font-bold text-[15px] text-gray-900">{coffee.name}</p>
                <p className="text-gray-400 text-[13px] mt-0.5">{coffee.subtitle}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-[16px] text-gray-900">$ {coffee.price.toFixed(2)}</span>
                  <button className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                    <PlusIcon className="w-4 h-4 text-white" strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center py-3 px-6">
        {[
          { id: 'home', Icon: HomeIconSolid, OutlineIcon: HomeIcon },
          { id: 'heart', Icon: HeartIcon, OutlineIcon: HeartIcon },
          { id: 'bag', Icon: ShoppingBagIcon, OutlineIcon: ShoppingBagIcon },
          { id: 'bell', Icon: BellIcon, OutlineIcon: BellIcon },
        ].map(({ id, Icon, OutlineIcon }) => (
          <button
            key={id}
            onClick={() => setActiveNav(id)}
            className="flex flex-col items-center gap-1"
          >
            {activeNav === id ? (
              <Icon className="w-6 h-6 text-primary" />
            ) : (
              <OutlineIcon className="w-6 h-6 text-gray-400" />
            )}
            {activeNav === id && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
          </button>
        ))}
      </div>
    </div>
  );
}
