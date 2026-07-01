import { MessageCircle } from 'lucide-react'

type CTAButtonProps = {
  children: string
  href?: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function CTAButton({
  children,
  href = 'https://wa.me/917207395447',
  variant = 'primary',
  className = '',
}: CTAButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'bg-[#F5B21A] text-[#111111] hover:bg-[#E6A414] shadow-[0_10px_24px_rgba(245,178,26,0.24)]'
      : 'bg-white text-[#123F8F] ring-1 ring-[#E5E7EB] hover:bg-[#EEF5FF]'

  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[999px] px-6 text-sm font-bold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#F5B21A] md:text-[15px] ${variantClass} ${className}`}
    >
      {variant === 'primary' ? <MessageCircle size={20} strokeWidth={2} aria-hidden="true" /> : null}
      {children}
    </a>
  )
}
