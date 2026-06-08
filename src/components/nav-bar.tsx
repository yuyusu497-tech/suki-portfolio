'use client'

import { useEffect, useState } from 'react'
import { Sparkle } from 'lucide-react'

export default function NavBar() {
  const [activeHref, setActiveHref] = useState('#hero')

  useEffect(() => {
    const updateActiveHref = () => {
      setActiveHref(window.location.hash || '#hero')
    }

    updateActiveHref()
    window.addEventListener('hashchange', updateActiveHref)

    return () => window.removeEventListener('hashchange', updateActiveHref)
  }, [])

  const links = [
    { href: '#hero', label: 'Home', meta: 'Suki Portfolio' },
    { href: '#features', label: 'About Me', meta: 'Profile' },
    { href: '#portfolio', label: 'Portfolio', meta: 'Selected Works' },
    { href: '#contact', label: 'Contact', meta: 'Get in Touch' },
  ]

  return (
    <nav className="bg-black/50 px-4 pb-6 pt-5 sm:px-8 sm:pb-8">
      <div
        className="mx-auto grid w-full max-w-[1180px] grid-cols-2 gap-6 md:grid-cols-4"
        style={{ fontFamily: 'MiSans, "MiSans Regular", -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif' }}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={activeHref === link.href ? 'page' : undefined}
            onClick={() => {
              setActiveHref(link.href)
              window.dispatchEvent(new CustomEvent('portfolio-section-change', { detail: link.href }))
            }}
            className={[
              'group relative flex min-h-20 flex-col items-start justify-end gap-2 pt-5 text-left transition-all duration-300 ease-out active:scale-[0.985]',
              activeHref === link.href ? 'text-white' : 'text-white/42 hover:text-white/78',
            ].join(' ')}
          >
            <span
              className={[
                'absolute left-0 top-0 h-px w-full bg-white/24 transition-colors duration-300',
                activeHref === link.href ? 'bg-white/34' : 'group-hover:bg-white/34',
              ].join(' ')}
            />
            <span
              className={[
                'absolute left-0 top-0 h-0.5 bg-[#AE27DE] shadow-[0_0_18px_rgba(174,39,222,0.72)] transition-all duration-300 ease-out',
                activeHref === link.href ? 'w-[42%] opacity-100' : 'w-0 opacity-0 group-hover:w-[24%] group-hover:opacity-80',
              ].join(' ')}
            />
            <span className="text-base font-semibold uppercase tracking-[-0.02em] sm:text-lg">
              {link.label}
            </span>
            <span className="text-sm font-normal leading-none text-current/70 sm:text-base">
              {link.meta}
            </span>
            {activeHref === link.href ? (
              <Sparkle className="absolute right-0 top-5 size-4 text-white" fill="currentColor" strokeWidth={1.6} />
            ) : null}
          </a>
        ))}
      </div>
    </nav>
  )
}
