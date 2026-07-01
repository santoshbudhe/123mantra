import { ChevronDown } from 'lucide-react'
import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

export function FAQSection() {
  return (
    <section id="faq" className="bg-white px-5 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-[900px]">
        <SectionHeading title={siteContent.faq.heading} />
        <div className="mt-8 space-y-4">
          {siteContent.faq.questions.map((item, index) => (
            <details key={item.question} className="group rounded-[12px] border border-[#E5E7EB] bg-white p-5 shadow-[0_10px_24px_rgba(17,24,39,0.06)]" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold text-[#111827]">
                {item.question}
                <ChevronDown size={22} strokeWidth={2} className="shrink-0 transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-4 text-sm leading-[1.6] text-[#4B5563]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
