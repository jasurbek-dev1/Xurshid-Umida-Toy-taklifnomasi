import { useMemo } from "react";

export const PETAL_COLORS = ["#F3C6BE", "#E9B3A6", "#F5DCC9", "#DFC08F", "#F8E8DC"];
export const BAND_PETAL_COLORS = ["#DFC08F", "#E9CFA0", "#F8ECE7", "#C58F87"];

type PetalSpec = {
  left: number;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  color: string;
};

export default function Petals({
  count = 14,
  colors = PETAL_COLORS,
}: {
  count?: number;
  colors?: string[];
}) {
  const petals = useMemo<PetalSpec[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 100) / count + Math.random() * (90 / count),
        size: 9 + Math.random() * 9,
        delay: -Math.random() * 16,
        duration: 12 + Math.random() * 10,
        sway: 2.6 + Math.random() * 1.8,
        color: colors[i % colors.length],
      })),
    // colors is expected to be a stable module-level constant per call site
    [count, colors],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <div
          key={i}
          className="petal-wrap"
          style={{
            left: p.left + "%",
            animationDuration: p.duration + "s",
            animationDelay: p.delay + "s",
          }}
        >
          <span
            className="petal"
            style={{
              width: p.size,
              height: p.size * 1.45,
              background: "linear-gradient(135deg, " + p.color + ", rgba(255, 255, 255, 0.55))",
              animationDuration: p.sway + "s",
            }}
          />
        </div>
      ))}
    </div>
  );
}
