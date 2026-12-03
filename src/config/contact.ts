// Seus canais de contato.
//   label → nome do canal
//   value → texto que aparece embaixo do nome
//   href  → para onde o clique leva
import type { IconName } from '@/components/Icon'

export interface ContactLink {
  label: string
  value: string
  href: string
  icon: IconName
}

export const contacts: ContactLink[] = [
  { label: 'LinkedIn', value: '/in/stfl-guilherme', href: 'https://www.linkedin.com/in/stfl-guilherme/', icon: 'linkedin' },
  { label: 'Gmail', value: 'guilherme.gsllab@gmail.com', href: 'mailto:guilherme.gsllab@gmail.com', icon: 'mail' },
  // No href vão só dígitos: 55 (Brasil) + 55 (DDD) + número
  { label: 'WhatsApp', value: '(55) 99643-0792', href: 'https://wa.me/5555996430792', icon: 'whatsapp' },
  { label: 'Instagram', value: '@gsl_lab', href: 'https://www.instagram.com/gsl_lab/', icon: 'instagram' },
]
