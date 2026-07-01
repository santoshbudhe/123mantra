import { siteContent } from '../content/siteContent'

export function FooterLinks() {
  const { footer } = siteContent

  return (
    <nav aria-labelledby="footer-quick-links" className="lg:border-r lg:border-white/20 lg:pr-10">
      <h2 id="footer-quick-links" className="mb-2 text-[10px] font-bold tracking-wide text-white lg:mb-2 lg:text-[10px]">
        {footer.quickLinksHeading}
      </h2>
      <ul className="space-y-1.5 text-[10px] leading-snug text-white/90 lg:space-y-1 lg:text-[11px]">
        {footer.quickLinks.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="hover:text-[#F5B21A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
