import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import avatarJanardhana from '../assets/avatars/26-avatar-janardhana-rao.png'
import avatarDoctor from '../assets/avatars/27-avatar-dr-mallikarjun-rao.png'
import avatarJacky from '../assets/avatars/28-avatar-jacky.png'
import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

const avatars = [avatarJanardhana, avatarDoctor, avatarJacky]

export function TestimonialsSection() {
  return (
    <section id="reviews" className="min-w-0 bg-[#FFF9F4] py-3 lg:h-[168px] lg:px-0 lg:py-2">
      <div className="mx-auto min-w-0">
        <div className="mx-auto max-w-3xl text-center md:hidden">
          <h2 className="text-[16px] font-extrabold leading-[1.15] text-[#111827]">{siteContent.testimonials.heading}</h2>
        </div>
        <div className="hidden md:block">
          <SectionHeading title={siteContent.testimonials.heading} />
        </div>
        <div className="relative mt-3 min-w-0 lg:mt-2">
          <button className="absolute -left-5 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_10px_24px_rgba(17,24,39,0.12)] md:flex" aria-label="Previous testimonial" type="button">
            <ChevronLeft size={24} strokeWidth={2} aria-hidden="true" />
          </button>
          <div className="flex min-w-0 gap-2.5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {siteContent.testimonials.cards.map((card, index) => (
              <article key={card.name} className="w-[178px] shrink-0 rounded-[8px] border border-[#E5E7EB] bg-white p-2.5 shadow-[0_10px_24px_rgba(17,24,39,0.08)] md:w-auto md:p-3 lg:h-[126px]">
                <Quote size={20} strokeWidth={2} className="mb-1 fill-[#123F8F] text-[#123F8F]" aria-hidden="true" />
                <p className="min-h-[58px] text-[9px] font-medium leading-[1.35] text-[#111827] md:text-[10px]">{card.quote}</p>
                <div className="mt-1 flex gap-0.5 text-[#F5B21A]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={11} className="fill-current" aria-hidden="true" />
                  ))}
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <img src={avatars[index]} alt={card.name} className="h-8 w-8 rounded-full object-cover md:h-9 md:w-9" loading="lazy" />
                  <div>
                    <h3 className="text-[10px] font-extrabold text-[#111111] md:text-[11px]">{card.name}</h3>
                    <p className="text-[9px] leading-snug text-[#4B5563] md:text-[10px]">{card.company}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mx-auto -mt-1 flex w-fit gap-1.5 md:hidden" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#F5B21A]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
            <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
          </div>
          <button className="absolute -right-5 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_10px_24px_rgba(17,24,39,0.12)] md:flex" aria-label="Next testimonial" type="button">
            <ChevronRight size={24} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
