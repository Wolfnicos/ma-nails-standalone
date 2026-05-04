// Shared visual components for M&A Nail Design
const { useState, useEffect, useRef, useMemo } = React;

// === I18n hook ===
function useT(lang) {
  return (key) => (window.I18N[lang] && window.I18N[lang][key]) || window.I18N.fr[key] || key;
}

// === Decorative SVG: M&A logo mark ===
function LogoMark({ size = 38, color = "#d4a857" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="1" y="1" width="62" height="62" stroke={color} strokeWidth="1" />
      <path d="M1 16 L24 1 M64 16 L40 1 M1 48 L24 64 M64 48 L40 64" stroke={color} strokeWidth="0.8" opacity="0.6" />
      <text x="32" y="30" textAnchor="middle" fill={color} fontFamily="Cormorant Garamond, serif" fontSize="20" fontWeight="500" letterSpacing="0.5">M&amp;A</text>
      <line x1="22" y1="36" x2="42" y2="36" stroke={color} strokeWidth="0.6" />
      <text x="32" y="48" textAnchor="middle" fill={color} fontFamily="Manrope, sans-serif" fontSize="6" letterSpacing="2">NAIL DESIGN</text>
    </svg>
  );
}

// === Background line pattern (replicates business card geometric lines) ===
function BackgroundLines() {
  return (
    <svg className="bg-lines" preserveAspectRatio="none" viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id="goldFade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d4a857" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#d4a857" stopOpacity="0.6" />
          <stop offset="1" stopColor="#d4a857" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <g stroke="url(#goldFade)" strokeWidth="1" fill="none">
        <path d="M0 120 L520 0" />
        <path d="M0 320 L740 0" />
        <path d="M1920 80 L1320 0" />
        <path d="M1920 280 L1180 0" />
        <path d="M0 1080 L640 720" />
        <path d="M0 920 L820 1080" />
        <path d="M1920 800 L1240 1080" />
        <path d="M1920 1000 L1380 1080" />
        <path d="M380 0 L380 280" />
        <path d="M1480 1080 L1480 820" />
        <circle cx="380" cy="280" r="3" fill="#d4a857" stroke="none" />
        <circle cx="1480" cy="820" r="3" fill="#d4a857" stroke="none" />
      </g>
    </svg>
  );
}

// === Decorative SVG: stylized hand/nail (placeholder for hero visual) ===
function HeroVisual() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="nailGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfaf3" />
          <stop offset="0.5" stopColor="#ebe1cb" />
          <stop offset="1" stopColor="#d4a857" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f3d5c" stopOpacity="0.4" />
          <stop offset="1" stopColor="#0a1929" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      {/* Decorative geometric frame */}
      <g stroke="#d4a857" strokeWidth="1" fill="none" opacity="0.5">
        <path d="M40 40 L120 40 M40 40 L40 120" />
        <path d="M360 40 L280 40 M360 40 L360 120" />
        <path d="M40 460 L120 460 M40 460 L40 380" />
        <path d="M360 460 L280 460 M360 460 L360 380" />
      </g>

      {/* Stylized fingertip + long almond nail */}
      <g transform="translate(200 80)">
        {/* finger */}
        <path d="M-40 380 Q-40 200, -30 140 Q-15 80, 0 80 Q15 80, 30 140 Q40 200, 40 380 Z" fill="url(#skinGrad)" stroke="#d4a857" strokeWidth="0.5" opacity="0.85" />
        {/* nail */}
        <path d="M-26 140 Q-20 80, 0 0 Q20 80, 26 140 Q22 150, 0 152 Q-22 150, -26 140 Z" fill="url(#nailGrad)" stroke="#d4a857" strokeWidth="0.8" />
        {/* nail highlight */}
        <ellipse cx="-8" cy="50" rx="3" ry="22" fill="#fdfaf3" opacity="0.6" />
        {/* french tip */}
        <path d="M-26 140 Q-20 80, 0 0 Q20 80, 26 140 L26 132 Q22 90, 0 24 Q-22 90, -26 132 Z" fill="#fdfaf3" opacity="0.4" />
        {/* gold ring decoration on finger */}
        <ellipse cx="0" cy="280" rx="42" ry="6" fill="none" stroke="#d4a857" strokeWidth="2" />
        <circle cx="0" cy="276" r="4" fill="#d4a857" />
      </g>

      {/* Floating accents */}
      <g opacity="0.6">
        <circle cx="80" cy="200" r="2" fill="#d4a857" />
        <circle cx="340" cy="260" r="2" fill="#d4a857" />
        <circle cx="60" cy="340" r="1.5" fill="#d4a857" />
        <circle cx="350" cy="380" r="1.5" fill="#d4a857" />
        <path d="M60 220 L75 215" stroke="#d4a857" strokeWidth="0.5" />
        <path d="M340 280 L325 275" stroke="#d4a857" strokeWidth="0.5" />
      </g>
    </svg>
  );
}

// === Nail-art tile (used in gallery + chat suggestions) ===
function NailArtTile({ colors = ["#fdfaf3", "#d4a857"], variant = 0, size = "100%" }) {
  // Generate a stylized nail pattern based on colors
  const id = useMemo(() => `nail${Math.random().toString(36).slice(2, 8)}`, []);
  const c0 = colors[0] || "#fdfaf3";
  const c1 = colors[1] || c0;
  const c2 = colors[2] || c1;

  // Different visual patterns for variety
  const renders = [
    // 0: smooth gradient
    <g key="0">
      <rect width="160" height="200" fill={`url(#g${id})`} />
    </g>,
    // 1: french tip
    <g key="1">
      <rect width="160" height="200" fill={c0} />
      <path d="M0 200 Q80 130 160 200 Z" fill={c1} />
    </g>,
    // 2: marble swirls
    <g key="2">
      <rect width="160" height="200" fill={c0} />
      <path d="M-20 60 Q40 40 80 80 T180 60" stroke={c1} strokeWidth="3" fill="none" opacity="0.7" />
      <path d="M-20 120 Q60 100 100 140 T180 120" stroke={c2} strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M-20 170 Q40 150 100 180 T180 160" stroke={c1} strokeWidth="2" fill="none" opacity="0.5" />
    </g>,
    // 3: chrome / shimmer
    <g key="3">
      <rect width="160" height="200" fill={`url(#chrome${id})`} />
    </g>,
    // 4: geometric gold lines (M&A signature)
    <g key="4">
      <rect width="160" height="200" fill={c0} />
      <g stroke={c1} strokeWidth="1" fill="none" opacity="0.8">
        <path d="M0 50 L160 90" />
        <path d="M0 110 L160 70" />
        <path d="M40 0 L120 200" />
        <circle cx="80" cy="80" r="2" fill={c1} />
      </g>
    </g>,
    // 5: babyboomer ombré
    <g key="5">
      <rect width="160" height="200" fill={`url(#ombre${id})`} />
    </g>,
  ];

  const r = renders[variant % renders.length];

  return (
    <svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid slice" style={{ width: size, height: size, display: "block" }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c0} />
          <stop offset="1" stopColor={c1} />
        </linearGradient>
        <linearGradient id={`chrome${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c0} />
          <stop offset="0.4" stopColor={c1} />
          <stop offset="0.6" stopColor={c0} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <linearGradient id={`ombre${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.5" stopColor={c0} />
          <stop offset="1" stopColor={c1} stopOpacity="0.5" />
        </linearGradient>
        <clipPath id={`clip${id}`}>
          {/* almond nail shape clip */}
          <path d="M30 200 Q30 60, 80 0 Q130 60, 130 200 Z" />
        </clipPath>
      </defs>
      {/* outer ring */}
      <rect x="0.5" y="0.5" width="159" height="199" fill="none" stroke="#d4a857" strokeWidth="0.5" opacity="0.3" />
      <g clipPath={`url(#clip${id})`}>{r}</g>
      {/* nail outline */}
      <path d="M30 200 Q30 60, 80 0 Q130 60, 130 200 Z" fill="none" stroke="#d4a857" strokeWidth="0.8" opacity="0.6" />
      {/* highlight */}
      <ellipse cx="65" cy="60" rx="4" ry="20" fill="#fff" opacity="0.4" clipPath={`url(#clip${id})`} />
    </svg>
  );
}

// === Heart icon ===
function HeartIcon({ filled, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

// === Star ===
function Stars({ n = 5 }) {
  return <div className="review__stars">{"★".repeat(n)}{"☆".repeat(5 - n)}</div>;
}

// === Section heading ===
function SectionHead({ eyebrow, title, lead, align = "center" }) {
  return (
    <div className="section-head" style={{ textAlign: align, maxWidth: align === "center" ? 720 : "none", margin: align === "center" ? "0 auto 64px" : "0 0 48px" }}>
      <div className="eyebrow" style={{ justifyContent: align === "center" ? "center" : "flex-start" }}>{eyebrow}</div>
      <h2 className="serif" style={{ marginTop: 16 }}>{title}</h2>
      {lead && <p style={{ marginTop: 20, fontSize: 17, color: "var(--fg-1)", fontFamily: "var(--font-display)", fontStyle: "italic", lineHeight: 1.5 }}>{lead}</p>}
    </div>
  );
}

// === Toast (top-level via portal effect) ===
function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, 2400);
    return () => clearTimeout(t);
  }, [message]);
  if (!message) return null;
  return <div className="toast">{message}</div>;
}

// Export to window
Object.assign(window, {
  useT,
  LogoMark, BackgroundLines, HeroVisual, NailArtTile, HeartIcon, Stars, SectionHead, Toast,
});
