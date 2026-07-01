import { Clock3, Gift, Handshake, Lock, ShieldCheck } from 'lucide-react'
import arrowMarkFree from '../assets/branding/arrowMarkFree.png'
import { siteContent } from '../content/siteContent'
import { CTAButton } from './CTAButton'

const iconMap = {
  '10-minutes': Clock3,
  free: Gift,
  'no-obligation': Handshake,
  'no-sales-pressure': ShieldCheck,
  safe: Lock,
} as const

export function TrustStrip() {
  return (
    <section id="free-ideas" aria-label="Trust details" className="bg-[#FFFDF7] px-4 pb-5 md:px-10 lg:absolute lg:left-1/2 lg:top-[202px] lg:w-[520px] lg:-translate-x-[588px] lg:bg-transparent lg:p-0">
      <div className="mx-auto overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-white shadow-[0_12px_30px_rgba(17,24,39,0.08)] lg:shadow-none">
        <div className="grid grid-cols-5 divide-x divide-[#E5E7EB]">
          {siteContent.trustStrip.map((item) => {
            const Icon = iconMap[item.key as keyof typeof iconMap]
            return (
              <div key={item.key} className={`flex min-h-[88px] flex-col items-center justify-center gap-1.5 px-1 text-center lg:min-h-[88px] lg:gap-2 lg:px-2 ${'highlighted' in item && item.highlighted ? 'bg-[#FFF7E6]' : 'bg-white'}`}>
                <Icon size={20} strokeWidth={1.5} className="text-[#111111] lg:size-8" aria-hidden="true" />
                <p className="text-[10px] font-bold leading-tight text-[#111111] lg:text-[13px]">{item.title}</p>
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 overflow-visible lg:justify-start lg:gap-3">
        <CTAButton className="h-9 min-h-0 rounded-[8px] px-3 text-[10px] md:px-4 md:text-[11px] lg:h-12 lg:w-[252px] lg:rounded-[10px] lg:px-5 lg:text-[13px]">{siteContent.hero.primaryCta}</CTAButton>
        <div className="flex shrink-0 items-center gap-1.5 overflow-visible lg:gap-2">
          <span className="block h-6 w-11 shrink-0 overflow-hidden" aria-hidden="true">
            <img src={arrowMarkFree} alt="" className="h-auto w-[86px] max-w-none -translate-x-[18px] object-contain lg:w-[112px] lg:-translate-x-[22px]" />
          </span>
          <span className="whitespace-nowrap text-[12px] font-medium leading-none text-[#111111] lg:text-[14px]">First step is FREE!</span>
        </div>
      </div>
    </section>
  )
}
