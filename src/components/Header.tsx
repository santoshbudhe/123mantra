import { Camera, MapPin, MessageCircle, Phone, ThumbsUp } from 'lucide-react'
import logoPrimary from '../assets/branding/01-logo-primary.png'
import { siteContent } from '../content/siteContent'
import { DesktopNavigation } from './DesktopNavigation'
import { MobileNavigation } from './MobileNavigation'

const iconButtonClass =
  'mobile-nav-hit relative h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[#123F8F] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] lg:h-10 lg:w-10 lg:shadow-sm lg:ring-1 lg:ring-[#E5E7EB] lg:hover:shadow-md'

export function Header() {
  const { header, companyName } = siteContent

  return (
    <header id="home" className="bg-[#FFFDF7]">
      <div className="mx-auto flex h-[64px] max-w-[1376px] items-center gap-1 px-4 md:h-[72px] md:gap-2 md:px-10 lg:h-[72px] lg:px-0">
        <a
          href="#home"
          className="mobile-nav-hit relative shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] lg:static"
          aria-label={companyName}
        >
          <img src={logoPrimary} alt={companyName} className="h-auto w-[56px] md:w-[108px] lg:w-[116px]" />
        </a>

        <DesktopNavigation />

        <div className="ml-auto flex items-center gap-1 md:gap-2 lg:gap-3">
          <a
            href="https://wa.me/917207395447"
            className="mobile-nav-hit relative inline-flex h-[25px] items-center justify-center gap-1 rounded-[6px] bg-[#069B45] px-1.5 text-[9px] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] md:h-9 md:gap-1.5 md:px-2 md:text-[12px] lg:h-8 lg:px-4 lg:text-[13px]"
          >
            <MessageCircle size={13} strokeWidth={2} aria-hidden="true" className="md:size-[21px]" />
            <span>{header.actions.whatsapp}</span>
          </a>

          <a
            href="tel:+917207395447"
            className="mobile-nav-hit relative inline-flex h-[25px] items-center justify-center gap-1 rounded-[6px] bg-[#06285C] px-1.5 text-[9px] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] md:h-9 md:gap-1.5 md:px-2 md:text-[12px] lg:h-8 lg:px-4 lg:text-[13px]"
          >
            <Phone size={12} strokeWidth={2} aria-hidden="true" className="md:size-5" />
            <span>{header.actions.call}</span>
          </a>

          <a href="#instagram" className={`inline-flex ${iconButtonClass}`} aria-label={header.actions.instagram}>
            <span className="relative block h-[19px] w-[19px] rounded-[6px] bg-[radial-gradient(circle_at_72%_74%,#FEDA75_0_18%,#FA7E1E_32%,#D62976_50%,#962FBF_72%,#4F5BD5_100%)] lg:hidden" aria-hidden="true">
              <span className="absolute left-1/2 top-1/2 h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white" />
              <span className="absolute right-[3.5px] top-[3.5px] h-[3.4px] w-[3.4px] rounded-full bg-white" />
            </span>
            <Camera size={22} strokeWidth={2} aria-hidden="true" className="hidden lg:block" />
          </a>
          <a href="#facebook" className={`inline-flex ${iconButtonClass}`} aria-label={header.actions.facebook}>
            <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#1877F2] font-sans text-[17px] font-bold leading-none text-white lg:hidden" aria-hidden="true">f</span>
            <ThumbsUp size={22} strokeWidth={2} aria-hidden="true" className="hidden lg:block" />
          </a>
          <a href="#maps" className={`inline-flex ${iconButtonClass}`} aria-label={header.actions.maps}>
            <MapPin size={19} strokeWidth={2.6} aria-hidden="true" className="text-[#0F9D58] lg:text-[#123F8F]" />
          </a>
          <MobileNavigation buttonClassName={iconButtonClass} />
        </div>
      </div>
    </header>
  )
}
