const BULBS: Array<[number, number, string]> = [
  [200, 120, "#ff6b6b"], [165, 160, "#ffe08a"], [238, 168, "#fff6dc"], [150, 245, "#ff6b6b"], [205, 232, "#ffe08a"],
  [262, 250, "#fff6dc"], [118, 330, "#ffe08a"], [170, 318, "#ff6b6b"], [232, 336, "#fff6dc"], [290, 322, "#ffe08a"],
  [100, 400, "#ff6b6b"], [155, 392, "#fff6dc"], [210, 408, "#ffe08a"], [268, 394, "#ff6b6b"], [306, 410, "#fff6dc"],
];

export function ChristmasTree() {
  return (
    <svg viewBox="0 0 400 520" className="art-tree" role="img" aria-label="A decorated Christmas tree with glowing lights">
      <defs>
        <linearGradient id="tr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1f6b49" /><stop offset="1" stopColor="#0f3f2b" /></linearGradient>
        <radialGradient id="tg" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="200" cy="40" r="52" fill="url(#tg)" className="tree-halo" />
      <rect x="180" y="425" width="40" height="55" rx="4" fill="#4a2f1d" />
      <polygon points="200,50 118,195 282,195" fill="url(#tr)" />
      <polygon points="200,115 92,305 308,305" fill="url(#tr)" />
      <polygon points="200,205 58,435 342,435" fill="url(#tr)" />
      <path d="M130 178 Q200 205 270 178 M104 285 Q200 322 296 285 M76 415 Q200 458 324 415" fill="none" stroke="#e7cf8c" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <polygon className="tree-star" points="200,6 209,31 236,31 214,47 222,73 200,58 178,73 186,47 164,31 191,31" fill="#ffd979" />
      {BULBS.map(([x, y, c], i) => (
        <circle key={i} className="bulb" cx={x} cy={y} r="7" fill={c} style={{ animationDelay: `${(i % 5) * 0.45}s` }} />
      ))}
    </svg>
  );
}

export function SantaSleigh() {
  return (
    <svg viewBox="0 0 250 100" className="art-sleigh" aria-hidden="true" focusable="false">
      {/* reindeer */}
      <g fill="#8a5a36">
        <ellipse cx="52" cy="58" rx="26" ry="13" />
        <rect x="30" y="64" width="5" height="22" rx="2" /><rect x="44" y="66" width="5" height="20" rx="2" />
        <rect x="64" y="66" width="5" height="20" rx="2" /><rect x="74" y="64" width="5" height="22" rx="2" />
        <ellipse cx="82" cy="40" rx="11" ry="9" transform="rotate(-25 82 40)" /><rect x="68" y="42" width="12" height="20" rx="5" transform="rotate(-30 74 52)" />
      </g>
      <path d="M80 30 L74 12 M77 21 L67 17 M84 29 L90 12 M87 20 L97 17" stroke="#d9b36a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="91" cy="38" r="2.4" fill="#ff5a5a" />
      <path d="M88 52 Q125 56 150 68" stroke="#e7cf8c" strokeWidth="1.6" fill="none" />
      {/* sleigh */}
      <path d="M140 64 Q138 90 160 90 L232 90 Q246 90 246 74 L246 70" fill="none" stroke="#e7cf8c" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M148 52 H236 Q240 70 226 78 H156 Q144 70 148 52Z" fill="#b3202f" />
      <path d="M152 60 H234" stroke="#e7cf8c" strokeWidth="2" />
      {/* Santa */}
      <circle cx="190" cy="40" r="11" fill="#f7d9bd" />
      <path d="M178 40 Q190 62 202 40 Q190 50 178 40Z" fill="#fff" />
      <path d="M179 36 Q190 12 202 34 Z" fill="#c4222f" /><circle cx="204" cy="18" r="4" fill="#fff" />
      <rect x="177" y="33" width="26" height="5" rx="2.5" fill="#fff" />
      <rect x="205" y="50" width="22" height="18" rx="3" fill="#7a1a24" /><path d="M210 50 V44 Q216 38 222 44 V50" stroke="#e7cf8c" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function SantaFace() {
  return (
    <svg viewBox="0 0 200 200" className="art-santa" role="img" aria-label="Santa Claus">
      <circle cx="100" cy="100" r="92" fill="rgba(231,207,140,.08)" />
      <path d="M44 108 Q100 -10 156 108 Z" fill="#c4222f" />
      <rect x="40" y="96" width="120" height="26" rx="13" fill="#fff6e6" />
      <circle cx="152" cy="42" r="14" fill="#fff6e6" />
      <path d="M52 120 Q50 190 100 192 Q150 190 148 120 Z" fill="#fff6e6" />
      <ellipse cx="100" cy="122" rx="38" ry="30" fill="#f6d3b3" />
      <path d="M62 128 Q100 112 138 128 Q132 160 100 164 Q68 160 62 128Z" fill="#fff6e6" />
      <ellipse cx="100" cy="132" rx="14" ry="7" fill="#f6d3b3" opacity=".0" />
      <circle cx="85" cy="116" r="3.6" fill="#2a1a12" /><circle cx="115" cy="116" r="3.6" fill="#2a1a12" />
      <circle cx="78" cy="127" r="6" fill="#f09a8c" opacity=".6" /><circle cx="122" cy="127" r="6" fill="#f09a8c" opacity=".6" />
      <ellipse cx="100" cy="126" rx="6" ry="5" fill="#eaa593" />
      <path d="M90 142 Q100 150 110 142" stroke="#9c3a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
