type SectionHeadingProps = {
  eyebrow?: string
  title: string
  body?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, body, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase tracking-wide text-[#123F8F]">{eyebrow}</p> : null}
      <h2 className="text-[22px] font-extrabold leading-[1.15] text-[#111827] md:text-[32px] lg:text-[20px]">{title}</h2>
      {body ? <p className="mt-3 text-sm leading-[1.5] text-[#4B5563] md:text-lg">{body}</p> : null}
    </div>
  )
}
