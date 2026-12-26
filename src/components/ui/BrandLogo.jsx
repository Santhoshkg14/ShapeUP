export default function BrandLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/40 bg-gradient-to-br from-zinc-900 to-zinc-950 shadow-glow-sm">
        <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M44 19.5C41.2 16.5 36.8 15 31.8 15C24.2 15 19 18.8 19 24.4C19 30.6 24.4 32.8 31.6 34.1C37.2 35.1 39.2 36.4 39.2 39.2C39.2 42 36.5 43.8 32.2 43.8C27.5 43.8 23.6 41.9 20.8 38.7L16.5 44C20.2 47.9 25.6 50 32.1 50C40.6 50 46.5 45.8 46.5 38.9C46.5 32.3 41.4 29.8 33.4 28.4C28.4 27.5 26.2 26.5 26.2 23.9C26.2 21.6 28.5 20.2 32.2 20.2C35.8 20.2 38.8 21.6 40.9 24L44 19.5Z"
            fill="url(#shapeup-grad)"
          />
          <defs>
            <linearGradient id="shapeup-grad" x1="16" y1="15" x2="47" y2="50" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fb923c" />
              <stop offset="1" stopColor="#ea580c" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-2xl font-extrabold uppercase tracking-wider text-white">
            Shape<span className="text-orange-500">UP</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400">
            Fitness Studio
          </span>
        </span>
      )}
    </span>
  );
}
