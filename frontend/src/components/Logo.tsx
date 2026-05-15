type LogoMarkProps = {
  size?: number;
};

type LogoFullProps = {
  showTagline?: boolean;
};

export const LogoMark = ({ size = 40 }: LogoMarkProps): JSX.Element => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="40" height="40" rx="10" fill="#1d543a" />
    {/* Terrain contour lines — topographic cross-section of land */}
    <path
      d="M5 10 C11 5 29 5 35 10"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="1"
    />
    <path
      d="M5 17 C11 13 29 13 35 17"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.75"
    />
    <path
      d="M5 24 C11 21 29 21 35 24"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.5"
    />
    <path
      d="M5 31 C11 29 29 29 35 31"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.28"
    />
  </svg>
);

export const LogoFull = ({ showTagline = false }: LogoFullProps): JSX.Element => (
  <svg
    width="220"
    height="48"
    viewBox="0 0 220 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Icon mark */}
    <rect x="0" y="4" width="40" height="40" rx="10" fill="#1d543a" />
    <path d="M5 14 C11 9 29 9 35 14"  stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="1" />
    <path d="M5 21 C11 17 29 17 35 21" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
    <path d="M5 28 C11 25 29 25 35 28" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
    <path d="M5 35 C11 33 29 33 35 35" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.28" />

    {/* Wordmark */}
    <text
      x="52"
      y="20"
      fontFamily="Inter, system-ui, sans-serif"
      fontSize="15"
      fontWeight="700"
      letterSpacing="-0.3"
      fill="#1e2821"
    >
      BhumiRakshak
    </text>

    {/* "AI" badge */}
    <rect x="52" y="27" width="22" height="14" rx="4" fill="#1d543a" />
    <text
      x="63"
      y="38"
      fontFamily="Inter, system-ui, sans-serif"
      fontSize="9"
      fontWeight="700"
      fill="white"
      textAnchor="middle"
    >
      AI
    </text>

    {showTagline && (
      <text
        x="80"
        y="38"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="10"
        fontWeight="400"
        fill="#637063"
      >
        Land Rights Assistant
      </text>
    )}
  </svg>
);
