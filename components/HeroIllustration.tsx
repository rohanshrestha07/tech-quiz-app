export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-md"
    >
      {/* soft background blobs */}
      <circle cx="380" cy="90" r="90" fill="#FFB37A" opacity="0.35" />
      <circle cx="70" cy="330" r="110" fill="#B8A4FF" opacity="0.4" />
      <circle cx="260" cy="260" r="150" fill="#FFFFFF" opacity="0.5" />

      {/* scattered sparkle stars */}
      <g fill="#FFD166">
        <path d="M56 70 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 z" />
        <path d="M430 260 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" />
      </g>
      <g fill="#ffffff">
        <path d="M120 40 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" />
      </g>

      {/* speech bubble with question mark, floating */}
      <g className="float-slow" style={{ transformOrigin: "365px 150px" }}>
        <path
          d="M320 110 h90 a16 16 0 0 1 16 16 v46 a16 16 0 0 1 -16 16 h-46 l-20 22 v-22 h-24 a16 16 0 0 1 -16 -16 v-46 a16 16 0 0 1 16 -16 z"
          fill="white"
          stroke="var(--line)"
          strokeWidth="2"
        />
        <text
          x="365"
          y="152"
          textAnchor="middle"
          fontSize="34"
          fontWeight="700"
          fill="var(--violet)"
          fontFamily="var(--font-display)"
        >
          ?
        </text>
      </g>

      {/* back hand + card B */}
      <g transform="rotate(9 150 300)">
        <rect x="108" y="215" width="86" height="112" rx="14" fill="var(--violet)" opacity="0.9" />
        <text
          x="151"
          y="282"
          textAnchor="middle"
          fontSize="30"
          fontWeight="700"
          fill="white"
          fontFamily="var(--font-display)"
        >
          B
        </text>
      </g>
      <g transform="translate(90 318)">
        <ellipse cx="60" cy="46" rx="46" ry="34" fill="#F4B183" />
        <rect x="24" y="6" width="16" height="34" rx="8" fill="#F4B183" />
        <rect x="46" y="0" width="16" height="40" rx="8" fill="#F4B183" />
        <rect x="68" y="4" width="16" height="36" rx="8" fill="#F4B183" />
      </g>

      {/* front hand + card A */}
      <g transform="rotate(-8 260 260)">
        <rect x="196" y="150" width="108" height="140" rx="18" fill="var(--sunset)" />
        <text
          x="250"
          y="234"
          textAnchor="middle"
          fontSize="38"
          fontWeight="700"
          fill="white"
          fontFamily="var(--font-display)"
        >
          A
        </text>
      </g>
      <g transform="translate(178 268)">
        <ellipse cx="70" cy="54" rx="54" ry="40" fill="#FFDCC2" />
        <rect x="28" y="6" width="20" height="42" rx="10" fill="#FFDCC2" />
        <rect x="56" y="-2" width="20" height="48" rx="10" fill="#FFDCC2" />
        <rect x="84" y="4" width="20" height="44" rx="10" fill="#FFDCC2" />
      </g>

      {/* floating trophy */}
      <g transform="translate(330 250)">
        <g
          className="float-slower"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <circle cx="40" cy="55" r="42" fill="white" stroke="var(--line)" strokeWidth="2" />
          <path d="M24 30 h32 v18 a16 16 0 0 1 -32 0 z" fill="#FFC94D" />
          <path
            d="M24 34 h-8 a6 6 0 0 0 0 12 h8 M56 34 h8 a6 6 0 0 1 0 12 h-8"
            stroke="#FFC94D"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="35" y="62" width="10" height="10" fill="#FFC94D" />
          <rect x="27" y="72" width="26" height="6" rx="3" fill="#FFC94D" />
        </g>
      </g>
    </svg>
  );
}
