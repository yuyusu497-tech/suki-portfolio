'use client'

import { useEffect, useState } from 'react'
import NavBar from '@/components/nav-bar'
import HeroSection from '@/components/hero-section'
import {
  DesignerWords,
  CreativeWorkGrid,
  CtaFooter,
} from '@/components/home-sections'

const SECTIONS = ['#hero', '#features', '#portfolio', '#contact'] as const
type SectionHash = (typeof SECTIONS)[number]

function getCurrentSection(): SectionHash {
  if (typeof window === 'undefined') {
    return '#hero'
  }

  const hash = window.location.hash
  return SECTIONS.includes(hash as SectionHash) ? (hash as SectionHash) : '#hero'
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionHash>('#hero')

  useEffect(() => {
    const updateSection = () => setActiveSection(getCurrentSection())
    const updateSectionFromNav = (event: Event) => {
      const nextHash = (event as CustomEvent<SectionHash>).detail
      if (SECTIONS.includes(nextHash)) {
        setActiveSection(nextHash)
      }
    }

    updateSection()
    window.addEventListener('hashchange', updateSection)
    window.addEventListener('portfolio-section-change', updateSectionFromNav)

    return () => {
      window.removeEventListener('hashchange', updateSection)
      window.removeEventListener('portfolio-section-change', updateSectionFromNav)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      {/* 固定导航 */}
      <header className="fixed inset-x-0 bottom-0 z-50">
        <NavBar />
      </header>

      {activeSection === '#hero' ? <HeroSection /> : null}

      {activeSection === '#features' ? (
        <section id="features" className="relative min-h-screen px-3 pb-24 pt-3 sm:px-6 sm:pb-32 md:pt-10">
          <DesignerWords />
        </section>
      ) : null}

      {activeSection === '#portfolio' ? (
        <section className="min-h-screen bg-black pt-3 sm:pt-8 md:pt-10">
          <CreativeWorkGrid />
        </section>
      ) : null}

      {activeSection === '#contact' ? <CtaFooter /> : null}
    </div>
  )
}
