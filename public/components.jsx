// Reusable SVG components for products and brand
const Logo = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="48" fill="#0a1f4d" />
    <circle cx="50" cy="50" r="48" stroke="#1a3a8a" strokeWidth="1" />
    <path d="M 75 20 A 42 42 0 0 0 25 80 A 30 30 0 0 1 75 20 Z" fill="#ffffff" opacity="0.9" />
    <path d="M 25 80 A 42 42 0 0 0 75 20 A 30 30 0 0 1 25 80 Z" fill="#0a1f4d" />
    <text x="50" y="56" fontSize="18" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fill="white" textAnchor="middle" letterSpacing="1">GLÖD</text>
  </svg>
);

const LampSVG = ({ shape, color = '#0a1f4d', size = '70%' }) => {
  const common = { width: size, height: size, viewBox: "0 0 200 200", className: "lamp-svg" };
  if (shape === 'toad') {
    return (
      <svg {...common}>
        <ellipse cx="100" cy="170" rx="50" ry="8" fill="rgba(0,0,0,0.2)" />
        <rect x="92" y="120" width="16" height="40" fill={color} opacity="0.95" />
        <path d="M 40 110 Q 100 30 160 110 Q 160 125 100 130 Q 40 125 40 110 Z" fill={color} />
        <ellipse cx="75" cy="80" rx="8" ry="10" fill="white" opacity="0.7" />
        <ellipse cx="120" cy="70" rx="6" ry="8" fill="white" opacity="0.5" />
        <ellipse cx="140" cy="100" rx="5" ry="6" fill="white" opacity="0.4" />
      </svg>
    );
  }
  if (shape === 'laser') {
    return (
      <svg {...common}>
        <ellipse cx="100" cy="180" rx="35" ry="6" fill="rgba(0,0,0,0.2)" />
        <rect x="88" y="160" width="24" height="20" fill={color} />
        <path d="M 70 60 L 130 60 L 140 165 L 60 165 Z" fill={color} opacity="0.9" />
        {[0,1,2,3,4,5].map(i => (
          <line key={i} x1={68 + i*12} y1="65" x2={64 + i*13} y2="160" stroke="white" strokeWidth="1.5" opacity="0.4" />
        ))}
        <ellipse cx="100" cy="55" rx="35" ry="8" fill={color} />
      </svg>
    );
  }
  if (shape === 'anemona') {
    return (
      <svg {...common}>
        <ellipse cx="100" cy="180" rx="40" ry="6" fill="rgba(0,0,0,0.2)" />
        <ellipse cx="100" cy="160" rx="30" ry="10" fill={color} />
        {[...Array(8)].map((_,i) => {
          const a = (i / 8) * Math.PI * 2;
          const x1 = 100 + Math.cos(a) * 25;
          const x2 = 100 + Math.cos(a) * 60;
          const y2 = 100 + Math.sin(a) * 20;
          return <path key={i} d={`M ${x1} 155 Q ${(x1+x2)/2} 110 ${x2} ${y2}`} stroke={color} strokeWidth="10" fill="none" strokeLinecap="round" opacity={0.7 + (i%2)*0.2} />;
        })}
        <circle cx="100" cy="140" r="18" fill="white" opacity="0.8" />
      </svg>
    );
  }
  if (shape === 'frey') {
    return (
      <svg {...common}>
        <ellipse cx="100" cy="180" rx="45" ry="6" fill="rgba(0,0,0,0.2)" />
        <rect x="95" y="160" width="10" height="20" fill={color} />
        <path d="M 50 70 Q 50 160 100 165 Q 150 160 150 70 Q 100 50 50 70 Z" fill={color} />
        <ellipse cx="100" cy="70" rx="50" ry="14" fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
        <ellipse cx="100" cy="68" rx="40" ry="8" fill="white" opacity="0.3" />
      </svg>
    );
  }
  if (shape === 'maceta') {
    return (
      <svg {...common}>
        <polygon points="60,80 140,80 130,170 70,170" fill={color} />
        <polygon points="60,80 140,80 145,90 55,90" fill={color} opacity="0.7" />
        <path d="M 80 80 Q 90 40 100 60 Q 110 30 115 70" stroke="#5fa97a" strokeWidth="4" fill="none" />
        <ellipse cx="92" cy="55" rx="6" ry="10" fill="#5fa97a" />
      </svg>
    );
  }
  if (shape === 'wave') {
    return (
      <svg {...common}>
        <ellipse cx="100" cy="160" rx="40" ry="6" fill="rgba(0,0,0,0.2)" />
        <path d="M 60 90 Q 70 80 80 90 Q 90 100 100 90 Q 110 80 120 90 Q 130 100 140 90 L 140 155 L 60 155 Z" fill={color} />
        <ellipse cx="100" cy="80" rx="20" ry="6" fill="#ffd700" opacity="0.9" />
        <path d="M 95 70 Q 100 60 105 70 Q 105 75 100 78 Q 95 75 95 70 Z" fill="#ffaa00" />
      </svg>
    );
  }
  if (shape === 'vaso') {
    return (
      <svg {...common}>
        <polygon points="70,50 130,50 125,170 75,170" fill={color} />
        <polygon points="70,50 130,50 100,55" fill={color} opacity="0.6" />
        <line x1="80" y1="55" x2="82" y2="170" stroke="white" strokeWidth="1" opacity="0.3" />
        <line x1="100" y1="55" x2="100" y2="170" stroke="white" strokeWidth="1" opacity="0.3" />
        <line x1="120" y1="55" x2="118" y2="170" stroke="white" strokeWidth="1" opacity="0.3" />
      </svg>
    );
  }
  if (shape === 'organizer') {
    return (
      <svg {...common}>
        <rect x="55" y="120" width="90" height="40" fill={color} rx="4" />
        <rect x="60" y="85" width="80" height="35" fill={color} opacity="0.85" rx="4" />
        <rect x="65" y="55" width="70" height="30" fill={color} opacity="0.7" rx="4" />
      </svg>
    );
  }
  return <svg {...common}><circle cx="100" cy="100" r="40" fill={color} /></svg>;
};

const Icon = ({ name, size = 20, stroke = 1.8 }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    cart: <><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></>,
    search: <><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></>,
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
    user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    minus: <line x1="5" y1="12" x2="19" y2="12"/>,
    arrow: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    truck: <><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></>,
    box: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    close: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    check: <polyline points="20 6 9 17 4 12"/>,
    chevron: <polyline points="9 18 15 12 9 6"/>,
    chevronL: <polyline points="15 18 9 12 15 6"/>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>,
    pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/></>,
    whatsapp: <path d="M17.6 6.32A8 8 0 0 0 4.3 15.5L3 21l5.62-1.46A8 8 0 0 0 17.6 6.32zM12 19.5a6.46 6.46 0 0 1-3.3-.9l-.24-.14-2.95.77.79-2.88-.16-.25A6.5 6.5 0 1 1 12 19.5zm3.55-4.86c-.2-.1-1.18-.58-1.36-.65s-.32-.1-.45.1-.51.65-.63.78-.23.15-.43.05a5.32 5.32 0 0 1-2.66-2.32c-.2-.34.2-.32.57-1.05a.36.36 0 0 0 0-.34c0-.1-.45-1.08-.61-1.48s-.33-.34-.45-.34h-.38a.74.74 0 0 0-.54.25 2.23 2.23 0 0 0-.7 1.66 3.86 3.86 0 0 0 .82 2.06 8.86 8.86 0 0 0 3.4 3c2 .87 2 .58 2.36.55a2 2 0 0 0 1.34-.95 1.66 1.66 0 0 0 .12-.94c-.05-.1-.18-.15-.38-.25z"/>,
  };
  return <svg {...p}>{paths[name]}</svg>;
};

const Stars = ({ n = 5 }) => <span className="stars">{'★'.repeat(Math.floor(n))}{n%1 ? '½' : ''}</span>;

Object.assign(window, { Logo, LampSVG, Icon, Stars });
