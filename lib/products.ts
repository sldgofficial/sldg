export type Product = {
  id: string
  name: string
  price: number
  category: ProductCategory
  shortDescription: string
  description: string
  image: string
  highlights: string[]
  fileInfo: string
}

export type ProductCategory =
  | 'UI Kits'
  | 'Icons'
  | 'Presets'
  | 'Templates'
  | 'Fonts'
  | '3D Assets'

export const categories: ProductCategory[] = [
  'UI Kits',
  'Icons',
  'Presets',
  'Templates',
  'Fonts',
  '3D Assets',
]

export const products: Product[] = [
  {
    id: 'nova-ui-kit',
    name: 'Spotify Premium (Individual) 1 Year',
    price: 35.99,
    category: 'UI Kits',
    shortDescription: 'Ad-free music, offline listening, and unlimited skips with full control over millions of songs on Spotify.',
    description:
      `
With Spotify Premium, your music experience becomes smoother, smarter, and completely personal.

You get:

 🎧 Full ad-free listening across music and podcasts  
 ⏭️ Unlimited skips and on-demand playback  
 📥 Offline downloads for anywhere access  
 🔊 Enhanced audio quality for richer sound  
 🎯 Total control over your listening experience  

---

Upgrade today and turn every moment into a soundtrack built entirely around you.`,
    image: '/products/spotify.jfif',
    paypalLink: "https://www.paypal.com/ncp/payment/LJML9Q5TG49BW",
    highlights: [],
    fileInfo: '24/7 Support · Full Warranty',
  },
  {
    id: 'pulse-icon-pack',
    name: 'Pulse Icon Pack',
    price: 24,
    category: 'Icons',
    shortDescription: '1,200 crisp line icons tuned for neon interfaces.',
    description:
      'Pulse is a meticulously crafted icon set with 1,200 pixel-perfect glyphs. Every icon is available as an outline and filled variant, exported as SVG and icon-font, and built on a consistent 24px grid for flawless alignment.',
    image: '/products/icon-pack.png',
    highlights: [
      '1,200 icons · outline + filled',
      'SVG, PNG and icon-font formats',
      '24px grid, fully editable strokes',
      'Royalty-free commercial license',
    ],
    fileInfo: 'SVG, PNG, WOFF · 42 MB',
  },
  {
    id: 'aurora-presets',
    name: 'Aurora Color Presets',
    price: 19,
    category: 'Presets',
    shortDescription: '40 cinematic color grades for photo and video.',
    description:
      'Aurora is a pack of 40 cinematic presets that bring rich neon contrast to your photos and footage. Compatible with Lightroom, Photoshop ACR, and Premiere Pro, each grade is fine-tuned for low-light and night scenes.',
    image: '/products/presets.png',
    highlights: [
      '40 cinematic LUTs & presets',
      'Lightroom, ACR & Premiere ready',
      'Optimized for night photography',
      'Install guide included',
    ],
    fileInfo: '.xmp, .cube, .lrtemplate · 28 MB',
  },
  {
    id: 'orbit-saas-starter',
    name: 'Orbit SaaS Starter',
    price: 89,
    category: 'Templates',
    shortDescription: 'Production-ready Next.js SaaS boilerplate.',
    description:
      'Orbit is a batteries-included Next.js starter with auth, billing, a dashboard, and a marketing site wired together. Skip months of setup and ship your SaaS in days with clean, typed, well-documented code.',
    image: '/products/saas-starter.png',
    highlights: [
      'Next.js App Router + TypeScript',
      'Auth, billing & dashboard included',
      'Tailwind design system',
      'Detailed setup documentation',
    ],
    fileInfo: 'Source repo (ZIP) · 12 MB',
  },
  {
    id: 'vapor-font-bundle',
    name: 'Vapor Font Bundle',
    price: 34,
    category: 'Fonts',
    shortDescription: '6 display typefaces with a retro-future edge.',
    description:
      'Vapor is a curated bundle of six original display typefaces, each with multiple weights and full Latin language support. Perfect for bold headlines, posters, and brand identities that need to stand out.',
    image: '/products/font-bundle.png',
    highlights: [
      '6 typefaces · 28 weights total',
      'OTF, TTF & WOFF2 formats',
      'Extended Latin character set',
      'Desktop + web license',
    ],
    fileInfo: 'OTF, TTF, WOFF2 · 16 MB',
  },
  {
    id: 'prism-3d-assets',
    name: 'Prism 3D Asset Pack',
    price: 59,
    category: '3D Assets',
    shortDescription: '80 low-poly 3D shapes with neon materials.',
    description:
      'Prism gives you 80 ready-to-render low-poly 3D objects with pre-built neon materials and lighting rigs. Drop them into Blender, Cinema 4D, or Spline to create striking hero visuals in minutes.',
    image: '/products/3d-assets.png',
    highlights: [
      '80 optimized low-poly models',
      'Blender, C4D & Spline files',
      'Pre-built neon materials',
      'Lighting rigs included',
    ],
    fileInfo: '.blend, .c4d, .glb · 320 MB',
  },
]

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
