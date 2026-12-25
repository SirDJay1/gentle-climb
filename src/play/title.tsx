export function TitleArt() {
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <defs>
      <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff9a5a" /><stop offset="1" stopColor="#ff5f7e" /></linearGradient>
    </defs>
    <circle cx="230" cy="96" r="54" fill="url(#dusk)" />
    <path d="M0 260v-70h30v-30h26v40h30v-60h34v70h22v-36h30v56h40v-80h28v40h30v-20h50v90z" fill="#3a1d4a" />
    <g transform="translate(40 168)"><rect width="110" height="16" fill="#9aa4b8" /><path d="M0 16h110v70H0z" fill="#5b2d4f" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 12 + 4} y="2" width="4" height="12" fill="#c7cfdd" />)}</g>
    <g transform="translate(70 128)"><rect width="22" height="30" rx="6" fill="#1b1b2f" /><rect x="3" y="30" width="3" height="10" fill="#1b1b2f" /><rect x="16" y="30" width="3" height="10" fill="#1b1b2f" /></g>
    <g transform="translate(196 92) rotate(-10)">
      <ellipse cx="0" cy="8" rx="18" ry="20" fill="var(--signal)" stroke="#1b1b2f" strokeWidth="4" />
      <circle cx="0" cy="-20" r="13" fill="#8a5a3c" stroke="#1b1b2f" strokeWidth="4" />
      <path d="M-14-24c4-12 24-12 28 0z" fill="#1b1b2f" />
      <rect x="10" y="-2" width="20" height="18" rx="3" fill="#c98a4a" stroke="#1b1b2f" strokeWidth="3" />
      <path d="M-10 26l-8 18M10 26l12 14" stroke="#1b1b2f" strokeWidth="6" strokeLinecap="round" />
    </g>
    <path d="M0 236c30-10 50 10 80 0s50-10 80 0 50 10 80 0 50-10 80 0v24H0z" fill="#3fb6e8" opacity=".85" />
  </svg>;
}
