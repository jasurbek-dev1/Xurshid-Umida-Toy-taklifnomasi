export default function Rings({ size = 130 }: { size?: number }) {
  return (
    <div className="rings-pulse" style={{ width: size }} aria-hidden="true">
      <svg viewBox="0 0 120 96" width={size} height={(size * 96) / 120} fill="none">
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2E0B0" />
            <stop offset="45%" stopColor="#C59B5F" />
            <stop offset="100%" stopColor="#8F6A33" />
          </linearGradient>
        </defs>
        <circle cx="45" cy="48" r="32" stroke="url(#goldGrad)" strokeWidth="5" />
        <circle cx="75" cy="48" r="32" stroke="url(#goldGrad)" strokeWidth="5" />
      </svg>
    </div>
  );
}
