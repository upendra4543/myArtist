import React from 'react'

export default function DiwaliWish({ shortName = 'Artist', message = 'My heart beats for you', accent = '#F59E0B' }) {
  return (
    <div className="w-full max-w-md sm:max-w-xl mx-auto p-6 sm:p-8 rounded-2xl shadow-2xl bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100 relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Animated fireworks background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <svg className="w-full h-full" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="g1" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#fff7ed" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#fff7f0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g1)" />
        </svg>
      </div>

      {/* Header */}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-amber-900 mb-2">✨ Happy Diwali ✨</h2>
      <p className="text-sm sm:text-base text-amber-800 mb-4">A warm wish from <span className="font-semibold">{shortName}</span></p>

      {/* Rangoli SVG */}
      <div className="mb-6 w-48 sm:w-64 h-48 sm:h-64 flex items-center justify-center mx-auto">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#FDBA74" strokeWidth="3" />
          {[...Array(12)].map((_, i) => (
            <circle key={i} cx="100" cy="20" r="6" fill="#F97316" transform={`rotate(${i * 30} 100 100)`} />
          ))}
          {[...Array(6)].map((_, i) => (
            <polygon
              key={i}
              points="100,40 110,80 150,80 115,105 130,145 100,120 70,145 85,105 50,80 90,80"
              fill={`hsl(${i * 60}, 70%, 65%)`}
              transform={`rotate(${i * 60} 100 100)`}
            />
          ))}
        </svg>
      </div>

      {/* Message Card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-md border border-amber-200 w-full max-w-sm sm:max-w-md">
        <div className="flex flex-col sm:flex-row items-center justify-center sm:gap-4">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl flex items-center justify-center shadow-lg animate-pulse-slow bg-gradient-to-br from-amber-100 to-orange-100 mb-3 sm:mb-0">
            <div className="text-center">
              <div className="text-sm text-amber-700/90">My</div>
              <div className="text-3xl font-extrabold text-rose-600">❤</div>
              <div className="text-xs text-amber-700/90">Beat</div>
            </div>
          </div>

          <div>
            <p className="text-lg sm:text-xl font-semibold text-amber-900">{message}</p>
            <p className="mt-2 text-sm text-amber-700/80">May your Diwali sparkle with love, art, and beautiful light!</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-amber-800 text-sm">
          <div>With love, <span className="font-semibold">{shortName}</span></div>
          <div className="text-xs mt-2 sm:mt-0 text-amber-600">Artist ✦ Handmade</div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-3 flex-wrap justify-center">
        <button className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-md transition">Send</button>
        <button className="px-4 py-2 rounded-lg bg-white/60 border border-amber-200 text-amber-800 shadow-sm transition">Share</button>
      </div>

      {/* Animations */}
      <style>{`
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-pulse-slow { animation: pulse 2.2s infinite; }
        @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.06); } 100% { transform: scale(1); } }
      `}</style>
    </div>
  )
}