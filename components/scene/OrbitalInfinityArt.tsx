import { useId } from "react";

interface OrbitalInfinityArtProps {
  className?: string;
  compact?: boolean;
}

/**
 * Geometric holographic infinity-core & orbital telemetry HUD artwork.
 * Scales crisply at any resolution with GPU-composited SVG CSS animations.
 */
export function OrbitalInfinityArt({
  className = "",
  compact = false,
}: OrbitalInfinityArtProps) {
  const uid = useId().replace(/:/g, "");
  const gradCore = `ir-core-${uid}`;
  const gradRing = `ir-ring-${uid}`;
  const glowFilter = `ir-glow-${uid}`;

  return (
    <svg
      viewBox={compact ? "0 0 800 320" : "0 0 1200 520"}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={gradCore} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#006cdd" />
          <stop offset="50%" stopColor="#48d8ff" />
          <stop offset="100%" stopColor="#0ca8d3" />
        </linearGradient>
        <linearGradient id={gradRing} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#48d8ff" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#006cdd" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#f28b74" stopOpacity="0.55" />
        </linearGradient>
        <filter id={glowFilter} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform={compact ? "translate(400 160)" : "translate(600 260)"}>
        {/* Outer rotating precision radar ring */}
        <g className="ir-orbit-slow">
          <circle
            r={compact ? 132 : 210}
            stroke={`url(#${gradRing})`}
            strokeWidth="1"
            strokeDasharray="6 10"
            opacity="0.55"
          />
          <circle
            r={compact ? 116 : 184}
            stroke="#38bdf8"
            strokeWidth="0.75"
            strokeDasharray="40 160"
            opacity="0.45"
          />
          {/* Orbital beacons */}
          <circle
            cx={compact ? 132 : 210}
            cy="0"
            r="3"
            fill="#48d8ff"
            filter={`url(#${glowFilter})`}
          />
          <circle cx={compact ? -132 : -210} cy="0" r="2.5" fill="#f28b74" />
        </g>

        {/* Counter-rotating inner telemetry ring */}
        <g className="ir-orbit-reverse">
          <circle
            r={compact ? 94 : 148}
            stroke="#0ca8d3"
            strokeWidth="1"
            strokeDasharray="2 12"
            opacity="0.4"
          />
          <path
            d={
              compact
                ? "M -84 -42 A 94 94 0 0 1 84 -42"
                : "M -132 -66 A 148 148 0 0 1 132 -66"
            }
            stroke="#48d8ff"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d={
              compact
                ? "M 84 42 A 94 94 0 0 1 -84 42"
                : "M 132 66 A 148 148 0 0 1 -132 66"
            }
            stroke="#006cdd"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>

        {/* Crosshair HUD ticks */}
        <g stroke="#38bdf8" strokeWidth="1" opacity="0.28">
          <line
            x1={compact ? -160 : -260}
            y1="0"
            x2={compact ? -140 : -224}
            y2="0"
          />
          <line
            x1={compact ? 140 : 224}
            y1="0"
            x2={compact ? 160 : 260}
            y2="0"
          />
          <line
            x1="0"
            y1={compact ? -145 : -232}
            x2="0"
            y2={compact ? -125 : -202}
          />
          <line
            x1="0"
            y1={compact ? 125 : 202}
            x2="0"
            y2={compact ? 145 : 232}
          />
        </g>

        {/* Luminous Geometric Infinity Loop Motif (Infinite Robots core) */}
        <g
          transform={compact ? "scale(0.68)" : "scale(1)"}
          filter={`url(#${glowFilter})`}
        >
          {/* Ambient echo stroke */}
          <path
            d="M 0 0 C 34 -56, 114 -56, 114 0 C 114 56, 34 56, 0 0 C -34 -56, -114 -56, -114 0 C -114 56, -34 56, 0 0 Z"
            stroke="#0ca8d3"
            strokeWidth="10"
            strokeOpacity="0.16"
            strokeLinecap="round"
          />
          {/* Base crisp loop */}
          <path
            d="M 0 0 C 34 -56, 114 -56, 114 0 C 114 56, 34 56, 0 0 C -34 -56, -114 -56, -114 0 C -114 56, -34 56, 0 0 Z"
            stroke={`url(#${gradCore})`}
            strokeWidth="2.5"
            strokeOpacity="0.72"
            strokeLinecap="round"
          />
          {/* Animated traveling light pulse along the infinity path */}
          <path
            d="M 0 0 C 34 -56, 114 -56, 114 0 C 114 56, 34 56, 0 0 C -34 -56, -114 -56, -114 0 C -114 56, -34 56, 0 0 Z"
            stroke="#90f0ff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="64 460"
            className="ir-infinity-flow"
          />
          {/* Focal optical nodes */}
          <circle
            cx="-64"
            cy="0"
            r="6"
            fill="#060b16"
            stroke="#48d8ff"
            strokeWidth="2"
          />
          <circle cx="-64" cy="0" r="2.2" fill="#90f0ff" className="ir-pulse" />
          <circle
            cx="64"
            cy="0"
            r="6"
            fill="#060b16"
            stroke="#48d8ff"
            strokeWidth="2"
          />
          <circle
            cx="64"
            cy="0"
            r="2.2"
            fill="#90f0ff"
            className="ir-pulse"
            style={{ animationDelay: "-1.2s" }}
          />
        </g>
      </g>
    </svg>
  );
}
