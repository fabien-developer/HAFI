export function HafiLogo({ size = 36, showText = true, className = "" }: { size?: number; showText?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="hafiGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2457FF" />
            <stop offset="55%" stopColor="#2457FF" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        {/* Rounded square background */}
        <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#hafiGrad)" />

        {/* H letter */}
        <rect x="17" y="17" width="7" height="30" rx="3.5" fill="white" />
        <rect x="40" y="17" width="7" height="30" rx="3.5" fill="white" />
        <rect x="22" y="28.5" width="20" height="7" rx="3.5" fill="white" />

        {/* Orange dot accent */}
        <circle cx="50" cy="16" r="4" fill="#FFD43B" />
      </svg>

      {showText && (
        <span className="font-black tracking-tight leading-none">
          <span className="text-[#2457FF]">hafi</span>
          <span className="text-[#FF6B00]">.</span>
        </span>
      )}
    </span>
  );
}
