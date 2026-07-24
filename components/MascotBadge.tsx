import styles from "./MascotBadge.module.css";

export default function MascotBadge() {
  return (
    <div className={styles.wrapper} role="img" aria-label="Floating glowing character equipping a shiny yellow shield badge">
      <div className={styles.halo} aria-hidden />

      <div className={styles.sphereLayer}>
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden>
          <defs>
            <radialGradient id="sphereGradient" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#d9d0f7" />
              <stop offset="70%" stopColor="#9d86e0" />
              <stop offset="100%" stopColor="#6a4fc2" />
            </radialGradient>
          </defs>

          <circle cx="100" cy="100" r="88" fill="url(#sphereGradient)" />
          <circle cx="72" cy="62" r="16" fill="#ffffff" opacity="0.55" />

          <ellipse cx="76" cy="98" rx="10" ry="13" fill="#2b2440" />
          <circle cx="79" cy="92" r="3" fill="#ffffff" />
          <ellipse cx="124" cy="98" rx="10" ry="13" fill="#2b2440" />
          <circle cx="127" cy="92" r="3" fill="#ffffff" />

          <path
            d="M87 120 Q100 133 113 120"
            stroke="#2b2440"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div className={styles.badgeLayer}>
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
          <defs>
            <linearGradient id="badgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3b0" />
              <stop offset="45%" stopColor="#ffd43b" />
              <stop offset="100%" stopColor="#e8a70a" />
            </linearGradient>
            <clipPath id="shieldClip">
              <path d="M50 4 L88 18 L88 50 Q88 82 50 96 Q12 82 12 50 L12 18 Z" />
            </clipPath>
          </defs>

          <path
            d="M50 4 L88 18 L88 50 Q88 82 50 96 Q12 82 12 50 L12 18 Z"
            fill="url(#badgeGradient)"
            stroke="#c9860a"
            strokeWidth="2"
            style={{ filter: "drop-shadow(0 0 10px rgba(255, 212, 59, 0.85))" }}
          />

          <g clipPath="url(#shieldClip)">
            <polygon
              className={styles.badgeShine}
              points="0,110 20,110 55,-10 35,-10"
              fill="rgba(255,255,255,0.85)"
            />
          </g>

          <path
            d="M50 4 L88 18 L88 50 Q88 82 50 96 Q12 82 12 50 L12 18 Z"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
}
