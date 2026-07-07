import './ServiceIllustration.css'

const TEAL = '#0d9a90'
const TEAL_DK = '#0a7d75'
const NAVY = '#0f2a3d'

// Reusable tooth outline path (local coords ~ 136 x 180)
const TOOTH_D =
  'M96 26 C68 26 50 45 50 73 C50 95 58 108 64 128 C70 148 72 172 78 190 ' +
  'C81 201 88 206 94 205 C102 204 104 194 108 181 C111 169 112 156 118 156 ' +
  'C124 156 125 169 128 181 C131 194 134 204 142 205 C148 206 155 201 158 190 ' +
  'C164 172 166 148 172 128 C178 108 186 95 186 73 C186 45 168 26 140 26 ' +
  'C126 26 118 34 118 34 C118 34 110 26 96 26 Z'

function Tooth({ x = 146, y = 52, scale = 0.82, fill = '#ffffff', stroke = TEAL, sw = 5 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={TOOTH_D} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  )
}

function Sparkle({ x, y, s = 1, color = TEAL }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -14 C1.5 -5 5 -1.5 14 0 C5 1.5 1.5 5 0 14 C-1.5 5 -5 1.5 -14 0 C-5 -1.5 -1.5 -5 0 -14 Z"
      fill={color}
    />
  )
}

function Implant() {
  return (
    <>
      <Tooth y={30} scale={0.62} fill="#ffffff" stroke={TEAL} />
      <g stroke={TEAL_DK} strokeWidth="5" strokeLinecap="round">
        <line x1="200" y1="150" x2="200" y2="232" />
        <line x1="182" y1="164" x2="218" y2="164" />
        <line x1="184" y1="182" x2="216" y2="182" />
        <line x1="186" y1="200" x2="214" y2="200" />
        <line x1="190" y1="218" x2="210" y2="218" />
      </g>
    </>
  )
}

function Whitening() {
  return (
    <>
      <Tooth />
      <Sparkle x={250} y={70} s={1.5} color="#ffffff" />
      <Sparkle x={286} y={128} s={1} color="#ffffff" />
      <Sparkle x={150} y={96} s={0.8} color="#ffffff" />
    </>
  )
}

function Veneer() {
  return (
    <>
      <Tooth />
      <path
        transform="translate(146 52) scale(0.82)"
        d="M118 34 C118 34 110 26 96 26 C68 26 50 45 50 73 C50 95 58 108 64 128 C70 148 72 172 78 190 C81 201 88 206 94 205 C102 204 104 194 108 181 C110 172 111 162 114 158 Z"
        fill="#ffffff"
        opacity="0.55"
      />
    </>
  )
}

function Ortho() {
  return (
    <>
      <Tooth />
      <line x1="150" y1="120" x2="250" y2="120" stroke={TEAL_DK} strokeWidth="5" />
      <g fill={TEAL_DK}>
        <rect x="176" y="108" width="18" height="24" rx="4" />
        <rect x="206" y="108" width="18" height="24" rx="4" />
      </g>
    </>
  )
}

function Canal() {
  return (
    <>
      <Tooth fill="#ffffff" stroke={TEAL} />
      <g stroke={TEAL} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M186 96 C186 130 180 168 176 196" />
        <path d="M214 96 C214 130 220 168 224 196" />
      </g>
      <circle cx="200" cy="92" r="10" fill={TEAL} />
    </>
  )
}

function Gum() {
  return (
    <>
      <Tooth y={30} scale={0.72} />
      <path
        d="M120 168 C150 150 250 150 280 168 C286 172 288 182 282 190 C250 176 150 176 118 190 C112 182 114 172 120 168 Z"
        fill={TEAL_DK}
        opacity="0.85"
      />
    </>
  )
}

function Kids() {
  return (
    <>
      <Tooth />
      <g fill={NAVY}>
        <circle cx="184" cy="118" r="7" />
        <circle cx="216" cy="118" r="7" />
      </g>
      <path
        d="M180 140 C190 152 210 152 220 140"
        stroke={NAVY}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <Sparkle x={264} y={80} s={1} color="#ffffff" />
    </>
  )
}

function Denture() {
  return (
    <g transform="translate(0 6)">
      <path
        d="M92 96 C92 74 116 60 200 60 C284 60 308 74 308 96 C308 150 280 190 200 190 C120 190 92 150 92 96 Z"
        fill="#ffffff"
        stroke={TEAL}
        strokeWidth="5"
      />
      <path d="M108 100 C108 84 130 76 200 76 C270 76 292 84 292 100" fill="none" stroke={TEAL} strokeWidth="4" opacity="0.5" />
      <g stroke={TEAL} strokeWidth="4" opacity="0.6">
        <line x1="150" y1="70" x2="150" y2="176" />
        <line x1="200" y1="64" x2="200" y2="186" />
        <line x1="250" y1="70" x2="250" y2="176" />
      </g>
    </g>
  )
}

const map = {
  implant: Implant,
  whitening: Whitening,
  veneer: Veneer,
  ortho: Ortho,
  canal: Canal,
  gum: Gum,
  kids: Kids,
  denture: Denture,
}

export default function ServiceIllustration({ icon, title }) {
  const Art = map[icon] || Whitening
  const gid = `si-${icon}`
  return (
    <div className="service-illustration">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eafaf8" />
            <stop offset="1" stopColor="#d3efec" />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill={`url(#${gid})`} />
        <circle cx="52" cy="44" r="60" fill="#ffffff" opacity="0.35" />
        <circle cx="352" cy="226" r="74" fill={TEAL} opacity="0.08" />
        <Art />
      </svg>
    </div>
  )
}
