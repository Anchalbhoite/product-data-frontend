export interface NavigationHeading {
  id: string;
  title: string;
  slug: string;
  lastScrapedAt: string;
}

export interface Category {
  id: string;
  navigationId: string;
  parentId?: string;
  title: string;
  slug: string;
  productCount: number;
  lastScrapedAt: string;
  subcategories?: Category[];
}

export interface Product {
  id: number;
  slug: string;
  sourceId?: string;
  title: string;
  author?: string;
  price: number;
  currency?: string;
  imageUrl?: string;
  sourceUrl?: string;
  lastScrapedAt?: string;
  categoryId: number; // number, not string
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
}


export interface ProductDetail {
  productId: string;
  description: string;
  specs: Record<string, any>;
  ratingsAvg: number;
  reviewsCount: number;
  publisher?: string;
  publicationDate?: string;
  isbn?: string;
  lastScrapedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface ScrapeJob {
  id: string;
  targetUrl: string;
  targetType: 'navigation' | 'category' | 'product';
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt?: string;
  finishedAt?: string;
  errorLog?: string;
}


export interface ViewHistory {
  id: string;
  sessionId: string;
  pathJson: string;
  createdAt: string;
}

export interface ProductWithDetails extends Product {
  detail?: ProductDetail;
  reviews?: Review[];
  recommendations?: Product[];
}

export interface PaginatedProducts {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
export interface RecommendationCard {
  id: number;
  slug: string;
  title: string;
  price: number;
  imageUrl?: string;
}
