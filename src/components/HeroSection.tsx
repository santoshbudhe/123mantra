import heroDesktop from '../assets/hero/06-hero-desktop.png'
import heroMobile from '../assets/hero/05-hero-mobile.png'
import { siteContent } from '../content/siteContent'

export function HeroSection() {
  const { hero } = siteContent

  return (
    <section className="bg-[#FFFDF7]">
      <div className="mx-auto max-w-[1376px] px-0 pb-0">
        <div className="relative overflow-hidden md:h-[560px] lg:h-[371px]">
          <picture>
            <source media="(min-width: 768px)" srcSet={heroDesktop} />
            <img
              src={heroMobile}
              alt="Offline to online website transformation preview for a traditional electrical business"
              className="block h-auto w-full object-contain md:h-full md:object-cover md:object-top lg:origin-top-left lg:-translate-y-[142px] lg:scale-[1.06]"
              fetchPriority="high"
            />
          </picture>
          <div className="sr-only">
            <p>{hero.eyebrow}</p>
            <h1>{hero.heading}</h1>
            <p>{hero.subheading}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
