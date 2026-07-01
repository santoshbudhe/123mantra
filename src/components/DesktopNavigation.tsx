import { siteContent } from '../content/siteContent'

export function DesktopNavigation() {
  return (
    <nav aria-label="Primary navigation" className="hidden flex-1 justify-center lg:flex">
      <ul className="flex items-center gap-9 text-[13px] font-semibold text-[#111111]">
        {siteContent.header.navigation.map((item, index) => (
          <li key={item.href}>
            <a
              href={item.href}
              className={`rounded-sm pb-2 transition hover:text-[#123F8F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] ${
                index === 0 ? 'border-b-2 border-[#F5B21A]' : ''
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
