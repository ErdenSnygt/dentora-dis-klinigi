import './SceneIllustration.css'

const TEAL = '#0d9a90'
const TEAL_DK = '#0a7d75'
const TEAL_LT = '#8fd6cf'

const TOOTH_D =
  'M96 26 C68 26 50 45 50 73 C50 95 58 108 64 128 C70 148 72 172 78 190 ' +
  'C81 201 88 206 94 205 C102 204 104 194 108 181 C111 169 112 156 118 156 ' +
  'C124 156 125 169 128 181 C131 194 134 204 142 205 C148 206 155 201 158 190 ' +
  'C164 172 166 148 172 128 C178 108 186 95 186 73 C186 45 168 26 140 26 ' +
  'C126 26 118 34 118 34 C118 34 110 26 96 26 Z'

function Sparkle({ x, y, s = 1, color = '#ffffff' }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -16 C1.6 -6 6 -1.6 16 0 C6 1.6 1.6 6 0 16 C-1.6 6 -6 1.6 -16 0 C-6 -1.6 -1.6 -6 0 -16 Z"
      fill={color}
    />
  )
}

export function HeroScene() {
  return (
    <div className="scene scene-hero">
      <svg viewBox="0 0 520 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sağlıklı gülüşler için modern diş kliniği">
        <defs>
          <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#12a89d" />
            <stop offset="1" stopColor="#0a7d75" />
          </linearGradient>
          <linearGradient id="hero-tooth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e6f6f4" />
          </linearGradient>
        </defs>
        <rect width="520" height="560" fill="url(#hero-bg)" />
        <circle cx="90" cy="110" r="120" fill="#ffffff" opacity="0.06" />
        <circle cx="440" cy="440" r="150" fill="#ffffff" opacity="0.06" />
        <circle cx="260" cy="300" r="180" fill="#ffffff" opacity="0.05" />

        <g transform="translate(150 150) scale(1.72)">
          <path d={TOOTH_D} fill="url(#hero-tooth)" />
          <path
            d="M96 150 C120 168 150 168 172 150"
            fill="none"
            stroke={TEAL}
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="92" cy="112" r="6" fill={TEAL} opacity="0.5" />
          <circle cx="176" cy="112" r="6" fill={TEAL} opacity="0.5" />
        </g>

        <Sparkle x={392} y={150} s={1.7} />
        <Sparkle x={430} y={214} s={1} />
        <Sparkle x={110} y={330} s={1.2} />

        {/* trust badge */}
        <g transform="translate(360 372)">
          <rect x="-16" y="-16" width="128" height="72" rx="18" fill="#ffffff" />
          <circle cx="18" cy="20" r="20" fill={TEAL} />
          <path d="M9 20 l6 6 l12 -13" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="50" y="10" width="54" height="8" rx="4" fill="#0f2a3d" opacity="0.85" />
          <rect x="50" y="26" width="40" height="7" rx="3.5" fill="#0f2a3d" opacity="0.35" />
        </g>

        {/* rating pill */}
        <g transform="translate(70 200)">
          <rect x="-14" y="-16" width="150" height="52" rx="26" fill="#ffffff" />
          <g fill="#fbbf24" transform="translate(6 6)">
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                transform={`translate(${i * 26} 0)`}
                d="M9 0 l2.6 5.6 6.1 .7 -4.5 4.2 1.2 6 -5.4 -3 -5.4 3 1.2 -6 -4.5 -4.2 6.1 -.7 Z"
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  )
}

function ClinicScene({ label }) {
  return (
    <svg viewBox="0 0 760 460" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label}>
      <defs>
        <linearGradient id="clinic-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2fbfa" />
          <stop offset="1" stopColor="#daf1ee" />
        </linearGradient>
      </defs>
      <rect width="760" height="460" fill="url(#clinic-bg)" />

      {/* window */}
      <rect x="70" y="60" width="200" height="150" rx="10" fill="#ffffff" opacity="0.7" />
      <g stroke={TEAL_LT} strokeWidth="4" opacity="0.7">
        <line x1="170" y1="64" x2="170" y2="206" />
        <line x1="74" y1="135" x2="266" y2="135" />
      </g>

      {/* plant */}
      <g transform="translate(650 250)">
        <path d="M-18 120 L18 120 L12 190 L-12 190 Z" fill={TEAL_DK} />
        <path d="M0 120 C-30 80 -34 40 -12 8 C-2 44 4 80 0 120 Z" fill={TEAL} />
        <path d="M0 120 C22 84 48 66 78 62 C50 92 26 112 0 120 Z" fill="#12a89d" />
        <path d="M0 120 C-8 78 6 40 40 20 C24 60 14 96 0 120 Z" fill={TEAL_LT} />
      </g>

      {/* floor */}
      <rect x="0" y="390" width="760" height="70" fill={TEAL} opacity="0.1" />

      {/* overhead lamp */}
      <g stroke={TEAL_DK} strokeWidth="8" strokeLinecap="round" fill="none">
        <path d="M300 40 L300 96 L360 150" />
      </g>
      <g transform="translate(360 150)">
        <rect x="-42" y="-6" width="84" height="46" rx="14" fill="#ffffff" stroke={TEAL} strokeWidth="4" />
        <circle cx="-20" cy="17" r="7" fill={TEAL_LT} />
        <circle cx="2" cy="17" r="7" fill={TEAL_LT} />
        <circle cx="24" cy="17" r="7" fill={TEAL_LT} />
      </g>

      {/* dental chair */}
      <g transform="translate(300 150)">
        {/* base */}
        <rect x="70" y="250" width="150" height="24" rx="12" fill={TEAL_DK} />
        <rect x="128" y="185" width="24" height="70" fill={TEAL_DK} />
        {/* seat */}
        <rect x="70" y="150" width="160" height="42" rx="18" fill="#12a89d" />
        {/* backrest */}
        <rect x="60" y="30" width="52" height="140" rx="22" fill={TEAL} transform="rotate(-12 86 100)" />
        {/* headrest */}
        <rect x="36" y="16" width="46" height="40" rx="16" fill={TEAL_DK} transform="rotate(-12 59 36)" />
        {/* armrest */}
        <rect x="150" y="140" width="90" height="16" rx="8" fill={TEAL_DK} />
      </g>

      {/* tray */}
      <g transform="translate(560 300)">
        <rect x="-10" y="0" width="120" height="14" rx="7" fill="#ffffff" stroke={TEAL} strokeWidth="3" />
        <rect x="44" y="14" width="10" height="70" fill={TEAL_DK} />
      </g>
    </svg>
  )
}

export function AboutScene() {
  return (
    <div className="scene scene-clinic">
      <ClinicScene label="Dentora Diş Kliniği modern tedavi ortamı" />
    </div>
  )
}

export function ServicesScene() {
  return (
    <div className="scene scene-clinic">
      <ClinicScene label="Modern diş tedavi ünitesi" />
    </div>
  )
}

export function AppointmentScene() {
  return (
    <div className="scene scene-clinic scene-fill">
      <ClinicScene label="Dentora Diş Kliniği tedavi odası" />
    </div>
  )
}

export function ContactScene() {
  return (
    <div className="scene scene-clinic">
      <ClinicScene label="Dentora Diş Kliniği resepsiyon alanı" />
    </div>
  )
}
