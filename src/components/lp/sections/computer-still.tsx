import Link from 'next/link'
import type { Locale } from '@/lib/i18n'

const copy = {
  en: 'Click to enter',
  pt: 'Clique para entrar',
}

export function ComputerStill({ locale }: { locale: Locale }) {
  return (
    <div className="absolute inset-0 flex cursor-default items-center justify-center bg-[#c8c4c0]">
      <Link
        href="/cruztosh"
        className="flex h-[80%] max-h-[480px] flex-col items-center justify-center gap-5 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black"
      >
        <svg viewBox="0 0 304 432" className="min-h-0 flex-1" aria-hidden="true">
          <defs>
            <linearGradient id="still-case" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ece7db" />
              <stop offset="1" stopColor="#ddd6c6" />
            </linearGradient>
            <linearGradient id="still-bezel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d3ccbb" />
              <stop offset="1" stopColor="#e4dfd3" />
            </linearGradient>
            <linearGradient id="still-base" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d2cbba" />
              <stop offset="1" stopColor="#c6bead" />
            </linearGradient>
            <radialGradient id="still-shadow">
              <stop offset="0" stopColor="#000000" stopOpacity="0.35" />
              <stop offset="1" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <clipPath id="still-body">
              <rect width="304" height="416" rx="18" />
            </clipPath>
            <clipPath id="still-screen">
              <rect x="59" y="68" width="186" height="124" rx="4" />
            </clipPath>
          </defs>
          <ellipse cx="152" cy="416" rx="152" ry="14" fill="url(#still-shadow)" />
          <g clipPath="url(#still-body)">
            <rect width="304" height="416" fill="url(#still-case)" />
            <rect y="386" width="304" height="30" fill="url(#still-base)" />
          </g>
          <rect x="30" y="30" width="244" height="200" rx="10" fill="url(#still-bezel)" />
          <rect x="43" y="44" width="218" height="172" rx="16" fill="#1e1e1c" />
          <image
            href="/art.jpeg"
            x="59"
            y="68"
            width="186"
            height="124"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#still-screen)"
          />
          <text x="36" y="315" fontSize="15" fontWeight="500" fill="#8f8775" className="font-sans">
            CruzTosh
          </text>
          <rect x="176" y="306" width="88" height="10" rx="3" fill="#3b3933" />
        </svg>
        <span className="shrink-0 bg-black/75 px-2.5 py-[5px] font-sans text-xs font-medium tracking-[-0.01em] text-[#C4C4C4]">
          {copy[locale]}
        </span>
      </Link>
    </div>
  )
}
