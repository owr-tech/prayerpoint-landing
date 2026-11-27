export function BrandMark({ light = false }: { light?: boolean }) {
  const color = light ? '#FFFFFF' : '#D62828';
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" role="img" aria-label="Prayerpoint">
      <path
        d="M24 42C8 31 4 22 8 14C12 7 21 8 24 15C27 8 36 7 40 14C44 22 40 31 24 42Z"
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="16"
        fill={color}
      >
        P
      </text>
    </svg>
  );
}
