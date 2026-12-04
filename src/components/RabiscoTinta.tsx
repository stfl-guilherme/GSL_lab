import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

// Um rabisco decorativo cuja cor acompanha o tema (ver .rabisco-mascara no
// index.css). aria-hidden: é enfeite, como o alt="" que a <img> tinha.
export function RabiscoTinta({ src, className }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('rabisco-mascara', className)}
      style={{ '--mascara': `url("${src}")` } as CSSProperties}
    />
  )
}
