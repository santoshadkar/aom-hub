import type { Org } from '@/schema'

export default {
  id: 'product',
  order: 3,
  name: 'Product-based',
  shortName: 'Product',
  chooseIf: 'You build your own products and earn from the people or companies who use them.',
  tagline: 'Improve customer outcomes and growth through lasting teams that own a product end to end.',
  accent: { light: '#1f6b4a', dark: '#84cfaa' },
} satisfies Org
