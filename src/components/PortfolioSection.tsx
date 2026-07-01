import { ChevronLeft, ChevronRight } from 'lucide-react'
import projectWaterproofing from '../assets/portfolio/21-project-waterproofing.png'
import projectHomeopathy from '../assets/portfolio/22-project-homeopathy.png'
import projectBodyStation from '../assets/portfolio/23-project-body-station.png'
import projectBearings from '../assets/portfolio/24-project-bearing-and-bearings.png'
import projectRamCo from '../assets/portfolio/25-project-ram-and-co.png'
import projectMukramin from '../assets/portfolio/26-project-mukramin.png'
import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

const projectImages = [projectWaterproofing, projectHomeopathy, projectBodyStation, projectBearings, projectRamCo, projectMukramin]

function PortfolioCard({ card, image, index }: { card: (typeof siteContent.portfolio.cards)[number]; image: string; index: number }) {
  return (
    <a
      href={card.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-[118px] shrink-0 overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0_10px_24px_rgba(17,24,39,0.08)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] md:w-auto lg:h-[136px] lg:shadow-[0_8px_18px_rgba(17,24,39,0.07)]"
    >
      <img src={image} alt={`${card.title} website example`} className="aspect-[1.55/1] w-full object-cover lg:h-[80px]" loading={index < 2 ? 'eager' : 'lazy'} />
      <div className="p-1.5 lg:py-1.5">
        <h3 className="text-[10px] font-extrabold leading-snug text-[#111111]">{card.title}</h3>
        <p className="mt-1 text-[9px] font-medium leading-snug text-[#4B5563]">{card.category}</p>
      </div>
    </a>
  )
}

export function PortfolioSection() {
  return (
    <section id="our-work" className="min-w-0 bg-[#FFF9F4] py-3 lg:h-[178px] lg:px-0 lg:py-2">
      <div className="mx-auto min-w-0">
        <div className="mx-auto max-w-3xl text-center md:hidden">
          <h2 className="text-[16px] font-extrabold leading-[1.15] text-[#111827]">{siteContent.portfolio.heading}</h2>
        </div>
        <div className="hidden md:block md:[&_p]:hidden">
          <SectionHeading title={siteContent.portfolio.heading} body={siteContent.portfolio.subheading} />
        </div>
        <div className="relative mt-3 min-w-0 lg:mt-2">
          <button className="absolute -left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_10px_24px_rgba(17,24,39,0.12)] md:flex" aria-label="Previous portfolio item" type="button">
            <ChevronLeft size={24} strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="flex min-w-0 gap-2.5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-5 lg:gap-4 lg:pb-0">
            {siteContent.portfolio.cards.map((card, index) => (
              <PortfolioCard key={card.title} card={card} image={projectImages[index]} index={index} />
            ))}
          </div>
          <div className="mx-auto -mt-1 flex w-fit gap-1.5 md:hidden" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#F5B21A]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
          </div>
          <button className="absolute -right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_10px_24px_rgba(17,24,39,0.12)] md:flex" aria-label="Next portfolio item" type="button">
            <ChevronRight size={24} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
