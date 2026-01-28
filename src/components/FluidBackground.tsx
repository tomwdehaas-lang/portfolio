"use client";

export default function FluidBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden">
      {/* Base gradient - tech to earth */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-stone-950" />

      {/* Top: Microfluidic channel grid */}
      <svg className="absolute top-0 left-0 w-full h-1/2 opacity-30" preserveAspectRatio="none">
        <defs>
          <linearGradient id="channelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="channelGradVert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal microfluidic channels */}
        <g className="animate-pulse" style={{ animationDuration: '4s' }}>
          <rect x="5%" y="15%" width="25%" height="2" rx="1" fill="url(#channelGrad)" />
          <rect x="35%" y="15%" width="60%" height="2" rx="1" fill="url(#channelGrad)" />
        </g>
        <g className="animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}>
          <rect x="10%" y="30%" width="40%" height="2" rx="1" fill="url(#channelGrad)" />
          <rect x="55%" y="30%" width="35%" height="2" rx="1" fill="url(#channelGrad)" />
        </g>
        <g className="animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }}>
          <rect x="0%" y="45%" width="30%" height="2" rx="1" fill="url(#channelGrad)" />
          <rect x="40%" y="45%" width="55%" height="2" rx="1" fill="url(#channelGrad)" />
        </g>

        {/* Vertical connections */}
        <rect x="30%" y="15%" width="2" height="15%" rx="1" fill="url(#channelGradVert)" className="animate-pulse" style={{ animationDuration: '4s' }} />
        <rect x="50%" y="30%" width="2" height="15%" rx="1" fill="url(#channelGradVert)" className="animate-pulse" style={{ animationDuration: '5s' }} />
        <rect x="70%" y="15%" width="2" height="30%" rx="1" fill="url(#channelGradVert)" className="animate-pulse" style={{ animationDuration: '6s' }} />

        {/* Junction circles (mixing chambers) */}
        <circle cx="30%" cy="15%" r="4" fill="#06b6d4" opacity="0.6" className="animate-ping" style={{ animationDuration: '3s' }} />
        <circle cx="50%" cy="30%" r="4" fill="#8b5cf6" opacity="0.6" className="animate-ping" style={{ animationDuration: '4s' }} />
        <circle cx="70%" cy="45%" r="4" fill="#06b6d4" opacity="0.6" className="animate-ping" style={{ animationDuration: '5s' }} />
      </svg>

      {/* Middle: Transition zone - where lab meets nature */}
      <div className="absolute top-[40%] left-0 w-full h-[20%] overflow-hidden">
        <svg className="w-full h-full opacity-20" preserveAspectRatio="none" viewBox="0 0 1000 200">
          <defs>
            <filter id="roughen">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
            </filter>
          </defs>
          {/* Transitional irregular channels */}
          <path d="M0,100 Q100,80 200,100 T400,90 T600,110 T800,95 T1000,100"
                stroke="#06b6d4" strokeWidth="3" fill="none" opacity="0.5" />
          <path d="M0,120 Q150,140 300,110 T500,130 T700,100 T1000,120"
                stroke="#8b5cf6" strokeWidth="2" fill="none" opacity="0.4" />
          <path d="M0,80 Q200,60 400,90 T600,70 T800,85 T1000,75"
                stroke="#a78bfa" strokeWidth="2" fill="none" opacity="0.3" />
        </svg>
      </div>

      {/* Bottom: Natural rock porosity */}
      <svg className="absolute bottom-0 left-0 w-full h-1/2 opacity-25" preserveAspectRatio="none">
        <defs>
          <radialGradient id="poreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#78716c" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#44403c" stopOpacity="0" />
          </radialGradient>
          <filter id="rock-texture">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" result="noise" seed="1" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        {/* Rock grain boundaries */}
        <g opacity="0.4">
          <path d="M0,50 Q50,30 100,55 Q150,70 200,45 Q250,25 300,50" stroke="#a8a29e" strokeWidth="1" fill="none" />
          <path d="M100,80 Q150,100 200,75 Q250,60 300,85 Q350,95 400,70" stroke="#78716c" strokeWidth="1" fill="none" />
          <path d="M200,30 Q280,50 350,25 Q420,10 500,40" stroke="#d6d3d1" strokeWidth="1" fill="none" />
        </g>

        {/* Natural pores - irregular shapes */}
        <ellipse cx="15%" cy="20%" rx="20" ry="15" fill="url(#poreGrad)" transform="rotate(-15 15 20)" />
        <ellipse cx="25%" cy="60%" rx="25" ry="18" fill="url(#poreGrad)" transform="rotate(20 25 60)" />
        <ellipse cx="40%" cy="35%" rx="15" ry="22" fill="url(#poreGrad)" transform="rotate(-30 40 35)" />
        <ellipse cx="55%" cy="70%" rx="28" ry="16" fill="url(#poreGrad)" transform="rotate(10 55 70)" />
        <ellipse cx="70%" cy="25%" rx="18" ry="24" fill="url(#poreGrad)" transform="rotate(-5 70 25)" />
        <ellipse cx="80%" cy="55%" rx="22" ry="14" fill="url(#poreGrad)" transform="rotate(25 80 55)" />
        <ellipse cx="90%" cy="80%" rx="16" ry="20" fill="url(#poreGrad)" transform="rotate(-20 90 80)" />

        {/* Pore throats connecting pores */}
        <g stroke="#a8a29e" strokeWidth="1" fill="none" opacity="0.3">
          <path d="M17% 22% Q22% 40% 24% 58%" />
          <path d="M42% 37% Q48% 50% 53% 68%" />
          <path d="M72% 27% Q76% 40% 79% 53%" />
        </g>
      </svg>

      {/* Flowing particles - from channels to pores */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: `${10 + i * 12}%`,
              background: i < 4 ? '#06b6d4' : '#a78bfa',
              animation: `flow-down ${12 + i * 2}s linear infinite`,
              animationDelay: `${i * 1.5}s`,
              opacity: 0.6,
              filter: 'blur(0.5px)',
            }}
          />
        ))}
      </div>

      {/* Ambient glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-stone-500/10 rounded-full blur-3xl" />

      <style jsx>{`
        @keyframes flow-down {
          0% {
            top: -5%;
            opacity: 0;
            transform: translateX(0) scale(0.5);
          }
          5% {
            opacity: 0.7;
            transform: translateX(5px) scale(1);
          }
          25% {
            transform: translateX(-8px) scale(0.9);
          }
          50% {
            opacity: 0.5;
            transform: translateX(10px) scale(0.8);
          }
          75% {
            transform: translateX(-5px) scale(0.7);
          }
          95% {
            opacity: 0.6;
          }
          100% {
            top: 105%;
            opacity: 0;
            transform: translateX(0) scale(0.5);
          }
        }
      `}</style>
    </div>
  );
}
