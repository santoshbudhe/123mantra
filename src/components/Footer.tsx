import { Camera, Mail, MapPin, MessageCircle, Phone, ThumbsUp } from 'lucide-react'
import logoWhite from '../assets/branding/02-logo-white.png'
import { siteContent } from '../content/siteContent'

export function Footer() {
  const { footer, companyName } = siteContent

  return (
    <footer id="contact" className="bg-[#001F44] px-4 py-7 text-white md:px-10 lg:px-0 lg:py-8">
      <div className="mx-auto flex max-w-[1376px] flex-col items-center text-center">
        <img src={logoWhite} alt={companyName} className="h-auto w-[92px] md:w-[104px]" />

        <div className="mt-3 flex w-full max-w-[236px] items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5B21A]" />
          <span className="h-px flex-1 bg-white/20" />
        </div>

        <h2 className="mt-3 text-[12px] font-bold tracking-wide text-white">{footer.contactHeading}</h2>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[13px] font-medium text-white/90 md:gap-x-9 md:text-sm">
          <li>
            <a href="tel:+917207395447" className="inline-flex items-center gap-2 hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]">
              <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
              720-739-5447
            </a>
          </li>
          <li>
            <a href="https://wa.me/917207395447" className="inline-flex items-center gap-2 hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]">
              <MessageCircle size={18} strokeWidth={1.8} className="text-[#25D366]" aria-hidden="true" />
              WhatsApp
            </a>
          </li>
          <li>
            <a href="mailto:hello@123mantra.com" className="inline-flex items-center gap-2 hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]">
              <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
              hello@123mantra.com
            </a>
          </li>
          <li>
            <a href="#maps" className="inline-flex items-center gap-2 hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]">
              <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
              Hyderabad, India
            </a>
          </li>
        </ul>

        <nav aria-label="Social links" className="mt-4">
          <ul className="flex items-center justify-center gap-5">
            <li>
              <a href="#instagram" className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]" aria-label={footer.socialLinks[2].label}>
                <Camera size={20} strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="#facebook" className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]" aria-label={footer.socialLinks[3].label}>
                <ThumbsUp size={20} strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href="#maps" className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]" aria-label={footer.socialLinks[4].label}>
                <MapPin size={20} strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
