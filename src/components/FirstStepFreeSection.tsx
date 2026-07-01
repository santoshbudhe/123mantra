import { siteContent } from '../content/siteContent'
import { CTAButton } from './CTAButton'
import { Checklist } from './Checklist'
import { SectionHeading } from './SectionHeading'

export function FirstStepFreeSection() {
  return (
    <section className="bg-[#FFF7E6] px-5 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[1fr_0.8fr] md:items-center">
        <SectionHeading align="left" title={siteContent.firstStepFree.heading} body={siteContent.firstStepFree.body} />
        <div className="rounded-[24px] border border-[rgba(245,178,26,0.35)] bg-white p-6 shadow-[0_20px_50px_rgba(17,24,39,0.12)]">
          <Checklist items={siteContent.firstStepFree.checklist} />
          <CTAButton className="mt-7 w-full">{siteContent.header.primaryCta}</CTAButton>
        </div>
      </div>
    </section>
  )
}
