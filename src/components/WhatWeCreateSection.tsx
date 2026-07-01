import { Monitor, Palette, PencilRuler } from 'lucide-react'
import logoConcepts from '../assets/concepts/logo-concepts.png'
import colourPalettes from '../assets/concepts/colour-palettes.png'
import homepageConcepts from '../assets/concepts/homepage-concepts.png'
import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

const conceptImages = [logoConcepts, colourPalettes, homepageConcepts]
const conceptIcons = [PencilRuler, Palette, Monitor]

export function WhatWeCreateSection() {
  return (
    <section className="min-w-0 bg-[#FFF9F4] py-3 lg:order-2 lg:h-[186px] lg:px-0 lg:py-3">
      <div className="mx-auto">
        <div className="mx-auto max-w-3xl text-center md:hidden">
          <h2 className="text-[16px] font-extrabold leading-[1.15] text-[#111827]">
            Here's what we'll create for you <span className="text-[#111827]">— for </span>
            <span className="text-[#F5B21A] [text-shadow:0_0_8px_rgba(245,178,26,0.45)]">FREE</span>
          </h2>
        </div>
        <div className="hidden md:block">
          <SectionHeading title={siteContent.whatWeCreate.heading} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 md:gap-3 lg:mt-3">
          {siteContent.whatWeCreate.cards.map((title, index) => (
            <article key={title} className="min-w-0">
              <div className="mb-1.5 flex items-center gap-1.5 text-[#111111] md:hidden">
                {(() => {
                  const Icon = conceptIcons[index]
                  return <Icon size={14} strokeWidth={1.6} aria-hidden="true" />
                })()}
                <h3 className="text-[9px] font-extrabold leading-tight">{title}</h3>
              </div>
              <div className="overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0_10px_24px_rgba(17,24,39,0.08)]">
                <img src={conceptImages[index]} alt={title} className="aspect-[1.35/1] w-full object-cover object-center md:aspect-[2.35/1]" loading="lazy" />
                <div className="hidden p-2 md:block">
                  <h3 className="text-[12px] font-extrabold leading-tight text-[#111111]">{title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
