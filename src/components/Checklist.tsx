import { CheckCircle2 } from 'lucide-react'

type ChecklistProps = {
  items: readonly string[]
  columns?: boolean
}

export function Checklist({ items, columns = false }: ChecklistProps) {
  return (
    <ul className={`grid gap-1 ${columns ? 'grid-cols-2 sm:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1 text-[9px] font-semibold text-[#111827] md:gap-2 md:text-sm lg:text-[11px]">
          <CheckCircle2 size={11} strokeWidth={2} className="shrink-0 text-[#069B45] md:size-[18px] lg:size-3.5" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}
