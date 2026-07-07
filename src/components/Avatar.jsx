import './Avatar.css'

const palettes = [
  ['#0d9a90', '#0a7d75'],
  ['#1c7fa8', '#0f5f82'],
  ['#3aa6a0', '#1f8079'],
  ['#5a8bb0', '#3a6c92'],
]

function initials(name) {
  const parts = name
    .replace(/^Dt\.?\s*/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  const letters = parts.slice(0, 2).map((p) => p[0])
  return letters.join('').toLocaleUpperCase('tr-TR')
}

export default function Avatar({ name, index = 0 }) {
  const [from, to] = palettes[index % palettes.length]
  const id = `av-grad-${index}`
  return (
    <div className="avatar" role="img" aria-label={name}>
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill={`url(#${id})`} />
        <circle cx="158" cy="44" r="70" fill="#ffffff" opacity="0.06" />
        <circle cx="34" cy="170" r="52" fill="#ffffff" opacity="0.06" />
        <text
          x="100"
          y="100"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="700"
          fontSize="76"
          fill="#ffffff"
        >
          {initials(name)}
        </text>
      </svg>
    </div>
  )
}
