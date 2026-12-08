export interface ToolItem {
  toolNumber: number;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  ctaLabel: string;
  illustrationKey: string;
  isFeaturedOnHome?: boolean;
  howToUseSteps: string[];
  faqs: { question: string; answer: string }[];
  relatedGuideSlugs: string[];
  relatedBlogSlugs: string[];
  relatedProductSlugs: string[];
  relatedToolSlugs: string[];
}

export interface GuideStep {
  stepNumber: number;
  title: string;
  details: string;
  safetyNote?: string;
}

export interface GuideItem {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  featuredImage: string;
  featuredImageAlt: string;
  categoryName: string;
  publishedAt: string;
  estimatedTime: string;
  difficulty: string;
  steps: GuideStep[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
  relatedProductSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface BlogPostItem {
  _id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnailUrl: string;
  thumbnailAlt: string;
  categoryName: string;
  author?: { name: string; role: string };
  publishedAt: string;
  readingTimeMinutes: number;
  views?: number;
  isFeatured?: boolean;
  tags?: string[];
  relatedToolSlugs?: string[];
  relatedProductSlugs?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface AffiliateProductItem {
  _id?: string;
  name: string;
  slug: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  categoryName: string;
  brand: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount?: number;
  features: string[];
  pros: string[];
  cons: string[];
  affiliateUrl: string;
  merchantName: string;
  disclosureText?: string;
  relatedToolSlugs?: string[];
  isFeatured?: boolean;
}
