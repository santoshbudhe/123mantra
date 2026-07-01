import { SearchCheck } from 'lucide-react'
import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

export function WhyWebsitesMatterSection() {
  return (
    <section id="about-us" className="bg-white px-5 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[1fr_0.8fr] md:items-center">
        <SectionHeading align="left" title={siteContent.whyWebsitesMatter.heading} body={siteContent.whyWebsitesMatter.body} />
        <div className="rounded-[24px] border border-[#E5E7EB] bg-[#EEF5FF] p-8 shadow-[0_10px_24px_rgba(17,24,39,0.08)]">
          <SearchCheck size={52} strokeWidth={2} className="mb-5 text-[#123F8F]" aria-hidden="true" />
          <p className="text-xl font-extrabold leading-tight text-[#111827]">
            {siteContent.tagline}
          </p>
        </div>
      </div>
    </section>
  )
}
