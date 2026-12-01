export type Category = 'enterprise' | 'service' | 'ecommerce'

export interface Product {
  detailHeading?: string
  detailBody?: string
  detailBlocks?: PostContentBlock[]
  detailAccent?: string
  slug: string
  code: string
  title: string
  category: Category
  audience: string
  summary: string
  highlights: string[]
  features: string[]
  /** แสดงในตารางเปรียบเทียบ */
  core?: boolean
  deploy?: string
  image?: string
  icon?: string
  adminFeatures?: string[]
  userFeatures?: string[]
  gallerySubtitle?: string
  gallery?: { title: string; image: string; caption?: string; link?: string }[]
  pillarsTitle?: string
  pillarsDescription?: string
  pillars?: {
    code?: string
    title: string
    description: string
    badgeClass?: string
    badge?: string
  }[]
  closingSummary?: string
  externalUrl?: string
  contact?: { name: string; phone: string; email: string }
  brochures?: { title: string; url: string }[]
  subModules?: {
    code: string
    title: string
    description: string
    features: string[]
    images?: { title: string; image: string; caption?: string }[]
  }[]
}

export type ModalType = 'info' | 'success' | 'warning' | 'notice'

export interface InfoModalOptions {
  type?: ModalType
  badge?: string
  title: string
  message: string
  details?: string[]
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void | Promise<void>
  onCancel?: () => void
}

export interface PostDiagram {
  title: string
  caption?: string
  image?: string
  figureNumber?: string
  highlights?: string[]
}

export type PostContentBlock =
  | { type: 'heading'; text: string; level: 'h2' | 'h3' }
  | { type: 'paragraph' | 'highlight'; text: string }
  | { type: 'photos'; photos: { src: string; alt?: string; caption?: string }[] }

export interface Post {
  slug: string
  title: string
  subtitle?: string
  category: string
  badge?: string
  author?: string
  authorRole?: string
  excerpt: string
  body: string
  detailHeading?: string
  readTime?: string
  displayOrder?: number
  blocks?: PostContentBlock[]
  image: string
  imagePosition?: string
  imageCaption?: string
  publishedAt: string
  gallery?: string[]
  diagramsTitle?: string
  diagramsSubtitle?: string
  diagrams?: PostDiagram[]
  certBadge?: {
    image: string
    title: string
    organization?: string
    standard: string
    subBadge?: string
    details: string
    points?: string[]
  }
  highlights?: string[]
  downloadLink?: {
    title: string
    url: string
    description?: string
  }
}

export interface CaseStudy {
  tag: string
  product: string
  title: string
  text: string
  result: string
}

export interface SiteInfo {
  name: string
  legalName: string
  phone: string
  phoneHref: string
  officePhone: string
  mobilePhone: string
  taxId: string
  legalNameEn: string
  email: string
  line: string
  address: string
  hours: string
}

export interface ServedCompany {
  name: string
  shortName: string
  logo: string
  tag?: string
}

export interface HeroSlide {
  id: string
  eyebrow: string
  titleLine1: string
  titleLine2: string
  highlight: string
  description: string
  primaryCta: { text: string; to: string }
  secondaryCta: { text: string; to: string }
}
