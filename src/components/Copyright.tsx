import { siteContent } from '../content/siteContent'

export function Copyright() {
  const { footer } = siteContent

  return (
    <div className="border-t border-white/15">
      <div className="mx-auto flex max-w-[1376px] flex-row items-center justify-between gap-2 px-4 py-1.5 text-[8px] text-white/80 md:px-12 lg:px-0 lg:py-2 lg:text-[10px]">
        <p>{footer.copyright}</p>
        <ul className="flex flex-wrap gap-5">
          {footer.legalLinks.map((item) => (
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
      </div>
    </div>
  )
}
