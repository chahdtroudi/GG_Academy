export function LaurelDecoration({ position = "left", className = "" }: { position?: "left" | "right"; className?: string }) {
  return (
    <svg
      className={`absolute opacity-5 ${className}`}
      width="120"
      height="250"
      viewBox="0 0 120 250"
      fill="none"
    >
      {position === "left" ? (
        <>
          <path d="M60 10C50 25 45 40 40 55L35 50C45 35 50 20 60 5" fill="#3559C3"/>
          <path d="M40 55C35 70 30 85 25 100L20 95C25 80 30 65 35 50" fill="#3559C3"/>
          <path d="M25 100C20 115 15 130 10 145L5 140C10 125 15 110 20 95" fill="#3559C3"/>
          <path d="M10 145C5 160 2 175 0 190L2 185C4 170 7 155 12 140" fill="#3559C3"/>
        </>
      ) : (
        <>
          <path d="M60 10C70 25 75 40 80 55L85 50C75 35 70 20 60 5" fill="#C41E3A"/>
          <path d="M80 55C85 70 90 85 95 100L100 95C95 80 90 65 85 50" fill="#C41E3A"/>
          <path d="M95 100C100 115 105 130 110 145L115 140C110 125 105 110 100 95" fill="#C41E3A"/>
          <path d="M110 145C115 160 118 175 120 190L118 185C116 170 113 155 108 140" fill="#C41E3A"/>
        </>
      )}
    </svg>
  );
}
