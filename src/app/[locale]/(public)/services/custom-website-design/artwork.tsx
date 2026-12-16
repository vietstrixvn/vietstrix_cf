export function WebsiteArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 510" className="w-full">
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#98bde5" />
        </pattern>
        <linearGradient id="plate" x2="1" y2="1">
          <stop stopColor="#063265" />
          <stop offset="1" stopColor="#007bff" />
        </linearGradient>
        <linearGradient id="surface" x2="0.8" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#d9edff" />
        </linearGradient>
        <linearGradient id="ribbon" x2="1" y2="0.3">
          <stop stopColor="#002c80" />
          <stop offset=".55" stopColor="#006cff" />
          <stop offset="1" stopColor="#15c5ff" />
        </linearGradient>
      </defs>
      <rect width="600" height="510" fill="url(#dots)" />
      <path
        d="M35 68H565M35 432H565M82 22V490M518 22V490"
        stroke="#b0cfea"
        strokeDasharray="5 5"
      />
      <path
        d="M73 68h18m-9-9v18m427 355h18m-9-9v18M73 432h18m-9-9v18m427 59h18m-9-9v18"
        stroke="#1067be"
        strokeWidth="2"
      />
      <g transform="translate(84 139) skewY(-12)">
        <rect
          x="16"
          y="95"
          width="422"
          height="264"
          rx="14"
          fill="url(#plate)"
        />
        <rect
          x="8"
          y="51"
          width="422"
          height="264"
          rx="14"
          fill="#83cfff"
          stroke="#177dd9"
        />
        <path d="M27 299H413" stroke="#fff" strokeDasharray="5 4" />
        <g className="motion-safe:animate-[floatDesign_6s_ease-in-out_infinite]">
          <rect y="7" width="422" height="264" rx="14" fill="#429af3" />
          <rect
            width="422"
            height="264"
            rx="14"
            fill="url(#surface)"
            stroke="#357ccd"
            strokeWidth="1.5"
          />
          <path d="M0 35H422" stroke="#97bfea" />
          {[18, 31, 44].map((x) => (
            <circle key={x} cx={x} cy="18" r="3.6" fill="#1172d5" />
          ))}
          <rect x="115" y="11" width="192" height="14" rx="7" fill="#d0e6fa" />
          <path d="M29 69l14 26 14-26h-9l-5 10-5-10z" fill="#006bda" />
          <path d="M30 128h126m-126 20h99" stroke="#063265" strokeWidth="13" />
          <path d="M30 174h136m-136 10h96" stroke="#86abce" strokeWidth="4" />
          <rect x="30" y="205" width="75" height="23" rx="4" fill="#0067f3" />
          <path d="M58 216h18l-5-5m5 5-5 5" stroke="white" fill="none" />
          <g transform="translate(301 148) rotate(-32) scale(1.14 .88)">
            {Array.from({ length: 80 }, (_, i) => (
              <ellipse
                key={i}
                rx="45"
                ry="32"
                transform={`rotate(${i * 4.5}) translate(54 0) rotate(${i * 2.25})`}
                stroke="url(#ribbon)"
                strokeWidth="2.6"
                fill="none"
              />
            ))}
          </g>
        </g>
      </g>
      <g
        transform="translate(426 277) rotate(-12)"
        stroke="white"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M0 0L18 79L34 56L55 88L71 77L48 47L78 41Z" fill="#052d69" />
      </g>
      <g transform="translate(36 296) skewY(-12)">
        <rect width="103" height="64" rx="9" fill="#063265" />
        <path
          d="M33 20L18 32L33 44M58 14L46 50M70 20L85 32L70 44"
          fill="none"
          stroke="#7ceaff"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}
