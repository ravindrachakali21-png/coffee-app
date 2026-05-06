import { ChevronLeftIcon } from '@heroicons/react/24/outline';

export default function DeliveryScreen({ onBack }) {
  return (
    <div className="flex flex-col h-full min-h-[844px] bg-white">
      {/* Map area */}
      <div className="relative" style={{ height: '52%' }}>
        {/* Map background - simulated */}
        <div className="w-full h-full bg-gray-100 relative overflow-hidden">
          {/* Grid lines for streets */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 390 440" preserveAspectRatio="xMidYMid slice">
            {/* Street grid */}
            <rect width="390" height="440" fill="#f0ede8"/>
            {/* Vertical roads */}
            <rect x="70" y="0" width="18" height="440" fill="#e8e4de"/>
            <rect x="140" y="0" width="18" height="440" fill="#e8e4de"/>
            <rect x="210" y="0" width="22" height="440" fill="#e8e4de"/>
            <rect x="295" y="0" width="18" height="440" fill="#e8e4de"/>
            <rect x="355" y="0" width="18" height="440" fill="#e8e4de"/>
            {/* Horizontal roads */}
            <rect x="0" y="60" width="390" height="18" fill="#e8e4de"/>
            <rect x="0" y="120" width="390" height="18" fill="#e8e4de"/>
            <rect x="0" y="190" width="390" height="18" fill="#e8e4de"/>
            <rect x="0" y="260" width="390" height="22" fill="#e8e4de"/>
            <rect x="0" y="340" width="390" height="18" fill="#e8e4de"/>
            <rect x="0" y="400" width="390" height="18" fill="#e8e4de"/>
            {/* Blocks */}
            <rect x="88" y="78" width="52" height="42" fill="#e0dbd4" rx="2"/>
            <rect x="158" y="78" width="52" height="42" fill="#e0dbd4" rx="2"/>
            <rect x="88" y="138" width="52" height="52" fill="#d8e8d0" rx="2"/>
            <rect x="158" y="138" width="52" height="52" fill="#e0dbd4" rx="2"/>
            <rect x="228" y="138" width="52" height="52" fill="#e0dbd4" rx="2"/>
            <rect x="88" y="208" width="120" height="52" fill="#e0dbd4" rx="2"/>
            <rect x="228" y="208" width="52" height="52" fill="#e0dbd4" rx="2"/>
            <rect x="88" y="282" width="52" height="58" fill="#e0dbd4" rx="2"/>
            <rect x="158" y="282" width="52" height="58" fill="#e0dbd4" rx="2"/>
            <rect x="228" y="282" width="52" height="58" fill="#e0dbd4" rx="2"/>
            {/* Street labels */}
            <text x="220" y="255" fontSize="10" fill="#999" fontFamily="sans-serif" transform="rotate(90,220,255)">19th Avenue</text>
            <text x="190" y="200" fontSize="10" fill="#999" fontFamily="sans-serif">86th Street</text>
            <text x="10" y="300" fontSize="10" fill="#999" fontFamily="sans-serif" transform="rotate(90,10,300)">Kamarajar Salai</text>
            <text x="330" y="200" fontSize="10" fill="#999" fontFamily="sans-serif">3rd Ave</text>
            <text x="350" y="130" fontSize="10" fill="#999" fontFamily="sans-serif">2nd Ave</text>
            <text x="250" y="50" fontSize="10" fill="#999" fontFamily="sans-serif">96th St</text>
            <text x="210" y="80" fontSize="10" fill="#999" fontFamily="sans-serif">95th St</text>
            <text x="50" y="85" fontSize="10" fill="#999" fontFamily="sans-serif" transform="rotate(90,50,85)">97th St</text>
            <text x="120" y="310" fontSize="10" fill="#999" fontFamily="sans-serif">Nirmala Girls HSS</text>
            {/* Route line */}
            <polyline
              points="130,280 130,190 130,130 220,130 220,260"
              fill="none"
              stroke="#C07848"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Origin pin */}
            <circle cx="130" cy="285" r="10" fill="#C07848"/>
            <circle cx="130" cy="285" r="5" fill="white"/>
            {/* Courier icon */}
            <circle cx="220" cy="260" r="18" fill="white" stroke="#e5e5e5" strokeWidth="1"/>
            <text x="211" y="265" fontSize="16">🛵</text>
          </svg>
        </div>

        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-12 left-4 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md"
        >
          <ChevronLeftIcon className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
        </button>

        {/* Location button */}
        <button className="absolute top-12 right-4 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
          <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="3" strokeWidth="2"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2v3m0 14v3M2 12h3m14 0h3"/>
          </svg>
        </button>

        {/* Drag indicator */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>
      </div>

      {/* Bottom sheet */}
      <div className="flex-1 bg-white px-5 pt-5 pb-6">
        {/* Time info */}
        <div className="text-center mb-4">
          <h2 className="text-[22px] font-bold text-gray-900">10 minutes left</h2>
          <p className="text-gray-400 text-[14px] mt-1">
            Delivery to <span className="font-bold text-gray-900">Jl. Kpg Sutoyo</span>
          </p>
        </div>

        {/* Progress steps */}
        <div className="flex gap-2 mb-5">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1.5 rounded-full ${step <= 3 ? 'bg-green-500' : 'bg-gray-200'}`}
            />
          ))}
        </div>

        {/* Status card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 mb-4 shadow-sm">
          <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">🛵</span>
          </div>
          <div>
            <p className="font-bold text-[15px] text-gray-900">Delivered your order</p>
            <p className="text-gray-400 text-[13px] mt-0.5 leading-snug">
              We will deliver your goods to you in<br />the shortes possible time.
            </p>
          </div>
        </div>

        {/* Courier info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="/images/courier.png" alt="Courier" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-bold text-[15px] text-gray-900">Brooklyn Simmons</p>
              <p className="text-gray-400 text-[13px]">Personal Courier</p>
            </div>
          </div>
          <button className="w-12 h-12 bg-white border border-gray-200 rounded-2xl flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Home indicator */}
      <div className="flex justify-center pb-2">
        <div className="w-32 h-1 bg-gray-300 rounded-full" />
      </div>
    </div>
  );
}
