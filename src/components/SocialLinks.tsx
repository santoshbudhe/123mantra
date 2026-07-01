import { Camera, MapPin, MessageCircle, Phone, ThumbsUp } from 'lucide-react'
import { siteContent } from '../content/siteContent'

const footerIconMap = {
  WhatsApp: MessageCircle,
  'Call Now': Phone,
  Instagram: Camera,
  Facebook: ThumbsUp,
  'Google Maps': MapPin,
} as const

export function SocialLinks() {
  const { footer } = siteContent

  return (
    <nav aria-labelledby="footer-connect" className="lg:border-r lg:border-white/20 lg:pr-10">
      <h2 id="footer-connect" className="mb-2 text-[10px] font-bold tracking-wide text-white lg:mb-2 lg:text-[10px]">
        {footer.connectHeading}
      </h2>
      <ul className="space-y-1.5 text-[10px] leading-snug text-white/90 lg:space-y-1 lg:text-[11px]">
        {footer.socialLinks.map((item) => {
          const Icon = footerIconMap[item.label as keyof typeof footerIconMap]
          return (
            <li key={item.label}>
              <a
                href={item.href}
                className="inline-flex items-center gap-1.5 hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] lg:gap-3"
              >
                <Icon size={10} strokeWidth={2} aria-hidden="true" />
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
