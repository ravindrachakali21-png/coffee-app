export default function OnboardingScreen({ onNext }) {
  return (
    <div className="relative w-full flex flex-col" style={{ height: '844px', background: '#000' }}>
      
      {/* Image - top 58% */}
      <div className="relative" style={{ height: '58%' }}>
        <img
          src="/images/onboarding-bg.png"
          alt="Coffee"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft fade at bottom of image into black */}
        <div className="absolute bottom-0 left-0 right-0" style={{ height: '80px', background: 'linear-gradient(to bottom, transparent, #000)' }} />
      </div>

      {/* Black bottom section */}
      <div className="flex flex-col flex-1 px-6 pt-4 pb-0" style={{ background: '#000' }}>
        {/* Heading */}
        <h1 className="text-white font-bold text-center leading-tight" style={{ fontSize: '38px' }}>
          Fall in Love with<br />Coffee in Blissful<br />Delight!
        </h1>

        {/* Subtitle */}
        <p className="text-center mt-4 leading-relaxed" style={{ color: '#888', fontSize: '15px' }}>
          Welcome to our cozy coffee corner, where<br />every cup is a delightful for you.
        </p>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Button */}
        <button
          onClick={onNext}
          className="w-full text-white font-semibold py-4 rounded-2xl mb-4"
          style={{ background: '#C07848', fontSize: '17px' }}
        >
          Get Started
        </button>

        {/* Home indicator */}
        <div className="flex justify-center pb-3">
          <div className="w-32 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
        </div>
      </div>
    </div>
  );
}
