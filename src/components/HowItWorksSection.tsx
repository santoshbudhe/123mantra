import { siteContent } from '../content/siteContent'
import { SectionHeading } from './SectionHeading'

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white px-5 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading title={siteContent.howItWorks.heading} />
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {siteContent.howItWorks.steps.map((step) => (
            <article key={step.number} className="rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_10px_24px_rgba(17,24,39,0.08)]">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#123F8F] text-2xl font-extrabold text-white">
                {step.number}
              </div>
              <h3 className="text-xl font-extrabold leading-tight text-[#111827]">{step.title}</h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#4B5563]">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
