const COLORS = ["#7C5CFC", "#FF7A3D", "#12B886", "#FFC94D", "#F0533D", "#8B6BFF"];

const PIECES = [
  { left: 4, delay: 0, duration: 1.6, rotate: 210, size: 8 },
  { left: 12, delay: 0.15, duration: 1.9, rotate: 160, size: 6 },
  { left: 20, delay: 0.05, duration: 1.7, rotate: 260, size: 9 },
  { left: 29, delay: 0.25, duration: 2.1, rotate: 190, size: 7 },
  { left: 37, delay: 0.1, duration: 1.5, rotate: 240, size: 8 },
  { left: 45, delay: 0.3, duration: 1.8, rotate: 150, size: 6 },
  { left: 53, delay: 0.02, duration: 2, rotate: 280, size: 9 },
  { left: 61, delay: 0.2, duration: 1.6, rotate: 200, size: 7 },
  { left: 69, delay: 0.12, duration: 1.9, rotate: 170, size: 8 },
  { left: 77, delay: 0.28, duration: 1.7, rotate: 250, size: 6 },
  { left: 85, delay: 0.08, duration: 2.1, rotate: 220, size: 9 },
  { left: 93, delay: 0.18, duration: 1.8, rotate: 180, size: 7 },
  { left: 8, delay: 0.35, duration: 1.6, rotate: 300, size: 6 },
  { left: 50, delay: 0.4, duration: 1.9, rotate: 140, size: 8 },
  { left: 96, delay: 0.32, duration: 1.7, rotate: 230, size: 7 },
  { left: 33, delay: 0.45, duration: 2, rotate: 190, size: 6 },
];

export function ConfettiBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {PIECES.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.4,
            backgroundColor: COLORS[i % COLORS.length],
            borderRadius: i % 3 === 0 ? "9999px" : "2px",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--spin" as string]: `${p.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}
