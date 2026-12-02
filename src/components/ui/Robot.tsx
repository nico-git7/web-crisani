import { useEffect, useRef, useState } from "react";
import { ArcPaths } from "./Arcs";

type Props = {
  /** Ancho en píxeles. */
  size?: number;
  /** Texto del globo de saludo. */
  message?: string;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Robot de Crisani: los ojos siguen el puntero, saluda cada tanto y se alegra al pasarle el mouse.
 * Con `prefers-reduced-motion` no flota ni se anima: solo saluda una vez, con el brazo quieto.
 */
export function Robot({ size = 300, message }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [waving, setWaving] = useState(true);

  // Los ojos miran hacia el puntero (hasta 6 unidades del SVG).
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      const box = root.current?.getBoundingClientRect();
      if (!box) return;
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height * 0.32);
      const dist = Math.hypot(dx, dy) || 1;
      const k = Math.min(6, dist / 40);
      setLook({ x: (dx / dist) * k, y: (dy / dist) * k });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Saluda al cargar y después cada 9 segundos.
  useEffect(() => {
    const first = setTimeout(() => setWaving(false), 2600);
    if (prefersReducedMotion()) return () => clearTimeout(first);
    let stop: ReturnType<typeof setTimeout>;
    const every = setInterval(() => {
      setWaving(true);
      stop = setTimeout(() => setWaving(false), 2400);
    }, 9000);
    return () => {
      clearTimeout(first);
      clearTimeout(stop);
      clearInterval(every);
    };
  }, []);

  return (
    <div
      ref={root}
      className="robot"
      style={{ width: size }}
      onMouseEnter={() => {
        setHover(true);
        setWaving(true);
      }}
      onMouseLeave={() => {
        setHover(false);
        setWaving(false);
      }}
    >
      {message && <p className="robot__bubble">{message}</p>}
      <svg viewBox="0 0 300 380" className="robot__svg" role="img" aria-label="Robot de Crisani">
        <defs>
          <linearGradient id="rb-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d9e2f0" />
          </linearGradient>
          <linearGradient id="rb-flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3661e0" />
            <stop offset="0.5" stopColor="#52b2d1" />
            <stop offset="1" stopColor="#52b2d1" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="rb-glow">
            <stop offset="0" stopColor="#5be3ff" />
            <stop offset="1" stopColor="#52b2d1" />
          </radialGradient>
        </defs>

        <g className="robot__float">
          <line x1="150" y1="58" x2="150" y2="22" stroke="#cfd9e8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="150" cy="18" r="11" className="robot__antenna" />
          <rect x="70" y="55" width="160" height="125" rx="48" fill="url(#rb-body)" />
          <rect x="88" y="73" width="124" height="89" rx="34" fill="#0b1626" />

          <g transform={`translate(${look.x} ${look.y})`}>
            {hover ? (
              <>
                <path d="M110 122 l12 -12 l12 12" className="robot__eye-happy" />
                <path d="M166 122 l12 -12 l12 12" className="robot__eye-happy" />
              </>
            ) : (
              <g className="robot__eyes">
                <ellipse cx="122" cy="113" rx="11" ry="14" fill="url(#rb-glow)" />
                <ellipse cx="178" cy="113" rx="11" ry="14" fill="url(#rb-glow)" />
              </g>
            )}
            <path className="robot__mouth" d="M128 142 q5 -6 11 0 t11 0 t11 0 t11 0" />
          </g>

          <rect x="72" y="200" width="28" height="72" rx="14" fill="url(#rb-body)" />
          <g className={`robot__arm ${waving ? "robot__arm--wave" : ""}`}>
            <rect x="200" y="200" width="28" height="72" rx="14" fill="url(#rb-body)" />
          </g>
          <rect x="95" y="190" width="110" height="105" rx="40" fill="url(#rb-body)" />
          <svg x="125" y="218" width="50" height="50" viewBox="0 0 100 100">
            <ArcPaths />
          </svg>
          <rect x="128" y="292" width="44" height="18" rx="8" fill="#9db0c8" />
          <path className="robot__flame" d="M134 310 Q150 372 166 310 Z" fill="url(#rb-flame)" />
        </g>
        <ellipse className="robot__shadow" cx="150" cy="368" rx="60" ry="8" />
      </svg>
    </div>
  );
}
