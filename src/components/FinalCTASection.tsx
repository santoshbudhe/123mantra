import ctaIllustration from '../assets/illustrations/07-cta-illustration.png'
import { siteContent } from '../content/siteContent'
import { CTAButton } from './CTAButton'
import { Checklist } from './Checklist'

export function FinalCTASection() {
  return (
    <section id="get-started" className="bg-[#FFF7E6] px-4 py-3 md:px-10 lg:px-0">
      <div className="mx-auto grid max-w-[1376px] grid-cols-[82px_1fr_108px] grid-rows-[auto_auto] items-center gap-x-3 gap-y-2 rounded-[8px] border border-[#E5E7EB] bg-[#FFFDF7] px-2.5 py-2 shadow-[0_10px_24px_rgba(17,24,39,0.08)] md:grid-cols-[150px_1fr_1.05fr_0.82fr] md:grid-rows-1 md:gap-x-5 md:px-5 md:py-3 lg:grid-cols-[230px_1.15fr_1.08fr_0.8fr] lg:gap-x-10 lg:px-9 lg:py-4">
        <img src={ctaIllustration} alt="" className="col-start-1 row-span-2 mx-auto max-h-[104px] w-auto object-contain md:row-span-1 md:max-h-[94px] lg:max-h-[92px]" loading="lazy" />
        <div className="col-start-2 min-w-0 md:border-r md:border-[#E5E7EB] md:pr-5 lg:pr-10">
          <h2 className="text-[14px] font-extrabold leading-tight text-[#123F8F] md:text-[22px] lg:text-[19px]">{siteContent.finalCta.heading}</h2>
          <p className="mt-1 line-clamp-2 max-w-xl text-[10px] font-semibold leading-[1.35] text-[#111827] md:text-[12px] lg:text-[13px]">{siteContent.finalCta.body}</p>
        </div>
        <div className="col-start-2 col-end-4 row-start-2 min-w-0 md:col-start-3 md:col-end-4 md:row-start-1 md:border-r md:border-[#E5E7EB] md:px-4 lg:px-8">
          <Checklist items={siteContent.finalCta.checklist} columns />
        </div>
        <div className="col-start-3 row-start-1 flex flex-col items-center md:col-start-4 md:items-center">
          <CTAButton className="h-12 min-h-0 w-full max-w-[108px] gap-1 px-2 text-center text-[9px] leading-[1.12] md:h-11 md:max-w-[170px] md:gap-2 md:px-4 md:text-[12px] lg:h-11 lg:min-h-0 lg:max-w-[236px] lg:rounded-[10px] lg:text-[13px]">{siteContent.finalCta.primaryButton}</CTAButton>
          <p className="mt-1 text-[9px] text-[#4B5563]">Opens WhatsApp</p>
        </div>
      </div>
    </section>
  )
}
