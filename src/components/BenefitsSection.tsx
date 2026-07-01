import { BadgeCheck, Compass, GraduationCap, Lightbulb, TimerReset } from 'lucide-react'
import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

const benefitIcons = {
  'clear-direction': Compass,
  'fresh-ideas': Lightbulb,
  'expert-advice': GraduationCap,
  confidence: BadgeCheck,
  'save-time': TimerReset,
} as const

const mobileBenefitCopy = {
  'clear-direction': 'Know exactly what will work for you.',
  'fresh-ideas': 'Get new ideas you might not have thought of.',
  'expert-advice': 'Benefit from 20+ years of IT experience.',
  confidence: 'Be sure before you invest in your website.',
  'save-time': 'Avoid wrong decisions that cost you more.',
} as const

export function BenefitsSection() {
  return (
    <section id="services" className="min-w-0 bg-[#FFF9F4] py-3 lg:order-1 lg:h-[186px] lg:px-0 lg:py-3">
      <div className="mx-auto">
        <div className="mx-auto max-w-3xl text-center md:hidden">
          <h2 className="text-[16px] font-extrabold leading-[1.15] text-[#111827]">{siteContent.benefits.heading}</h2>
        </div>
        <div className="hidden md:block">
          <SectionHeading title={siteContent.benefits.heading} />
        </div>
        <div className="mt-3 grid grid-cols-5 gap-0 divide-x divide-[#E5E7EB] lg:mt-3">
          {siteContent.benefits.cards.map((card) => {
            const Icon = benefitIcons[card.key as keyof typeof benefitIcons]
            const mobileBody = mobileBenefitCopy[card.key as keyof typeof mobileBenefitCopy]
            return (
              <article key={card.title} className="rounded-none bg-white px-1 py-1.5 text-center md:px-4 md:py-2">
                <div className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF5FF] text-[#123F8F] md:h-8 md:w-8">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-[10px] font-extrabold leading-[1.15] text-[#111111] md:text-[12px]">{card.title}</h3>
                <p className="mt-1.5 text-[9px] leading-[1.3] text-[#111111] md:hidden">{mobileBody}</p>
                <p className="mt-1.5 hidden text-[#111111] md:block md:text-[10px] md:leading-[1.3]">{card.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
